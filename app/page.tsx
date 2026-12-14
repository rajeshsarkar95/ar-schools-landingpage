import Navbar from "@/components/Navbar";
import Hero from "@/components/hero/Hero";
import { Stats, About, Why } from "@/components/sections/Intro";
import { Academics, Facilities, Gallery } from "@/components/sections/Campus";
import { Admissions, Testimonials } from "@/components/sections/Join";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Stats />
        <About />
        <Why />
        <Academics />
        <Facilities />
        <Gallery />
        <Admissions />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
