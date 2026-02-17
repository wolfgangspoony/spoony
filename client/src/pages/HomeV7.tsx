import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Link } from "wouter";

// Reuse assets
import chromeLiquid from "@/assets/images/ethereal-chrome.png";
import bugGlitch from "@/assets/images/bug-glitch.png";

export default function HomeV7() {
  const { scrollYProgress } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  // Marquee scroll effect - Same as V2
  const marqueeX = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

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
      className="min-h-screen bg-[#0d0d0d] text-[#f2f2f2] font-mono selection:bg-[#00ff00] selection:text-black overflow-x-hidden relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      
      {/* 1. SCROLLING MARQUEE HEADER (V2) */}
      <div className="fixed top-0 left-0 w-full bg-[#00ff00] text-black z-50 overflow-hidden border-b-2 border-black py-1 mix-blend-hard-light">
        <motion.div style={{ x: marqueeX }} className="whitespace-nowrap flex gap-8 font-bold tracking-widest text-sm md:text-base">
          {Array(20).fill("WEIRD CORNER // WELCOME TO THE VOID // EST. 2026 // ").map((text, i) => (
            <span key={i}>{text}</span>
          ))}
        </motion.div>
      </div>

      {/* 2. NAVIGATION (Sticky but minimal - V2) */}
      <nav className="fixed top-8 left-0 w-full z-40 flex justify-between items-start p-4 mix-blend-difference pointer-events-none">
        <div className="pointer-events-auto">
          <Link href="/">
             <a className="font-goth text-5xl md:text-7xl hover:text-[#00ff00] transition-colors leading-none block drop-shadow-[0_0_10px_rgba(0,255,0,0.5)]">
               WEIRD<br/>CORNER
             </a>
          </Link>
        </div>
        <div className="flex flex-col text-right font-tech text-xs gap-1 pointer-events-auto">
          <a href="#works" className="hover:bg-white hover:text-black px-1">WORKS</a>
          <a href="#about" className="hover:bg-white hover:text-black px-1">ABOUT</a>
          <a href="#contact" className="hover:bg-white hover:text-black px-1">CONTACT</a>
        </div>
      </nav>

      {/* 3. HERO MANIFESTO (V2 Structure + New Energy) */}
      <section className="pt-40 pb-20 px-4 md:px-8 border-b border-white/20 min-h-screen flex flex-col justify-end relative overflow-hidden">
        
        {/* Background Visual - The "Liquid" is back but glitching */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[600px] md:h-[600px] opacity-40 pointer-events-none z-0 mix-blend-screen">
           <img src={chromeLiquid} className="w-full h-full object-contain animate-spin-slow filter hue-rotate-90 contrast-125 brightness-150" />
        </div>

        {/* Floating "Spoony" Text Texture behind main text */}
        <div className="absolute top-20 right-0 font-goth text-[20vw] opacity-5 text-[#220033] pointer-events-none select-none mix-blend-overlay">
          SPOONY
        </div>

        <div className="relative z-10 max-w-6xl mx-auto w-full">
           <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-justify uppercase tracking-tighter opacity-90 mix-blend-exclusion">
             I WANT TO MAKE MY WEBSITE INTO MY <span className="text-[#00ff00] shadow-[0_0_15px_#00ff00]">SPECIAL SLICE</span> OF THE INTERNET, A WEIRD CORNER FOR JUST ANYTHING WEIRD AND CRAZY THAT I DO. A WAY TO SEE ALL THE PROJECTS IM WORKING ON IF YOU ARE A FAN.
           </h1>
           <div className="mt-12 flex justify-between items-end border-t border-white pt-4">
             <span className="font-tech text-sm text-[#00ff00] animate-pulse">SCROLL_VELOCITY: 1.0</span>
             <span className="font-goth text-4xl animate-bounce text-[#ff00ff]">↓</span>
           </div>
        </div>
      </section>

      {/* 4. THE GRID (V2 Structure + Dirtier Interactions) */}
      <section id="works" className="px-4 md:px-8 py-20 bg-[#0a0a0a] border-b border-white/20 relative">
        {/* Background Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-20" />

        <div className="flex justify-between items-end mb-12 relative z-10">
            <h2 className="font-goth text-6xl md:text-8xl text-transparent stroke-text-white hover:text-white transition-colors duration-500">ARTIFACTS</h2>
            <span className="font-tech text-[#00ff00] bg-[#002200] px-2 py-1 border border-[#00ff00]">[04] ITEMS FOUND</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 bg-transparent relative z-10">
          {works.map((work, i) => (
            <div key={i} className="bg-[#050505] p-4 group hover:bg-[#000] transition-colors relative h-[500px] flex flex-col justify-between border border-[#333] hover:border-[#00ff00] hover:shadow-[0_0_20px_rgba(0,255,0,0.2)]">
              
              {/* Image Container */}
              <div className="w-full aspect-square bg-[#111] mb-4 overflow-hidden relative grayscale group-hover:grayscale-0 transition-all duration-300 border border-[#222]">
                <img src={bugGlitch} className="w-full h-full object-cover mix-blend-luminosity group-hover:mix-blend-normal group-hover:scale-110 transition-transform duration-500" />
                
                {/* Glitch Overlay on Hover */}
                <div className="absolute inset-0 bg-[#ff00ff] mix-blend-color opacity-0 group-hover:opacity-20 transition-opacity duration-100" />
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none mix-blend-overlay" />
              </div>

              {/* Info */}
              <div className="space-y-2 relative z-10">
                <div className="flex justify-between items-start">
                    <h3 className="font-bold text-xl leading-none max-w-[70%] group-hover:text-[#00ff00] transition-colors">{work.title}</h3>
                    <span className="font-tech text-xs bg-[#222] text-white px-1 border border-[#444] group-hover:border-[#00ff00]">{work.id}</span>
                </div>
                <p className="font-tech text-xs text-neutral-500 group-hover:text-[#ff00ff] transition-colors">{work.type}</p>
                
                <button className="w-full py-3 mt-4 border border-[#333] hover:bg-[#00ff00] hover:text-black hover:border-[#00ff00] transition-all font-tech text-sm uppercase tracking-widest relative overflow-hidden">
                  <span className="relative z-10">{work.price}</span>
                  <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 mix-blend-difference" />
                </button>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* 5. TEXTURE BREAK (V2 + Purple) */}
      <section className="py-32 px-4 relative overflow-hidden bg-black text-white border-y border-[#333]">
         {/* Moving Gradient background instead of flat green */}
         <div className="absolute inset-0 bg-gradient-to-r from-[#00ff00] via-black to-[#8800ff] opacity-20 animate-pulse" />
         
         <div className="max-w-7xl mx-auto text-center relative z-10">
            <p className="font-goth text-[10vw] leading-[0.8] mix-blend-difference hover:blur-[2px] transition-all duration-500 cursor-default">
              BEAUTIFUL<br/>NIGHTMARES
            </p>
         </div>
      </section>

      {/* 6. MANIFESTO V2 (The Artist Statement - Kept Clean) */}
      <section id="about" className="py-20 px-4 md:px-8 max-w-5xl mx-auto relative">
        <div className="absolute -left-20 top-0 text-[200px] font-goth text-[#111] -z-10 select-none">???</div>
        
        <div className="font-mono text-xs md:text-sm leading-relaxed text-justify uppercase space-y-8 text-[#ccc]">
          <p>
            I AM NOT CONCERNED WITH TOYS IN THE INTERACTIVE PLAYGROUND SENSE BUT I DO WANT IT TO FEEL LIKE A WORLD YOU ENTER. YOUR MOUSE OR FINGER SCROLLING SHOULD FEEL LIKE YOU ARE EFFECTING THE SPACE A BIT. IT SHOULD FEEL LIKE ITS OWN SPACE A BIT, WITH ITS OWN UNIQUE BUT TRENDY ART STYLE.
          </p>
          <p>
            I LIKE TO FIND BEAUTY IN BOTH THE CLEAN, PRETTY, SOFT, GRADIENTS, BUT ALSO THE NASTY, DARK, TWISTED, HIGHLY SATURATED, GROSS, CIGARETTES AND BUGS AND DEATH METAL WORLD. I MAKE ELECTRONIC MUSIC THAT SOUNDS LIKE ALL THIS.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/20 p-8 md:p-12 flex flex-col md:flex-row justify-between items-end gap-8 bg-[#050505]">
        <div className="flex flex-col gap-2">
           <h2 className="font-goth text-4xl text-[#fff]">WEIRD CORNER</h2>
           <p className="font-tech text-xs text-neutral-500 max-w-xs">
             A digital archive of experiments, failures, and accidental successes.
           </p>
        </div>
        
        <div className="grid grid-cols-2 gap-8 text-sm font-mono">
           <div className="flex flex-col gap-2">
             <span className="text-neutral-500 mb-2">SOCIALS</span>
             <a href="#" className="hover:text-[#00ff00] hover:underline decoration-wavy decoration-[#ff00ff]">INSTAGRAM</a>
             <a href="#" className="hover:text-[#00ff00] hover:underline decoration-wavy decoration-[#ff00ff]">TWITTER</a>
             <a href="#" className="hover:text-[#00ff00] hover:underline decoration-wavy decoration-[#ff00ff]">SOUNDCLOUD</a>
           </div>
           <div className="flex flex-col gap-2">
             <span className="text-neutral-500 mb-2">LEGAL</span>
             <a href="#" className="hover:text-[#00ff00]">TERMS</a>
             <a href="#" className="hover:text-[#00ff00]">PRIVACY</a>
             <span className="text-neutral-500">© 2026</span>
           </div>
        </div>
      </footer>

      {/* Cursor */}
      <motion.div 
        className="fixed w-4 h-4 bg-[#00ff00] rounded-none pointer-events-none z-50 mix-blend-difference shadow-[0_0_10px_#00ff00]"
        animate={{ x: mousePosition.x - 8, y: mousePosition.y - 8 }}
      />
    </motion.div>
  );
}
