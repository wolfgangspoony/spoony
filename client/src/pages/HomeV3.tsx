import { useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Link } from "wouter";

// Reuse assets
import chromeLiquid from "@/assets/images/ethereal-chrome.png";
import bugGlitch from "@/assets/images/bug-glitch.png";

export default function HomeV3() {
  const { scrollYProgress } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  // Parallax for the background
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.2]);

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
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center p-6 mix-blend-difference pointer-events-none">
        <div className="pointer-events-auto group">
          <Link href="/">
             <a className="font-goth text-4xl hover:text-[#00ff00] transition-colors leading-none block mix-blend-difference">
               SPOONY
             </a>
          </Link>
        </div>
        
        {/* Navigation - Clearer now */}
        <div className="flex gap-8 font-goth text-xl pointer-events-auto mix-blend-difference">
          <Link href="/art"><a className="hover:text-[#00ff00] transition-all">VISUALS</a></Link>
          <Link href="/music"><a className="hover:text-[#ff00ff] transition-all">SONICS</a></Link>
          <a href="#about" className="hover:text-white transition-all">ABOUT</a>
        </div>
      </nav>

      {/* 2. HERO - The "V2" Energy restored but massive */}
      <section className="h-screen flex flex-col justify-center items-center relative overflow-hidden">
        
        {/* Background Atmosphere - Dark & Gritty */}
        <motion.div 
          className="absolute inset-0 opacity-20 pointer-events-none mix-blend-screen"
          style={{ y: y1, scale }}
        >
           <img src={chromeLiquid} className="w-full h-full object-cover filter contrast-150 grayscale brightness-50" />
        </motion.div>

        {/* The Headline - MASSIVE & CLEAR */}
        <div className="relative z-10 max-w-[90vw] text-center mix-blend-difference">
           <h1 className="text-[12vw] font-goth leading-[0.8] tracking-tight hover:scale-[1.01] transition-transform duration-500 cursor-default">
             WEIRD<br/>CORNER
           </h1>
           
           <div className="mt-8 flex justify-between items-end border-t-2 border-white pt-4 max-w-4xl mx-auto">
             <span className="font-mono text-xs md:text-sm tracking-widest text-[#00ff00] uppercase">
               [ EST. 2026 ]
             </span>
             <p className="font-mono text-xs md:text-sm max-w-md text-right leading-tight text-[#ccc]">
               A DIGITAL SHRINE FOR RAW NOISE, VISUAL GLITCHES, AND UNFILTERED CREATION.
             </p>
           </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
          <span className="font-goth text-2xl">↓</span>
        </div>
      </section>

      {/* 3. THE SPLIT LANDING - CLEAR LANES */}
      <section className="min-h-screen relative">
        
        {/* VISUALS LANE - LEFT */}
        <Link href="/art">
          <div className="group relative w-full md:w-1/2 h-[50vh] md:h-screen float-left bg-[#111] border-r border-b border-[#333] overflow-hidden cursor-pointer">
             {/* Background Image - Revealing on Hover */}
             <div className="absolute inset-0 opacity-20 group-hover:opacity-60 transition-opacity duration-500">
               <img src={bugGlitch} className="w-full h-full object-cover filter grayscale contrast-125" />
             </div>
             
             {/* Hover Flood */}
             <div className="absolute inset-0 bg-[#00ff00] mix-blend-multiply opacity-0 group-hover:opacity-80 transition-opacity duration-300" />

             {/* Content */}
             <div className="absolute inset-0 flex flex-col justify-between p-8 md:p-12 z-10">
               <div className="font-mono text-xs tracking-widest text-[#00ff00] group-hover:text-black">
                 [01] // GALLERY
               </div>
               
               <div>
                 <h2 className="font-goth text-6xl md:text-8xl group-hover:text-black transition-colors leading-none mb-4">
                   VISUALS
                 </h2>
                 <p className="font-mono text-xs max-w-xs text-[#888] group-hover:text-black uppercase">
                   Digital artifacts, renders, and system failures.
                   <br/><span className="underline mt-2 inline-block">VIEW ARCHIVE &gt;</span>
                 </p>
               </div>
             </div>
          </div>
        </Link>

        {/* SONICS LANE - RIGHT */}
        <Link href="/music">
          <div className="group relative w-full md:w-1/2 h-[50vh] md:h-screen float-right bg-[#0a0a0a] border-b border-[#333] overflow-hidden cursor-pointer">
             {/* Background Image */}
             <div className="absolute inset-0 opacity-20 group-hover:opacity-60 transition-opacity duration-500">
               <img src={chromeLiquid} className="w-full h-full object-cover filter grayscale contrast-150" />
             </div>
             
             {/* Hover Flood */}
             <div className="absolute inset-0 bg-[#ff00ff] mix-blend-multiply opacity-0 group-hover:opacity-80 transition-opacity duration-300" />

             {/* Content */}
             <div className="absolute inset-0 flex flex-col justify-between p-8 md:p-12 z-10">
               <div className="font-mono text-xs tracking-widest text-[#ff00ff] group-hover:text-black">
                 [02] // AUDIO
               </div>
               
               <div className="text-right self-end">
                 <h2 className="font-goth text-6xl md:text-8xl group-hover:text-black transition-colors leading-none mb-4">
                   SONICS
                 </h2>
                 <p className="font-mono text-xs max-w-xs ml-auto text-[#888] group-hover:text-black uppercase">
                   Audio experiments, noise, and rhythm.
                   <br/><span className="underline mt-2 inline-block">&lt;- LISTEN NOW</span>
                 </p>
               </div>
             </div>
          </div>
        </Link>

      </section>

      {/* 4. THE QUOTE - V2 STYLE (The "Special Slice") */}
      <section id="about" className="clear-both py-32 px-4 md:px-12 bg-[#0d0d0d] text-[#f2f2f2] border-t border-[#333]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Large text block - The "V2" Layout */}
          <div>
            <h3 className="font-goth text-5xl md:text-7xl leading-[0.85] mb-8">
              MY SPECIAL<br/>
              <span className="text-[#00ff00]">SLICE</span> OF THE<br/>
              INTERNET
            </h3>
          </div>

          {/* Detailed Text */}
          <div className="font-mono text-xs md:text-sm leading-relaxed text-justify uppercase space-y-6 text-[#888]">
            <p className="hover:text-white transition-colors duration-300 border-l-2 border-[#333] pl-4 hover:border-[#00ff00]">
              I AM NOT CONCERNED WITH TOYS IN THE INTERACTIVE PLAYGROUND SENSE BUT I DO WANT IT TO FEEL LIKE A WORLD YOU ENTER. YOUR MOUSE OR FINGER SCROLLING SHOULD FEEL LIKE YOU ARE EFFECTING THE SPACE A BIT.
            </p>
            <p className="hover:text-[#00ff00] transition-colors duration-300 border-l-2 border-[#333] pl-4 hover:border-[#ff00ff]">
              I LIKE TO FIND BEAUTY IN BOTH THE CLEAN, PRETTY, SOFT, GRADIENTS, BUT ALSO THE NASTY, DARK, TWISTED, HIGHLY SATURATED, GROSS, CIGARETTES AND BUGS AND DEATH METAL WORLD.
            </p>
          </div>

        </div>
      </section>

      {/* FOOTER - Minimalist */}
      <footer className="py-12 px-6 flex flex-col items-center justify-center gap-8 border-t border-[#333] bg-black">
         <h2 className="font-goth text-[10vw] leading-none text-[#1a1a1a] select-none hover:text-[#f2f2f2] transition-colors duration-500">
           SPOONY
         </h2>
         <div className="flex gap-8 font-mono text-xs text-[#666] uppercase tracking-widest">
           <a href="#" className="hover:text-[#00ff00] hover:underline">Instagram</a>
           <a href="#" className="hover:text-[#00ff00] hover:underline">Twitter</a>
           <a href="#" className="hover:text-[#00ff00] hover:underline">Soundcloud</a>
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
