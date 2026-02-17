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

      {/* 4. MAGAZINE LAYOUT ARTIFACTS SECTION */}
      {/* Redesigned "Artifacts" Grid - Applying the Design Bible: Covers, Impact, Details */}
      <section id="works" className="relative w-full border-b border-white/20">
        
        {/* Header Strip */}
        <div className="w-full bg-[#0d0d0d] border-b border-white/20 py-4 px-4 md:px-8 flex justify-between items-end sticky top-0 z-30">
            <h2 className="font-goth text-4xl md:text-6xl leading-none">ARTIFACTS</h2>
            <div className="flex gap-4 font-mono text-xs">
                <span>[ INDEX_01 ]</span>
                <span className="text-[#00ff00]">AVAILABLE_NOW</span>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 w-full">
            
            {/* ITEM 01: VISUALS (Cover Style) */}
            <Link href="/art">
                <div className="group relative w-full aspect-[3/4] md:aspect-[4/5] border-b md:border-b-0 md:border-r border-white/20 cursor-pointer overflow-hidden bg-[#0a0a0a]">
                    
                    {/* Background Image - Glitchy, Texture */}
                    <div className="absolute inset-0">
                        <img 
                            src={bugGlitch} 
                            className="w-full h-full object-cover opacity-60 mix-blend-luminosity group-hover:mix-blend-normal group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                    </div>

                    {/* Content Overlay - Poster/Cover Design */}
                    <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between z-10">
                        
                        {/* Top Metadata */}
                        <div className="flex justify-between items-start font-mono text-[10px] md:text-xs uppercase tracking-widest text-neutral-400">
                            <span className="border border-white/30 px-2 py-1 bg-black/50 backdrop-blur-sm group-hover:border-[#00ff00] group-hover:text-[#00ff00] transition-colors">
                                Vol. 01
                            </span>
                            <span>Est. 2026</span>
                        </div>

                        {/* Center/Bottom Title - Massive */}
                        <div className="relative">
                            <h3 className="font-goth text-[15vw] md:text-[8vw] leading-[0.8] text-[#f2f2f2] mix-blend-difference group-hover:text-[#00ff00] transition-colors duration-300">
                                VISUALS
                            </h3>
                            <p className="font-ethereal text-sm md:text-lg mt-4 max-w-xs text-neutral-300 border-l-2 border-[#00ff00] pl-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                                A curated archive of digital decay, renders, and glitched realities.
                            </p>
                        </div>

                        {/* Bottom Action */}
                        <div className="flex justify-between items-end border-t border-white/20 pt-4 mt-4 opacity-60 group-hover:opacity-100 transition-opacity">
                            <span className="font-mono text-xs">PRICE: NFS</span>
                            <span className="font-goth text-2xl group-hover:translate-x-2 transition-transform duration-300">&rarr;</span>
                        </div>
                    </div>
                </div>
            </Link>

            {/* ITEM 02: SONICS (Cover Style) */}
            <Link href="/music">
                <div className="group relative w-full aspect-[3/4] md:aspect-[4/5] border-b border-white/20 md:border-b-0 cursor-pointer overflow-hidden bg-[#0a0a0a]">
                    
                    {/* Background Image - Liquid, Chrome */}
                    <div className="absolute inset-0">
                        <img 
                            src={chromeLiquid} 
                            className="w-full h-full object-cover opacity-60 mix-blend-luminosity group-hover:mix-blend-normal group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                    </div>

                    {/* Content Overlay */}
                    <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between z-10">
                        
                        {/* Top Metadata */}
                        <div className="flex justify-between items-start font-mono text-[10px] md:text-xs uppercase tracking-widest text-neutral-400">
                            <span className="border border-white/30 px-2 py-1 bg-black/50 backdrop-blur-sm group-hover:border-[#ff00ff] group-hover:text-[#ff00ff] transition-colors">
                                Vol. 02
                            </span>
                            <span>Stereo / Mono</span>
                        </div>

                        {/* Center/Bottom Title - Massive - Right Aligned */}
                        <div className="relative text-right">
                            <h3 className="font-goth text-[15vw] md:text-[8vw] leading-[0.8] text-[#f2f2f2] mix-blend-difference group-hover:text-[#ff00ff] transition-colors duration-300">
                                SONICS
                            </h3>
                            <div className="flex justify-end">
                                <p className="font-ethereal text-sm md:text-lg mt-4 max-w-xs text-neutral-300 border-r-2 border-[#ff00ff] pr-4 text-right opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                                    Audio experiments, noise scapes, and rhythmic structures.
                                </p>
                            </div>
                        </div>

                        {/* Bottom Action */}
                        <div className="flex justify-between items-end border-t border-white/20 pt-4 mt-4 opacity-60 group-hover:opacity-100 transition-opacity flex-row-reverse">
                            <span className="font-mono text-xs">STATUS: LIVE</span>
                            <span className="font-goth text-2xl group-hover:-translate-x-2 transition-transform duration-300">&larr;</span>
                        </div>
                    </div>
                </div>
            </Link>

        </div>

        {/* SECONDARY ITEMS - "The B-Sides" List */}
        <div className="w-full bg-[#0d0d0d] flex flex-col md:flex-row border-b border-white/20">
            {/* VOID */}
            <div className="w-full md:w-1/2 p-6 border-b md:border-b-0 md:border-r border-white/20 flex justify-between items-center opacity-50 cursor-not-allowed hover:opacity-70 transition-opacity">
                <div className="flex flex-col">
                    <span className="font-goth text-3xl text-neutral-500">THE VOID</span>
                    <span className="font-mono text-[10px] text-neutral-600">[ LOCKED_CONTENT ]</span>
                </div>
                <span className="font-mono text-xs border border-neutral-700 px-2 py-1">COMING SOON</span>
            </div>

            {/* RESEARCH */}
            <div className="w-full md:w-1/2 p-6 flex justify-between items-center opacity-50 cursor-not-allowed hover:opacity-70 transition-opacity">
                <div className="flex flex-col">
                    <span className="font-goth text-3xl text-neutral-500">RESEARCH</span>
                    <span className="font-mono text-[10px] text-neutral-600">[ DATA_ARCHIVE ]</span>
                </div>
                <span className="font-mono text-xs border border-neutral-700 px-2 py-1">COMING SOON</span>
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
