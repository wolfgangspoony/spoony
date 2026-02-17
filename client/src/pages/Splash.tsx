import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";

export default function Splash() {
  const [location, setLocation] = useLocation();
  const [isExiting, setIsExiting] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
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
      className="h-screen w-full bg-[#0d0d0d] text-[#f2f2f2] overflow-hidden relative cursor-none flex items-center justify-center selection:bg-[#00ff00] selection:text-black"
      onClick={handleEnter}
    >
      
      {/* 1. RAW NOISE TEXTURE (Subtle but gritty) */}
      <div className="absolute inset-0 opacity-[0.15] pointer-events-none mix-blend-overlay"
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
      />

      <AnimatePresence>
        {!isExiting && (
          <motion.div 
            className="relative z-10 flex flex-col items-center justify-center w-full"
            exit={{ opacity: 0, filter: "blur(10px)" }}
            transition={{ duration: 0.3 }}
          >
            
            {/* MAIN TITLE - Raw, Brutalist, High Contrast */}
            <div 
              className="relative cursor-pointer group"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
               {/* Base Text */}
               <h1 className="font-goth text-[18vw] leading-[0.7] tracking-tighter text-[#e0e0e0] select-none mix-blend-difference z-20 relative transition-colors duration-100 group-hover:text-transparent group-hover:stroke-text-white">
                 SPOONY
               </h1>

               {/* The "Glitch" Layers - Only appear on hover */}
               {isHovered && (
                 <>
                   <motion.h1 
                     className="absolute top-0 left-0 font-goth text-[18vw] leading-[0.7] tracking-tighter text-[#00ff00] select-none z-10 mix-blend-screen pointer-events-none"
                     initial={{ x: 0, opacity: 0 }}
                     animate={{ x: [-5, 5, -2, 2, 0], opacity: 1 }}
                     transition={{ duration: 0.2, repeat: Infinity }}
                   >
                     SPOONY
                   </motion.h1>
                   <motion.h1 
                     className="absolute top-0 left-0 font-goth text-[18vw] leading-[0.7] tracking-tighter text-[#ff00ff] select-none z-10 mix-blend-screen pointer-events-none"
                     initial={{ x: 0, opacity: 0 }}
                     animate={{ x: [5, -5, 2, -2, 0], opacity: 1 }}
                     transition={{ duration: 0.2, repeat: Infinity, delay: 0.05 }}
                   >
                     SPOONY
                   </motion.h1>
                 </>
               )}
            </div>

            {/* Subtext - Technical Data */}
            <div className="mt-12 flex items-center gap-4 font-tech text-xs tracking-widest text-[#666]">
              <span className="w-2 h-2 bg-[#00ff00] animate-pulse rounded-full" />
              <span className="uppercase">[ SYSTEM_READY ]</span>
              <span className="hidden md:inline text-[#333]">|</span>
              <span className="hidden md:inline uppercase hover:text-[#00ff00] transition-colors">CLICK_ANYWHERE_TO_ENTER</span>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. TRANSITION - Hard Green Wipe */}
      <AnimatePresence>
        {isExiting && (
          <motion.div 
            className="absolute inset-0 z-50 bg-[#00ff00] flex items-center justify-center"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            exit={{ scaleY: 0 }}
            transition={{ duration: 0.4, ease: "circInOut" }}
          >
            <motion.div 
              className="font-goth text-black text-9xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              LOADING...
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. CUSTOM CURSOR - Crosshair */}
      <motion.div 
        className="fixed w-8 h-8 pointer-events-none z-[100] mix-blend-difference flex items-center justify-center"
        animate={{ 
          x: mousePosition.x - 16, 
          y: mousePosition.y - 16,
          rotate: isHovered ? 45 : 0,
          scale: isHovered ? 1.5 : 1
        }}
        transition={{ duration: 0.1 }}
      >
        <div className="absolute w-full h-[1px] bg-white" />
        <div className="absolute h-full w-[1px] bg-white" />
      </motion.div>

    </div>
  );
}
