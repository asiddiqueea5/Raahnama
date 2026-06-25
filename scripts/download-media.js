const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const profile = JSON.parse(fs.readFileSync('data/raw/profile.json', 'utf8'))[0];
const posts = JSON.parse(fs.readFileSync('data/raw/posts.json', 'utf8'));

const photosDir = path.join('public', 'photos');
const videosDir = path.join('public', 'videos');
fs.mkdirSync(photosDir, { recursive: true });
fs.mkdirSync(videosDir, { recursive: true });

const mediaMap = { photos: [], videos: [], profilePic: null };

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const proto = url.startsWith('https') ? https : http;
    const file = fs.createWriteStream(dest);
    const req = proto.get(
      url,
      {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          Referer: 'https://www.instagram.com/',
        },
      },
      (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          file.close();
          fs.unlinkSync(dest);
          return download(res.headers.location, dest).then(resolve).catch(reject);
        }
        if (res.statusCode !== 200) {
          file.close();
          fs.unlinkSync(dest);
          return reject(new Error(`HTTP ${res.statusCode}`));
        }
        res.pipe(file);
        file.on('finish', () => file.close(() => resolve(dest)));
      }
    );
    req.on('error', (err) => {
      file.close();
      if (fs.existsSync(dest)) fs.unlinkSync(dest);
      reject(err);
    });
  });
}

function extFromUrl(url, fallback) {
  const m = url.match(/\.(jpg|jpeg|png|webp|mp4)/i);
  return m ? `.${m[1].toLowerCase().replace('jpeg', 'jpg')}` : fallback;
}

async function saveMedia(url, dir, baseName, fallbackExt) {
  const ext = extFromUrl(url, fallbackExt);
  const filename = `${baseName}${ext}`;
  const dest = path.join(dir, filename);
  try {
    await download(url, dest);
    console.log('OK', dest);
    return `/photos/${filename}`.replace('/photos/', dir.includes('videos') ? '/videos/' : '/photos/');
  } catch (e) {
    console.log('FAIL', url.slice(0, 80), e.message);
    return null;
  }
}

(async () => {
  // Profile pic
  const ppUrl = profile.profilePicUrlHD || profile.profilePicUrl;
  if (ppUrl) {
    const local = await saveMedia(ppUrl, photosDir, 'profile', '.jpg');
    if (local) mediaMap.profilePic = local;
  }

  const seen = new Set();

  for (const post of posts) {
    const id = post.shortCode || post.id;

    if (post.videoUrl && !seen.has(post.videoUrl)) {
      seen.add(post.videoUrl);
      const local = await saveMedia(post.videoUrl, videosDir, `video-${id}`, '.mp4');
      if (local) {
        mediaMap.videos.push({
          id,
          local,
          thumbnail: null,
          caption: post.caption || '',
          likesCount: post.likesCount,
          videoViewCount: post.videoViewCount || post.videoPlayCount,
          type: post.type,
          timestamp: post.timestamp,
        });
      }
      if (post.displayUrl) {
        const thumb = await saveMedia(post.displayUrl, photosDir, `thumb-${id}`, '.jpg');
        const v = mediaMap.videos.find((x) => x.id === id);
        if (v && thumb) v.thumbnail = thumb;
      }
    }

    const imageUrls = [];
    if (post.displayUrl && post.type !== 'Video') imageUrls.push(post.displayUrl);
    if (post.images?.length) imageUrls.push(...post.images);

    let imgIdx = 0;
    for (const url of imageUrls) {
      if (seen.has(url)) continue;
      seen.add(url);
      const suffix = imageUrls.length > 1 ? `-${imgIdx}` : '';
      const local = await saveMedia(url, photosDir, `post-${id}${suffix}`, '.jpg');
      if (local) {
        mediaMap.photos.push({
          id: `${id}${suffix}`,
          postId: id,
          local,
          caption: post.caption || '',
          likesCount: post.likesCount,
          type: post.type,
          timestamp: post.timestamp,
          locationName: post.locationName,
        });
      }
      imgIdx++;
    }
  }

  fs.writeFileSync('data/media-map.json', JSON.stringify(mediaMap, null, 2));
  console.log('Done. Photos:', mediaMap.photos.length, 'Videos:', mediaMap.videos.length);
})();
