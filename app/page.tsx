import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Research from "@/components/Research";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="neon-grid">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Research />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
