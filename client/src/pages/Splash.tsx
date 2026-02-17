import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";

// Reuse assets
import chromeLiquid from "@/assets/images/ethereal-chrome.png";

export default function Splash() {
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
    }, 800);
  };

  return (
    <div 
      className="h-screen w-full bg-[#0d0d0d] text-[#f2f2f2] overflow-hidden relative cursor-none flex items-center justify-center"
      onClick={handleEnter}
    >
      
      {/* 1. TEXTURE: Same "Spoony" turbulence as V3 */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.08]" 
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
      />

      {/* 2. CENTERPIECE: The "Weird Corner" Seal */}
      <AnimatePresence>
        {!isExiting && (
          <motion.div 
            className="relative z-10 flex flex-col items-center"
            exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            transition={{ duration: 0.5 }}
          >
            
            {/* The "Eye" - Liquid Chrome */}
            <motion.div 
              className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] mb-8"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
               <img 
                 src={chromeLiquid} 
                 className="w-full h-full object-contain filter invert contrast-125 brightness-150 drop-shadow-[0_0_20px_rgba(0,255,0,0.3)]" 
               />
            </motion.div>

            {/* The Text - Glitchy Entrance */}
            <div className="text-center mix-blend-difference space-y-4">
               <motion.h1 
                 className="font-goth text-6xl md:text-9xl tracking-tighter hover:text-[#00ff00] transition-colors duration-300 select-none"
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.2 }}
               >
                 SPOONY
               </motion.h1>
               
               <motion.p 
                 className="font-tech text-xs md:text-sm tracking-[0.5em] uppercase text-[#ff00ff] animate-pulse"
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 transition={{ delay: 0.5 }}
               >
                 [ CLICK_TO_ENTER ]
               </motion.p>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. TRANSITION OVERLAY */}
      <AnimatePresence>
        {isExiting && (
          <motion.div 
            className="absolute inset-0 bg-[#00ff00] z-50"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            exit={{ scaleY: 0 }}
            transition={{ duration: 0.8, ease: "circInOut" }}
          />
        )}
      </AnimatePresence>

      {/* 4. CUSTOM CURSOR */}
      <motion.div 
        className="fixed w-4 h-4 bg-[#ff00ff] rounded-full pointer-events-none z-[100] mix-blend-difference"
        animate={{ 
          x: mousePosition.x - 8, 
          y: mousePosition.y - 8,
          scale: isExiting ? 20 : 1
        }}
        transition={{ duration: 0.2 }}
      />

    </div>
  );
}
