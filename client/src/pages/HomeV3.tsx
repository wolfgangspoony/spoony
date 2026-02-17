import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Link } from "wouter";

// Reuse assets
import chromeLiquid from "@/assets/images/ethereal-chrome.png";
import bugGlitch from "@/assets/images/bug-glitch.png";

// New Magazine Covers
import magCoverVisuals from "@/assets/images/magazine-cover-visuals.png";
import magCoverSonics from "@/assets/images/magazine-cover-sonics.png";

export default function HomeV3() {
  const { scrollYProgress } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  // Marquee scroll effect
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
      className="min-h-screen bg-[#0d0d0d] text-[#f2f2f2] font-mono selection:bg-[#00ff00] selection:text-black overflow-x-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      
      {/* 1. SCROLLING MARQUEE HEADER */}
      <div className="fixed top-0 left-0 w-full bg-[#00ff00] text-black z-50 overflow-hidden border-b-2 border-black py-1">
        <motion.div style={{ x: marqueeX }} className="whitespace-nowrap flex gap-8 font-bold tracking-widest text-sm md:text-base">
          {Array(20).fill("WEIRD CORNER // WELCOME TO THE VOID // EST. 2026 // ").map((text, i) => (
            <span key={i}>{text}</span>
          ))}
        </motion.div>
      </div>

      {/* 2. NAVIGATION (Sticky but minimal) */}
      <nav className="fixed top-8 left-0 w-full z-40 flex justify-between items-start p-4 mix-blend-difference pointer-events-none">
        <div className="pointer-events-auto">
          <Link href="/">
             <a className="font-goth text-5xl md:text-7xl hover:text-[#00ff00] transition-colors leading-none block">
               WEIRD<br/>CORNER
             </a>
          </Link>
        </div>
        <div className="flex flex-col text-right font-tech text-xs gap-1 pointer-events-auto">
          {/* UPDATED LINKS TO NEW PAGES */}
          <Link href="/art"><a className="hover:bg-white hover:text-black px-1">VISUALS</a></Link>
          <Link href="/music"><a className="hover:bg-white hover:text-black px-1">SONICS</a></Link>
          <a href="#about" className="hover:bg-white hover:text-black px-1">ABOUT</a>
        </div>
      </nav>

      {/* 3. HERO MANIFESTO (The "Insane" Wall of Text) */}
      <section className="pt-40 pb-20 px-4 md:px-8 border-b border-white/20 min-h-screen flex flex-col justify-end relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[600px] md:h-[600px] opacity-30 pointer-events-none z-0">
           <img src={chromeLiquid} className="w-full h-full object-contain animate-spin-slow" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto w-full">
           <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-justify uppercase tracking-tighter opacity-90 mix-blend-exclusion">
             I WANT TO MAKE MY WEBSITE INTO MY <span className="text-[#00ff00]">SPECIAL SLICE</span> OF THE INTERNET, A WEIRD CORNER FOR JUST ANYTHING WEIRD AND CRAZY THAT I DO. A WAY TO SEE ALL THE PROJECTS IM WORKING ON IF YOU ARE A FAN.
           </h1>
           <div className="mt-12 flex justify-between items-end border-t border-white pt-4">
             <span className="font-tech text-sm">SCROLL_VELOCITY: 1.0</span>
             <span className="font-goth text-4xl animate-pulse">↓</span>
           </div>
        </div>
      </section>

      {/* 4. THE GRID (Shop-style but for Art) - UPDATED TO LINK TO NEW PAGES */}
      <section id="works" className="px-4 md:px-8 py-20 bg-neutral-900 border-b border-white/20">
        <div className="flex justify-between items-end mb-12">
            <h2 className="font-goth text-6xl md:text-8xl">ARTIFACTS</h2>
            <span className="font-tech text-[#00ff00]">[04] ITEMS FOUND</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/20 border border-white/20">
          
          {/* 1. VISUALS LINK */}
          <Link href="/art">
            <div className="bg-[#0d0d0d] p-4 group hover:bg-[#1a1a1a] transition-colors relative h-[500px] flex flex-col justify-between border border-transparent hover:border-[#00ff00] cursor-pointer">
              <div className="w-full aspect-square bg-neutral-800 mb-4 overflow-hidden relative grayscale group-hover:grayscale-0 transition-all">
                <img src={bugGlitch} className="w-full h-full object-cover mix-blend-luminosity group-hover:mix-blend-normal group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-[#00ff00]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="space-y-2 relative z-10">
                <div className="flex justify-between items-start">
                    <h3 className="font-bold text-xl leading-none max-w-[70%]">VISUALS</h3>
                    <span className="font-tech text-xs bg-white text-black px-1">01</span>
                </div>
                <p className="font-tech text-xs text-neutral-400">Gallery / Archive</p>
                <button className="w-full py-3 mt-4 border border-white/20 group-hover:bg-[#00ff00] group-hover:text-black group-hover:border-[#00ff00] transition-colors font-tech text-sm uppercase">
                  ENTER &rarr;
                </button>
              </div>
            </div>
          </Link>

          {/* 2. MUSIC LINK */}
          <Link href="/music">
            <div className="bg-[#0d0d0d] p-4 group hover:bg-[#1a1a1a] transition-colors relative h-[500px] flex flex-col justify-between border border-transparent hover:border-[#ff00ff] cursor-pointer">
              <div className="w-full aspect-square bg-neutral-800 mb-4 overflow-hidden relative grayscale group-hover:grayscale-0 transition-all">
                <img src={chromeLiquid} className="w-full h-full object-cover mix-blend-luminosity group-hover:mix-blend-normal group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-[#ff00ff]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="space-y-2 relative z-10">
                <div className="flex justify-between items-start">
                    <h3 className="font-bold text-xl leading-none max-w-[70%]">SONICS</h3>
                    <span className="font-tech text-xs bg-white text-black px-1">02</span>
                </div>
                <p className="font-tech text-xs text-neutral-400">Audio / Noise</p>
                <button className="w-full py-3 mt-4 border border-white/20 group-hover:bg-[#ff00ff] group-hover:text-black group-hover:border-[#ff00ff] transition-colors font-tech text-sm uppercase">
                  LISTEN &rarr;
                </button>
              </div>
            </div>
          </Link>

          {/* 3. PLACEHOLDER - VOID */}
          <div className="bg-[#0d0d0d] p-4 group hover:bg-[#1a1a1a] transition-colors relative h-[500px] flex flex-col justify-between border border-transparent hover:border-white opacity-50 cursor-not-allowed">
            <div className="w-full aspect-square bg-neutral-900 mb-4 flex items-center justify-center">
               <span className="font-tech text-xs text-[#333]">LOCKED</span>
            </div>
            <div className="space-y-2 relative z-10">
                <div className="flex justify-between items-start">
                    <h3 className="font-bold text-xl leading-none max-w-[70%] text-[#666]">VOID</h3>
                    <span className="font-tech text-xs bg-[#333] text-[#666] px-1">03</span>
                </div>
                <p className="font-tech text-xs text-neutral-600">Coming Soon</p>
            </div>
          </div>

          {/* 4. PLACEHOLDER - RESEARCH */}
          <div className="bg-[#0d0d0d] p-4 group hover:bg-[#1a1a1a] transition-colors relative h-[500px] flex flex-col justify-between border border-transparent hover:border-white opacity-50 cursor-not-allowed">
            <div className="w-full aspect-square bg-neutral-900 mb-4 flex items-center justify-center">
               <span className="font-tech text-xs text-[#333]">LOCKED</span>
            </div>
            <div className="space-y-2 relative z-10">
                <div className="flex justify-between items-start">
                    <h3 className="font-bold text-xl leading-none max-w-[70%] text-[#666]">RESEARCH</h3>
                    <span className="font-tech text-xs bg-[#333] text-[#666] px-1">04</span>
                </div>
                <p className="font-tech text-xs text-neutral-600">Coming Soon</p>
            </div>
          </div>

        </div>
      </section>

      {/* 5. TEXTURE BREAK (The Green Bar - MOVED TO BOTTOM AS REQUESTED) */}
      <section className="py-20 px-4 relative overflow-hidden bg-[#00ff00] text-black border-y border-black mt-0">
         <div className="max-w-7xl mx-auto text-center relative z-10">
            <p className="font-goth text-[12vw] leading-[0.8] mix-blend-multiply tracking-tighter selection:bg-black selection:text-[#00ff00]">
              BEAUTIFUL<br/>NIGHTMARES
            </p>
            <div className="mt-8 flex justify-between border-t-2 border-black pt-4 font-mono text-xs md:text-sm font-bold">
                <span>EST. 2026</span>
                <span>END OF PAGE</span>
                <span>VOL. 01</span>
            </div>
         </div>
      </section>

      {/* 4. THE PORTAL (Magazine Covers Layout) */}
      <section id="portal-footer" className="relative min-h-screen bg-[#0d0d0d] flex flex-col items-center justify-center py-20 overflow-hidden border-t border-white/20">
        
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 max-w-6xl relative z-10">
            
            {/* LEFT COVER: VISUALS */}
            <Link href="/art">
                <a className="group relative block aspect-[3/4] bg-[#111] border border-white/20 hover:border-[#00ff00] transition-colors duration-500 cursor-pointer">
                    {/* Image Container with Parallax/Zoom effect */}
                    <div className="absolute inset-2 overflow-hidden bg-black">
                        <img 
                            src={magCoverVisuals} 
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                        />
                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />
                    </div>

                    {/* Typography Content */}
                    <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                            <span className="font-tech text-xs text-[#00ff00] border border-[#00ff00] px-2 py-1 bg-black/50 backdrop-blur-sm uppercase tracking-widest">
                                Issue 01
                            </span>
                            <span className="font-goth text-3xl text-white mix-blend-difference group-hover:rotate-45 transition-transform duration-500">&rarr;</span>
                        </div>

                        <div>
                            <h2 className="font-ethereal text-5xl md:text-7xl text-white leading-none mb-4 group-hover:text-[#00ff00] transition-colors duration-300">
                                VISUALS
                            </h2>
                            <p className="font-tech text-xs md:text-sm text-neutral-300 max-w-[200px] uppercase border-l-2 border-[#00ff00] pl-4 leading-relaxed">
                                A curated collection of digital artifacts, renders, and glitched realities.
                            </p>
                        </div>
                    </div>
                </a>
            </Link>

            {/* RIGHT COVER: SONICS */}
            <Link href="/music">
                <a className="group relative block aspect-[3/4] bg-[#111] border border-white/20 hover:border-[#ff00ff] transition-colors duration-500 cursor-pointer md:mt-20">
                    {/* Image Container */}
                    <div className="absolute inset-2 overflow-hidden bg-black">
                        <img 
                            src={magCoverSonics} 
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                        />
                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />
                    </div>

                    {/* Typography Content */}
                    <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                            <span className="font-tech text-xs text-[#ff00ff] border border-[#ff00ff] px-2 py-1 bg-black/50 backdrop-blur-sm uppercase tracking-widest">
                                Issue 02
                            </span>
                            <span className="font-goth text-3xl text-white mix-blend-difference group-hover:rotate-45 transition-transform duration-500">&rarr;</span>
                        </div>

                        <div>
                            <h2 className="font-ethereal text-5xl md:text-7xl text-white leading-none mb-4 group-hover:text-[#ff00ff] transition-colors duration-300">
                                SONICS
                            </h2>
                            <p className="font-tech text-xs md:text-sm text-neutral-300 max-w-[200px] uppercase border-l-2 border-[#ff00ff] pl-4 leading-relaxed">
                                Audio experiments, noise scapes, and rhythmic structures.
                            </p>
                        </div>
                    </div>
                </a>
            </Link>

        </div>
      </section>

      {/* 6. MANIFESTO V2 (The Artist Statement) */}
      <section id="about" className="py-20 px-4 md:px-8 max-w-5xl mx-auto">
        <div className="font-mono text-xs md:text-sm leading-relaxed text-justify uppercase space-y-8">
          <p>
            I AM NOT CONCERNED WITH TOYS IN THE INTERACTIVE PLAYGROUND SENSE BUT I DO WANT IT TO FEEL LIKE A WORLD YOU ENTER. YOUR MOUSE OR FINGER SCROLLING SHOULD FEEL LIKE YOU ARE EFFECTING THE SPACE A BIT. IT SHOULD FEEL LIKE ITS OWN SPACE A BIT, WITH ITS OWN UNIQUE BUT TRENDY ART STYLE.
          </p>
          <p>
            I LIKE TO FIND BEAUTY IN BOTH THE CLEAN, PRETTY, SOFT, GRADIENTS, BUT ALSO THE NASTY, DARK, TWISTED, HIGHLY SATURATED, GROSS, CIGARETTES AND BUGS AND DEATH METAL WORLD. I MAKE ELECTRONIC MUSIC THAT SOUNDS LIKE ALL THIS.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/20 p-8 md:p-12 flex flex-col md:flex-row justify-between items-end gap-8">
        <div className="flex flex-col gap-2">
           <h2 className="font-goth text-4xl">WEIRD CORNER</h2>
           <p className="font-tech text-xs text-neutral-500 max-w-xs">
             A digital archive of experiments, failures, and accidental successes.
           </p>
        </div>
        
        <div className="grid grid-cols-2 gap-8 text-sm font-mono">
           <div className="flex flex-col gap-2">
             <span className="text-neutral-500 mb-2">SOCIALS</span>
             <a href="#" className="hover:text-[#00ff00]">INSTAGRAM</a>
             <a href="#" className="hover:text-[#00ff00]">TWITTER</a>
             <a href="#" className="hover:text-[#00ff00]">SOUNDCLOUD</a>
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
        className="fixed w-4 h-4 bg-[#00ff00] rounded-none pointer-events-none z-50 mix-blend-difference"
        animate={{ x: mousePosition.x - 8, y: mousePosition.y - 8 }}
      />
    </motion.div>
  );
}
