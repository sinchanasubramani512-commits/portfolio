import React from "react";
import { personalInfo } from "../data/portfolio";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-8 pt-20 relative overflow-hidden">
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/10 blur-[120px] rounded-full"></div>
      <div className="max-w-7xl mx-auto w-full z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant/30 text-secondary text-xs font-bold tracking-widest uppercase mb-6">
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
          Available for Opportunities
        </div>
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-headline font-bold tracking-tighter leading-none mb-6 reveal">
          <span className="block">{personalInfo.name.toUpperCase()}</span>
        </h1>
        <p className="max-w-2xl text-xl text-on-surface-variant font-light leading-relaxed mb-10 reveal-delayed">
          {personalInfo.tagline}
        </p>
        <div className="flex flex-wrap gap-12">
          <a href="#projects" className="text-on-surface/70 hover:text-on-surface underline underline-offset-8 decoration-primary transition-all text-sm font-bold inline-block text-center flex items-center justify-center">
            View Projects
          </a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="text-on-surface/70 hover:text-on-surface underline underline-offset-8 decoration-secondary transition-all text-sm font-bold inline-block text-center flex items-center justify-center">
            Download Resume
          </a>
          <a href="#contact" className="text-on-surface/70 hover:text-on-surface underline underline-offset-8 decoration-tertiary transition-all text-sm font-bold inline-block text-center flex items-center justify-center">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
