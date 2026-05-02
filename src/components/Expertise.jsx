"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Expertise() {
  const containerRef = useRef(null);

  useEffect(() => {
    const cards = containerRef.current.querySelectorAll(".expertise-card");
    
    gsap.from(cards, {
      y: 50,
      opacity: 0,
      stagger: 0.15,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
      }
    });
  }, []);

  return (
    <section id="expertise" ref={containerRef} className="max-w-[1200px] mx-auto px-8 py-20 md:py-24">
      <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-auto md:h-[600px]">
        {/* Large Focus Card - Learning Journey */}
        <div className="expertise-card md:col-span-2 md:row-span-2 bg-surface-container-high rounded-xl p-10 border border-white/5 flex flex-col justify-between group overflow-hidden relative">
          <div className="z-10">
            <span className="text-[#ffb400] font-label-md uppercase mb-4 block">How I'm Growing</span>
            <h2 className="font-headline-lg text-headline-lg text-white mb-6 leading-tight">My Journey into Engineering</h2>
            <p className="text-on-surface-variant max-w-sm font-body-md mb-6">
              I'm a student preparing for my HSC in 2026. When I'm not studying for exams, you'll find me deep in C++ logic or tweaking a React component. I love the challenge of turning complex problems into simple, working code.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#ffb400]">school</span>
                <span className="text-sm">HSC Examinee 2026</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#ffb400]">military_tech</span>
                <span className="text-sm">Phitron (DSA) & Programming Hero (Web)</span>
              </div>
            </div>
          </div>
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#ffb400]/5 rounded-full blur-3xl group-hover:bg-[#ffb400]/10 transition-colors"></div>
        </div>

        {/* Programming Languages */}
        <div className="expertise-card md:col-span-2 bg-surface-container-high rounded-xl p-8 border border-white/5 flex items-center justify-between group">
          <div>
            <span className="text-[#ffb400] text-xs font-bold uppercase tracking-widest mb-2 block">Languages</span>
            <h3 className="font-headline-md text-2xl text-white mb-2">C / C++ / JavaScript</h3>
            <p className="text-neutral-500 font-label-md">I started with C to understand the fundamentals, and now I'm exploring C++ for DSA and JavaScript for the web.</p>
          </div>
          <span className="material-symbols-outlined text-[#ffb400] text-5xl opacity-30 group-hover:opacity-100 transition-opacity">terminal</span>
        </div>

        {/* Core Concepts */}
        <div className="expertise-card md:col-span-1 bg-surface-container-high rounded-xl p-8 border border-white/5 group flex flex-col justify-center items-center text-center">
          <span className="material-symbols-outlined text-[#ffb400] text-4xl mb-4">psychology</span>
          <p className="text-white font-label-md uppercase font-bold mb-1">DSA & Logic</p>
          <p className="text-xs text-neutral-500">Problem Solving Enthusiast</p>
        </div>

        {/* Web Stack */}
        <div className="expertise-card md:col-span-1 bg-surface-container-high rounded-xl p-8 border border-white/5 group flex flex-col justify-center items-center text-center overflow-hidden relative">
          <span className="material-symbols-outlined text-[#ffb400] text-4xl mb-4">language</span>
          <p className="text-white font-label-md uppercase font-bold mb-1">Modern Web</p>
          <p className="text-xs text-neutral-500">React & Next.js</p>
        </div>
      </div>
    </section>
  );
}
