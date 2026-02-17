import { useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Navigation } from "@/components/Navigation";

// Import Assets
import chromeLiquid from "@/assets/images/ethereal-chrome.png";
import bugGlitch from "@/assets/images/bug-glitch.png";
import paperRip from "@/assets/textures/paper-rip.png";

export default function Home() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 400]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -200]);
  const rotate = useTransform(scrollY, [0, 1000], [0, 180]);
  
  // Parallax Text skew
  const skewVelocity = useSpring(0, { stiffness: 400, damping: 90 });
  useEffect(() => {
    return scrollY.on("change", (latest) => {
      const diff = latest - (scrollY.getPrevious() || 0);
      skewVelocity.set(diff * 0.1);
    });
  }, [scrollY, skewVelocity]);
  
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMouse = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMouse);
    return () => window.removeEventListener("mousemove", updateMouse);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden selection:bg-acid selection:text-black cursor-none">
      <Navigation />
      
      {/* Custom Cursor Follower - The "Soul" - NOW MORE AGGRESSIVE */}
      <motion.div 
        className="fixed w-8 h-8 bg-acid rounded-full z-[100] pointer-events-none mix-blend-difference top-0 left-0"
        animate={{ 
          x: mousePosition.x - 16, 
          y: mousePosition.y - 16,
          scale: [1, 1.5, 1],
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      />
      <motion.div 
        className="fixed w-32 h-32 border border-acid/50 rounded-full z-[99] pointer-events-none top-0 left-0"
        animate={{ 
          x: mousePosition.x - 64, 
          y: mousePosition.y - 64 
        }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      />

      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <motion.img 
            src={chromeLiquid} 
            alt="Ethereal Chrome" 
            className="absolute top-1/2 left-1/2 w-[90vw] md:w-[800px] h-[80vw] md:h-[800px] object-contain opacity-100 mix-blend-hard-light filter contrast-125 brightness-125"
            style={{ x: "-50%", y: "-50%", rotate: rotate }}
          />
        </div>

        {/* Foreground Content */}
        <div className="relative z-10 text-center mix-blend-difference px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ skewX: skewVelocity }}
          >
            <h1 className="font-goth text-[18vw] md:text-[20vw] leading-[0.7] text-white tracking-tighter select-none relative">
              DIGITAL<br/>
              <span className="text-acid outline-text relative z-10 block -mt-[0.2em] mix-blend-exclusion">GARDEN</span>
            </h1>
          </motion.div>
          
          <motion.div 
            className="mt-12 font-tech text-xs md:text-sm tracking-[0.3em] md:tracking-[0.5em] text-acid border border-acid px-6 py-2 uppercase inline-block hover:bg-acid hover:text-black transition-colors"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
          >
            EST. 2026 // CHAOS & ORDER
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-10 font-tech text-xs animate-pulse text-acid">
          SCROLL_TO_ENTER_VOID [↓]
        </div>
      </section>

      {/* CHAOS COLLAGE SECTION */}
      <section id="works" className="relative min-h-screen py-24 px-4 bg-neutral-900 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 -mt-16 z-20">
             <img src={paperRip} className="w-full h-full object-cover invert opacity-80" alt="rip" />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 relative z-10 items-center">
          
          {/* Visual Block - The "Nasty" */}
          <div className="relative h-[600px] group order-2 md:order-1">
            <motion.div style={{ y: y1 }} className="absolute inset-0 z-10">
              <img 
                src={bugGlitch} 
                alt="Glitch Bug" 
                className="w-full h-full object-cover grayscale contrast-150 brightness-75 hover:invert transition-all duration-100"
              />
              {/* Glitch Overlay */}
              <div className="absolute inset-0 bg-acid/20 mix-blend-color-dodge opacity-50" />
            </motion.div>
            
            {/* Decorative UI elements */}
            <div className="absolute -right-12 -top-12 w-64 h-64 border-[20px] border-acid/20 rounded-full animate-spin-slow z-0 mix-blend-difference" />
            <div className="absolute -left-12 top-1/4 font-tech text-xs -rotate-90 text-acid bg-black px-2">
              Specimen_001 // ERROR
            </div>
          </div>

          {/* Text Block */}
          <div className="flex flex-col justify-center space-y-8 order-1 md:order-2 mix-blend-exclusion text-white">
            <h2 className="font-ethereal text-7xl md:text-9xl font-black text-white leading-[0.8] -ml-20 z-20 mix-blend-difference">
              Beautiful<br/>
              <span className="italic text-acid">Nightmares</span>
            </h2>
            <p className="font-tech text-white/80 text-lg leading-relaxed border-l-4 border-acid pl-6 bg-black/50 p-6 backdrop-blur-md -rotate-1 max-w-md ml-auto">
              I collect the fragments of the internet that shouldn't exist. 
              Glitches, lost data, and the static between stations.
            </p>
            <div className="flex gap-4">
                <button className="px-8 py-4 bg-acid text-black font-tech font-bold hover:bg-white transition-all -rotate-3 hover:rotate-0 shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)]">
                VIEW_PROJECTS
                </button>
            </div>
          </div>

        </div>
      </section>

      {/* AUDIO SECTION - ETHEREAL */}
      <section id="audio" className="min-h-screen bg-black relative flex items-center overflow-hidden py-24">
        {/* Abstract Background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-900/40 via-black to-black animate-pulse" />
        
        <div className="max-w-6xl mx-auto w-full relative z-10 px-4">
          <div className="flex flex-col md:flex-row items-end justify-between border-b-4 border-white pb-8 mb-12">
            <h2 className="font-goth text-[15vw] md:text-9xl text-white leading-none mix-blend-exclusion">SONIC<br/>WARFARE</h2>
            <span className="font-tech text-acid mb-4 animate-bounce">LISTEN_AT_YOUR_OWN_RISK</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-l border-t border-neutral-800">
            {[1, 2, 3].map((track) => (
              <div key={track} className="border-r border-b border-neutral-800 p-8 hover:bg-acid hover:text-black transition-colors group cursor-pointer h-96 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/src/assets/textures/noise.png')] opacity-20 pointer-events-none mix-blend-overlay"></div>
                
                <div className="flex justify-between items-start z-10">
                  <span className="font-tech text-xs">0{track}</span>
                  <span className="font-tech text-xs opacity-0 group-hover:opacity-100">PLAYING...</span>
                </div>
                
                <h3 className="font-ethereal text-4xl z-10 transform group-hover:translate-x-4 transition-transform">Track_0{track}</h3>
                
                <div className="w-full h-1 bg-current transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left z-10" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-acid py-24 px-4 relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'url("/src/assets/textures/noise.png")', backgroundSize: '200px' }} 
        />
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end relative z-10">
          <div>
            <h2 className="font-goth text-black text-[12vw] leading-[0.8]">END_OF<br/>LINE</h2>
          </div>
          <div className="font-tech text-black text-right mt-8 md:mt-0 font-bold text-xl">
            <p className="uppercase tracking-widest">Designed in the void</p>
            <p>© 2026 WEIRD CORNER</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
