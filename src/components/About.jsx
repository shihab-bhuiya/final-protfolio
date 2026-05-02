"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const text = containerRef.current.querySelector(".about-text");
      gsap.from(text, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={containerRef} className="py-20 md:py-24 bg-surface-container-low">
      <div className="max-w-[1200px] mx-auto px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-headline-lg text-headline-lg text-white mb-4">About Me</h2>
          <div className="w-24 h-1 bg-[#ffb400] mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="about-text bg-surface-container-high rounded-2xl p-8 md:p-12 border border-white/5"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-on-surface-variant font-body-md text-lg leading-relaxed mb-6">
              My journey into software development began with the fundamentals of programming in C++, where I first learned to think algorithmically and solve problems systematically. The logical rigor of competitive programming on platforms like Codeforces sharpened my problem-solving skills and taught me the importance of efficient, clean code.
            </p>
            <p className="text-on-surface-variant font-body-md text-lg leading-relaxed mb-6">
              As I progressed, I discovered the creative side of development through web technologies. Starting with HTML, CSS, and JavaScript, I built my first interactive websites. The transition to modern frameworks like React and Next.js opened up new possibilities for creating dynamic, user-centric applications.
            </p>
            <p className="text-on-surface-variant font-body-md text-lg leading-relaxed">
              Today, as a full-stack developer, I combine my backend knowledge with frontend expertise to build complete, scalable solutions. I'm passionate about writing maintainable code, optimizing performance, and creating intuitive user experiences that make a real difference.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}