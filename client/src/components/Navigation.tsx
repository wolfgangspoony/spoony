import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { useState, useEffect } from "react";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();
  
  // Transform logo size and opacity based on scroll
  const logoScale = useTransform(scrollY, [0, 100], [1, 0.7]);
  const navBackground = useTransform(
    scrollY, 
    [0, 50], 
    ["rgba(0,0,0,0)", "rgba(13, 13, 13, 0.8)"]
  );
  const navBackdropBlur = useTransform(
    scrollY,
    [0, 50],
    ["blur(0px)", "blur(12px)"]
  );

  const menuItems = [
    { name: "WORKS", href: "#works" },
    { name: "AUDIO", href: "#audio" },
    { name: "VISUALS", href: "#visuals" },
    { name: "ABOUT", href: "#about" },
    { name: "CONTACT", href: "#contact" },
  ];

  return (
    <>
      <motion.div 
        className="fixed top-0 left-0 w-full z-50 flex justify-between items-center p-4 lg:p-6 transition-colors duration-300 border-b border-transparent"
        style={{ 
          backgroundColor: navBackground,
          backdropFilter: navBackdropBlur,
          borderBottomColor: useTransform(scrollY, [0, 50], ["rgba(255,255,255,0)", "rgba(255,255,255,0.1)"])
        }}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "circOut" }}
      >
        <Link href="/">
          <motion.a 
            className="font-goth text-2xl md:text-4xl text-white hover:text-acid transition-colors cursor-pointer block"
            style={{ scale: logoScale, transformOrigin: "left center" }}
          >
            WEIRD CORNER
          </motion.a>
        </Link>

        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="font-tech text-xs md:text-sm uppercase tracking-widest border border-white/50 px-3 py-1.5 md:px-4 md:py-2 hover:bg-white hover:text-black hover:border-white transition-all bg-black/50 backdrop-blur-sm"
        >
          {isOpen ? "CLOSE_FILE" : "OPEN_FILE"}
        </button>
      </motion.div>

      {/* Fullscreen Menu Overlay */}
      <motion.div
        className="fixed inset-0 bg-black z-40 flex flex-col justify-center items-center"
        initial={{ clipPath: "circle(0% at 100% 0%)" }}
        animate={{ clipPath: isOpen ? "circle(150% at 100% 0%)" : "circle(0% at 100% 0%)" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex flex-col gap-2 text-center">
          {menuItems.map((item, i) => (
            <motion.a
              key={item.name}
              href={item.href}
              className="font-goth text-6xl md:text-8xl text-white hover:text-acid transition-colors cursor-pointer relative group"
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <span className="absolute -left-12 top-1/2 -translate-y-1/2 text-sm font-tech opacity-0 group-hover:opacity-100 text-acid transition-opacity">
                {`0${i + 1}`}
              </span>
              {item.name}
            </motion.a>
          ))}
        </div>
        
        <div className="absolute bottom-8 left-8 font-tech text-xs text-neutral-500">
          SYSTEM_STATUS: ONLINE<br/>
          VERSION: 2.0.26<br/>
          MEMORY: 12%
        </div>
      </motion.div>
    </>
  );
}
