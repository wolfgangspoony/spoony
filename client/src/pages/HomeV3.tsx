import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";

// Reuse assets
import chromeLiquid from "@/assets/images/ethereal-chrome.png";
import bugGlitch from "@/assets/images/bug-glitch.png";

export default function HomeV3() {
  const { scrollYProgress } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  // Parallax for the background
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const marqueeX = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  useEffect(() => {
    const updateMouse = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMouse);
    return () => window.removeEventListener("mousemove", updateMouse);
  }, []);

  return (
    <motion.div 
      className="min-h-screen bg-[#0d0d0d] text-[#f2f2f2] font-mono selection:bg-[#00ff00] selection:text-black overflow-x-hidden relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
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

      {/* 2. NAVIGATION - FIXED THE NESTED ANCHOR TAGS ERROR */}
      <nav className="fixed top-8 left-0 w-full z-40 flex justify-between items-start p-4 mix-blend-difference pointer-events-none">
        <div className="pointer-events-auto">
          <Link href="/">
             <a className="font-goth text-5xl md:text-7xl hover:text-[#00ff00] transition-colors leading-none block cursor-pointer">
               WEIRD<br/>CORNER
             </a>
          </Link>
        </div>
        <div className="flex flex-col text-right font-tech text-xs gap-1 pointer-events-auto">
          <Link href="/art"><a className="hover:bg-white hover:text-black px-1 cursor-pointer">VISUALS</a></Link>
          <Link href="/music"><a className="hover:bg-white hover:text-black px-1 cursor-pointer">SONICS</a></Link>
          <a href="#about" className="hover:bg-white hover:text-black px-1 cursor-pointer">ABOUT</a>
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

      {/* 4. THE MAGAZINE SPLIT - FIXED LAYOUT & HEIGHTS */}
      {/* Removed 'sticky' and simplified layout to ensure it renders correctly */}
      <section id="works" className="w-full border-b border-white/20">
        <div className="flex flex-col md:flex-row h-[100vh]">
          
          {/* LEFT: VISUALS */}
          <div className="relative w-full md:w-1/2 h-full border-b md:border-b-0 md:border-r border-white/20 group bg-[#0d0d0d] overflow-hidden">
            <Link href="/art">
              <a className="block w-full h-full relative">
                {/* Background Reveal */}
                <div className="absolute inset-0 opacity-40 group-hover:opacity-100 transition-opacity duration-500">
                  <img src={bugGlitch} className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700" />
                </div>
                
                {/* Color Flood */}
                <div className="absolute inset-0 bg-[#00ff00] mix-blend-multiply opacity-0 group-hover:opacity-60 transition-opacity duration-300" />

                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between z-10 pointer-events-none">
                  <div className="flex justify-between items-start">
                    <span className="font-tech text-xs tracking-widest bg-black text-white px-2 py-1 group-hover:bg-[#00ff00] group-hover:text-black transition-colors">
                      [01]
                    </span>
                    <span className="font-goth text-4xl group-hover:rotate-45 transition-transform duration-300 mix-blend-difference text-white">
                      &rarr;
                    </span>
                  </div>

                  <div>
                    <h2 className="font-goth text-[15vw] md:text-[8vw] leading-[0.8] text-white mix-blend-difference group-hover:mix-blend-normal group-hover:text-black transition-all duration-300">
                      VISUALS
                    </h2>
                    <div className="mt-4 border-t border-white/50 pt-4 flex justify-between items-end opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                      <p className="font-mono text-xs max-w-xs text-black font-bold uppercase drop-shadow-md">
                        Archive of renders, glitches, and digital artifacts.
                      </p>
                      <span className="font-tech text-xs bg-black text-[#00ff00] px-2 py-1">ENTER GALLERY</span>
                    </div>
                  </div>
                </div>
              </a>
            </Link>
          </div>

          {/* RIGHT: SONICS */}
          <div className="relative w-full md:w-1/2 h-full group bg-[#0d0d0d] overflow-hidden">
            <Link href="/music">
              <a className="block w-full h-full relative">
                {/* Background Reveal */}
                <div className="absolute inset-0 opacity-40 group-hover:opacity-100 transition-opacity duration-500">
                  <img src={chromeLiquid} className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700" />
                </div>
                
                {/* Color Flood */}
                <div className="absolute inset-0 bg-[#ff00ff] mix-blend-multiply opacity-0 group-hover:opacity-60 transition-opacity duration-300" />

                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between z-10 pointer-events-none">
                  <div className="flex justify-between items-start">
                    <span className="font-tech text-xs tracking-widest bg-black text-white px-2 py-1 group-hover:bg-[#ff00ff] group-hover:text-black transition-colors">
                      [02]
                    </span>
                    <span className="font-goth text-4xl group-hover:rotate-45 transition-transform duration-300 mix-blend-difference text-white">
                      &rarr;
                    </span>
                  </div>

                  <div className="text-right">
                    <h2 className="font-goth text-[15vw] md:text-[8vw] leading-[0.8] text-white mix-blend-difference group-hover:mix-blend-normal group-hover:text-black transition-all duration-300">
                      SONICS
                    </h2>
                    <div className="mt-4 border-t border-white/50 pt-4 flex flex-col items-end opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                      <p className="font-mono text-xs max-w-xs text-black font-bold uppercase mb-2 drop-shadow-md">
                        Audio experiments, noise, and rhythm.
                      </p>
                      <span className="font-tech text-xs bg-black text-[#ff00ff] px-2 py-1">ENTER ARCHIVE</span>
                    </div>
                  </div>
                </div>
              </a>
            </Link>
          </div>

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

      {/* 6. MANIFESTO V2 (The Artist Statement) */}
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
