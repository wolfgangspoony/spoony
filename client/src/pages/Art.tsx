import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";

// Reuse assets
import bugGlitch from "@/assets/images/bug-glitch.png";
import chromeLiquid from "@/assets/images/ethereal-chrome.png";

export default function Art() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Raw file names as requested - NO "Vibey Bullshit"
  const artPieces = [
    { id: 1, title: "IMG_0245.JPG", src: bugGlitch, size: "2.4MB" },
    { id: 2, title: "RENDER_FINAL_V9.PNG", src: chromeLiquid, size: "15.1MB" },
    { id: 3, title: "SCAN_001.TIFF", src: bugGlitch, size: "45MB" },
    { id: 4, title: "ERROR_LOG_DUMP.PNG", src: chromeLiquid, size: "1.2MB" },
    { id: 5, title: "TEXTURE_TEST.JPG", src: bugGlitch, size: "5.6MB" },
    { id: 6, title: "UNTITLED_EXPORT.PNG", src: chromeLiquid, size: "8.9MB" },
    { id: 7, title: "SCREENSHOT_2026.PNG", src: bugGlitch, size: "2.1MB" },
    { id: 8, title: "LAYER_MASK.PNG", src: chromeLiquid, size: "4.3MB" },
  ];

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-[#f2f2f2] font-mono selection:bg-[#00ff00] selection:text-black relative">
      
      {/* HEADER */}
      <nav className="fixed top-0 left-0 w-full z-40 flex justify-between items-center p-4 bg-[#0d0d0d]/90 backdrop-blur-sm border-b border-white/10">
        <Link href="/enter">
          <a className="font-goth text-2xl md:text-4xl hover:text-[#00ff00] transition-colors leading-none">
            WEIRD CORNER
          </a>
        </Link>
        <div className="flex gap-4 font-tech text-xs">
          <Link href="/enter"><a className="hover:text-[#00ff00]">HOME</a></Link>
          <span className="text-[#00ff00]">[VISUALS]</span>
          <Link href="/music"><a className="hover:text-[#00ff00]">SONICS</a></Link>
        </div>
      </nav>

      {/* CONTENT */}
      <main className="pt-32 px-4 md:px-8 pb-20">
        <div className="mb-12 flex justify-between items-end border-b-2 border-white pb-2">
          <h1 className="font-goth text-6xl md:text-9xl leading-[0.8]">VISUALS</h1>
          <span className="font-tech text-xs mb-2 text-[#00ff00] animate-pulse">LIVE_ARCHIVE</span>
        </div>

        {/* MASONRY / GALLERY GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {artPieces.map((piece, i) => (
            <motion.div 
              key={piece.id}
              className={`group relative cursor-zoom-in overflow-hidden border border-white/10 hover:border-[#00ff00] transition-colors bg-[#111] ${i % 3 === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedImage(piece.src)}
            >
              {/* Image */}
              <div className="w-full h-full relative">
                <img 
                  src={piece.src} 
                  alt={piece.title}
                  className="w-full h-full object-cover filter grayscale contrast-125 brightness-90 group-hover:grayscale-0 group-hover:contrast-100 transition-all duration-500" 
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                   <div className="font-tech text-xs tracking-widest text-[#00ff00] border border-[#00ff00] px-3 py-1 bg-black">
                     VIEW_FILE
                   </div>
                </div>
              </div>

              {/* Caption - Always visible but styled technically */}
              <div className="absolute bottom-0 left-0 w-full p-3 bg-black/90 border-t border-white/10 flex justify-between items-center text-[10px] md:text-xs font-tech">
                <span className="truncate max-w-[70%] text-white">{piece.title}</span>
                <span className="text-[#666]">{piece.size}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* LIGHTBOX - FULL SCREEN IMMERSION */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            className="fixed inset-0 z-[100] bg-black/98 flex items-center justify-center cursor-zoom-out"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.img 
              src={selectedImage}
              className="max-w-[95vw] max-h-[95vh] object-contain shadow-[0_0_100px_rgba(255,255,255,0.1)]"
              initial={{ scale: 0.95, filter: "blur(10px)" }}
              animate={{ scale: 1, filter: "blur(0px)" }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
            
            <div className="absolute top-4 right-4 font-tech text-xs tracking-widest text-white mix-blend-difference">
              [ ESC_TO_CLOSE ]
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
