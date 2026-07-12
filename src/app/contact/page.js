import ContactHero from "@/components/contact/ContactHero";
import ContactSection from "@/components/contact/ContactSection";
import OfficeMap from "@/components/contact/OfficeMap";

export const metadata = {
  title: "Contact",
  description:
    "Get in touch with ProTouch Website Services — start a project, book a discovery call, or chat with us on WhatsApp.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactSection />
      <OfficeMap />
    </>
  );
}
