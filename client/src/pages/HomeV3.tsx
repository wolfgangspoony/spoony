import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";

// Reuse assets
import chromeLiquid from "@/assets/images/ethereal-chrome.png";

export default function HomeV3() {
  const { scrollYProgress } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  // Parallax for the background
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  useEffect(() => {
    const updateMouse = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMouse);
    return () => window.removeEventListener("mousemove", updateMouse);
  }, []);

  return (
    <motion.div 
      className="min-h-screen bg-[#0d0d0d] text-[#f2f2f2] font-mono selection:bg-[#ff00ff] selection:text-white overflow-x-hidden relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      
      {/* 1. HEADER - Minimal, Floating */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-start p-6 mix-blend-difference pointer-events-none">
        <div className="pointer-events-auto group">
          <Link href="/">
             <a className="font-goth text-4xl md:text-6xl hover:text-[#00ff00] transition-colors leading-none block mix-blend-difference">
               SPOONY
             </a>
          </Link>
        </div>
        
        {/* Navigation as a "List of Ingredients" rather than buttons */}
        <div className="flex flex-col text-right font-goth text-xl md:text-2xl gap-1 pointer-events-auto mix-blend-difference">
          <Link href="/art"><a className="hover:italic hover:text-[#00ff00] transition-all">VISUALS</a></Link>
          <Link href="/music"><a className="hover:italic hover:text-[#ff00ff] transition-all">SONICS</a></Link>
          <a href="#about" className="hover:italic hover:text-white transition-all">MANIFESTO</a>
        </div>
      </nav>

      {/* 2. HERO - Editorial / Poster Style (No more "Tech") */}
      <section className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden pt-20">
        
        {/* Background Atmosphere - REMOVED BLUR/GLASSINESS for purer look */}
        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vw] opacity-10 pointer-events-none mix-blend-screen"
          style={{ y: y1 }}
        >
           <img src={chromeLiquid} className="w-full h-full object-cover filter contrast-150 grayscale" />
        </motion.div>

        {/* The "Statement" - Big, Bold, Centered like a headline */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
           <h1 className="text-5xl md:text-8xl lg:text-9xl font-goth leading-[0.85] tracking-tight mix-blend-difference hover:scale-[1.01] transition-transform duration-500 cursor-default">
             WELCOME TO THE<br/>
             <span className="text-transparent stroke-text-white hover:stroke-text-green transition-colors duration-300">WEIRD CORNER</span><br/>
             OF THE INTERNET
           </h1>
           
           <p className="mt-12 max-w-2xl mx-auto font-mono text-xs md:text-sm leading-relaxed text-[#888] uppercase tracking-widest text-center">
             A Digital Shrine for the things I make.<br/>
             No Algorithms. No Feeds. Just Art.
           </p>
        </div>
      </section>

      {/* 3. THE PORTALS - Giant, Immersive, Magazine Layout */}
      <section id="works" className="relative z-10">
        
        {/* VISUALS PORTAL */}
        <Link href="/art">
          <div className="relative w-full h-[60vh] md:h-[80vh] border-y border-white/10 group overflow-hidden cursor-none bg-[#0d0d0d]">
             {/* Hover Background - SOLID COLOR, NO BLUR */}
             <div className="absolute inset-0 bg-[#00ff00] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-0" />
             
             <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                <h2 className="font-goth text-[15vw] leading-none text-white mix-blend-difference group-hover:mix-blend-normal group-hover:text-black transition-all duration-300">
                  VISUALS
                </h2>
             </div>
             
             {/* Floating Caption */}
             <div className="absolute bottom-8 right-8 font-mono text-xs text-white mix-blend-difference z-20 opacity-0 group-hover:opacity-100 transition-opacity">
               ( ENTER GALLERY )
             </div>
          </div>
        </Link>

        {/* SONICS PORTAL */}
        <Link href="/music">
          <div className="relative w-full h-[60vh] md:h-[80vh] border-b border-white/10 group overflow-hidden cursor-none bg-[#0d0d0d]">
             {/* Hover Background - SOLID COLOR */}
             <div className="absolute inset-0 bg-[#ff00ff] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-0" />
             
             <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                <h2 className="font-goth text-[15vw] leading-none text-white mix-blend-difference group-hover:mix-blend-normal group-hover:text-black transition-all duration-300">
                  SONICS
                </h2>
             </div>
             
             {/* Floating Caption */}
             <div className="absolute bottom-8 left-8 font-mono text-xs text-white mix-blend-difference z-20 opacity-0 group-hover:opacity-100 transition-opacity">
               ( ENTER ARCHIVE )
             </div>
          </div>
        </Link>

      </section>

      {/* 4. MANIFESTO - Treated as a Quote block */}
      <section id="about" className="py-40 px-4 md:px-12 bg-[#0d0d0d] text-[#ccc]">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <p className="font-goth text-3xl md:text-5xl leading-tight text-white">
            "I want it to feel like a world you enter. Your scrolling should feel like you are affecting the space."
          </p>
          <div className="w-12 h-1 bg-[#00ff00] mx-auto" />
          <p className="font-mono text-xs md:text-sm tracking-widest max-w-xl mx-auto leading-loose text-[#666]">
            I FIND BEAUTY IN THE CLEAN AND THE NASTY. THE SOFT GRADIENTS AND THE CIGARETTE BURNS. THE HIGH FASHION AND THE DEATH METAL.
          </p>
        </div>
      </section>

      {/* FOOTER - Minimalist, Magazine Style */}
      <footer className="py-12 px-6 flex flex-col items-center justify-center gap-8 border-t border-white/10">
         <h2 className="font-goth text-[10vw] leading-none text-[#1a1a1a] select-none hover:text-[#00ff00] transition-colors duration-500">
           SPOONY
         </h2>
         <div className="flex gap-8 font-mono text-xs text-[#666] uppercase tracking-widest">
           <a href="#" className="hover:text-white hover:underline">Instagram</a>
           <a href="#" className="hover:text-white hover:underline">Twitter</a>
           <a href="#" className="hover:text-white hover:underline">Soundcloud</a>
         </div>
         <div className="font-mono text-[10px] text-[#333]">
           EST. 2026 // WEIRD CORNER
         </div>
      </footer>

      {/* Cursor */}
      <motion.div 
        className="fixed w-4 h-4 bg-white mix-blend-difference rounded-full pointer-events-none z-[100]"
        animate={{ 
          x: mousePosition.x - 8, 
          y: mousePosition.y - 8,
          scale: 1
        }}
      />

    </motion.div>
  );
}
