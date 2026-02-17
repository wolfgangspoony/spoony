import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Link } from "wouter";

// Reuse assets
import chromeLiquid from "@/assets/images/ethereal-chrome.png";
import bugGlitch from "@/assets/images/bug-glitch.png";

export default function HomeV3() {
  const { scrollYProgress } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Parallax effects
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 5]);

  useEffect(() => {
    const updateMouse = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMouse);
    return () => window.removeEventListener("mousemove", updateMouse);
  }, []);

  return (
    <motion.div 
      ref={containerRef}
      className="min-h-screen bg-[#050505] text-[#dcdcdc] font-goth selection:bg-[#ff00ff] selection:text-black overflow-x-hidden relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      
      {/* GLOBAL TEXTURE OVERLAY: The "Worn T-Shirt" Feel */}
      {/* SVG Noise Filter */}
      <div className="fixed inset-0 pointer-events-none z-50 mix-blend-overlay opacity-30" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
      />
      
      {/* CSS Pattern to replace external felt texture */}
      <div className="fixed inset-0 pointer-events-none z-50 mix-blend-soft-light opacity-10"
           style={{ 
             backgroundImage: `radial-gradient(#333 1px, transparent 1px)`,
             backgroundSize: '4px 4px'
           }} 
      />

      {/* 1. HERO: The "Vintage Metal Tee" Header */}
      <header className="min-h-[90vh] flex flex-col justify-center items-center relative px-4 text-center">
         
         {/* Distressed "Chain" Border */}
         <div className="absolute inset-4 border-2 border-[#333] border-dashed opacity-50 pointer-events-none" />
         
         <motion.div style={{ y: y1 }} className="relative z-10 mix-blend-exclusion">
            <h1 className="text-[15vw] leading-[0.8] tracking-tighter text-[#e0e0e0] opacity-90 filter blur-[1px] contrast-150 select-none">
              SPOONY
            </h1>
            <p className="font-tech text-sm md:text-xl tracking-[0.5em] text-[#ff00ff] mt-4 uppercase opacity-80">
              High Fashion Survivalism
            </p>
         </motion.div>

         {/* The "Stain" - Abstract graphic behind */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] opacity-40 mix-blend-difference pointer-events-none">
            <img src={chromeLiquid} className="w-full h-full object-contain invert sepia contrast-200" />
         </div>

         {/* Navigation: Aggressive, large, bottom-aligned */}
         <nav className="absolute bottom-12 w-full flex flex-col md:flex-row justify-between px-8 md:px-16 font-tech text-xs md:text-sm uppercase tracking-widest mix-blend-difference z-20 gap-4 md:gap-0">
            <div className="flex flex-col text-left gap-1">
               <span className="text-[#ff00ff]">[ STATUS ]</span>
               <span>ONLINE // {new Date().getFullYear()}</span>
            </div>
            <div className="flex gap-8 justify-center md:justify-end">
               <a href="#projects" className="hover:line-through decoration-[#ff00ff] hover:text-white transition-all">PROJECTS</a>
               <a href="#about" className="hover:line-through decoration-[#ff00ff] hover:text-white transition-all">MANIFESTO</a>
            </div>
         </nav>
      </header>

      {/* 2. THE FEED: "Offset" energy - Heavy, grid-breaking */}
      <section id="projects" className="py-32 px-4 md:px-12 relative z-10 bg-[#0a0a0a]">
         
         {/* Section Header: Worn Sticker Style */}
         <div className="mb-24 flex items-center gap-4">
            <div className="w-4 h-4 bg-[#ff00ff] rotate-45" />
            <h2 className="text-6xl md:text-8xl font-goth text-transparent stroke-text-white opacity-50">ARTIFACTS</h2>
         </div>

         <div className="space-y-32">
            
            {/* Item 01: The "Billie" Vibe - Moody, dark */}
            <div className="group relative w-full md:w-3/4 mx-auto border-t border-[#333] pt-4">
               <div className="flex justify-between items-baseline mb-4 mix-blend-difference">
                  <h3 className="text-4xl md:text-6xl font-goth group-hover:text-[#ff00ff] transition-colors duration-300">SONIC WARFARE</h3>
                  <span className="font-tech text-xs border border-white/20 px-2 py-1 rounded-full">VOL. 01</span>
               </div>
               
               <div className="relative aspect-video bg-[#111] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 ease-out border border-[#222]">
                  {/* Image Placeholder with Heavy Grain */}
                  <img src={bugGlitch} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-transform duration-700" />
                  {/* Dust overlay using CSS gradients */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-20 pointer-events-none" />
               </div>

               <p className="mt-4 font-tech text-sm text-neutral-500 max-w-md">
                  Audio experiments for the end of the world. Distorted kicks, ethereal pads, and the sound of a city breathing.
               </p>
            </div>

            {/* Item 02: The "Offset" Vibe - Aggressive, sharp */}
            <div className="group relative w-full md:w-3/4 mx-auto md:ml-0 border-t border-[#333] pt-4">
               <div className="flex justify-between items-baseline mb-4 mix-blend-difference">
                  <h3 className="text-4xl md:text-6xl font-goth group-hover:text-[#00ff00] transition-colors duration-300">DIGITAL ROT</h3>
                  <span className="font-tech text-xs border border-white/20 px-2 py-1 rounded-full">VOL. 02</span>
               </div>
               
               <div className="relative aspect-[2/1] bg-[#111] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 ease-out border border-[#222]">
                  <div className="absolute inset-0 flex items-center justify-center">
                     <div className="w-32 h-32 border-4 border-white/10 rounded-full animate-spin-slow" />
                  </div>
               </div>

               <p className="mt-4 font-tech text-sm text-neutral-500 max-w-md text-right ml-auto">
                  Visual degradation studies. Taking pristine data and forcing it through a meat grinder.
               </p>
            </div>

         </div>
      </section>

      {/* 3. MANIFESTO: The "Worn T-Shirt" Text */}
      <section id="about" className="py-40 px-6 bg-[#050505] relative overflow-hidden flex items-center justify-center text-center">
         <div className="max-w-4xl relative z-10">
            <p className="text-2xl md:text-4xl font-tech leading-relaxed uppercase tracking-wide mix-blend-difference text-neutral-300">
               "I am not interested in being pristine. <br/>
               <span className="text-[#ff00ff] font-goth text-5xl md:text-7xl block my-4 transform -rotate-1 hover:skew-x-12 transition-transform duration-500">I AM THE STATIC.</span>
               I want this space to feel like a worn-in shirt from a band that doesn't exist yet."
            </p>
         </div>
         {/* Background bleeding ink effect */}
         <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/10 to-transparent pointer-events-none blur-3xl" />
      </section>

      {/* FOOTER: Heavy Industrial */}
      <footer className="py-12 border-t-4 border-[#1a1a1a] bg-black text-[#333] font-goth text-9xl text-center select-none overflow-hidden">
         <motion.div style={{ x: useTransform(scrollYProgress, [0.8, 1], [0, -100]) }}>
            SPOONY SPOONY SPOONY
         </motion.div>
      </footer>

      {/* CUSTOM CURSOR: The "Target" */}
      <motion.div 
        className="fixed top-0 left-0 w-8 h-8 border-2 border-[#ff00ff] rounded-full pointer-events-none z-[100] mix-blend-difference hidden md:flex items-center justify-center"
        animate={{ x: mousePosition.x - 16, y: mousePosition.y - 16 }}
      >
         <div className="w-1 h-1 bg-[#ff00ff]" />
      </motion.div>

    </motion.div>
  );
}
