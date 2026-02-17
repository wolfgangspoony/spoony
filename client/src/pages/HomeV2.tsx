import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { Link } from "wouter";

// Reuse assets
import chromeLiquid from "@/assets/images/ethereal-chrome.png";
import bugGlitch from "@/assets/images/bug-glitch.png";

export default function HomeV2() {
  const { scrollYProgress } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  
  // Chaotic scroll: Things move at different speeds to create disarray/depth
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 10]);

  useEffect(() => {
    const updateMouse = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMouse);
    return () => window.removeEventListener("mousemove", updateMouse);
  }, []);

  return (
    <motion.div 
      className="min-h-screen bg-[#0d0d0d] text-[#f2f2f2] font-mono selection:bg-[#ff00ff] selection:text-white overflow-x-hidden cursor-crosshair"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      
      {/* 1. THE "LIVING" BACKGROUND - No longer just static */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Random floating words representing the internal monologue */}
        <motion.div style={{ y: y2, x: -100 }} className="absolute top-[20%] left-[10%] opacity-10 font-goth text-9xl whitespace-nowrap">
          NOISE NOISE NOISE
        </motion.div>
        <motion.div style={{ y: y3, x: 100 }} className="absolute top-[60%] right-[10%] opacity-10 font-tech text-xl max-w-xs text-right">
          <span className="block border-b border-white/20 mb-2">SYSTEM_STATUS:</span>
          ANXIETY: 85% <br/>
          CREATIVITY: 120% <br/>
          SLEEP: CRITICAL
        </motion.div>
      </div>

      {/* 2. HEADER: A MESSY DESK, NOT A NAV BAR */}
      <header className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-start pointer-events-none">
        <div className="pointer-events-auto mix-blend-exclusion">
           <Link href="/">
             <a className="font-goth text-6xl hover:text-[#00ff00] transition-colors leading-none block relative group">
               <span className="relative z-10">WEIRD CORNER</span>
               <span className="absolute top-1 left-1 text-[#ff00ff] opacity-0 group-hover:opacity-100 transition-opacity z-0 blur-sm">WEIRD CORNER</span>
             </a>
           </Link>
           <p className="font-tech text-xs mt-2 text-neutral-400 max-w-[200px]">
             > CURRENTLY: TRANSLATING THE NOISE <br/>
             > LOCATION: THE VOID
           </p>
        </div>

        <nav className="pointer-events-auto flex flex-col items-end gap-1 font-bold text-sm mix-blend-exclusion">
          {["PROJECTS", "THOUGHTS", "CONTACT", "ARCHIVE"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-[#00ff00] hover:line-through decoration-[#ff00ff] transition-all">
              [{item}]
            </a>
          ))}
        </nav>
      </header>

      {/* 3. HERO: THE CONVERSATION (Not a billboard) */}
      <section className="min-h-screen flex items-center px-6 relative z-10 pt-32">
        <div className="max-w-4xl mx-auto w-full relative">
           
           {/* The 'Vibe' visual - Abstract, organic, messy */}
           <motion.div style={{ rotate, y: y1 }} className="absolute -top-20 -right-20 w-64 h-64 md:w-96 md:h-96 opacity-50 mix-blend-screen pointer-events-none">
              <img src={chromeLiquid} className="w-full h-full object-contain filter hue-rotate-90 contrast-125" />
           </motion.div>

           <div className="space-y-12 relative z-20">
             <h1 className="text-4xl md:text-6xl font-bold leading-tight uppercase">
               <span className="bg-[#f2f2f2] text-black px-2 inline-block transform -rotate-2">I AM A TRANSLATOR.</span>
               <br/>
               <span className="text-transparent stroke-text hover:text-[#00ff00] transition-colors duration-500">I TAKE THE RAW,</span>
               <br/>
               <span className="italic font-serif font-light lowercase text-5xl md:text-7xl ml-12">the ugly, the loud,</span>
               <br/>
               <span className="text-[#ff00ff] block text-right">AND I MAKE IT CONSUMABLE.</span>
             </h1>

             <div className="flex flex-col md:flex-row gap-8 items-start border-l-2 border-[#00ff00] pl-6">
                <p className="font-tech text-sm md:text-base text-neutral-300 max-w-md leading-relaxed">
                  This isn't just a portfolio. It's a slice of my brain. It's messy, it's loud, and it's heavily curated to look like it isn't. 
                  <br/><br/>
                  <span className="text-[#00ff00]">> WELCOME TO THE BEAUTIFUL NIGHTMARE.</span>
                </p>
             </div>
           </div>

        </div>
      </section>

      {/* 4. THE STREAM: projects mixed with thoughts (The "Scrapbook") */}
      <section id="projects" className="py-32 px-6 relative z-10 bg-[#0d0d0d] border-t border-white/10">
        
        {/* Sticky decorative element */}
        <div className="sticky top-1/2 -translate-y-1/2 left-0 w-full pointer-events-none overflow-hidden opacity-20 z-0">
           <div className="text-[20vw] font-goth leading-none text-center animate-pulse">
             CHAOS
           </div>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 relative z-10">
           
           {/* Project 1: Large, dominant */}
           <div className="md:col-span-2 group cursor-none" onMouseEnter={() => setHoveredItem("view")} onMouseLeave={() => setHoveredItem(null)}>
              <div className="flex justify-between items-baseline mb-4 border-b border-white pb-2">
                 <h2 className="text-5xl md:text-7xl font-goth group-hover:text-[#00ff00] transition-colors">SONIC WARFARE</h2>
                 <span className="font-tech text-xs">[AUDIO_VISUAL]</span>
              </div>
              <div className="aspect-video bg-[#111] w-full relative overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
                 <img src={bugGlitch} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80" />
                 <p className="absolute bottom-8 left-8 max-w-lg text-lg font-light italic">
                   "Music for the end of the world, or maybe just for the ride home."
                 </p>
              </div>
           </div>

           {/* Thought Fragment (Text only) */}
           <div className="bg-[#1a1a1a] p-8 border border-white/10 flex flex-col justify-between min-h-[400px] hover:border-[#ff00ff] transition-colors transform hover:-rotate-1">
              <span className="font-tech text-[#ff00ff] text-xs">thought_stream_v9.txt</span>
              <p className="font-mono text-lg md:text-xl leading-relaxed">
                "Why does high fashion feel like survival gear? Maybe because existing looking this good is a war in itself. I want my art to feel like that armor."
              </p>
              <div className="font-goth text-4xl self-end text-neutral-600">
                SPOONY
              </div>
           </div>

           {/* Project 2: Vertical */}
           <div className="group relative" onMouseEnter={() => setHoveredItem("enter")} onMouseLeave={() => setHoveredItem(null)}>
              <div className="aspect-[4/5] bg-[#111] relative overflow-hidden border border-transparent group-hover:border-[#00ff00] transition-all">
                 <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
                 <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black to-transparent">
                    <h3 className="text-3xl font-bold uppercase mb-2">VOID GARDENING</h3>
                    <p className="font-tech text-xs text-neutral-400">INTERACTIVE WEBGL</p>
                 </div>
              </div>
           </div>

        </div>
      </section>

      {/* 5. FOOTER: THE SIGNATURE */}
      <footer className="py-24 px-6 border-t border-white/10 relative z-10 bg-black">
         <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-goth text-[15vw] leading-[0.8] text-[#1a1a1a] select-none hover:text-[#222] transition-colors">
              SPOONY
            </h2>
            <div className="mt-12 flex justify-center gap-8 font-tech text-xs tracking-widest">
               <a href="#" className="hover:text-[#00ff00]">[ INSTAGRAM ]</a>
               <a href="#" className="hover:text-[#00ff00]">[ TWITTER ]</a>
               <a href="#" className="hover:text-[#00ff00]">[ EMAIL ]</a>
            </div>
         </div>
      </footer>

      {/* CUSTOM CURSOR: Changes based on context */}
      <motion.div 
        className="fixed top-0 left-0 pointer-events-none z-[100] mix-blend-difference hidden md:flex items-center justify-center"
        animate={{ 
          x: mousePosition.x, 
          y: mousePosition.y,
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.1 }}
      >
        <div className={`
          transition-all duration-300 
          ${hoveredItem ? 'w-24 h-24 bg-white text-black' : 'w-4 h-4 bg-[#00ff00]'}
          rounded-full flex items-center justify-center font-bold text-xs uppercase tracking-widest
        `}>
          {hoveredItem}
        </div>
      </motion.div>

    </motion.div>
  );
}
