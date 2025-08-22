"use client";

import Navbar from "./components/Navbar";
import AboutSection from "./components/AboutSection";
import ExperienceSection from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Works";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";



export default function Home() {
  return (
    <main className="relative z-0 bg-black text-white">
      {/* Hero Section */}
      <div className="w-full relative min-h-screen">
        {/* background pattern */}
        <div className="absolute inset-0 bg-hero-pattern opacity-60" />
        {/* dark overlay for readability */}
        <div className="absolute inset-0 bg-black/20" />
        {/* Navbar */}
        <Navbar />

        {/* Hero Content */}
        <HeroSection />
      </div>

      <AboutSection />
      <Skills />
      <ExperienceSection />
      <Projects />
      <ContactSection />
      <Footer />
    </main>
  );
}
