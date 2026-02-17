import { useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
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
    }, 400); // Faster, more abrupt transition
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

      {/* Glitch Overlay Effect on Exit */}
      <AnimatePresence>
        {isExiting && (
          <motion.div 
            className="fixed inset-0 z-50 bg-acid mix-blend-difference pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0, 1, 1] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, times: [0, 0.2, 0.4, 0.6, 1] }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!isExiting && (
          <motion.section 
            className="relative h-screen flex items-center justify-center overflow-hidden"
            exit={{ opacity: 0, filter: "invert(1) grayscale(100%)" }} 
            transition={{ duration: 0.2 }} // Hard cut feel
          >
            {/* Background Elements */}
            <div className="absolute inset-0 z-0">
              <motion.img 
                src={chromeLiquid} 
                alt="Ethereal Chrome" 
                className="absolute top-1/2 left-1/2 w-[800px] h-[800px] object-contain opacity-80 mix-blend-hard-light"
                style={{ x: "-50%", y: "-50%", rotate: rotate }}
                // Removed the spinning animation
              />
            </div>

            {/* Foreground Content */}
            <div className="relative z-10 text-center mix-blend-difference">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, ease: "anticipate" }}
              >
                <h1 className="font-goth text-[15vw] leading-[0.8] text-white tracking-tighter select-none">
                  DIGITAL<br/>
                  <span className="text-acid">GARDEN</span>
                </h1>
              </motion.div>
              
              <motion.div 
                className="mt-16 font-tech text-lg tracking-[0.5em] text-acid border border-acid px-8 py-4 hover:bg-acid hover:text-black transition-all uppercase inline-block"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                [ ENTER_SYSTEM ]
              </motion.div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
