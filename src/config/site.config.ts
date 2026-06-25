/**
 * Edit this file to change your brand name, contact details, and main button link.
 */
export const siteConfig = {
  name: "Raahnamatrips",
  tagline: "Khwaboon Se Manzilon Tak",
  logo: "/photos/profile.jpg",
  description:
    "From dreams to destinations. College trips, corporate outings, and Himalayan treks from Delhi and Aligarh.",
  city: "Delhi & Aligarh",
  region: "North India",
  instagram: "https://www.instagram.com/raahnamatrips/",
  whatsappChannel: "https://whatsapp.com/channel/0029VbCAeqeGE56kLWI5972r",
  phonePrimary: "+917292828616",
  phoneSecondary: "+917564841776",
  pickupPoints: ["Delhi", "Haridwar", "Rishikesh", "Dehradun", "Chandigarh"],
  followersCount: 585,
  postsCount: 41,
  /** Pre-filled WhatsApp message when someone taps the main button */
  whatsappMessage:
    "Hi Raahnamatrips! I saw your website and want to plan a trip. Can you share upcoming dates and packages?",
  /** Main money action: opens WhatsApp with pre-filled message */
  get whatsappLink() {
    const text = encodeURIComponent(this.whatsappMessage);
    return `https://wa.me/${this.phonePrimary.replace(/\D/g, "")}?text=${text}`;
  },
  colors: {
    forest: "#1a3329",
    pine: "#2d5a45",
    cream: "#f7f3eb",
    sand: "#e8dfd0",
    amber: "#c96b2e",
    slate: "#1c1c1c",
  },
} as const;
