import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { Link } from "wouter";

// Reuse assets
import chromeLiquid from "@/assets/images/ethereal-chrome.png";
import bugGlitch from "@/assets/images/bug-glitch.png";

export default function HomeV4() {
  const { scrollYProgress } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  // Parallax / Chaos variables
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.2, 1]);
  const marqueeX = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);

  useEffect(() => {
    const updateMouse = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMouse);
    return () => window.removeEventListener("mousemove", updateMouse);
  }, []);

  const works = [
    { id: "01", title: "BEAUTIFUL NIGHTMARES", type: "Visuals", price: "NFS" },
    { id: "02", title: "SONIC WARFARE", type: "Audio", price: "LISTEN" },
    { id: "03", title: "VOID GARDENING", type: "Interactive", price: "ENTER" },
    { id: "04", title: "GLITCH STUDY_09", type: "Research", price: "READ" },
    { id: "05", title: "RAW DATA", type: "Archive", price: "VIEW" },
    { id: "06", title: "SYSTEM DECAY", type: "Log", price: "OPEN" },
  ];

  return (
    <motion.div 
      className="min-h-screen bg-[#050505] text-[#e0e0e0] font-mono selection:bg-[#ff00ff] selection:text-black overflow-x-hidden relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      
      {/* GLOBAL NOISE & SCANLINES */}
      <div className="fixed inset-0 pointer-events-none z-50 mix-blend-overlay opacity-[0.15]" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
      />
      <div className="fixed inset-0 pointer-events-none z-50 mix-blend-color-dodge opacity-[0.05]"
           style={{ background: "repeating-linear-gradient(0deg, transparent, transparent 1px, #fff 1px, transparent 2px)" }}
      />

      {/* 1. HEADER: AGGRESSIVE MARQUEE STACK */}
      <header className="relative z-10 pt-24 pb-12 overflow-hidden border-b border-[#333]">
        <div className="absolute top-0 left-0 w-full bg-[#00ff00] h-8 z-20 flex items-center overflow-hidden border-b border-black">
           <motion.div style={{ x: marqueeX }} className="whitespace-nowrap font-bold text-black text-xs tracking-widest uppercase">
             {Array(10).fill("WARNING: CONTENT MAY BE UNSTABLE // SYSTEM OVERLOAD // SPOONY_V4.0 // ").join("")}
           </motion.div>
        </div>

        <div className="px-4 md:px-8 flex flex-col md:flex-row justify-between items-end gap-8 relative z-10 mix-blend-difference">
           <div>
             <h1 className="text-[12vw] leading-[0.8] font-goth tracking-tighter hover:text-transparent hover:stroke-text-white transition-all duration-300 select-none cursor-default">
               SPOONY
             </h1>
             <p className="font-tech text-sm md:text-xl text-[#ff00ff] uppercase tracking-[0.2em] mt-2">
               The Beautiful Nightmare
             </p>
           </div>
           
           <div className="flex flex-col text-right font-tech text-xs gap-1 opacity-70">
              <span>LOC: THE_VOID</span>
              <span>LAT: UNKNOWN</span>
              <span>STATUS: CORRUPTED</span>
           </div>
        </div>

        {/* Floating Abstract Element */}
        <motion.div style={{ y: y1, rotate }} className="absolute -top-20 -right-20 w-[50vw] h-[50vw] opacity-30 mix-blend-exclusion pointer-events-none">
           <img src={chromeLiquid} className="w-full h-full object-contain filter invert contrast-150" />
        </motion.div>
      </header>

      {/* 2. THE BROKEN GRID */}
      <section className="relative z-20 px-4 md:px-8 py-24 bg-[#0a0a0a]">
         
         <div className="flex justify-between items-baseline mb-16 border-b border-white/20 pb-4">
            <h2 className="text-4xl md:text-6xl font-goth">ARTIFACTS</h2>
            <span className="font-tech text-[#00ff00] animate-pulse">[ DATABASE_ACCESS_GRANTED ]</span>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {works.map((work, i) => (
              <motion.div 
                key={i}
                className="group relative border border-[#222] bg-black p-4 hover:border-[#ff00ff] transition-colors duration-300"
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                whileHover={{ scale: 0.98 }}
              >
                 {/* Image Area with "Glitch" Reveal */}
                 <div className="aspect-square bg-[#111] overflow-hidden relative mb-4">
                    <img 
                      src={bugGlitch} 
                      className={`w-full h-full object-cover transition-all duration-100 ${hoveredIndex === i ? 'opacity-100 scale-110 filter hue-rotate-90 contrast-125' : 'opacity-50 grayscale'}`} 
                    />
                    
                    {/* Overlay Text Texture */}
                    <div className="absolute inset-0 p-2 font-tech text-[10px] text-[#00ff00] opacity-20 break-words overflow-hidden pointer-events-none leading-none">
                      {Array(500).fill(Math.random() > 0.5 ? "0" : "1").join("")}
                    </div>

                    {/* Hover Overlay */}
                    <div className={`absolute inset-0 bg-[#ff00ff]/20 mix-blend-overlay transition-opacity duration-100 ${hoveredIndex === i ? 'opacity-100' : 'opacity-0'}`} />
                 </div>

                 {/* Text Content */}
                 <div className="flex justify-between items-start font-mono uppercase">
                    <div>
                       <h3 className="text-xl md:text-2xl font-bold leading-none group-hover:text-[#00ff00] transition-colors">{work.title}</h3>
                       <p className="text-xs text-neutral-500 mt-1 group-hover:text-white">{work.type}</p>
                    </div>
                    <button className="border border-white/20 px-3 py-1 text-xs hover:bg-[#ff00ff] hover:text-black hover:border-[#ff00ff] transition-all">
                       {work.price}
                    </button>
                 </div>
              </motion.div>
            ))}
         </div>
      </section>

      {/* 3. THE MANIFESTO: SCROLLING WALL */}
      <section className="py-32 bg-[#ff00ff] text-black overflow-hidden relative">
         <motion.div 
           className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none"
           style={{ background: `url(${bugGlitch}) repeat`, backgroundSize: '200px' }}
         />
         
         <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
            <h3 className="font-tech text-sm border-b border-black inline-block mb-8 pb-1">INTERNAL_MONOLOGUE.TXT</h3>
            <p className="font-goth text-4xl md:text-7xl leading-[0.9] uppercase tracking-tight mix-blend-multiply">
              I am the static between stations. <br/>
              <span className="text-white mix-blend-difference">Not polished. Not perfect.</span> <br/>
              Just raw input.
            </p>
            <div className="mt-12 flex justify-center gap-4">
               {["NOISE", "CHAOS", "SIGNAL", "DECAY"].map((word) => (
                 <span key={word} className="font-tech text-xs bg-black text-[#ff00ff] px-2 py-1 rotate-[-5deg] hover:rotate-0 transition-transform cursor-crosshair">
                   {word}
                 </span>
               ))}
            </div>
         </div>
      </section>

      {/* 4. FOOTER: BRUTALIST */}
      <footer className="bg-black py-24 px-8 border-t border-[#333] relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00ff00] via-[#ff00ff] to-[#00ff00] animate-pulse" />
         
         <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-7xl mx-auto">
            <div>
               <h2 className="text-[15vw] font-goth leading-none text-[#1a1a1a] select-none hover:text-[#222] transition-colors">
                  END
               </h2>
            </div>
            <div className="flex flex-col justify-end items-start md:items-end font-tech text-sm gap-4 text-neutral-400">
               <a href="#" className="hover:text-[#00ff00] hover:underline decoration-wavy decoration-[#ff00ff]">[ INSTAGRAM ]</a>
               <a href="#" className="hover:text-[#00ff00] hover:underline decoration-wavy decoration-[#ff00ff]">[ TWITTER ]</a>
               <a href="#" className="hover:text-[#00ff00] hover:underline decoration-wavy decoration-[#ff00ff]">[ EMAIL ]</a>
               <span className="mt-8 opacity-50">© 2026 SPOONY SYSTEMS INC.</span>
            </div>
         </div>
      </footer>

      {/* CUSTOM CURSOR: CROSSHAIR */}
      <motion.div 
        className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[100] mix-blend-difference flex items-center justify-center"
        animate={{ x: mousePosition.x - 16, y: mousePosition.y - 16 }}
      >
         <div className="w-full h-[1px] bg-[#00ff00] absolute" />
         <div className="h-full w-[1px] bg-[#00ff00] absolute" />
      </motion.div>

    </motion.div>
  );
}
