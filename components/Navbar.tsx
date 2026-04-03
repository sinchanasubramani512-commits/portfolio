"use client";
import React, { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Academic", href: "#academic" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-neutral-950/40 backdrop-blur-xl shadow-[0_0_40px_rgba(124,77,255,0.08)] border-b border-white/5">
      <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
        <div className="text-xl font-bold tracking-tighter text-white uppercase font-headline">
          SINCHANA
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 font-headline tracking-tight">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              className="text-neutral-400 hover:text-white transition-colors duration-300" 
              href={link.href}
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="bg-primary hover:bg-primary-container text-on-primary px-6 py-2 rounded-full font-bold text-sm transition-all duration-200 active:scale-95 flex items-center justify-center">
            Resume
          </a>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="material-symbols-outlined text-2xl">
              {isOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-neutral-950 border-t border-white/5 py-8 px-8 flex flex-col gap-6 animate-reveal">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              className="text-xl font-headline font-bold text-neutral-400 hover:text-primary transition-colors"
              href={link.href}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
