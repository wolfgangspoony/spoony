import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { Link } from "wouter";

// Reuse assets
import chromeLiquid from "@/assets/images/ethereal-chrome.png";

export default function HomeV2() {
  const { scrollYProgress } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Parallax / distortion effects
  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [1, 1, 0, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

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
      className="min-h-screen bg-[#050505] text-[#e0e0e0] font-mono selection:bg-[#ff00ff] selection:text-white overflow-x-hidden relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
    >
      
      {/* BACKGROUND TEXTURE: THE 'NOISE' OF THE CITY */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
      />

      {/* 1. HERO: THE RAW INPUT */}
      <section className="h-screen w-full flex flex-col justify-center px-6 relative z-10 overflow-hidden">
        
        {/* The 'Ghost' in the machine - Large watermark text */}
        <motion.div style={{ y, opacity }} className="absolute top-0 right-0 text-[20vw] font-goth leading-none text-[#1a1a1a] select-none pointer-events-none mix-blend-difference whitespace-nowrap">
          BEAUTIFUL<br/>NIGHTMARES
        </motion.div>

        <div className="relative z-20 max-w-4xl">
           <motion.h1 
             className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.8] mix-blend-exclusion"
             initial={{ y: 100, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
             transition={{ duration: 1, ease: "easeOut" }}
           >
             <span className="block hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 transition-all duration-500 cursor-default">I AM THE</span>
             <span className="block pl-12 md:pl-24 italic font-serif font-light text-[#888]">TRANSLATOR</span>
             <span className="block text-right pr-4 md:pr-12 text-[#333]">OF THE</span>
             <span className="block text-5xl md:text-7xl font-mono pt-4 text-[#ff00ff] glitch-text" data-text="NOISE">NOISE</span>
           </motion.h1>

           <motion.div 
             className="mt-12 ml-2 md:ml-12 max-w-lg border-l-2 border-[#ff00ff] pl-6 py-2"
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.5, duration: 1 }}
           >
             <p className="font-tech text-sm md:text-base leading-relaxed text-neutral-400">
               RAW TALENT // CONSUMABLE MEDIA. 
               <br/>
               FROM A STRUGGLING CITY TO YOUR SCREEN.
             </p>
           </motion.div>
        </div>
      </section>

      {/* 2. NAVIGATION: SCATTERED FRAGMENTS */}
      <nav className="fixed bottom-8 left-6 z-50 mix-blend-exclusion flex flex-col gap-1 text-xs md:text-sm font-bold tracking-widest">
         <Link href="/"><a className="hover:text-[#ff00ff] transition-colors">[ RESET ]</a></Link>
         <a href="#projects" className="hover:text-[#ff00ff] transition-colors">[ PROJECTS ]</a>
         <a href="#about" className="hover:text-[#ff00ff] transition-colors">[ SIGNAL ]</a>
      </nav>

      {/* 3. CONTENT STREAM: THE 'FEED' */}
      <section id="projects" className="min-h-screen px-6 py-24 relative z-10 border-t border-[#222]">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-24 gap-x-8">
          
          {/* Item 01 */}
          <div className="md:col-span-8 md:col-start-1 group">
             <div className="border-b border-white mb-4 pb-2 flex justify-between items-baseline">
                <h2 className="text-4xl font-goth">SONIC WARFARE</h2>
                <span className="font-tech text-[#ff00ff]">01</span>
             </div>
             <p className="text-xl md:text-2xl font-light leading-tight text-neutral-300 mb-8 max-w-2xl">
               Distorted kicks and ethereal pads. The sound of a city breathing through a broken lung.
             </p>
             <div className="w-full h-[400px] bg-[#111] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#ff00ff]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-4 left-4 font-mono text-xs text-[#ff00ff] opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                  [ LISTEN NOW ]
                </div>
             </div>
          </div>

          {/* Item 02 - Offset */}
          <div className="md:col-span-6 md:col-start-6 group mt-12 md:mt-0">
             <div className="border-b border-white mb-4 pb-2 flex justify-between items-baseline">
                <h2 className="text-4xl font-goth">DIGITAL ROT</h2>
                <span className="font-tech text-[#ff00ff]">02</span>
             </div>
             <p className="text-xl font-light leading-tight text-neutral-300 mb-8">
               Visual experiments in data degradation.
             </p>
             <div className="w-full h-[500px] bg-[#111] relative overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                {/* Abstract shape */}
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="w-32 h-32 border border-white/20 rounded-full animate-ping" />
                </div>
             </div>
          </div>

        </div>

      </section>

      {/* 4. THE MANIFESTO: NO LONGER HIDDEN */}
      <section id="about" className="py-32 px-6 bg-[#ff00ff] text-black selection:bg-black selection:text-[#ff00ff]">
         <div className="max-w-6xl mx-auto">
            <h3 className="font-tech text-xs mb-8 border-b border-black pb-2">CORE_MEMORY_DUMP</h3>
            <p className="text-3xl md:text-5xl font-bold leading-tight uppercase tracking-tight">
              I AM NOT CONCERNED WITH TOYS. I WANT THIS TO FEEL LIKE A WORLD YOU ENTER. 
              <span className="opacity-50"> A PLACE WHERE THE PRETTY AND THE NASTY COEXIST.</span>
              <br/><br/>
              HIGH FASHION SURVIVALISM. 
              <br/>
              <span className="font-serif italic font-normal lowercase">cigarettes, bugs, death metal, and gradients.</span>
            </p>
         </div>
      </section>

      {/* CUSTOM CURSOR: THE 'PRESENCE' */}
      <motion.div 
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-[#ff00ff] pointer-events-none z-50 mix-blend-difference"
        animate={{ 
          x: mousePosition.x - 16, 
          y: mousePosition.y - 16,
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 0.2 }}
      >
        <div className="absolute inset-0 bg-[#ff00ff] opacity-20 blur-md rounded-full" />
      </motion.div>

    </motion.div>
  );
}
