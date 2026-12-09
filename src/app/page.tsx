import { FacilitiesSection } from "@/components/home/facilities-section";
import { FaqSection } from "@/components/home/faq-section";
import { FeaturedDoctorsSection } from "@/components/home/featured-doctors-section";
import { HeroSection } from "@/components/home/hero-section";
import { SpecialtiesSection } from "@/components/home/specialties-section";
import { StatsBand } from "@/components/home/stats-band";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { WhyChooseSection } from "@/components/home/why-choose-section";
import { AppointmentCta } from "@/components/shared/appointment-cta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <div className="-mt-10 lg:-mt-14">
        <StatsBand />
      </div>
      <SpecialtiesSection />
      <FeaturedDoctorsSection />
      <WhyChooseSection />
      <FacilitiesSection />
      <TestimonialsSection />
      <FaqSection />
      <AppointmentCta
        title="Your health deserves a team that listens"
        description="Book a visit with the right specialist in minutes, or call our care team and we'll help you find the earliest available appointment."
        className="bg-muted/60 pt-0"
      />
    </>
  );
}
