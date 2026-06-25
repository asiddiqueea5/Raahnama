import { siteConfig } from "@/config/site.config";

export function Footer() {
  return (
    <footer className="bg-forest px-5 py-12 text-cream md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:justify-between">
        <div>
          <p className="font-display text-2xl">{siteConfig.name}</p>
          <p className="mt-1 text-sm text-cream/55">{siteConfig.tagline}</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-cream/65">
            Adventure travel across the Himalayas. Based in {siteConfig.city}.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 text-sm">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-cream/50">Explore</p>
            <ul className="space-y-2 text-cream/75">
              <li>
                <a href="#trips" className="hover:text-cream">
                  Trips
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-cream">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-cream">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-cream/50">Contact</p>
            <ul className="space-y-2 text-cream/75">
              <li>
                <a
                  href={siteConfig.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cream"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cream"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.whatsappChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cream"
                >
                  WhatsApp Channel
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl border-t border-cream/10 pt-6 text-center text-xs text-cream/45">
        © {new Date().getFullYear()} {siteConfig.name}. All trip photos from our Instagram.
      </p>
    </footer>
  );
}
