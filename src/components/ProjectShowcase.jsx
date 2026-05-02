"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectShowcase() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const projects = sectionRef.current.querySelectorAll(".project-card");
    
    gsap.from(projects, {
      y: 100,
      opacity: 0,
      stagger: 0.2,
      duration: 1,
      ease: "power4.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
      }
    });
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="bg-surface-container-low py-20 md:py-24 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-white">Featured Projects</h2>
            <p className="text-on-surface-variant font-body-md mt-4">Projects I've built while learning. They might be simple, but I've put a lot of thought into the logic behind them.</p>
          </div>
          <a className="text-[#ffb400] font-bold flex items-center gap-2 hover:underline" href="https://github.com/shihabbhuiya">
            Explore My GitHub <span className="material-symbols-outlined">code_off</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Project 1 - Dragon News Portal */}
          <div className="project-card group bg-surface-container-high p-6 rounded-2xl border border-white/5 hover:border-[#ffb400]/30 transition-colors">
            <div className="rounded-xl overflow-hidden aspect-video mb-6 relative bg-neutral-900 flex items-center justify-center">
              <span className="material-symbols-outlined text-6xl text-neutral-800">newspaper</span>
            </div>
            <h3 className="text-white font-headline-md text-xl mb-2">Dragon News Portal</h3>
            <p className="text-neutral-500 text-sm mb-4">A comprehensive news portal built with React, featuring real-time news updates, category filtering, and responsive design.</p>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-[10px] px-2 py-1 bg-white/5 rounded border border-white/10 uppercase tracking-tighter">React</span>
              <span className="text-[10px] px-2 py-1 bg-white/5 rounded border border-white/10 uppercase tracking-tighter">Firebase</span>
              <span className="text-[10px] px-2 py-1 bg-white/5 rounded border border-white/10 uppercase tracking-tighter">Tailwind</span>
            </div>
            <div className="flex gap-3">
              <a href="#" className="text-[#ffb400] text-sm font-medium hover:underline flex items-center gap-1">
                Live Demo <span className="material-symbols-outlined text-sm">open_in_new</span>
              </a>
              <a href="#" className="text-neutral-400 text-sm font-medium hover:text-white flex items-center gap-1">
                GitHub <span className="material-symbols-outlined text-sm">code</span>
              </a>
            </div>
          </div>

          {/* Project 2 - Book Vibe */}
          <div className="project-card group bg-surface-container-high p-6 rounded-2xl border border-white/5 hover:border-[#ffb400]/30 transition-colors">
            <div className="rounded-xl overflow-hidden aspect-video mb-6 relative bg-neutral-900 flex items-center justify-center">
              <span className="material-symbols-outlined text-6xl text-neutral-800">menu_book</span>
            </div>
            <h3 className="text-white font-headline-md text-xl mb-2">Book Vibe</h3>
            <p className="text-neutral-500 text-sm mb-4">A book review and recommendation platform where users can explore books, write reviews, and discover new reads.</p>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-[10px] px-2 py-1 bg-white/5 rounded border border-white/10 uppercase tracking-tighter">React</span>
              <span className="text-[10px] px-2 py-1 bg-white/5 rounded border border-white/10 uppercase tracking-tighter">Node.js</span>
              <span className="text-[10px] px-2 py-1 bg-white/5 rounded border border-white/10 uppercase tracking-tighter">MongoDB</span>
            </div>
            <div className="flex gap-3">
              <a href="#" className="text-[#ffb400] text-sm font-medium hover:underline flex items-center gap-1">
                Live Demo <span className="material-symbols-outlined text-sm">open_in_new</span>
              </a>
              <a href="#" className="text-neutral-400 text-sm font-medium hover:text-white flex items-center gap-1">
                GitHub <span className="material-symbols-outlined text-sm">code</span>
              </a>
            </div>
          </div>

          {/* Project 3 - Cricket Tournament Auction System */}
          <div className="project-card group bg-surface-container-high p-6 rounded-2xl border border-white/5 hover:border-[#ffb400]/30 transition-colors">
            <div className="rounded-xl overflow-hidden aspect-video mb-6 relative bg-neutral-900 flex items-center justify-center">
              <span className="material-symbols-outlined text-6xl text-neutral-800">sports_cricket</span>
            </div>
            <h3 className="text-white font-headline-md text-xl mb-2">Cricket Tournament Auction System</h3>
            <p className="text-neutral-500 text-sm mb-4">A comprehensive auction system for cricket tournaments with real-time bidding, player management, and team formation features.</p>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-[10px] px-2 py-1 bg-white/5 rounded border border-white/10 uppercase tracking-tighter">MERN Stack</span>
              <span className="text-[10px] px-2 py-1 bg-white/5 rounded border border-white/10 uppercase tracking-tighter">Socket.io</span>
              <span className="text-[10px] px-2 py-1 bg-white/5 rounded border border-white/10 uppercase tracking-tighter">Real-time</span>
            </div>
            <div className="flex gap-3">
              <a href="#" className="text-[#ffb400] text-sm font-medium hover:underline flex items-center gap-1">
                Live Demo <span className="material-symbols-outlined text-sm">open_in_new</span>
              </a>
              <a href="#" className="text-neutral-400 text-sm font-medium hover:text-white flex items-center gap-1">
                GitHub <span className="material-symbols-outlined text-sm">code</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
