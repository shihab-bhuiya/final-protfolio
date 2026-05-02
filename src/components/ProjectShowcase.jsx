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
            <h2 className="font-headline-lg text-headline-lg text-white">What I've Been Building</h2>
            <p className="text-on-surface-variant font-body-md mt-4">Projects I've built while learning. They might be simple, but I've put a lot of thought into the logic behind them.</p>
          </div>
          <a className="text-[#ffb400] font-bold flex items-center gap-2 hover:underline" href="https://github.com/shihabbhuiya">
            Explore My GitHub <span className="material-symbols-outlined">code_off</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Project 1 */}
          <div className="project-card group bg-surface-container-high p-6 rounded-2xl border border-white/5">
            <div className="rounded-xl overflow-hidden aspect-video mb-6 relative bg-neutral-900 flex items-center justify-center">
              <span className="material-symbols-outlined text-6xl text-neutral-800">menu_book</span>
            </div>
            <h3 className="text-white font-headline-md text-xl mb-2">Book Borrowing Platform</h3>
            <p className="text-neutral-500 text-sm mb-4">A console-based application focused on data flow and user logic. It was my first real dive into managing state and user input.</p>
            <div className="flex gap-2">
              <span className="text-[10px] px-2 py-1 bg-white/5 rounded border border-white/10 uppercase tracking-tighter">C++</span>
              <span className="text-[10px] px-2 py-1 bg-white/5 rounded border border-white/10 uppercase tracking-tighter">Logic</span>
            </div>
          </div>

          {/* Project 2 */}
          <div className="project-card group bg-surface-container-high p-6 rounded-2xl border border-white/5">
            <div className="rounded-xl overflow-hidden aspect-video mb-6 relative bg-neutral-900 flex items-center justify-center">
              <span className="material-symbols-outlined text-6xl text-neutral-800">person_add</span>
            </div>
            <h3 className="text-white font-headline-md text-xl mb-2">Personal Portfolio</h3>
            <p className="text-neutral-500 text-sm mb-4">The site you're looking at right now. Built with Next.js and GSAP to show that even as a student, I can create something premium.</p>
            <div className="flex gap-2">
              <span className="text-[10px] px-2 py-1 bg-white/5 rounded border border-white/10 uppercase tracking-tighter">Next.js</span>
              <span className="text-[10px] px-2 py-1 bg-white/5 rounded border border-white/10 uppercase tracking-tighter">GSAP</span>
            </div>
          </div>

          {/* Project 3 */}
          <div className="project-card group bg-surface-container-high p-6 rounded-2xl border border-white/5">
            <div className="rounded-xl overflow-hidden aspect-video mb-6 relative bg-neutral-900 flex items-center justify-center">
              <span className="material-symbols-outlined text-6xl text-neutral-800">monitoring</span>
            </div>
            <h3 className="text-white font-headline-md text-xl mb-2">Problem Solving Tracker</h3>
            <p className="text-neutral-500 text-sm mb-4">A way for me to keep track of the problems I solve. It helps me stay consistent as I tackle new challenges on Codeforces.</p>
            <div className="flex gap-2">
              <span className="text-[10px] px-2 py-1 bg-white/5 rounded border border-white/10 uppercase tracking-tighter">DSA</span>
              <span className="text-[10px] px-2 py-1 bg-white/5 rounded border border-white/10 uppercase tracking-tighter">Consistency</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
