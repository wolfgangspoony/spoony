import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Link } from "wouter";

// Reuse assets
import chromeLiquid from "@/assets/images/ethereal-chrome.png";
import bugGlitch from "@/assets/images/bug-glitch.png";

// SPLASH COMPONENT (INTERNAL)
function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [isExiting, setIsExiting] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMouse = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMouse);
    return () => window.removeEventListener("mousemove", updateMouse);
  }, []);

  const handleEnter = () => {
    setIsExiting(true);
    setTimeout(() => {
      onComplete();
    }, 600);
  };

  return (
    <div 
      className="fixed inset-0 z-[100] h-screen w-full bg-[#0d0d0d] text-[#f2f2f2] overflow-hidden cursor-none flex items-center justify-center selection:bg-[#00ff00] selection:text-black"
      onClick={handleEnter}
    >
      
      {/* NOISE TEXTURE */}
      <div className="absolute inset-0 opacity-[0.15] pointer-events-none mix-blend-overlay"
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} 
      />

      <AnimatePresence>
        {!isExiting && (
          <motion.div 
            className="relative z-10 flex flex-col items-center justify-center w-full"
            exit={{ opacity: 0, filter: "blur(10px)" }}
            transition={{ duration: 0.3 }}
          >
            
            {/* MAIN TITLE - Raw, Brutalist, High Contrast */}
            <div 
              className="relative cursor-pointer group"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
               {/* Base Text */}
               <h1 className="font-goth text-[18vw] leading-[0.7] tracking-tighter text-[#e0e0e0] select-none mix-blend-difference z-20 relative transition-colors duration-100 group-hover:text-transparent group-hover:stroke-text-white">
                 SPOONY
               </h1>

               {/* The "Glitch" Layers - Only appear on hover */}
               {isHovered && (
                 <>
                   <motion.h1 
                     className="absolute top-0 left-0 font-goth text-[18vw] leading-[0.7] tracking-tighter text-[#00ff00] select-none z-10 mix-blend-screen pointer-events-none"
                     initial={{ x: 0, opacity: 0 }}
                     animate={{ x: [-5, 5, -2, 2, 0], opacity: 1 }}
                     transition={{ duration: 0.2, repeat: Infinity }}
                   >
                     SPOONY
                   </motion.h1>
                   <motion.h1 
                     className="absolute top-0 left-0 font-goth text-[18vw] leading-[0.7] tracking-tighter text-[#ff00ff] select-none z-10 mix-blend-screen pointer-events-none"
                     initial={{ x: 0, opacity: 0 }}
                     animate={{ x: [5, -5, 2, -2, 0], opacity: 1 }}
                     transition={{ duration: 0.2, repeat: Infinity, delay: 0.05 }}
                   >
                     SPOONY
                   </motion.h1>
                 </>
               )}
            </div>

            {/* Subtext - Technical Data */}
            <div className="mt-12 flex items-center gap-4 font-tech text-xs tracking-widest text-[#666]">
              <span className="w-2 h-2 bg-[#00ff00] animate-pulse rounded-full" />
              <span className="uppercase">[ SYSTEM_READY ]</span>
              <span className="hidden md:inline text-[#333]">|</span>
              <span className="hidden md:inline uppercase hover:text-[#00ff00] transition-colors">CLICK_ANYWHERE_TO_ENTER</span>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* TRANSITION - Hard Green Wipe */}
      <AnimatePresence>
        {isExiting && (
          <motion.div 
            className="absolute inset-0 z-50 bg-[#00ff00] flex items-center justify-center"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            exit={{ scaleY: 0 }}
            transition={{ duration: 0.4, ease: "circInOut" }}
          >
            <motion.div 
              className="font-goth text-black text-9xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              LOADING...
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CUSTOM CURSOR */}
      <motion.div 
        className="fixed w-8 h-8 pointer-events-none z-[100] mix-blend-difference flex items-center justify-center"
        animate={{ 
          x: mousePosition.x - 16, 
          y: mousePosition.y - 16,
          rotate: isHovered ? 45 : 0,
          scale: isHovered ? 1.5 : 1
        }}
        transition={{ duration: 0.1 }}
      >
        <div className="absolute w-full h-[1px] bg-white" />
        <div className="absolute h-full w-[1px] bg-white" />
      </motion.div>

    </div>
  );
}

// MAIN PAGE COMPONENT
export default function HomeV3() {
  const [showSplash, setShowSplash] = useState(true);
  const { scrollYProgress } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredArtifact, setHoveredArtifact] = useState<string | null>(null);
  
  // Marquee scroll effect
  const marqueeX = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  useEffect(() => {
    // Check session storage to see if we already visited
    const hasVisited = sessionStorage.getItem("hasVisited");
    if (hasVisited) {
       setShowSplash(false);
    }

    const updateMouse = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMouse);
    return () => window.removeEventListener("mousemove", updateMouse);
  }, []);

  const handleSplashComplete = () => {
    setShowSplash(false);
    sessionStorage.setItem("hasVisited", "true");
  };

  const works = [
    { id: "01", title: "BEAUTIFUL NIGHTMARES", type: "Visuals", price: "NFS" },
    { id: "02", title: "SONIC WARFARE", type: "Audio", price: "LISTEN" },
    { id: "03", title: "VOID GARDENING", type: "Interactive", price: "ENTER" },
    { id: "04", title: "GLITCH STUDY_09", type: "Research", price: "READ" },
  ];

  return (
    <>
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      </AnimatePresence>

      <motion.div 
        className="min-h-screen bg-[#0d0d0d] text-[#f2f2f2] font-mono selection:bg-[#00ff00] selection:text-black overflow-x-hidden relative"
        initial={{ opacity: 0 }}
        animate={{ opacity: showSplash ? 0 : 1 }}
        transition={{ duration: 1 }}
      >
        
        {/* 1. SCROLLING MARQUEE HEADER */}
        <div className="fixed top-0 left-0 w-full bg-[#00ff00] text-black z-50 overflow-hidden border-b-2 border-black py-1">
          <motion.div style={{ x: marqueeX }} className="whitespace-nowrap flex gap-8 font-bold tracking-widest text-sm md:text-base">
            {Array(20).fill("WEIRD CORNER // WELCOME TO THE VOID // EST. 2026 // ").map((text, i) => (
              <span key={i}>{text}</span>
            ))}
          </motion.div>
        </div>

        {/* 2. NAVIGATION */}
        <nav className="fixed top-8 left-0 w-full z-40 flex justify-between items-start p-4 mix-blend-difference pointer-events-none">
          <div className="pointer-events-auto">
            <Link href="/">
               <a className="font-goth text-5xl md:text-7xl hover:text-[#00ff00] transition-colors leading-none block">
                 WEIRD<br/>CORNER
               </a>
            </Link>
          </div>
          <div className="flex flex-col text-right font-tech text-xs gap-1 pointer-events-auto">
            <Link href="/art"><a className="hover:bg-white hover:text-black px-1">VISUALS</a></Link>
            <Link href="/music"><a className="hover:bg-white hover:text-black px-1">SONICS</a></Link>
            <a href="#about" className="hover:bg-white hover:text-black px-1">ABOUT</a>
          </div>
        </nav>

        {/* 3. HERO MANIFESTO */}
        <section className="pt-40 pb-20 px-4 md:px-8 border-b border-white/20 min-h-screen flex flex-col justify-end relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[600px] md:h-[600px] opacity-30 pointer-events-none z-0">
             <img src={chromeLiquid} className="w-full h-full object-contain animate-spin-slow" />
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

        {/* 4. ARTIFACTS GRID (REVERTED TO NEUBRUTALIST GRID) */}
        <section id="works" className="px-4 md:px-8 py-20 bg-neutral-900 border-b border-white/20">
          <div className="flex justify-between items-end mb-12">
              <h2 className="font-goth text-6xl md:text-8xl">ARTIFACTS</h2>
              <span className="font-tech text-[#00ff00]">[04] ITEMS FOUND</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/20 border border-white/20">
            
            {/* 1. VISUALS */}
            <Link href="/art">
              <div className="bg-[#0d0d0d] p-4 group hover:bg-[#1a1a1a] transition-colors relative h-[500px] flex flex-col justify-between border border-transparent hover:border-[#00ff00] cursor-pointer">
                <div className="w-full aspect-square bg-neutral-800 mb-4 overflow-hidden relative grayscale group-hover:grayscale-0 transition-all">
                  <img src={bugGlitch} className="w-full h-full object-cover mix-blend-luminosity group-hover:mix-blend-normal group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-[#00ff00]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="space-y-2 relative z-10">
                  <div className="flex justify-between items-start">
                      <h3 className="font-bold text-xl leading-none max-w-[70%]">VISUALS</h3>
                      <span className="font-tech text-xs bg-white text-black px-1">01</span>
                  </div>
                  <p className="font-tech text-xs text-neutral-400">Gallery / Archive</p>
                  <button className="w-full py-3 mt-4 border border-white/20 group-hover:bg-[#00ff00] group-hover:text-black group-hover:border-[#00ff00] transition-colors font-tech text-sm uppercase">
                    ENTER &rarr;
                  </button>
                </div>
              </div>
            </Link>

            {/* 2. SONICS */}
            <Link href="/music">
              <div className="bg-[#0d0d0d] p-4 group hover:bg-[#1a1a1a] transition-colors relative h-[500px] flex flex-col justify-between border border-transparent hover:border-[#ff00ff] cursor-pointer">
                <div className="w-full aspect-square bg-neutral-800 mb-4 overflow-hidden relative grayscale group-hover:grayscale-0 transition-all">
                  <img src={chromeLiquid} className="w-full h-full object-cover mix-blend-luminosity group-hover:mix-blend-normal group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-[#ff00ff]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="space-y-2 relative z-10">
                  <div className="flex justify-between items-start">
                      <h3 className="font-bold text-xl leading-none max-w-[70%]">SONICS</h3>
                      <span className="font-tech text-xs bg-white text-black px-1">02</span>
                  </div>
                  <p className="font-tech text-xs text-neutral-400">Audio / Noise</p>
                  <button className="w-full py-3 mt-4 border border-white/20 group-hover:bg-[#ff00ff] group-hover:text-black group-hover:border-[#ff00ff] transition-colors font-tech text-sm uppercase">
                    LISTEN &rarr;
                  </button>
                </div>
              </div>
            </Link>

            {/* 3. VOID */}
            <div className="bg-[#0d0d0d] p-4 group hover:bg-[#1a1a1a] transition-colors relative h-[500px] flex flex-col justify-between border border-transparent hover:border-white opacity-50 cursor-not-allowed">
              <div className="w-full aspect-square bg-neutral-900 mb-4 flex items-center justify-center">
                 <span className="font-tech text-xs text-[#333]">LOCKED</span>
              </div>
              <div className="space-y-2 relative z-10">
                  <div className="flex justify-between items-start">
                      <h3 className="font-bold text-xl leading-none max-w-[70%] text-[#666]">VOID</h3>
                      <span className="font-tech text-xs bg-[#333] text-[#666] px-1">03</span>
                  </div>
                  <p className="font-tech text-xs text-neutral-600">Coming Soon</p>
              </div>
            </div>

            {/* 4. RESEARCH */}
            <div className="bg-[#0d0d0d] p-4 group hover:bg-[#1a1a1a] transition-colors relative h-[500px] flex flex-col justify-between border border-transparent hover:border-white opacity-50 cursor-not-allowed">
              <div className="w-full aspect-square bg-neutral-900 mb-4 flex items-center justify-center">
                 <span className="font-tech text-xs text-[#333]">LOCKED</span>
              </div>
              <div className="space-y-2 relative z-10">
                  <div className="flex justify-between items-start">
                      <h3 className="font-bold text-xl leading-none max-w-[70%] text-[#666]">RESEARCH</h3>
                      <span className="font-tech text-xs bg-[#333] text-[#666] px-1">04</span>
                  </div>
                  <p className="font-tech text-xs text-neutral-600">Coming Soon</p>
              </div>
            </div>

          </div>
        </section>

        {/* 5. TEXTURE BREAK (RESTORED MINIMALISM) */}
        <section className="py-32 px-4 relative overflow-hidden bg-[#00ff00] text-black border-y border-black">
           <div className="max-w-7xl mx-auto text-center relative z-10">
              <p className="font-goth text-[10vw] leading-[0.8] mix-blend-multiply selection:bg-black selection:text-[#00ff00]">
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
    </>
  );
}
