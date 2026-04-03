"use client";
import React, { useState } from "react";

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section className="py-24 px-8" id="contact">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h2 className="text-5xl font-headline font-bold mb-6">Initiate Connection</h2>
        <p className="text-on-surface-variant text-lg">Interested in collaboration or have a technical inquiry? Send a transmission below.</p>
      </div>
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-12 reveal">
        <div className="md:col-span-2 space-y-8 reveal-delayed">
          <div className="p-8 rounded-2xl bg-surface-container-low border border-outline-variant/10 h-full">
            <h3 className="font-headline font-bold text-lg mb-6">Contact Metadata</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-xl">alternate_email</span>
                </div>
                <div>
                  <div className="text-[10px] text-outline-variant font-bold uppercase tracking-widest">Email</div>
                  <a href="mailto:sinchanasubramani512@gmail.com" className="text-sm hover:text-secondary transition-colors line-clamp-1 break-all">sinchanasubramani512@gmail.com</a>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-xl">link</span>
                </div>
                <div>
                  <div className="text-[10px] text-outline-variant font-bold uppercase tracking-widest">GitHub</div>
                  <a href="https://github.com/sinchanasubramani512-commits" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-secondary transition-colors line-clamp-1 break-all">github.com/sinchanasubramani512-commits</a>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full bg-tertiary/10 flex items-center justify-center text-tertiary group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-xl">share</span>
                </div>
                <div>
                  <div className="text-[10px] text-outline-variant font-bold uppercase tracking-widest">LinkedIn</div>
                  <a href="https://www.linkedin.com/in/sinchana-subramani-8537a529b?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-secondary transition-colors line-clamp-1 break-all">linkedin.com/in/sinchana-subramani</a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="md:col-span-3 reveal-delayed" style={{ "--delay": "0.2s" } as React.CSSProperties}>
          {!isSubmitted ? (
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant ml-2">Name</label>
                  <input required className="w-full bg-surface-container-highest border-none rounded-xl focus:ring-2 focus:ring-secondary text-sm px-6 py-4 placeholder:text-outline-variant" placeholder="Your Name" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant ml-2">Email</label>
                  <input required className="w-full bg-surface-container-highest border-none rounded-xl focus:ring-2 focus:ring-secondary text-sm px-6 py-4 placeholder:text-outline-variant" placeholder="Your Email" type="email" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant ml-2">Message</label>
                <textarea required className="w-full bg-surface-container-highest border-none rounded-xl focus:ring-2 focus:ring-secondary text-sm px-6 py-4 placeholder:text-outline-variant resize-none" placeholder="Project details or inquiry..." rows={6}></textarea>
              </div>
              <button className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-on-primary font-bold rounded-xl hover:shadow-[0_0_30px_rgba(182,160,255,0.3)] transition-all" type="submit">
                Send Message
              </button>
            </form>
          ) : (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center bg-surface-container-highest/30 rounded-2xl border border-primary/20 animate-reveal">
              <div className="w-16 h-16 rounded-full bg-primary/20 text-primary flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-4xl">check_circle</span>
              </div>
              <h3 className="text-2xl font-headline font-bold mb-2">Transmission Received</h3>
              <p className="text-on-surface-variant mb-8">Thank you, Sinchana will get back to you soon.</p>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="text-sm font-bold text-primary hover:underline underline-offset-8"
              >
                Send another message
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
