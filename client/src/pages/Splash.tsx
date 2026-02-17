import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "wouter";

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
      className="h-screen w-full bg-[#0d0d0d] text-[#f2f2f2] overflow-hidden relative cursor-none flex flex-col items-center justify-center font-mono"
      onClick={handleEnter}
    >
      
      {/* 1. BACKGROUND: Pure digital static, no images */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none"
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
      />

      <AnimatePresence>
        {!isExiting && (
          <motion.div 
            className="relative z-10 flex flex-col items-center gap-12"
            exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
            transition={{ duration: 0.5 }}
          >
            
            {/* MAIN TITLE - Massive, clean, aggressive */}
            <div className="relative group">
               <h1 className="font-goth text-[15vw] leading-[0.7] tracking-tighter text-white select-none mix-blend-difference group-hover:text-[#00ff00] transition-colors duration-100">
                 SPOONY
               </h1>
               <div className="absolute top-0 left-0 w-full h-full text-[15vw] leading-[0.7] tracking-tighter text-[#ff00ff] opacity-0 group-hover:opacity-50 group-hover:translate-x-2 transition-all duration-75 pointer-events-none font-goth mix-blend-screen">
                 SPOONY
               </div>
            </div>

            {/* CALL TO ACTION - Blinking Cursor style */}
            <div className="flex flex-col items-center gap-2">
               <p className="font-tech text-xs tracking-[0.5em] text-[#666]">
                 EST. 2026 // WEIRD_CORNER
               </p>
               <motion.button 
                 className="mt-8 px-8 py-3 border border-[#333] hover:border-[#00ff00] hover:bg-[#00ff00] hover:text-black transition-all duration-300 font-tech text-sm uppercase tracking-widest"
                 whileHover={{ scale: 1.05 }}
                 whileTap={{ scale: 0.95 }}
               >
                 [ ENTER_SYSTEM ]
               </motion.button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. TRANSITION OVERLAY - The "Power Off" Effect */}
      <AnimatePresence>
        {isExiting && (
          <motion.div 
            className="absolute inset-0 z-50 bg-white"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            exit={{ scaleY: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          />
        )}
      </AnimatePresence>

      {/* 4. CUSTOM CURSOR */}
      <motion.div 
        className="fixed w-4 h-4 bg-[#00ff00] rounded-none pointer-events-none z-[100] mix-blend-difference rotate-45"
        animate={{ 
          x: mousePosition.x - 8, 
          y: mousePosition.y - 8,
          scale: isExiting ? 0 : 1
        }}
        transition={{ duration: 0.1 }}
      />

    </div>
  );
}
