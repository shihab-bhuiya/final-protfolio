"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

export default function Expertise() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = containerRef.current.querySelectorAll(".skill-card");
      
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
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const skills = {
    frontend: [
      { name: "React", level: 85 },
      { name: "Next.js", level: 80 },
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 75 },
      { name: "HTML/CSS", level: 95 },
      { name: "Tailwind CSS", level: 85 }
    ],
    backend: [
      { name: "Node.js", level: 75 },
      { name: "Express.js", level: 70 },
      { name: "MongoDB", level: 80 },
      { name: "PostgreSQL", level: 65 },
      { name: "REST APIs", level: 85 },
      { name: "GraphQL", level: 60 }
    ],
    programming: [
      { name: "C++", level: 90 },
      { name: "C", level: 85 },
      { name: "Python", level: 70 },
      { name: "Java", level: 65 },
      { name: "Data Structures", level: 88 },
      { name: "Algorithms", level: 85 }
    ]
  };

  return (
    <section id="skills" ref={containerRef} className="py-20 md:py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-headline-lg text-headline-lg text-white mb-4">Skills & Expertise</h2>
          <p className="text-on-surface-variant font-body-md max-w-2xl mx-auto">
            A comprehensive overview of my technical skills across different domains
          </p>
          <div className="w-24 h-1 bg-[#ffb400] mx-auto mt-4"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Frontend */}
          <motion.div 
            className="skill-card bg-surface-container-high rounded-2xl p-8 border border-white/5"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-[#ffb400] text-3xl">web</span>
              <h3 className="font-headline-md text-xl text-white">Frontend</h3>
            </div>
            <div className="space-y-4">
              {skills.frontend.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-on-surface-variant">{skill.name}</span>
                    <span className="text-[#ffb400] font-medium">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-surface-container-low rounded-full h-2">
                    <motion.div 
                      className="bg-[#ffb400] h-2 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    ></motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Backend */}
          <motion.div 
            className="skill-card bg-surface-container-high rounded-2xl p-8 border border-white/5"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-[#ffb400] text-3xl">dns</span>
              <h3 className="font-headline-md text-xl text-white">Backend</h3>
            </div>
            <div className="space-y-4">
              {skills.backend.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-on-surface-variant">{skill.name}</span>
                    <span className="text-[#ffb400] font-medium">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-surface-container-low rounded-full h-2">
                    <motion.div 
                      className="bg-[#ffb400] h-2 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    ></motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Programming */}
          <motion.div 
            className="skill-card bg-surface-container-high rounded-2xl p-8 border border-white/5"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-[#ffb400] text-3xl">terminal</span>
              <h3 className="font-headline-md text-xl text-white">Programming</h3>
            </div>
            <div className="space-y-4">
              {skills.programming.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-on-surface-variant">{skill.name}</span>
                    <span className="text-[#ffb400] font-medium">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-surface-container-low rounded-full h-2">
                    <motion.div 
                      className="bg-[#ffb400] h-2 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    ></motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
