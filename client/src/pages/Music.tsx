import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Music() {
  const [playing, setPlaying] = useState<number | null>(null);

  // Raw file names - Technical, Industrial
  const tracks = [
    { id: 1, title: "MASTER_2026_FINAL.WAV", duration: "03:42", bpm: "140", size: "42MB" },
    { id: 2, title: "DEMO_V3_NO_VOCALS.MP3", duration: "02:15", bpm: "128", size: "8MB" },
    { id: 3, title: "DISTORTION_TEST_04.AIF", duration: "04:20", bpm: "90", size: "55MB" },
    { id: 4, title: "AMBIENT_LAYER_09.WAV", duration: "05:12", bpm: "N/A", size: "62MB" },
    { id: 5, title: "DRUM_BREAK_PROCESSED.MP3", duration: "01:30", bpm: "170", size: "4MB" },
    { id: 6, title: "SYNTH_STEMS_EXPORT.ZIP", duration: "N/A", bpm: "140", size: "120MB" },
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
          <Link href="/art"><a className="hover:text-[#00ff00]">VISUALS</a></Link>
          <span className="text-[#00ff00]">[SONICS]</span>
        </div>
      </nav>

      {/* CONTENT */}
      <main className="pt-32 px-4 md:px-8 pb-40 max-w-5xl mx-auto">
        <div className="mb-12 flex justify-between items-end border-b-2 border-white pb-2">
          <h1 className="font-goth text-6xl md:text-9xl leading-[0.8]">SONICS</h1>
          <span className="font-tech text-xs mb-2 text-[#00ff00] animate-pulse">AUDIO_LOGS</span>
        </div>

        {/* INDUSTRIAL TRACKLIST */}
        <div className="border-t border-white/20">
          
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 py-2 px-4 text-[10px] font-tech text-[#666] tracking-widest border-b border-white/10 uppercase">
             <div className="col-span-1">#</div>
             <div className="col-span-6 md:col-span-7">FILENAME</div>
             <div className="col-span-2 md:col-span-2 text-right">TIME</div>
             <div className="col-span-3 md:col-span-2 text-right">SIZE</div>
          </div>

          {tracks.map((track, i) => (
            <motion.div 
              key={track.id}
              className={`grid grid-cols-12 gap-4 py-6 px-4 border-b border-white/10 items-center cursor-pointer group hover:bg-[#111] transition-colors ${playing === track.id ? 'bg-[#111]' : ''}`}
              onClick={() => setPlaying(track.id === playing ? null : track.id)}
              whileHover={{ x: 5 }}
            >
               
               {/* ID / Status */}
               <div className="col-span-1 font-tech text-xs text-[#444] group-hover:text-[#00ff00]">
                 {playing === track.id ? (
                   <div className="w-2 h-2 bg-[#00ff00] animate-pulse rounded-full" />
                 ) : (
                   `0${i + 1}`
                 )}
               </div>

               {/* Title */}
               <div className="col-span-6 md:col-span-7 font-bold text-sm md:text-xl truncate group-hover:text-white transition-colors">
                 <span className={`${playing === track.id ? 'text-[#00ff00]' : 'text-[#ccc]'}`}>{track.title}</span>
               </div>

               {/* Duration */}
               <div className="col-span-2 md:col-span-2 text-right font-tech text-xs text-[#666] group-hover:text-white">
                 {track.duration}
               </div>

               {/* Size */}
               <div className="col-span-3 md:col-span-2 text-right font-tech text-xs text-[#666] group-hover:text-[#00ff00]">
                 {track.size}
               </div>

            </motion.div>
          ))}
        </div>

      </main>

      {/* PLAYER - FIXED BOTTOM (More Industrial) */}
      {playing && (
        <motion.div 
          className="fixed bottom-0 left-0 w-full bg-[#0a0a0a] border-t-2 border-[#00ff00] z-50 p-6 md:p-8"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
           <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
             
             {/* Track Info */}
             <div className="flex items-center gap-4 w-full md:w-auto">
               <div className="w-12 h-12 bg-[#00ff00] flex items-center justify-center text-black font-bold text-xl cursor-pointer hover:bg-white transition-colors"
                    onClick={() => setPlaying(null)}>
                 II
               </div>
               <div>
                 <div className="font-tech text-[10px] text-[#666] tracking-widest uppercase">NOW_PLAYING</div>
                 <div className="font-bold text-lg md:text-xl text-white truncate max-w-[200px] md:max-w-md">
                   {tracks.find(t => t.id === playing)?.title}
                 </div>
               </div>
             </div>

             {/* Visualizer (CSS Animation) */}
             <div className="flex items-end gap-1 h-8 flex-1 justify-center opacity-50">
               {Array(30).fill(0).map((_, i) => (
                 <div 
                   key={i} 
                   className="w-1 bg-[#00ff00]"
                   style={{ 
                     height: `${Math.random() * 100}%`,
                     animation: `bounce ${0.5 + Math.random()}s infinite ease-in-out alternate`
                   }} 
                 />
               ))}
             </div>

             {/* Time Code */}
             <div className="font-tech text-xl text-[#00ff00] w-full md:w-auto text-right">
               00:04 / {tracks.find(t => t.id === playing)?.duration}
             </div>

           </div>
           
           <style>{`
             @keyframes bounce {
               0% { height: 10%; }
               100% { height: 100%; }
             }
           `}</style>
        </motion.div>
      )}

    </div>
  );
}
