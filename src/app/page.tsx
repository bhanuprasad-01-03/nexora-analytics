import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Platform from "@/components/sections/Platform";
import Solutions from "@/components/sections/Solutions";
import Pricing from "@/components/sections/Pricing";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#070816] flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Hero />

        <Platform />

        <Solutions />
        <Pricing />
        <About />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}