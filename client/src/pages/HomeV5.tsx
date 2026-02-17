import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, useVelocity } from "framer-motion";
import { Link } from "wouter";

// Reuse assets
import chromeLiquid from "@/assets/images/ethereal-chrome.png";
import bugGlitch from "@/assets/images/bug-glitch.png";

export default function HomeV5() {
  const { scrollYProgress } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  // Parallax - Less "smooth", more "drag"
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -50]);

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
  ];

  return (
    <motion.div 
      className="min-h-screen bg-[#080808] text-[#d4d4d4] font-mono selection:bg-white selection:text-black overflow-x-hidden relative cursor-default"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      
      {/* TEXTURE: ASH & GRAIN (Not Digital Noise) */}
      <div className="fixed inset-0 pointer-events-none z-50 mix-blend-soft-light opacity-40" 
           style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/stardust.png")` }} 
      />
      <div className="fixed inset-0 pointer-events-none z-50 mix-blend-overlay opacity-20"
           style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/concrete-wall.png")` }}
      />

      {/* 1. HEADER: THE "FLYER" */}
      <header className="min-h-screen flex flex-col justify-center items-center relative px-6 py-12 border-b border-[#222]">
        
        {/* The "Tape" - Navigation taped to the top */}
        <nav className="absolute top-0 w-full flex justify-between px-6 py-4 font-tech text-[10px] uppercase tracking-widest mix-blend-difference z-20 bg-[#111] border-b border-[#333]">
           <span>SPOONY_V5</span>
           <div className="flex gap-4">
              <Link href="/"><a className="hover:text-white hover:underline">[ RESET ]</a></Link>
              <a href="#projects" className="hover:text-white hover:underline">[ STASH ]</a>
           </div>
        </nav>

        <div className="relative z-10 text-center max-w-4xl">
           
           {/* The "Human Cigarette" Aesthetic - Raw, Grimy, Big */}
           <motion.div style={{ y: y1 }} className="relative inline-block">
              <h1 className="text-[12vw] leading-[0.8] font-goth text-[#e0e0e0] tracking-tighter mix-blend-exclusion filter contrast-125">
                HUMAN<br/>CIGARETTE
              </h1>
              
              {/* "Low Fashion" Stamp */}
              <motion.div 
                className="absolute -bottom-8 right-0 bg-white text-black px-4 py-2 font-bold text-xl md:text-3xl rotate-[-2deg] shadow-[4px_4px_0px_0px_rgba(255,0,255,1)]"
                animate={{ rotate: [-2, -3, -1, -2] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              >
                LOW FASHION
              </motion.div>
           </motion.div>

           <p className="mt-12 font-mono text-xs md:text-sm max-w-lg mx-auto text-neutral-400 leading-relaxed uppercase tracking-wide">
             "I am not high fashion. I am a survival mechanism. <br/>
             <span className="text-white bg-[#222] px-1">Smoke, ash, noise, and cheap tech.</span> <br/>
             Welcome to the gutter of the internet."
           </p>

        </div>

        {/* The "Burn" - Bottom gradient */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#080808] to-transparent pointer-events-none z-10" />
      </header>

      {/* 2. THE STASH: SCAVENGED ARTIFACTS */}
      <section id="projects" className="px-4 md:px-12 py-32 bg-[#0a0a0a] min-h-screen relative">
         
         <div className="mb-24 border-b border-[#333] pb-4 flex justify-between items-end">
            <h2 className="text-6xl md:text-8xl font-goth text-[#333]">STASH</h2>
            <span className="font-tech text-xs text-neutral-500 mb-2">SCAVENGED_ITEMS: 04</span>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
            
            {works.map((work, i) => (
              <div key={i} className="group relative">
                 {/* Tape Effect */}
                 <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-8 bg-[#222]/80 rotate-1 backdrop-blur-sm z-20 pointer-events-none" />

                 <div className="aspect-square bg-[#111] overflow-hidden relative border border-[#222] group-hover:border-white transition-colors duration-300">
                    <img 
                      src={bugGlitch} 
                      className="w-full h-full object-cover filter grayscale contrast-125 brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-500" 
                    />
                    
                    {/* "Ash" Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 pointer-events-none" />
                 </div>

                 <div className="mt-6 flex justify-between items-start border-t border-[#222] pt-4">
                    <div>
                       <h3 className="text-2xl font-bold uppercase">{work.title}</h3>
                       <p className="text-xs text-neutral-500 font-mono mt-1">{work.type} // {work.price}</p>
                    </div>
                    <div className="w-4 h-4 rounded-full border border-white/20 group-hover:bg-white transition-colors" />
                 </div>
              </div>
            ))}

         </div>
      </section>

      {/* 3. FOOTER: THE ASHTRAY */}
      <footer className="py-24 px-8 bg-black border-t border-[#222] text-center">
         <p className="font-goth text-4xl md:text-6xl text-[#222] select-none">
           ASH TO ASH
         </p>
         <div className="mt-12 flex justify-center gap-8 font-mono text-xs text-neutral-600">
            <a href="#" className="hover:text-white hover:line-through">[ INSTAGRAM ]</a>
            <a href="#" className="hover:text-white hover:line-through">[ TWITTER ]</a>
         </div>
      </footer>

    </motion.div>
  );
}
