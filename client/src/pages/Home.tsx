import { useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";

// Import Assets
import chromeLiquid from "@/assets/images/ethereal-chrome.png";
import bugGlitch from "@/assets/images/bug-glitch.png";
import paperRip from "@/assets/textures/paper-rip.png";

export default function Home() {
  const [location, setLocation] = useLocation();
  const [isExiting, setIsExiting] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMouse = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMouse);
    return () => window.removeEventListener("mousemove", updateMouse);
  }, []);

  const handleEnter = () => {
    setIsExiting(true);
    setTimeout(() => {
      setLocation("/enter");
    }, 600);
  };

  return (
    <div 
      className="min-h-screen bg-black text-white overflow-hidden cursor-none relative"
      onClick={handleEnter}
    >
      {/* NOISE OVERLAY - ALWAYS ON */}
      <div className="absolute inset-0 z-50 pointer-events-none opacity-[0.15] mix-blend-overlay"
           style={{ backgroundImage: 'url("/src/assets/textures/noise.png")', backgroundSize: '150px' }} 
      />

      {/* Custom Cursor Follower - The "Soul" - Aggressive Version */}
      <motion.div 
        className="fixed w-[300px] h-[300px] bg-acid/20 rounded-full blur-[80px] pointer-events-none z-10 mix-blend-difference"
        animate={{ 
          x: mousePosition.x - 150, 
          y: mousePosition.y - 150,
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{ 
          scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          type: "spring", stiffness: 100, damping: 30 
        }}
      />

      <AnimatePresence>
        {isExiting && (
          <motion.div 
            className="fixed inset-0 z-[100] bg-acid mix-blend-difference pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0, 1, 1] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, times: [0, 0.2, 0.4, 0.6, 1] }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!isExiting && (
          <motion.section 
            className="relative h-screen w-full flex items-center justify-center overflow-hidden"
            exit={{ opacity: 0, filter: "contrast(200%) brightness(50%)" }} 
            transition={{ duration: 0.3 }}
          >
            {/* LAYER 1: GRITTY TEXTURE BASE */}
            <div className="absolute inset-0 z-0 opacity-40">
               <motion.img 
                 src={paperRip} 
                 className="w-full h-full object-cover invert opacity-30 scale-110"
                 animate={{ x: [-10, 10, -10] }}
                 transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
               />
            </div>

            {/* LAYER 2: THE GLITCH BUG (Hidden/Subtle) */}
            <div className="absolute top-0 right-0 w-full h-full z-0 opacity-20 mix-blend-exclusion">
               <img src={bugGlitch} className="w-full h-full object-cover grayscale" />
            </div>

            {/* LAYER 3: CHROME LIQUID (The Centerpiece) */}
            <div className="absolute inset-0 z-10 flex items-center justify-center">
              <motion.img 
                src={chromeLiquid} 
                alt="Ethereal Chrome" 
                className="w-[90vw] md:w-[800px] h-[90vw] md:h-[800px] object-contain opacity-90 mix-blend-hard-light filter contrast-125 brightness-125"
                animate={{ 
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.05, 0.95, 1]
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>

            {/* LAYER 4: TYPOGRAPHY (The Message) */}
            <div className="relative z-20 flex flex-col items-center justify-center mix-blend-difference">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, ease: "anticipate" }}
                className="relative"
              >
                {/* Glitchy Text Layers */}
                <h1 className="font-goth text-[18vw] leading-[0.7] text-white tracking-tighter select-none relative z-10 text-shadow-glitch">
                  DIGITAL
                </h1>
                <h1 className="font-goth text-[18vw] leading-[0.7] text-transparent stroke-white text-stroke-2 tracking-tighter select-none absolute top-0 left-1 z-0 opacity-50 mix-blend-overlay">
                  DIGITAL
                </h1>
                
                <div className="relative">
                  <h1 className="font-goth text-[18vw] leading-[0.7] text-acid tracking-tighter select-none mix-blend-exclusion blur-sm absolute top-0 left-0 w-full text-center">
                    GARDEN
                  </h1>
                  <h1 className="font-goth text-[18vw] leading-[0.7] text-white tracking-tighter select-none relative z-10">
                    GARDEN
                  </h1>
                </div>
              </motion.div>
              
              <motion.div 
                className="mt-24 font-tech text-xs md:text-sm tracking-[0.8em] text-white border-b border-acid pb-1 uppercase group overflow-hidden relative"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
              >
                <span className="relative z-10 group-hover:text-black transition-colors duration-300">Initialize_Sequence</span>
                <div className="absolute inset-0 bg-acid transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-0" />
              </motion.div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
