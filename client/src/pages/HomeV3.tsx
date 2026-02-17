import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { Link } from "wouter";

// Reuse assets
import chromeLiquid from "@/assets/images/ethereal-chrome.png";
import bugGlitch from "@/assets/images/bug-glitch.png";

export default function HomeV3() {
  const { scrollYProgress } = useScroll();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  // Marquee scroll effect
  const marqueeX = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  useEffect(() => {
    const updateMouse = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", updateMouse);
    return () => window.removeEventListener("mousemove", updateMouse);
  }, []);

  const works = [
    { id: "01", title: "BEAUTIFUL NIGHTMARES", type: "Visuals", price: "NFS" },
    { id: "02", title: "SONIC WARFARE", type: "Audio", price: "LISTEN" },
    { id: "03", title: "VOID GARDENING", type: "Interactive", price: "ENTER" },
    { id: "04", title: "GLITCH STUDY_09", type: "Research", price: "READ" },
  ];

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

      {/* 2. NAVIGATION (Sticky but minimal) */}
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

      {/* 3. HERO MANIFESTO (The "Insane" Wall of Text) */}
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

      {/* 4. THE GRID - UPGRADED TO BE "SPOONY" */}
      <section id="works" className="px-4 md:px-8 py-20 bg-neutral-900 border-b border-white/20">
        <div className="flex justify-between items-end mb-12">
            <h2 className="font-goth text-6xl md:text-8xl">ARTIFACTS</h2>
            <span className="font-tech text-[#00ff00]">[04] ITEMS FOUND</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/20 border border-white/20">
          {works.map((work, i) => (
            <motion.div 
              key={i} 
              className="bg-[#0d0d0d] p-4 group relative h-[500px] flex flex-col justify-between border border-transparent hover:z-10"
              whileHover={{ 
                scale: 1.02,
                backgroundColor: "#000",
                borderColor: "#00ff00",
                boxShadow: "0 0 30px rgba(0, 255, 0, 0.1)"
              }}
              transition={{ duration: 0.2 }}
            >
              
              {/* Image Container - NOW WITH INTERACTIVE TEARING/NOISE */}
              <div className="w-full aspect-square bg-neutral-800 mb-4 overflow-hidden relative">
                {/* Base Image */}
                <img 
                  src={bugGlitch} 
                  className="w-full h-full object-cover filter grayscale contrast-125 brightness-75 group-hover:grayscale-0 group-hover:brightness-100 group-hover:contrast-150 transition-all duration-300" 
                />
                
                {/* The "Spoony" Glitch Overlay - Only appears on hover */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none mix-blend-hard-light"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.6' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                    backgroundSize: '150%',
                  }}
                />
                
                {/* Purple Flash on Hover */}
                <div className="absolute inset-0 bg-[#ff00ff] mix-blend-overlay opacity-0 group-hover:opacity-40 transition-opacity duration-100" />
              </div>

              {/* Info - NOW WITH TYPOGRAPHIC CLASH */}
              <div className="space-y-2 relative z-10">
                <div className="flex justify-between items-start">
                    <h3 className="font-bold text-xl leading-none max-w-[70%] group-hover:text-[#00ff00] group-hover:italic transition-all duration-300">
                      {work.title}
                    </h3>
                    <span className="font-tech text-xs bg-[#222] text-white px-1 border border-transparent group-hover:border-[#00ff00] group-hover:text-[#00ff00] transition-colors">
                      {work.id}
                    </span>
                </div>
                <p className="font-tech text-xs text-neutral-500 group-hover:text-[#ff00ff] transition-colors">
                  {work.type}
                </p>
                
                <div className="w-full py-3 mt-4 border border-white/20 group-hover:bg-[#00ff00] group-hover:text-black group-hover:border-[#00ff00] transition-colors font-tech text-sm uppercase flex justify-between px-4 items-center group-hover:tracking-widest duration-300 cursor-pointer">
                  <span>{work.price}</span>
                  <span className="opacity-0 group-hover:opacity-100">-{'>'}</span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. TEXTURE BREAK - THE "GLITCH" STRIP */}
      <section className="py-32 px-4 relative overflow-hidden bg-black text-white border-y border-[#333]">
         {/* Marquee Background */}
         <div className="absolute inset-0 opacity-20 flex flex-col justify-center pointer-events-none">
            <div className="text-[20vw] font-goth leading-none whitespace-nowrap text-[#333] blur-sm">
              NIGHTMARES NIGHTMARES NIGHTMARES
            </div>
         </div>
         
         <div className="max-w-7xl mx-auto text-center relative z-10 mix-blend-difference">
            <p className="font-goth text-[10vw] leading-[0.8] text-transparent stroke-text-white hover:stroke-text-green transition-all duration-500 cursor-crosshair">
              BEAUTIFUL<br/>NIGHTMARES
            </p>
         </div>
      </section>

      {/* 6. MANIFESTO V2 (The Artist Statement) */}
      <section id="about" className="py-20 px-4 md:px-8 max-w-5xl mx-auto relative">
        {/* Floating Element */}
        <div className="absolute -right-20 top-20 text-[200px] font-goth text-[#111] -z-10 select-none opacity-50 rotate-12">★</div>

        <div className="font-mono text-xs md:text-sm leading-relaxed text-justify uppercase space-y-8 text-[#ccc]">
          <p className="hover:text-white transition-colors duration-300">
            I AM NOT CONCERNED WITH TOYS IN THE INTERACTIVE PLAYGROUND SENSE BUT I DO WANT IT TO FEEL LIKE A WORLD YOU ENTER. YOUR MOUSE OR FINGER SCROLLING SHOULD FEEL LIKE YOU ARE EFFECTING THE SPACE A BIT. IT SHOULD FEEL LIKE ITS OWN SPACE A BIT, WITH ITS OWN UNIQUE BUT TRENDY ART STYLE.
          </p>
          <p className="hover:text-[#00ff00] transition-colors duration-300">
            I LIKE TO FIND BEAUTY IN BOTH THE CLEAN, PRETTY, SOFT, GRADIENTS, BUT ALSO THE NASTY, DARK, TWISTED, HIGHLY SATURATED, GROSS, CIGARETTES AND BUGS AND DEATH METAL WORLD. I MAKE ELECTRONIC MUSIC THAT SOUNDS LIKE ALL THIS.
          </p>
        </div>
      </section>

      {/* FOOTER - INDUSTRIAL */}
      <footer className="border-t border-white/20 p-8 md:p-12 flex flex-col md:flex-row justify-between items-end gap-8 bg-[#0a0a0a]">
        <div className="flex flex-col gap-2">
           <h2 className="font-goth text-4xl text-[#fff]">WEIRD CORNER</h2>
           <p className="font-tech text-xs text-neutral-500 max-w-xs">
             A digital archive of experiments, failures, and accidental successes.
           </p>
        </div>
        
        <div className="grid grid-cols-2 gap-8 text-sm font-mono">
           <div className="flex flex-col gap-2">
             <span className="text-neutral-500 mb-2">SOCIALS</span>
             <a href="#" className="hover:text-[#00ff00] hover:underline decoration-wavy decoration-[#ff00ff]">INSTAGRAM</a>
             <a href="#" className="hover:text-[#00ff00] hover:underline decoration-wavy decoration-[#ff00ff]">TWITTER</a>
             <a href="#" className="hover:text-[#00ff00] hover:underline decoration-wavy decoration-[#ff00ff]">SOUNDCLOUD</a>
           </div>
           <div className="flex flex-col gap-2">
             <span className="text-neutral-500 mb-2">LEGAL</span>
             <a href="#" className="hover:text-[#00ff00]">TERMS</a>
             <a href="#" className="hover:text-[#00ff00]">PRIVACY</a>
             <span className="text-neutral-500">© 2026</span>
           </div>
        </div>
      </footer>

      {/* Cursor - The "Target" */}
      <motion.div 
        className="fixed w-6 h-6 border border-[#00ff00] rounded-full pointer-events-none z-50 mix-blend-difference flex items-center justify-center"
        animate={{ x: mousePosition.x - 12, y: mousePosition.y - 12 }}
      >
        <div className="w-1 h-1 bg-[#00ff00]" />
      </motion.div>

    </motion.div>
  );
}
