import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import SelectionGuard from "@/components/SelectionGuard";
import ScrollBackground from "@/components/ScrollBackground";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Academics from "@/components/Academics";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#e4e7ec] dark:bg-[#0b0f17] text-[#101828] dark:text-[#f9fafb] selection:bg-[#356df3]/20 dark:selection:bg-[#356df3]/30 selection:text-[#356df3] dark:selection:text-white transition-colors duration-300">
      {/* Fixed Full-Portfolio Scrolling Landscape Background (Light / Dark) */}
      <ScrollBackground />

      <SmoothScroll />
      <SelectionGuard />
      {/* Sticky Navigation Bar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Academics />
        <Contact />
      </main>

      {/* Footer */}
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
