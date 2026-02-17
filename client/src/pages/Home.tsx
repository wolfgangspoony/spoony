import { useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";

// Import Assets
import chromeLiquid from "@/assets/images/ethereal-chrome.png";

export default function Home() {
  const [location, setLocation] = useLocation();
  const { scrollY } = useScroll();
  const rotate = useTransform(scrollY, [0, 1000], [0, 45]);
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
      className="min-h-screen bg-black text-white overflow-hidden cursor-pointer relative"
      onClick={handleEnter}
    >
      {/* Custom Cursor Follower - The "Soul" */}
      <motion.div 
        className="fixed w-64 h-64 bg-acid/10 rounded-full blur-[100px] pointer-events-none z-0 mix-blend-screen"
        animate={{ 
          x: mousePosition.x - 128, 
          y: mousePosition.y - 128 
        }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
      />

      <AnimatePresence>
        {!isExiting && (
          <motion.section 
            className="relative h-screen flex items-center justify-center overflow-hidden"
            exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            {/* Background Elements */}
            <div className="absolute inset-0 z-0">
              <motion.img 
                src={chromeLiquid} 
                alt="Ethereal Chrome" 
                className="absolute top-1/2 left-1/2 w-[800px] h-[800px] object-contain opacity-80 mix-blend-hard-light"
                style={{ x: "-50%", y: "-50%", rotate: rotate }}
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
            </div>

            {/* Foreground Content */}
            <div className="relative z-10 text-center mix-blend-difference">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, ease: "anticipate" }}
              >
                <h1 className="font-goth text-[15vw] leading-[0.8] text-white tracking-tighter">
                  DIGITAL<br/>
                  <span className="text-acid">GARDEN</span>
                </h1>
              </motion.div>
              
              <motion.div 
                className="mt-16 font-tech text-lg tracking-[0.5em] text-acid border border-acid px-8 py-4 hover:bg-acid hover:text-black transition-all uppercase"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                [ CLICK_TO_ENTER_VOID ]
              </motion.div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
