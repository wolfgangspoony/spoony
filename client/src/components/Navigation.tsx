import { motion } from "framer-motion";
import { Link } from "wouter";
import { useState } from "react";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "WORKS", href: "#works" },
    { name: "AUDIO", href: "#audio" },
    { name: "VISUALS", href: "#visuals" },
    { name: "ABOUT", href: "#about" },
    { name: "CONTACT", href: "#contact" },
  ];

  return (
    <>
      {/* Floating Logo - Drifts with scroll but stays fixed */}
      <motion.div 
        className="fixed top-6 left-6 z-50 mix-blend-difference"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <Link href="/">
          <a className="font-goth text-3xl md:text-5xl text-white hover:text-acid transition-colors cursor-pointer block hover:skew-x-12">
            WEIRD CORNER
          </a>
        </Link>
      </motion.div>

      {/* Floating Menu Trigger - Bottom Right for subversion */}
      <motion.button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-50 font-tech text-xs md:text-sm uppercase tracking-widest bg-acid text-black px-4 py-2 hover:bg-white hover:scale-110 active:scale-90 transition-all shadow-[4px_4px_0px_0px_rgba(255,255,255,0.5)] border-2 border-black"
        whileHover={{ rotate: -5 }}
      >
        {isOpen ? "CLOSE_FILE" : "OPEN_SYSTEM"}
      </motion.button>

      {/* Fullscreen Menu Overlay - Glitchy Entrance */}
      <motion.div
        className="fixed inset-0 bg-acid z-40 flex flex-col justify-center items-center overflow-hidden"
        initial={{ y: "100%" }}
        animate={{ y: isOpen ? "0%" : "100%" }}
        transition={{ duration: 0.5, ease: "circInOut" }}
      >
        {/* Background Noise for Menu */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'url("/src/assets/textures/noise.png")', backgroundSize: '200px' }} 
        />
        
        <div className="flex flex-col gap-4 text-center relative z-10">
          {menuItems.map((item, i) => (
            <motion.a
              key={item.name}
              href={item.href}
              className="font-ethereal text-6xl md:text-9xl text-black hover:text-white transition-colors cursor-pointer relative group uppercase font-black tracking-tighter"
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.1, rotate: i % 2 === 0 ? 2 : -2 }}
            >
              <span className="absolute -left-16 top-1/2 -translate-y-1/2 text-lg font-tech opacity-0 group-hover:opacity-100 text-black rotate-90">
                {`[0${i + 1}]`}
              </span>
              {item.name}
            </motion.a>
          ))}
        </div>
        
        <div className="absolute top-8 right-8 font-tech text-xs text-black text-right">
          SYSTEM_OVERRIDE_ACTIVE<br/>
          CAUTION: UNSTABLE
        </div>
      </motion.div>
    </>
  );
}
