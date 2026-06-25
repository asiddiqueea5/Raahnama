/**
 * Edit this file to change trip prices, descriptions, testimonials, and FAQ.
 * Prices marked priceGuessed: true need your confirmation.
 */
export type Trip = {
  id: string;
  name: string;
  location: string;
  duration: string;
  difficulty: "Easy" | "Moderate" | "Challenging";
  image: string;
  highlights: string[];
  priceFrom: number;
  priceGuessed: boolean;
};

export const trips: Trip[] = [
  {
    id: "triund",
    name: "McLeodganj & Triund",
    location: "Dharamshala, Himachal Pradesh",
    duration: "2 days / 1 night",
    difficulty: "Moderate",
    image: "/photos/post-DZm-RUZmeBL-0.webp",
    highlights: ["Sunrise at Triund", "Camp under stars", "McLeodganj cafes"],
    priceFrom: 3499,
    priceGuessed: true,
  },
  {
    id: "kareri",
    name: "Kareri Lake Trek",
    location: "Near Dharamshala, Himachal Pradesh",
    duration: "2 to 3 days",
    difficulty: "Moderate",
    image: "/photos/thumb-DWbp31kCRVJ.jpg",
    highlights: ["Alpine lake views", "Forest trails", "Expert local guides"],
    priceFrom: 4499,
    priceGuessed: true,
  },
  {
    id: "chopta",
    name: "Chopta & Tungnath",
    location: "Uttarakhand",
    duration: "3 days / 2 nights",
    difficulty: "Moderate",
    image: "/photos/post-DWzffobE_fB-0.webp",
    highlights: ["Highest Shiva temple", "Chandrashila summit", "Rhododendron forests"],
    priceFrom: 4999,
    priceGuessed: true,
  },
  {
    id: "kedarkantha",
    name: "Kedarkantha Trek",
    location: "Uttarakhand",
    duration: "4 days / 3 nights",
    difficulty: "Moderate",
    image: "/photos/post-DXYnjC-jgNz-1.webp",
    highlights: ["Snow summit views", "Pine forests", "Winter favourite"],
    priceFrom: 5999,
    priceGuessed: true,
  },
  {
    id: "manali-kasol",
    name: "Manali & Kasol",
    location: "Himachal Pradesh",
    duration: "4 to 5 days",
    difficulty: "Easy",
    image: "/photos/post-DZu4qyYj3Av-0.jpg",
    highlights: ["River rafting", "Parvati Valley", "Mountain cafes"],
    priceFrom: 6499,
    priceGuessed: true,
  },
  {
    id: "kuari",
    name: "Kuari Pass",
    location: "Uttarakhand",
    duration: "5 days / 4 nights",
    difficulty: "Challenging",
    image: "/photos/post-DXYnjC-jgNz-0.webp",
    highlights: ["Nanda Devi views", "High altitude meadows", "Classic Himalayan route"],
    priceFrom: 7999,
    priceGuessed: true,
  },
  {
    id: "tirthan-jibhi",
    name: "Tirthan & Jibhi",
    location: "Himachal Pradesh",
    duration: "3 days / 2 nights",
    difficulty: "Easy",
    image: "/photos/post-DZm-RUZmeBL-1.webp",
    highlights: ["Riverside stays", "Hidden villages", "Trout fishing trails"],
    priceFrom: 4499,
    priceGuessed: true,
  },
  {
    id: "auli",
    name: "Auli Ski & Views",
    location: "Uttarakhand",
    duration: "3 days / 2 nights",
    difficulty: "Easy",
    image: "/photos/post-DZm-RUZmeBL-2.webp",
    highlights: ["Cable car ride", "Himalayan panoramas", "Winter snow trips"],
    priceFrom: 5499,
    priceGuessed: true,
  },
];

export const tripCategories = [
  {
    title: "College Trips",
    description: "Budget-friendly group plans built for students. Safe, fun, and full of memories.",
    icon: "graduation",
  },
  {
    title: "Corporate Outings",
    description: "Team bonding in the mountains. We handle logistics so your team can focus on connection.",
    icon: "briefcase",
  },
  {
    title: "Adventure Treks",
    description: "Guided Himalayan treks with experienced leaders. From first-timers to seasoned hikers.",
    icon: "mountain",
  },
];

export const howItWorks = [
  {
    step: "01",
    title: "Tell us your plan",
    body: "Share your dates, group size, and destination. Message us on WhatsApp or Instagram.",
  },
  {
    step: "02",
    title: "We build your package",
    body: "Custom itinerary, transport from your pickup city, stays, meals, and a dedicated trip leader.",
  },
  {
    step: "03",
    title: "Show up and travel",
    body: "Meet your group, board from Delhi or your chosen city, and leave the rest to us.",
  },
];

export const testimonials = [
  {
    quote:
      "Living above the clouds. Thanks Raahnama Trips for the best wonderful trip.",
    source: "Instagram traveller",
    image: "/photos/post-DXa6obEEQ5BVA_PA0Ox0TKj4cRskb3g73TRktQ0-0.webp",
  },
  {
    quote:
      "People warned me about solo trips with strangers. What started as strangers turned into one of the best experiences of my life.",
    source: "Solo trek guest",
    image: "/photos/thumb-DZhuc-mhQXQ.jpg",
  },
  {
    quote:
      "From planning to memories, we made it all happen. Every detail was handled.",
    source: "Raahnama Trips guest",
    image: "/photos/post-DXYnjC-jgNz-2.webp",
  },
];

export const faq = [
  {
    question: "Where do trips start from?",
    answer:
      "Most departures pick up from Delhi. We also arrange pickups from Haridwar, Rishikesh, Dehradun, and Chandigarh depending on the trip.",
  },
  {
    question: "Are these trips safe for first-time trekkers?",
    answer:
      "Yes. Our guides are trained for mountain conditions and we match trip difficulty to your group. Easy and moderate options are available.",
  },
  {
    question: "Can you plan a custom trip for our college or office group?",
    answer:
      "Absolutely. Custom packages are our specialty. Share your headcount, dates, and budget and we will send a tailored plan.",
  },
  {
    question: "What is included in the package price?",
    answer:
      "Typical packages include transport, accommodation, meals on trek days, permits, and a trip leader. Exact inclusions vary by trip. Ask us for a full breakdown before you book.",
  },
  {
    question: "How do I book a spot?",
    answer:
      "Message us on WhatsApp with the trip name and your preferred dates. We will confirm availability and share payment details.",
  },
];

export const stats = [
  { label: "Happy travellers", value: "500+" },
  { label: "Treks & trips", value: "40+" },
  { label: "Pickup cities", value: "5" },
  { label: "Expert guides", value: "10+" },
];

export const galleryPhotos = [
  "/photos/post-DZu4qyYj3Av-1.jpg",
  "/photos/post-DZhP8lqki-n28e5JvEIjiylH1fPUD9ajQq2dps0-3.jpg",
  "/photos/post-DWzffobE_fB-1.webp",
  "/photos/post-DXa6obEEQ5BVA_PA0Ox0TKj4cRskb3g73TRktQ0-1.webp",
  "/photos/post-DXYnjC-jgNz-0.webp",
  "/photos/post-DZu4qyYj3Av-3.jpg",
  "/photos/post-DZhP8lqki-n28e5JvEIjiylH1fPUD9ajQq2dps0-6.jpg",
  "/photos/thumb-DZr5ntWsJTS.jpg",
];

export const heroVideos = [
  {
    src: "/videos/video-DZr5ntWsJTS.mp4",
    poster: "/photos/thumb-DZr5ntWsJTS.jpg",
    label: "Triund trek",
  },
  {
    src: "/videos/video-DWbp31kCRVJ.mp4",
    poster: "/photos/thumb-DWbp31kCRVJ.jpg",
    label: "Kareri Lake",
  },
  {
    src: "/videos/video-DUV12Bbk0Yl.mp4",
    poster: "/photos/thumb-DUV12Bbk0Yl.jpg",
    label: "Upcoming treks",
  },
  {
    src: "/videos/video-DZhuc-mhQXQ.mp4",
    poster: "/photos/thumb-DZhuc-mhQXQ.jpg",
    label: "Solo adventures",
  },
];

export const aiImages = {
  heroAccent: "/generated/hero-mountains-golden.png",
  sectionBackground: "/generated/section-camp-stars.png",
};
