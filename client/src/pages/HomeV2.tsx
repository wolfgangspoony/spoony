import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { Link } from "wouter";

// New Assets
import selfPortrait from "@assets/623712856_122107149417217254_1027557385431051480_n_1771323170758.jpg";
import kawaiiBear from "@assets/kawaiibear_1771323170759.jpg";
import spoonySketch from "@assets/sketch1740521565909_1771323170760.png";
import vaporGram from "@assets/VAPORGRAM_IMG_1740521712647_1771323170760.png";
import audioTrack from "@assets/cuke_1771323199704.mp3";

// Reuse assets
import chromeLiquid from "@/assets/images/ethereal-chrome.png";

export default function HomeV2() {
  const { scrollYProgress } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  // Marquee scroll effect
  const marqueeX = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  useEffect(() => {
    const updateMouse = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMouse);
    return () => window.removeEventListener("mousemove", updateMouse);
  }, []);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Curated Artifacts - The "Spoony" Content
  const works = [
    { 
      id: "01", 
      title: "SELF_PORTRAIT.RAW", 
      type: "Visuals", 
      image: selfPortrait, 
      price: "NFS",
      description: "Thermal resonance scan." 
    },
    { 
      id: "02", 
      title: "KAWAII_DEATH", 
      type: "Digital", 
      image: kawaiiBear, 
      price: "VIEW",
      description: "Pink noise distortion."
    },
    { 
      id: "03", 
      title: "SPOONY_DUDER", 
      type: "Sketch", 
      image: spoonySketch, 
      price: "ENTER",
      description: "Raw graphite output." 
    },
    { 
      id: "04", 
      title: "VAPOR_SIGNAL", 
      type: "Gitch", 
      image: vaporGram, 
      price: "READ",
      description: "Spectral frequency analysis." 
    },
  ];

  return (
    <motion.div 
      className="min-h-screen bg-[#0d0d0d] text-[#f2f2f2] font-mono selection:bg-[#00ff00] selection:text-black overflow-x-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <audio ref={audioRef} src={audioTrack} loop />
      
      {/* 1. SCROLLING MARQUEE HEADER */}
      <div className="fixed top-0 left-0 w-full bg-[#00ff00] text-black z-50 overflow-hidden border-b-2 border-black py-1">
        <motion.div style={{ x: marqueeX }} className="whitespace-nowrap flex gap-8 font-bold tracking-widest text-sm md:text-base uppercase">
          {Array(20).fill("WEIRD CORNER // WELCOME TO THE VOID // EST. 2026 // ").map((text, i) => (
            <span key={i}>{text}</span>
          ))}
        </motion.div>
      </div>

      {/* 2. NAVIGATION (Sticky but minimal) */}
      <nav className="fixed top-8 left-0 w-full z-40 flex justify-between items-start p-4 mix-blend-difference pointer-events-none">
        <div className="pointer-events-auto">
          <Link href="/">
             <a className="font-goth text-5xl md:text-7xl hover:text-[#00ff00] transition-colors leading-none block">
               WEIRD<br/>CORNER
             </a>
          </Link>
        </div>
        
        {/* AUDIO TOGGLE */}
        <button 
          onClick={toggleAudio}
          className="pointer-events-auto fixed top-8 right-20 font-tech text-xs border border-white/20 px-3 py-1 hover:bg-[#00ff00] hover:text-black hover:border-[#00ff00] transition-colors uppercase tracking-wider backdrop-blur-sm"
        >
          {isPlaying ? "[ STOP_SIGNAL ]" : "[ PLAY_SIGNAL ]"}
        </button>

        <div className="flex flex-col text-right font-tech text-xs gap-1 pointer-events-auto">
          <a href="#works" className="hover:bg-white hover:text-black px-1">ARTIFACTS</a>
          <a href="#about" className="hover:bg-white hover:text-black px-1">MANIFESTO</a>
          <a href="#contact" className="hover:bg-white hover:text-black px-1">CONNECT</a>
        </div>
      </nav>

      {/* 3. HERO MANIFESTO */}
      <section className="pt-40 pb-20 px-4 md:px-8 border-b border-white/20 min-h-screen flex flex-col justify-end relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[600px] md:h-[600px] opacity-30 pointer-events-none z-0">
           <img src={chromeLiquid} className="w-full h-full object-contain animate-spin-slow mix-blend-hard-light" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto w-full">
           <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-justify uppercase tracking-tighter opacity-90 mix-blend-exclusion">
             I WANT TO MAKE MY WEBSITE INTO MY <span className="text-[#00ff00]">SPECIAL SLICE</span> OF THE INTERNET, A WEIRD CORNER FOR JUST ANYTHING WEIRD AND CRAZY THAT I DO. A WAY TO SEE ALL THE PROJECTS IM WORKING ON IF YOU ARE A FAN.
           </h1>
           <div className="mt-12 flex justify-between items-end border-t border-white pt-4">
             <span className="font-tech text-sm">SCROLL_VELOCITY: 1.0</span>
             <span className="font-goth text-4xl animate-pulse">↓</span>
           </div>
        </div>
      </section>

      {/* 4. THE ARTIFACTS GRID (The Gallery Wall) */}
      <section id="works" className="px-4 md:px-8 py-20 bg-neutral-900 border-b border-white/20">
        <div className="flex justify-between items-end mb-12">
            <h2 className="font-goth text-6xl md:text-8xl">ARTIFACTS</h2>
            <span className="font-tech text-[#00ff00]">[04] ITEMS FOUND</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/20 border border-white/20">
          {works.map((work, i) => (
            <div key={i} className="bg-[#0d0d0d] p-4 group hover:bg-[#111] transition-colors relative h-[500px] flex flex-col justify-between border border-transparent hover:border-white/10 overflow-hidden">
              
              {/* Image Container - THE MASK */}
              <div className="w-full aspect-square bg-neutral-800 mb-4 overflow-hidden relative">
                {/* 1. Base State: The "Gallery" Version (Desaturated, High Contrast, Void-compliant) */}
                <img 
                  src={work.image} 
                  className="w-full h-full object-cover filter grayscale contrast-150 brightness-75 group-hover:opacity-0 transition-all duration-300 ease-in-out" 
                />
                
                {/* 2. Hover State: The "Spoony" Reveal (Full Color, Raw, Unfiltered) */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-100 ease-linear">
                   <img 
                    src={work.image} 
                    className="w-full h-full object-cover" 
                   />
                   {/* Optional: Add a subtle glitch overlay on top of the revealed art to tie it back to the digital theme */}
                   <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent mix-blend-overlay pointer-events-none" />
                </div>

                {/* Noise Texture Overlay (Always on to unify) */}
                <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay"
                     style={{ backgroundImage: 'url("/src/assets/textures/noise.png")', backgroundSize: '100px' }} 
                />
              </div>

              {/* Info */}
              <div className="space-y-2 relative z-10">
                <div className="flex justify-between items-start">
                    <h3 className="font-bold text-xl leading-none max-w-[70%] group-hover:text-[#00ff00] transition-colors">{work.title}</h3>
                    <span className="font-tech text-xs bg-white text-black px-1">{work.id}</span>
                </div>
                <p className="font-tech text-xs text-neutral-500 group-hover:text-white transition-colors">{work.description}</p>
                
                <button className="w-full py-3 mt-4 border border-white/20 hover:bg-[#00ff00] hover:text-black hover:border-[#00ff00] transition-colors font-tech text-sm uppercase">
                  {work.price}
                </button>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* 5. TEXTURE BREAK */}
      <section className="py-32 px-4 relative overflow-hidden bg-[#00ff00] text-black">
         <div className="max-w-7xl mx-auto text-center relative z-10">
            <p className="font-goth text-[10vw] leading-[0.8] mix-blend-multiply">
              BEAUTIFUL<br/>NIGHTMARES
            </p>
         </div>
      </section>

      {/* 6. MANIFESTO V2 */}
      <section id="about" className="py-20 px-4 md:px-8 max-w-5xl mx-auto">
        <div className="font-mono text-xs md:text-sm leading-relaxed text-justify uppercase space-y-8">
          <p>
            I AM NOT CONCERNED WITH TOYS IN THE INTERACTIVE PLAYGROUND SENSE BUT I DO WANT IT TO FEEL LIKE A WORLD YOU ENTER. YOUR MOUSE OR FINGER SCROLLING SHOULD FEEL LIKE YOU ARE EFFECTING THE SPACE A BIT. IT SHOULD FEEL LIKE ITS OWN SPACE A BIT, WITH ITS OWN UNIQUE BUT TRENDY ART STYLE.
          </p>
          <p>
            I LIKE TO FIND BEAUTY IN BOTH THE CLEAN, PRETTY, SOFT, GRADIENTS, BUT ALSO THE NASTY, DARK, TWISTED, HIGHLY SATURATED, GROSS, CIGARETTES AND BUGS AND DEATH METAL WORLD. I MAKE ELECTRONIC MUSIC THAT SOUNDS LIKE ALL THIS.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/20 p-8 md:p-12 flex flex-col md:flex-row justify-between items-end gap-8">
        <div className="flex flex-col gap-2">
           <h2 className="font-goth text-4xl">WEIRD CORNER</h2>
           <p className="font-tech text-xs text-neutral-500 max-w-xs">
             A digital archive of experiments, failures, and accidental successes.
           </p>
        </div>
        
        <div className="grid grid-cols-2 gap-8 text-sm font-mono">
           <div className="flex flex-col gap-2">
             <span className="text-neutral-500 mb-2">SOCIALS</span>
             <a href="#" className="hover:text-[#00ff00]">INSTAGRAM</a>
             <a href="#" className="hover:text-[#00ff00]">TWITTER</a>
             <a href="#" className="hover:text-[#00ff00]">SOUNDCLOUD</a>
           </div>
           <div className="flex flex-col gap-2">
             <span className="text-neutral-500 mb-2">LEGAL</span>
             <a href="#" className="hover:text-[#00ff00]">TERMS</a>
             <a href="#" className="hover:text-[#00ff00]">PRIVACY</a>
             <span className="text-neutral-500">© 2026</span>
           </div>
        </div>
      </footer>

      {/* Cursor */}
      <motion.div 
        className="fixed w-4 h-4 bg-[#00ff00] rounded-none pointer-events-none z-50 mix-blend-difference"
        animate={{ x: mousePosition.x - 8, y: mousePosition.y - 8 }}
      />
    </motion.div>
  );
}
