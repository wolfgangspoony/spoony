import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Music() {
  const [playing, setPlaying] = useState<number | null>(null);

  const tracks = [
    { id: 1, title: "DIGITAL_ROT.mp3", duration: "3:42", plays: "12K" },
    { id: 2, title: "ACID_BATH_REMIX.wav", duration: "4:20", plays: "8K" },
    { id: 3, title: "NOISE_GATE_OPEN.mp3", duration: "2:15", plays: "15K" },
    { id: 4, title: "SYSTEM_CRASH_V2.mp3", duration: "3:00", plays: "5K" },
    { id: 5, title: "VOID_SIGNAL.wav", duration: "5:12", plays: "3K" },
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
          <Link href="/art"><a className="hover:text-[#00ff00]">ART</a></Link>
          <span className="text-[#00ff00]">[MUSIC]</span>
        </div>
      </nav>

      {/* CONTENT */}
      <main className="pt-32 px-4 md:px-8 pb-20 max-w-4xl mx-auto">
        <div className="mb-12 border-b border-white/20 pb-4 flex justify-between items-end">
          <h1 className="font-goth text-6xl md:text-8xl">SONICS</h1>
          <span className="font-tech text-xs text-[#666]">INDEX_02 // MP3S</span>
        </div>

        <div className="flex flex-col gap-4">
          {tracks.map((track) => (
            <motion.div 
              key={track.id}
              className={`p-6 border ${playing === track.id ? 'border-[#00ff00] bg-[#00ff00]/5' : 'border-white/10 hover:border-white/30 bg-[#111]'} transition-all cursor-pointer relative overflow-hidden group`}
              onClick={() => setPlaying(track.id === playing ? null : track.id)}
            >
              {/* Playing Animation Background */}
              {playing === track.id && (
                <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                  {Array(20).fill(0).map((_, i) => (
                    <motion.div 
                      key={i}
                      className="w-1 bg-[#00ff00] mx-1 h-full"
                      animate={{ height: ["10%", "100%", "10%"] }}
                      transition={{ 
                        duration: 0.5, 
                        repeat: Infinity, 
                        delay: i * 0.05,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                </div>
              )}

              <div className="flex justify-between items-center relative z-10">
                <div className="flex items-center gap-6">
                  <div className={`w-8 h-8 flex items-center justify-center border ${playing === track.id ? 'border-[#00ff00] text-[#00ff00]' : 'border-white/20 text-white/50'}`}>
                    {playing === track.id ? "II" : "▶"}
                  </div>
                  <div>
                    <h3 className={`font-bold text-lg md:text-xl ${playing === track.id ? 'text-[#00ff00]' : 'text-white group-hover:text-white'}`}>
                      {track.title}
                    </h3>
                    <p className="font-tech text-xs text-[#666] mt-1">
                      PLAYS: {track.plays}
                    </p>
                  </div>
                </div>
                
                <div className="font-tech text-sm text-[#666]">
                  {track.duration}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* NOW PLAYING BAR (Sticky Bottom) */}
        {playing && (
          <motion.div 
            className="fixed bottom-0 left-0 w-full bg-black border-t border-[#00ff00] p-4 flex justify-between items-center z-50"
            initial={{ y: 100 }}
            animate={{ y: 0 }}
          >
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 bg-[#00ff00] animate-pulse rounded-full" />
              <span className="font-tech text-xs text-[#00ff00]">NOW PLAYING: {tracks.find(t => t.id === playing)?.title}</span>
            </div>
            
            {/* Fake Waveform */}
            <div className="flex items-end gap-1 h-8">
              {Array(10).fill(0).map((_, i) => (
                <motion.div 
                  key={i}
                  className="w-1 bg-[#00ff00]"
                  animate={{ height: [5, 30, 5] }}
                  transition={{ duration: 0.4, repeat: Infinity, delay: i * 0.1 }}
                />
              ))}
            </div>
          </motion.div>
        )}

      </main>
    </div>
  );
}
