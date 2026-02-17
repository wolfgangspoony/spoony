import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { Link } from "wouter";

// Reuse assets
import chromeLiquid from "@/assets/images/ethereal-chrome.png";
import bugGlitch from "@/assets/images/bug-glitch.png";

export default function HomeV6() {
  const { scrollYProgress } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  
  // Subtle parallax
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const marqueeX = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);

  useEffect(() => {
    const updateMouse = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMouse);
    return () => window.removeEventListener("mousemove", updateMouse);
  }, []);

  const works = [
    { id: "01", title: "NIGHTMARES", type: "Visuals", date: "FEB 26" },
    { id: "02", title: "WARFARE", type: "Audio", date: "MAR 26" },
    { id: "03", title: "GARDENING", type: "Interactive", date: "APR 26" },
    { id: "04", title: "STUDY_09", type: "Research", date: "MAY 26" },
  ];

  return (
    <motion.div 
      className="min-h-screen bg-[#111] text-[#eee] font-mono selection:bg-[#ff00ff] selection:text-white overflow-x-hidden relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      
      {/* TEXTURE: The "Worn" Feel - Subtle static noise, no scanlines */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03]" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
      />

      {/* 1. HEADER: MARQUEE (Restored from V2 but grittier) */}
      <div className="fixed top-0 left-0 w-full bg-[#0a0a0a] text-[#444] z-40 border-b border-[#222] py-2 overflow-hidden">
        <motion.div style={{ x: marqueeX }} className="whitespace-nowrap flex gap-12 font-bold tracking-widest text-xs uppercase">
          {Array(10).fill("WELCOME TO THE VOID // SPOONY SYSTEMS // EST. 2026 // ").map((text, i) => (
            <span key={i} className="hover:text-[#ff00ff] transition-colors duration-300 cursor-crosshair">{text}</span>
          ))}
        </motion.div>
      </div>

      {/* 2. HERO: "THE STAIN" */}
      <header className="min-h-[80vh] flex flex-col justify-center items-center relative px-6">
         
         {/* The Logo - Massive, obscure, layered */}
         <div className="relative z-10 mix-blend-difference">
            <h1 className="text-[18vw] leading-[0.7] font-goth tracking-tighter text-[#e0e0e0] select-none blur-[1px] hover:blur-0 transition-all duration-500">
              SPOONY
            </h1>
            {/* "Ghost" text offset */}
            <div className="absolute top-0 left-1 text-[18vw] leading-[0.7] font-goth tracking-tighter text-[#ff00ff] opacity-50 mix-blend-overlay pointer-events-none blur-[2px]">
              SPOONY
            </div>
         </div>

         {/* The Graphic - Instead of liquid chrome, it's now a dark, burnt "stain" */}
         <motion.div 
            style={{ y: y1 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] opacity-80 mix-blend-exclusion pointer-events-none"
         >
            <img 
              src={chromeLiquid} 
              className="w-full h-full object-contain filter invert contrast-150 brightness-50 sepia-[.5] hue-rotate-[-50deg]" 
            />
         </motion.div>

         {/* Nav - Simple text, bottom aligned */}
         <nav className="absolute bottom-12 w-full flex justify-between px-8 md:px-16 font-tech text-xs uppercase tracking-[0.2em] text-[#666] z-20">
            <div className="flex flex-col text-left gap-1">
               <span className="text-[#eee]">[ ONLINE ]</span>
            </div>
            <div className="flex gap-8">
               <a href="#projects" className="hover:text-[#00ff00] transition-colors">PROJECTS</a>
               <a href="#about" className="hover:text-[#00ff00] transition-colors">ABOUT</a>
            </div>
         </nav>
      </header>

      {/* 3. THE FEED: "THE STASH" (Grid from V2, Vibe from Post Malone/Grunge) */}
      <section id="projects" className="px-4 md:px-12 py-32 bg-[#0a0a0a] min-h-screen relative border-t border-[#222]">
         
         <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#222] border border-[#222]">
            {works.map((work, i) => (
              <div key={i} className="bg-[#111] p-8 group hover:bg-[#080808] transition-colors relative min-h-[500px] flex flex-col justify-between">
                 
                 {/* Visual Area */}
                 <div className="relative w-full aspect-square mb-8 overflow-hidden bg-[#050505]">
                    {/* The Image - Heavily processed by default */}
                    <img 
                      src={bugGlitch} 
                      className="w-full h-full object-cover opacity-60 grayscale contrast-125 group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 ease-out" 
                    />
                    
                    {/* "Burn" Overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#ff00ff]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay" />
                    
                    {/* Date Stamp */}
                    <div className="absolute top-4 right-4 bg-black text-white text-[10px] font-tech px-2 py-1 border border-white/20">
                      {work.date}
                    </div>
                 </div>

                 {/* Text Info */}
                 <div className="relative z-10 flex justify-between items-end border-t border-[#222] pt-4 group-hover:border-[#ff00ff] transition-colors">
                    <div>
                       <h3 className="text-4xl font-goth uppercase group-hover:text-[#ff00ff] transition-colors duration-300">{work.title}</h3>
                       <p className="text-xs font-tech text-[#555] mt-1 group-hover:text-[#999]">{work.type}</p>
                    </div>
                    
                    {/* Arrow Icon */}
                    <div className="text-2xl group-hover:-rotate-45 transition-transform duration-300 text-[#333] group-hover:text-white">
                      →
                    </div>
                 </div>

              </div>
            ))}
         </div>
      </section>

      {/* 4. MANIFESTO: NO TITLES, JUST VOICE */}
      <section id="about" className="py-40 px-6 bg-[#111] text-center relative overflow-hidden">
         <div className="max-w-3xl mx-auto relative z-10">
            {/* A raw, unstyled paragraph. No "High Fashion" headers. Just the voice. */}
            <p className="font-mono text-sm md:text-base leading-relaxed text-[#888] selection:bg-[#00ff00] selection:text-black">
              <span className="text-white">I translate the noise.</span> That's it. <br/><br/>
              Everything here is scavenged, broken, or built from the static between stations. 
              I take the raw input—the ugly, the loud, the glitch—and I frame it. 
              <br/><br/>
              This isn't a portfolio. It's a collection of accidents that looked good.
            </p>

            <div className="mt-16 w-16 h-1 bg-[#333] mx-auto" />
         </div>
      </section>

      {/* FOOTER: MINIMAL */}
      <footer className="py-24 px-8 bg-[#050505] border-t border-[#222] flex justify-between items-end">
         <div className="font-goth text-[10vw] leading-none text-[#1a1a1a] select-none hover:text-[#222] transition-colors">
            SPOONY
         </div>
         <div className="flex gap-6 font-tech text-xs text-[#444]">
            <a href="#" className="hover:text-[#ff00ff]">[ IG ]</a>
            <a href="#" className="hover:text-[#ff00ff]">[ TW ]</a>
            <a href="#" className="hover:text-[#ff00ff]">[ MAIL ]</a>
         </div>
      </footer>

      {/* CUSTOM CURSOR: SIMPLE DOT (No crosshairs, no gimmicks) */}
      <motion.div 
        className="fixed top-0 left-0 w-3 h-3 bg-[#ff00ff] rounded-full pointer-events-none z-[100] mix-blend-difference"
        animate={{ 
          x: mousePosition.x - 6, 
          y: mousePosition.y - 6,
          scale: isHovering ? 2 : 1
        }}
        transition={{ duration: 0.1 }}
      />

    </motion.div>
  );
}
