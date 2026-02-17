import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Music() {
  const [playing, setPlaying] = useState<number | null>(null);

  // Minimal, Clean Titles
  const tracks = [
    { id: 1, title: "Master 2026", duration: "03:42" },
    { id: 2, title: "Demo V3", duration: "02:15" },
    { id: 3, title: "Distortion Test", duration: "04:20" },
    { id: 4, title: "Ambient Layer", duration: "05:12" },
    { id: 5, title: "Drum Break", duration: "01:30" },
    { id: 6, title: "Synth Stems", duration: "06:45" },
  ];

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-[#f2f2f2] font-mono selection:bg-[#ff00ff] selection:text-white relative">
      
      {/* HEADER - Solid, No Blur */}
      <nav className="fixed top-0 left-0 w-full z-40 flex justify-between items-center p-6 bg-[#0d0d0d] border-b border-white/10">
        <Link href="/enter">
          <a className="font-goth text-2xl hover:text-[#ff00ff] transition-colors leading-none text-white">
            SPOONY
          </a>
        </Link>
        <Link href="/enter">
          <a className="font-mono text-xs tracking-widest hover:line-through text-white">CLOSE</a>
        </Link>
      </nav>

      {/* CONTENT */}
      <main className="pt-32 px-4 pb-40">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-goth text-[15vw] leading-[0.7] text-[#1a1a1a] mb-20 select-none text-right">
            SONICS
          </h1>

          {/* PLAYLIST - Brutalist List */}
          <div className="space-y-1">
            {tracks.map((track, i) => (
              <motion.div 
                key={track.id}
                className={`flex justify-between items-baseline py-8 border-b border-[#333] cursor-pointer group hover:border-[#ff00ff] transition-colors relative overflow-hidden bg-[#0d0d0d]`}
                onClick={() => setPlaying(track.id === playing ? null : track.id)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                 {/* Hover Fill - SOLID COLOR */}
                 <div className={`absolute inset-0 bg-[#ff00ff] origin-left transition-transform duration-500 ease-out z-0 ${playing === track.id ? 'scale-x-100 opacity-20' : 'scale-x-0 group-hover:scale-x-100 opacity-20'}`} />

                 <div className="relative z-10 flex items-baseline gap-8">
                   <span className="font-mono text-xs text-[#666] group-hover:text-[#ff00ff]">0{i + 1}</span>
                   <h2 className={`font-goth text-4xl md:text-6xl uppercase transition-colors ${playing === track.id ? 'text-[#ff00ff]' : 'text-white group-hover:text-white'}`}>
                     {track.title}
                   </h2>
                 </div>

                 <div className="relative z-10 font-mono text-xs text-[#666] group-hover:text-white">
                   {playing === track.id ? "PLAYING" : track.duration}
                 </div>
              </motion.div>
            ))}
          </div>

        </div>
      </main>

      {/* PLAYER - Minimal Floating Bar - SOLID, NO BLUR */}
      {playing && (
        <motion.div 
          className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90vw] max-w-md bg-[#1a1a1a] border border-[#333] z-50 p-4 rounded-full flex items-center justify-between shadow-2xl"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
        >
           <button 
             className="w-10 h-10 bg-[#ff00ff] rounded-full flex items-center justify-center text-black hover:scale-105 transition-transform border border-[#ff00ff]"
             onClick={() => setPlaying(null)}
           >
             ◼
           </button>
           
           <div className="flex-1 text-center">
             <span className="font-goth text-xl text-white">{tracks.find(t => t.id === playing)?.title}</span>
           </div>

           <div className="font-mono text-xs text-[#888]">
             00:04
           </div>
        </motion.div>
      )}

    </div>
  );
}
