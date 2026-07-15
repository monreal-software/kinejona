import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";

const HowCanIHelp = dynamic(() => import("@/components/sections/HowCanIHelp"));
const Stats = dynamic(() => import("@/components/sections/Stats"));
const Services = dynamic(() => import("@/components/sections/Services"));
const About = dynamic(() => import("@/components/sections/About"));
const Testimonials = dynamic(() => import("@/components/sections/Testimonials"));
const FAQ = dynamic(() => import("@/components/sections/FAQ"));
const Video = dynamic(() => import("@/components/sections/Video"));
const Location = dynamic(() => import("@/components/sections/Location"));
const Contact = dynamic(() => import("@/components/sections/Contact"));

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="contenido-principal">
        <Hero />
        <HowCanIHelp />
        <Stats />
        <Services />
        <About />
        <Testimonials />
        <FAQ />
        <Video />
        <Location />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
