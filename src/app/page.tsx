import Hero from "@/components/Hero";
import About from "@/components/About";
import PreviousEvents from "@/components/PreviousEvents";
import UpcomingEvents from "@/components/UpcomingEvents";
import StallBooking from "@/components/StallBooking";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <PreviousEvents />
      <UpcomingEvents />
      <StallBooking />
      <Gallery />
      <Contact />
    </>
  );
}
