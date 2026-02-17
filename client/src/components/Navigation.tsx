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
      <motion.div 
        className="fixed top-0 left-0 w-full z-50 flex justify-between items-center p-4 mix-blend-difference text-white"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "circOut" }}
      >
        <Link href="/">
          <a className="font-goth text-4xl hover:text-acid transition-colors cursor-pointer">
            WEIRD CORNER
          </a>
        </Link>

        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="font-tech text-sm uppercase tracking-widest border border-white px-4 py-2 hover:bg-white hover:text-black transition-all"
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
