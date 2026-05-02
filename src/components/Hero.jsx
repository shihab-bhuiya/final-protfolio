"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef(null);
  const headlineRef = useRef(null);
  const leftTextRef = useRef(null);
  const rightTextRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Headline Animation
      const chars = headlineRef.current.querySelectorAll(".char");
      gsap.from(chars, {
        y: 100,
        opacity: 0,
        rotateX: -90,
        stagger: 0.02,
        duration: 1,
        ease: "power4.out",
        delay: 0.5,
      });

      // Parallax Background Text
      gsap.to(leftTextRef.current, {
        yPercent: -20,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(rightTextRef.current, {
        yPercent: 20,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const splitText = (text) => {
    return text.split("").map((char, i) => (
      <span key={i} className="char inline-block">
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <main ref={containerRef} className="relative min-h-screen pt-20 flex flex-col items-center justify-center overflow-hidden">
      {/* Decorative Vertical Text */}
      <div ref={leftTextRef} className="absolute left-0 top-1/2 -translate-y-1/2 hidden xl:block pointer-events-none opacity-5">
        <span className="vertical-text text-[120px] font-black tracking-tighter uppercase font-headline-xl">SHIHAB BHUIYA</span>
      </div>
      <div ref={rightTextRef} className="absolute right-0 top-1/2 -translate-y-1/2 hidden xl:block pointer-events-none opacity-5">
        <span className="vertical-text text-[120px] font-black tracking-tighter uppercase font-headline-xl">ASPIRING ENGINEER</span>
      </div>

      <div className="relative w-full max-w-[1200px] px-8 pt-12 flex flex-col items-center">
        {/* Top Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8 relative"
        >
          <div className="bg-surface-container-highest/50 backdrop-blur-md border border-white/10 px-6 py-2 rounded-full text-sm font-medium text-white">
            Hi, I'm Shihab — welcome to my space.
          </div>
          <div className="absolute -right-2 -top-2 text-[#ffb400] text-2xl font-serif">"</div>
        </motion.div>

        {/* Main Headline */}
        <div className="text-center mb-4 z-10">
          <h1 ref={headlineRef} className="font-headline-xl text-[60px] md:text-[80px] leading-[0.95] text-white overflow-hidden">
            <span className="block">I'm <span className="text-[#ffb400]">{splitText("Shihab Bhuiya")}</span>,</span>
            <span className="block">{splitText("Aspiring Software Engineer")}</span>
          </h1>
        </div>

        {/* Central Visual Area */}
        <div className="relative w-full flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-0">
          {/* Left Quote Block */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:absolute lg:left-0 lg:top-1/2 lg:-translate-y-1/2 max-w-xs text-left z-20"
          >
            <span className="text-[#ffb400] text-4xl mb-4 block">“</span>
            <p className="text-on-surface-variant font-body-md mb-6 italic">
              I spend my days solving problems with code and building projects that actually do something. Currently juggling my HSC studies and my journey into software engineering.
            </p>
            <p className="text-white font-bold text-sm uppercase tracking-wider">
              Student & Problem Solver
            </p>
          </motion.div>

          {/* Portrait with Circle */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative z-10"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] md:w-[450px] md:h-[450px] bg-[#ffb400] rounded-full blur-2xl opacity-20"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] md:w-[450px] md:h-[450px] bg-[#ffb400] rounded-full"></div>
            <img 
              alt="Shihab Bhuiya portrait" 
              className="relative w-[380px] md:w-[500px] grayscale filter contrast-125 hover:grayscale-0 transition-all duration-700" 
              src="https://lh3.googleusercontent.com/aida/ADBb0ugxc9w8SO4W46cGUyPKroW0_lSWnwQ6Sf6YL2KbRqwp1tlczSGCri6KsPMqEF6Qr31Jzg6IH17ej5Jfs1AoRi2DwiZ_yrh0eRdC1hoKE2c0Web1C95kyrJNPSKS5AhEE8N6TFculc7UB-PBtu1m4AjOdTRhX7k-YCb6rIMNOOFcloJ99HP0HMPCGeemHz8Fu1JlD61mft0_vR8ikQ1xSoUt4IDcQhamNRGuqfCwNPC3TUo-_TgG7UzDyrGME-DzIKK3AqYvHYPfQuU"
            />
          </motion.div>

          {/* Right CTA Block */}
          <div className="lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 flex flex-col gap-4 z-20">
            <motion.a 
              href="#expertise"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255,180,0,0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#ffb400] text-[#422c00] px-10 py-4 rounded-2xl font-bold text-lg whitespace-nowrap text-center cursor-pointer"
            >
              My Story
            </motion.a>
            <motion.a 
              href="#expertise"
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,180,0,0.1)" }}
              whileTap={{ scale: 0.95 }}
              className="border border-[#ffb400] text-[#ffb400] px-10 py-4 rounded-2xl font-bold text-lg whitespace-nowrap text-center cursor-pointer"
            >
              View Skills
            </motion.a>
          </div>
        </div>

        {/* Bottom Navigation Pill Container */}
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full max-w-4xl mt-12 bg-surface-container-low/80 backdrop-blur-xl border border-white/5 p-6 rounded-[2rem] shadow-2xl"
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1 flex items-center px-4 w-full border-b md:border-b-0 md:border-r border-white/10 pb-4 md:pb-0">
              <input className="bg-transparent border-none focus:ring-0 text-white placeholder-neutral-500 w-full font-body-md" placeholder="Try about, skills, or projects..." type="text"/>
              <button className="bg-[#ffb400] p-2 rounded-full text-black">
                <span className="material-symbols-outlined">arrow_upward</span>
              </button>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { label: 'About Me', icon: 'person' },
                { label: 'Skills', icon: 'settings' },
                { label: 'Projects', icon: 'inventory_2' },
                { label: 'Learning', icon: 'school' },
                { label: 'Contact', icon: 'mail' }
              ].map((item, idx) => (
                <motion.button 
                  key={idx} 
                  whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.1)" }}
                  className="flex items-center gap-2 px-6 py-2.5 bg-white/5 rounded-full transition-all text-neutral-300"
                >
                  <span className="material-symbols-outlined text-[#ffb400] text-[20px]">{item.icon}</span>
                  <span className="text-sm font-label-md">{item.label}</span>
                </motion.button>
              ))}
            </div>
          </div>
          <div className="mt-4 text-center">
            <p className="text-[10px] text-neutral-600 uppercase tracking-widest">
              <span className="material-symbols-outlined text-[12px] align-middle mr-1">chat</span>
              You can ask me about : age · hsc · dsa · phitron · programming hero · goals
            </p>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
