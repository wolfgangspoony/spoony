import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";

// Reuse assets
import bugGlitch from "@/assets/images/bug-glitch.png";
import chromeLiquid from "@/assets/images/ethereal-chrome.png";

export default function Art() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const artPieces = [
    { id: 1, title: "SYSTEM_FAILURE_01", src: bugGlitch, year: "2025" },
    { id: 2, title: "CHROME_DREAM_X", src: chromeLiquid, year: "2025" },
    { id: 3, title: "VOID_GAZE", src: bugGlitch, year: "2024" },
    { id: 4, title: "DATA_ROT", src: chromeLiquid, year: "2024" },
    { id: 5, title: "ACID_RAIN", src: bugGlitch, year: "2023" },
    { id: 6, title: "NEURAL_NET_DECAY", src: chromeLiquid, year: "2023" },
  ];

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-[#f2f2f2] font-mono selection:bg-[#00ff00] selection:text-black relative">
      
      {/* HEADER */}
      <nav className="fixed top-0 left-0 w-full z-40 flex justify-between items-center p-4 bg-[#0d0d0d]/80 backdrop-blur-sm border-b border-white/10">
        <Link href="/enter">
          <a className="font-goth text-2xl md:text-4xl hover:text-[#00ff00] transition-colors leading-none">
            WEIRD CORNER
          </a>
        </Link>
        <div className="flex gap-4 font-tech text-xs">
          <Link href="/enter"><a className="hover:text-[#00ff00]">HOME</a></Link>
          <span className="text-[#00ff00]">[ART]</span>
          <Link href="/music"><a className="hover:text-[#00ff00]">MUSIC</a></Link>
        </div>
      </nav>

      {/* CONTENT */}
      <main className="pt-32 px-4 md:px-8 pb-20">
        <div className="mb-12 border-b border-white/20 pb-4 flex justify-between items-end">
          <h1 className="font-goth text-6xl md:text-8xl">VISUALS</h1>
          <span className="font-tech text-xs text-[#666]">INDEX_01 // JPEGS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {artPieces.map((piece) => (
            <motion.div 
              key={piece.id}
              className="group relative cursor-pointer"
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedImage(piece.src)}
            >
              <div className="relative aspect-square overflow-hidden border border-white/10 group-hover:border-[#00ff00] transition-colors">
                <img 
                  src={piece.src} 
                  alt={piece.title}
                  className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-500" 
                />
                
                {/* Glitch Overlay */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none mix-blend-hard-light bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmYwMGZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')]"/>
                
                {/* Text Overlay */}
                <div className="absolute bottom-0 left-0 w-full p-2 bg-black/80 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex justify-between items-center">
                  <span className="font-bold text-sm">{piece.title}</span>
                  <span className="font-tech text-xs text-[#00ff00]">{piece.year}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 cursor-zoom-out"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.img 
              src={selectedImage}
              className="max-w-full max-h-[90vh] object-contain border border-[#333] shadow-[0_0_50px_rgba(0,255,0,0.2)]"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
            />
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-tech text-xs tracking-widest text-[#666]">
              [ CLICK_TO_CLOSE ]
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
