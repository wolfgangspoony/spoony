import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";

// Reuse assets
import bugGlitch from "@/assets/images/bug-glitch.png";
import chromeLiquid from "@/assets/images/ethereal-chrome.png";

export default function Art() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Clean, minimal titles
  const artPieces = [
    { id: 1, title: "Untitled 01", src: bugGlitch, year: "2025" },
    { id: 2, title: "Chrome Study", src: chromeLiquid, year: "2025" },
    { id: 3, title: "Void", src: bugGlitch, year: "2024" },
    { id: 4, title: "Decay", src: chromeLiquid, year: "2024" },
    { id: 5, title: "Acid", src: bugGlitch, year: "2023" },
    { id: 6, title: "Neural", src: chromeLiquid, year: "2023" },
    { id: 7, title: "Glitch", src: bugGlitch, year: "2026" },
    { id: 8, title: "Mask", src: chromeLiquid, year: "2025" },
  ];

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-[#f2f2f2] font-mono selection:bg-[#00ff00] selection:text-black relative">
      
      {/* HEADER - Solid Background, No Blur */}
      <nav className="fixed top-0 left-0 w-full z-40 flex justify-between items-center p-6 bg-[#0d0d0d] border-b border-white/10">
        <Link href="/enter">
          <a className="font-goth text-2xl hover:text-[#00ff00] transition-colors leading-none text-white">
            SPOONY
          </a>
        </Link>
        <Link href="/enter">
          <a className="font-mono text-xs tracking-widest hover:line-through text-white">CLOSE</a>
        </Link>
      </nav>

      {/* CONTENT - Gallery Layout */}
      <main className="pt-32 px-4 pb-20">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-goth text-[15vw] leading-[0.7] text-[#1a1a1a] mb-12 select-none">
            VISUALS
          </h1>

          {/* MASONRY / GALLERY GRID - Asymmetric, Organic */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 items-start">
            {artPieces.map((piece, i) => (
              <motion.div 
                key={piece.id}
                className={`group cursor-zoom-in relative ${i % 3 === 1 ? 'md:mt-24' : ''}`} // Staggered layout for organic feel
                onClick={() => setSelectedImage(piece.src)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                {/* Image */}
                <div className="w-full relative overflow-hidden mb-4 bg-[#111]">
                  <img 
                    src={piece.src} 
                    alt={piece.title}
                    className="w-full h-auto object-cover filter grayscale contrast-125 brightness-90 group-hover:grayscale-0 group-hover:contrast-100 transition-all duration-700 ease-out" 
                  />
                  
                  {/* Subtle Hover Tint */}
                  <div className="absolute inset-0 bg-[#00ff00] mix-blend-multiply opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none" />
                </div>

                {/* Minimal Caption */}
                <div className="flex justify-between items-baseline border-t border-[#333] pt-2 group-hover:border-[#00ff00] transition-colors">
                  <span className="font-goth text-xl text-[#ccc] group-hover:text-white">{piece.title}</span>
                  <span className="font-mono text-[10px] text-[#666]">{piece.year}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            className="fixed inset-0 z-[100] bg-[#0d0d0d] flex items-center justify-center cursor-zoom-out"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.img 
              src={selectedImage}
              className="max-w-[90vw] max-h-[90vh] object-contain border border-[#333]"
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              transition={{ duration: 0.3, ease: "circOut" }}
            />
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
