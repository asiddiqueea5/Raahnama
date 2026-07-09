import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { LandingVideos } from "@/components/landing-videos";
import { StatsBar } from "@/components/stats-bar";
import { TripCategories } from "@/components/trip-categories";
import { TripsGrid } from "@/components/trips-grid";
import { PickupCities } from "@/components/pickup-cities";
import { HowItWorks } from "@/components/how-it-works";
import { Gallery } from "@/components/gallery";
import { Testimonials } from "@/components/testimonials";
import { FAQ } from "@/components/faq";
import { CTABanner } from "@/components/cta-banner";
import { TrustBadges } from "@/components/trust-badges";
import { Partners } from "@/components/partners";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { WhatsAppFab } from "@/components/whatsapp-fab";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LandingVideos />
        <StatsBar />
        <TripCategories />
        <TripsGrid />
        <TrustBadges />
        <PickupCities />
        <HowItWorks />
        <Gallery />
        <Testimonials />
        <Partners />
        <FAQ />
        <ContactSection />
        <CTABanner />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
