import Navbar from "@/components/Navbar";
import Hero from "@/components/hero/Hero";
import { Stats, About, Why } from "@/components/sections/Intro";
import { Academics, Facilities, Gallery } from "@/components/sections/Campus";
import { Admissions, Testimonials } from "@/components/sections/Join";
import FAQ from "@/components/sections/FAQ";
import Teachers from "@/components/sections/Teachers";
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
        <Teachers />
        <Academics />
        <Facilities />
        <Gallery />
        <FAQ />
        <Admissions />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
