"use client";
import React, { useState, useEffect } from "react";

export default function About() {
  const [imgSrc, setImgSrc] = useState("https://github.com/sinchanasubramani512-commits.png");

  useEffect(() => {
    // Adding a timestamp on the client to avoid hydration mismatch
    setImgSrc(`https://github.com/sinchanasubramani512-commits.png?t=${Date.now()}`);
  }, []);

  return (
    <section className="py-24 px-8 bg-surface-container-low reveal" id="about">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
        <div className="w-full md:w-1/3 relative group">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-2xl rotate-3 group-hover:rotate-6 transition-transform"></div>
          <img
            alt="Sinchana Subramani"
            className="relative z-10 rounded-2xl grayscale hover:grayscale-0 transition-all duration-500 border border-white/10 aspect-square object-cover reveal"
            src={imgSrc}
          />
        </div>
        <div className="w-full md:w-2/3 reveal-delayed">
          <h2 className="text-3xl font-headline font-bold mb-8 flex items-center gap-4">
            About Me <span className="w-12 h-[2px] bg-secondary"></span>
          </h2>
          <p className="text-lg text-on-surface-variant leading-relaxed mb-6">
            I am currently pursuing my degree in Information Science, with a strong interest in Artificial Intelligence and Data Science. My academic journey is focused on understanding how intelligent systems can be designed to solve real-world problems effectively.
          </p>
          <p className="text-lg text-on-surface-variant leading-relaxed mb-8">
            I am particularly interested in machine learning, AI agents, and building scalable applications. I enjoy bridging the gap between theoretical concepts and practical implementation by working on projects that combine data-driven approaches with software engineering.
          </p>
          <div className="inline-block">
            <div className="p-6 rounded-xl bg-surface-container-highest/50 border border-outline-variant/10 min-w-48">
              <div className="text-primary text-3xl font-bold font-headline mb-1">8.71</div>
              <div className="text-xs uppercase tracking-widest text-on-surface-variant font-bold">CGPA upto 5th sem</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
