import { useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Navigation } from "@/components/Navigation";

// Import Assets
import chromeLiquid from "@/assets/images/ethereal-chrome.png";
import bugGlitch from "@/assets/images/bug-glitch.png";
import paperRip from "@/assets/textures/paper-rip.png";

export default function Home() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 300]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -200]);
  const rotate = useTransform(scrollY, [0, 1000], [0, 45]);
  
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMouse = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMouse);
    return () => window.removeEventListener("mousemove", updateMouse);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden selection:bg-acid selection:text-black cursor-crosshair">
      <Navigation />
      
      {/* Custom Cursor Follower - The "Soul" */}
      <motion.div 
        className="fixed w-64 h-64 bg-acid/10 rounded-full blur-[100px] pointer-events-none z-0 mix-blend-screen"
        animate={{ 
          x: mousePosition.x - 128, 
          y: mousePosition.y - 128 
        }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
      />

      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <motion.img 
            src={chromeLiquid} 
            alt="Ethereal Chrome" 
            className="absolute top-1/2 left-1/2 w-[800px] h-[800px] object-contain opacity-80 mix-blend-hard-light"
            style={{ x: "-50%", y: "-50%", rotate: rotate }}
          />
        </div>

        {/* Foreground Content */}
        <div className="relative z-10 text-center mix-blend-difference px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.5, ease: "anticipate" }}
          >
            <h1 className="font-goth text-[12vw] md:text-[15vw] leading-[0.8] text-white tracking-tighter select-none">
              DIGITAL<br/>
              <span className="text-acid outline-text">GARDEN</span>
            </h1>
          </motion.div>
          
          <motion.div 
            className="mt-8 font-tech text-xs md:text-sm tracking-[0.3em] md:tracking-[0.5em] text-neutral-400 bg-black/40 inline-block px-4 py-1 backdrop-blur-sm border border-white/10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
          >
            EST. 2026 // CHAOS & ORDER
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-10 font-tech text-xs animate-pulse">
          SCROLL_TO_ENTER_VOID [↓]
        </div>
      </section>

      {/* CHAOS COLLAGE SECTION */}
      <section id="works" className="relative min-h-screen py-24 px-4 bg-neutral-900">
        <div className="absolute top-0 left-0 w-full h-24 -mt-12 z-20">
             <img src={paperRip} className="w-full h-full object-cover invert" alt="rip" />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 relative z-10">
          
          <div className="flex flex-col justify-center space-y-8">
            <h2 className="font-ethereal text-5xl md:text-8xl font-bold text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
              Beautiful<br/>Nightmares
            </h2>
            <p className="font-tech text-neutral-400 text-base md:text-lg leading-relaxed border-l-2 border-acid pl-6 backdrop-blur-sm bg-black/20 p-4 rounded-r-lg">
              I collect the fragments of the internet that shouldn't exist. 
              Glitches, lost data, and the static between stations.
            </p>
            <button className="self-start px-8 py-3 bg-acid text-black font-tech font-bold hover:bg-white hover:scale-105 active:scale-95 transition-all skew-x-[-12deg] shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.5)]">
              VIEW_PROJECTS
            </button>
          </div>

          {/* Visual Block - The "Nasty" */}
          <div className="relative h-[600px] group">
            <motion.div style={{ y: y1 }} className="absolute inset-0 z-10">
              <img 
                src={bugGlitch} 
                alt="Glitch Bug" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300 contrast-150"
              />
              {/* Glitch Overlay */}
              <div className="absolute inset-0 bg-acid/20 opacity-0 group-hover:opacity-100 mix-blend-overlay transition-opacity" />
            </motion.div>
            
            {/* Decorative UI elements */}
            <div className="absolute -right-8 -bottom-8 w-32 h-32 border border-white/20 rounded-full animate-spin-slow z-0" />
            <div className="absolute -left-12 top-1/4 font-tech text-xs rotate-90 text-acid">
              Specimen_001 // ERROR
            </div>
          </div>
        </div>
      </section>

      {/* AUDIO SECTION - ETHEREAL */}
      <section id="audio" className="min-h-screen bg-black relative flex items-center overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-900/20 to-black" />
        
        <div className="max-w-6xl mx-auto w-full relative z-10 px-4">
          <div className="flex flex-col md:flex-row items-end justify-between border-b border-white/20 pb-8 mb-12">
            <h2 className="font-goth text-8xl text-white">SONIC<br/>WARFARE</h2>
            <span className="font-tech text-neutral-500 mb-4">LISTEN_AT_YOUR_OWN_RISK</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map((track) => (
              <div key={track} className="border border-neutral-800 p-6 hover:bg-white/5 transition-colors group cursor-pointer">
                <div className="w-full aspect-square bg-neutral-900 mb-4 overflow-hidden relative">
                   <div className="absolute inset-0 bg-neutral-800 group-hover:bg-acid/20 transition-colors" />
                   <div className="absolute inset-0 flex items-center justify-center font-goth text-4xl opacity-0 group-hover:opacity-100 text-white transition-opacity">
                     PLAY
                   </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-ethereal text-2xl text-white">Track_0{track}</h3>
                    <p className="font-tech text-xs text-neutral-500">Experimental / Noise</p>
                  </div>
                  <span className="font-tech text-acid text-xs">03:4{track}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-acid py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end">
          <div>
            <h2 className="font-goth text-black text-6xl">END_OF_LINE</h2>
          </div>
          <div className="font-tech text-black text-right mt-8 md:mt-0">
            <p>DESIGNED IN THE VOID</p>
            <p>© 2026 WEIRD CORNER</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
