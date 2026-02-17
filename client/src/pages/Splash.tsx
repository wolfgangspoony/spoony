import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";

// Reuse assets - bringing back the chrome but using it atmospherically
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
    }, 1000); // Slightly longer for the "cool animation"
  };

  return (
    <div 
      className="h-screen w-full bg-[#0d0d0d] text-[#f2f2f2] overflow-hidden relative cursor-pointer flex flex-col items-center justify-center"
      onClick={handleEnter}
    >
      
      {/* 1. ATMOSPHERE: Floating chrome refractions in background (Blurry, Dreamy) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
         <motion.div 
           className="absolute top-1/2 left-1/2 w-[800px] h-[800px] -translate-x-1/2 -translate-y-1/2 opacity-20 mix-blend-screen blur-[50px]"
           animate={{ 
             rotate: 360,
             scale: [1, 1.2, 1]
           }}
           transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
         >
            <img src={chromeLiquid} className="w-full h-full object-cover" />
         </motion.div>
      </div>

      <AnimatePresence>
        {!isExiting && (
          <motion.div 
            className="relative z-10 flex flex-col items-center"
            exit={{ opacity: 0, scale: 3, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            
            {/* MAIN TITLE - The Portal */}
            <motion.div 
              className="relative group"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
            >
               <h1 className="font-goth text-[12vw] md:text-[15vw] leading-[0.7] tracking-tighter text-[#e0e0e0] select-none mix-blend-difference drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                 SPOONY
               </h1>
               
               {/* Hover Glow */}
               <motion.div 
                 className="absolute inset-0 blur-[20px] opacity-0 group-hover:opacity-40 transition-opacity duration-500"
                 style={{
                   background: "radial-gradient(circle, rgba(0,255,0,0.5) 0%, rgba(255,0,255,0.2) 50%, transparent 70%)"
                 }}
               />
            </motion.div>

            {/* Subtle Invitation */}
            <motion.p 
              className="mt-12 font-tech text-xs tracking-[0.8em] uppercase text-[#666] group-hover:text-white transition-colors duration-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
            >
              Enter
            </motion.p>

          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. TRANSITION OVERLAY - The "Warp" Effect */}
      <AnimatePresence>
        {isExiting && (
          <>
            {/* Flash */}
            <motion.div 
              className="absolute inset-0 z-50 bg-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.2 }}
            />
            {/* Fade to Black/Void */}
            <motion.div 
              className="absolute inset-0 z-40 bg-[#0d0d0d]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            />
          </>
        )}
      </AnimatePresence>

      {/* 4. CUSTOM CURSOR - Subtle Aura */}
      <motion.div 
        className="fixed w-[200px] h-[200px] bg-white/5 rounded-full pointer-events-none z-[0] blur-[50px] mix-blend-overlay"
        animate={{ 
          x: mousePosition.x - 100, 
          y: mousePosition.y - 100,
        }}
        transition={{ type: "spring", stiffness: 50, damping: 30 }}
      />

    </div>
  );
}
