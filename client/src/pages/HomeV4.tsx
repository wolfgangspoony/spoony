import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, useVelocity, useAnimationFrame } from "framer-motion";
import { Link } from "wouter";

// Reuse assets
import chromeLiquid from "@/assets/images/ethereal-chrome.png";
import bugGlitch from "@/assets/images/bug-glitch.png";

// Custom Hook for Smooth Scroll / Momentum
function useSmoothScroll(containerRef: React.RefObject<HTMLElement>) {
  const scrollY = useMotionValue(0);
  const scrollVelocity = useVelocity(scrollY);
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      scrollY.set(window.scrollY);
      setIsScrolling(true);
      const timeout = setTimeout(() => setIsScrolling(false), 100);
      return () => clearTimeout(timeout);
    };
    window.addEventListener("scroll", updateScroll);
    return () => window.removeEventListener("scroll", updateScroll);
  }, [scrollY]);

  return { scrollY, scrollVelocity, isScrolling };
}

export default function HomeV4() {
  const { scrollYProgress } = useScroll();
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  // Parallax / Chaos variables
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 400]); // Deep parallax
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]); // Counter parallax
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 15]);
  const skew = useTransform(scrollYProgress, [0, 0.5, 1], [0, 5, 0]); // Scroll skew
  const marqueeX = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  
  // Audio Player State (Mock)
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const updateMouse = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMouse);
    return () => window.removeEventListener("mousemove", updateMouse);
  }, []);

  const works = [
    { id: "01", title: "BEAUTIFUL NIGHTMARES", type: "Visuals", price: "NFS", tag: "DREAM_LOG" },
    { id: "02", title: "SONIC WARFARE", type: "Audio", price: "LISTEN", tag: "FREQUENCY" },
    { id: "03", title: "VOID GARDENING", type: "Interactive", price: "ENTER", tag: "SIMULATION" },
    { id: "04", title: "GLITCH STUDY_09", type: "Research", price: "READ", tag: "DATA_ROT" },
    { id: "05", title: "RAW DATA", type: "Archive", price: "VIEW", tag: "DUMP" },
    { id: "06", title: "SYSTEM DECAY", type: "Log", price: "OPEN", tag: "ERROR" },
  ];

  return (
    <motion.div 
      ref={containerRef}
      className="min-h-screen bg-[#030303] text-[#e0e0e0] font-mono selection:bg-[#ff00ff] selection:text-black overflow-x-hidden relative cursor-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      
      {/* GLOBAL NOISE & SCANLINES - REFINED */}
      <div className="fixed inset-0 pointer-events-none z-50 mix-blend-overlay opacity-[0.12]" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
      />
      {/* Vignette */}
      <div className="fixed inset-0 pointer-events-none z-50 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />

      {/* 1. HEADER: MONUMENTAL & BROKEN */}
      <header className="relative min-h-screen flex flex-col justify-between pt-12 pb-12 px-6 overflow-hidden">
        
        {/* Navigation - Scattered */}
        <nav className="flex justify-between items-start z-20 font-tech text-xs uppercase tracking-widest mix-blend-difference">
           <div className="flex flex-col gap-1">
              <Link href="/"><a className="hover:text-[#00ff00] transition-colors">[ RESET_SIGNAL ]</a></Link>
              <span className="opacity-50">VER: 4.0.2</span>
           </div>
           <div className="flex flex-col text-right gap-1">
              <button onClick={() => setIsPlaying(!isPlaying)} className="hover:text-[#ff00ff] transition-colors">
                {isPlaying ? "■ STOP_AUDIO" : "▶ PLAY_NOISE"}
              </button>
              <span className="opacity-50">VOL: 85%</span>
           </div>
        </nav>

        {/* The Title - Overlapping, Huge, Clashing Fonts */}
        <div className="relative z-10 my-auto">
           {/* "High Fashion" Element - Elegant Serif */}
           <motion.div style={{ x: y2 }} className="text-[10vw] md:text-[8vw] font-serif italic text-white mix-blend-overlay absolute -top-20 left-0 md:left-20 opacity-60 pointer-events-none">
             High Fashion
           </motion.div>
           
           {/* "Survivalism" Element - Brutal Sans */}
           <motion.h1 
             className="text-[18vw] leading-[0.75] font-goth tracking-tighter text-[#e0e0e0] relative z-10 mix-blend-exclusion"
             style={{ skewX: skew }}
           >
             SPOONY
           </motion.h1>

           {/* "Tech" Element - Glitch overlay */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none mix-blend-difference">
              <motion.div 
                animate={{ x: [-2, 2, -2], opacity: [0.5, 0.8, 0.5] }} 
                transition={{ repeat: Infinity, duration: 0.1 }}
                className="text-[18vw] leading-[0.75] font-goth tracking-tighter text-[#00ff00] opacity-50 absolute top-0 left-1"
              >
                SPOONY
              </motion.div>
           </div>
        </div>

        {/* Bottom Marquee - Angled */}
        <div className="absolute bottom-20 left-0 w-full rotate-[-2deg] bg-[#ff00ff] text-black overflow-hidden py-2 border-y-2 border-white z-20 mix-blend-hard-light">
           <motion.div style={{ x: marqueeX }} className="whitespace-nowrap font-bold text-lg tracking-widest uppercase">
             {Array(10).fill("SURVIVALISM // BEAUTIFUL NIGHTMARES // STATIC // ").join("")}
           </motion.div>
        </div>

        {/* Abstract Fluid - Deep Layer */}
        <motion.div style={{ y: y1, rotate }} className="absolute bottom-0 right-0 w-[60vw] h-[60vw] opacity-40 mix-blend-exclusion pointer-events-none z-0">
           <img src={chromeLiquid} className="w-full h-full object-contain filter invert sepia contrast-125" />
        </motion.div>
      </header>

      {/* 2. THE CHAOS GRID - Broken Masonry */}
      <section className="relative z-20 px-4 md:px-12 py-32 bg-[#0a0a0a] min-h-screen">
         
         {/* Floating Section Title */}
         <div className="sticky top-12 z-30 mb-24 mix-blend-difference pointer-events-none">
            <h2 className="text-6xl md:text-9xl font-goth text-transparent stroke-text-white opacity-30">ARTIFACTS</h2>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-12 gap-y-32 gap-x-8 relative">
            
            {works.map((work, i) => (
              <motion.div 
                key={i}
                className={`
                  relative group
                  ${i % 3 === 0 ? 'md:col-span-8 md:col-start-1' : ''}
                  ${i % 3 === 1 ? 'md:col-span-4 md:col-start-9 mt-24' : ''}
                  ${i % 3 === 2 ? 'md:col-span-6 md:col-start-4 -mt-12' : ''}
                `}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{ y: useTransform(scrollYProgress, [0, 1], [0, (i % 2 === 0 ? -50 : 50)]) }} // Varying scroll speeds
              >
                 {/* The "Card" Frame - Brutalist Border */}
                 <div className="relative border-l-2 border-[#333] pl-4 md:pl-8 pb-8 hover:border-[#00ff00] transition-colors duration-500">
                    
                    {/* Header Info */}
                    <div className="flex justify-between items-baseline mb-4 opacity-50 group-hover:opacity-100 transition-opacity">
                       <span className="font-tech text-xs bg-[#222] text-white px-2 py-1 rounded-sm">
                         {work.tag}
                       </span>
                       <span className="font-goth text-2xl">{work.id}</span>
                    </div>

                    {/* Image Area - The "Portal" */}
                    <div className="relative overflow-hidden bg-[#111] aspect-video group-hover:rounded-[2rem] transition-all duration-700 ease-out">
                       <img 
                         src={bugGlitch} 
                         className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
                       />
                       
                       {/* CRT Scanline Overlay (Only on hover) */}
                       <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_2px,3px_100%] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                       
                       {/* Glitch Slice (CSS animation would go here, simplified for now) */}
                       <div className="absolute top-1/2 left-0 w-full h-1 bg-white mix-blend-difference opacity-0 group-hover:opacity-50 transition-opacity duration-100 delay-75" />
                    </div>

                    {/* Title & Description - Appears on Hover */}
                    <div className="mt-6 flex justify-between items-end">
                       <div>
                          <h3 className="text-4xl md:text-5xl font-goth leading-none group-hover:text-[#00ff00] transition-colors duration-300">
                            {work.title}
                          </h3>
                          <p className="font-tech text-sm text-neutral-500 mt-2 max-w-xs group-hover:text-white transition-colors">
                            Experimental data from the void. Corruption level: 34%.
                          </p>
                       </div>
                       
                       {/* Action Button - Glitchy */}
                       <button className="hidden md:block font-bold text-xl hover:bg-white hover:text-black px-4 py-2 border border-white transition-all uppercase tracking-widest">
                          [{work.price}]
                       </button>
                    </div>
                 </div>
              </motion.div>
            ))}

         </div>
      </section>

      {/* 3. MANIFESTO: THE "STICKER BOMB" WALL */}
      <section className="py-40 bg-[#e0e0e0] text-black relative overflow-hidden">
         {/* Background Texture: Crumpled Paper */}
         <div className="absolute inset-0 opacity-50 mix-blend-multiply"
              style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/crpled-paper.png")` }} 
         />
         
         <div className="max-w-6xl mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            {/* Left Col: The Statement */}
            <div className="space-y-8">
               <h3 className="font-tech text-xs uppercase tracking-widest border-b border-black inline-block pb-1">
                 // MANIFESTO_V4.TXT
               </h3>
               <p className="text-3xl md:text-5xl font-bold leading-tight uppercase tracking-tight">
                 "I am a <span className="bg-black text-white px-2 italic font-serif">Translator</span> of the noise."
               </p>
               <p className="font-mono text-sm md:text-base leading-relaxed max-w-md border-l-2 border-[#ff00ff] pl-4">
                 From the struggling city to your screen. I take the raw, the ugly, the loud, and I make it consumable. This isn't a portfolio; it's a slice of my brain.
               </p>
            </div>

            {/* Right Col: Visual Chaos / "Stickers" */}
            <div className="relative h-[400px] w-full border-2 border-black border-dashed flex items-center justify-center bg-white p-8 rotate-2">
               <div className="absolute top-4 left-4 w-4 h-4 bg-black rounded-full animate-ping" />
               <p className="font-goth text-6xl text-center leading-none mix-blend-exclusion">
                 HIGH<br/>FASHION<br/>SURVIVALISM
               </p>
               {/* "Stickers" placed randomly */}
               <div className="absolute -top-6 -right-6 bg-[#00ff00] text-black p-4 rotate-12 font-bold border border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                 EST. 2026
               </div>
               <div className="absolute -bottom-8 left-12 bg-[#ff00ff] text-white p-2 -rotate-6 font-tech text-xs border border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                 NOISE_CANCELLING: OFF
               </div>
            </div>

         </div>
      </section>

      {/* 4. FOOTER: SYSTEM SHUTDOWN */}
      <footer className="bg-[#050505] py-32 px-8 border-t border-[#333] relative overflow-hidden text-center">
         <div className="max-w-4xl mx-auto space-y-12">
            <h2 className="text-[10vw] font-goth leading-none text-[#222] select-none hover:text-[#333] transition-colors cursor-help">
               OFFLINE
            </h2>
            
            <div className="flex flex-col md:flex-row justify-center gap-8 font-tech text-xs tracking-[0.2em] text-neutral-500">
               <a href="#" className="hover:text-white hover:line-through decoration-[#ff00ff]">[ INSTAGRAM ]</a>
               <a href="#" className="hover:text-white hover:line-through decoration-[#00ff00]">[ TWITTER ]</a>
               <a href="#" className="hover:text-white hover:line-through decoration-[#ff00ff]">[ EMAIL ]</a>
            </div>

            <p className="text-[10px] text-[#333] mt-12 font-mono">
              SYSTEM_ID: SPOONY_OS_V4 // MEMORY_LEAK_DETECTED
            </p>
         </div>
      </footer>

      {/* CUSTOM CURSOR: DYNAMIC & REACTIVE */}
      <motion.div 
        className="fixed top-0 left-0 pointer-events-none z-[100] mix-blend-difference hidden md:block"
        animate={{ x: mousePosition.x - 20, y: mousePosition.y - 20 }}
      >
         <div className={`
           relative flex items-center justify-center transition-all duration-300
           ${hoveredIndex !== null ? 'w-24 h-24' : 'w-10 h-10'}
         `}>
            {/* Outer Ring */}
            <div className={`absolute inset-0 border border-[#00ff00] rounded-full transition-all duration-300 ${hoveredIndex !== null ? 'opacity-100 scale-100 border-2' : 'opacity-50 scale-75 border-dashed'}`} />
            
            {/* Inner Dot / Label */}
            <div className="relative z-10 text-[10px] font-bold text-[#00ff00] text-center leading-none">
              {hoveredIndex !== null ? "ACCESS" : "+"}
            </div>

            {/* Crosshairs */}
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[#00ff00] opacity-20" />
            <div className="absolute top-0 left-1/2 w-[1px] h-full bg-[#00ff00] opacity-20" />
         </div>
      </motion.div>

    </motion.div>
  );
}
