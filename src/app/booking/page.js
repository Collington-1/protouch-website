import BookingHero from "@/components/booking/BookingHero";
import CalEmbed from "@/components/booking/CalEmbed";
import ReachOut from "@/components/booking/ReachOut";
import FinalCta from "@/components/home/FinalCta";

export const metadata = {
  title: "Book a Call",
  description:
    "Book a free 15-minute discovery call with ProTouch Website Services to talk about your project.",
};

export default function BookingPage() {
  return (
    <>
      <BookingHero />
      <CalEmbed />
      <FinalCta />
      <ReachOut />
    </>
  );
}
