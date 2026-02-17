import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";

// Reuse assets
import chromeLiquid from "@/assets/images/ethereal-chrome.png";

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

      {/* 4. THE SPLIT PORTAL (Replaces the confusing grid) */}
      <section id="works" className="min-h-screen flex flex-col md:flex-row border-b border-white/20">
        
        {/* LEFT: VISUALS */}
        <Link href="/art">
          <div className="flex-1 border-b md:border-b-0 md:border-r border-white/20 group relative overflow-hidden cursor-pointer h-[50vh] md:h-auto">
             <div className="absolute inset-0 bg-[#00ff00] transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-0" />
             
             <div className="relative z-10 h-full flex flex-col justify-between p-8 md:p-12">
               <div className="flex justify-between items-start">
                 <span className="font-tech text-xs tracking-widest group-hover:text-black">[01]</span>
                 <span className="font-goth text-2xl group-hover:text-black">↗</span>
               </div>
               
               <div>
                 <h2 className="font-goth text-6xl md:text-8xl group-hover:text-black transition-colors">VISUALS</h2>
                 <p className="font-tech text-sm mt-4 text-[#666] group-hover:text-black uppercase tracking-wider max-w-xs">
                   Digital artifacts, renders, and system failures.
                 </p>
               </div>
             </div>
          </div>
        </Link>

        {/* RIGHT: SONICS */}
        <Link href="/music">
          <div className="flex-1 group relative overflow-hidden cursor-pointer h-[50vh] md:h-auto">
             <div className="absolute inset-0 bg-[#ff00ff] transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-0" />
             
             <div className="relative z-10 h-full flex flex-col justify-between p-8 md:p-12">
               <div className="flex justify-between items-start">
                 <span className="font-tech text-xs tracking-widest group-hover:text-black">[02]</span>
                 <span className="font-goth text-2xl group-hover:text-black">↗</span>
               </div>
               
               <div>
                 <h2 className="font-goth text-6xl md:text-8xl group-hover:text-black transition-colors">SONICS</h2>
                 <p className="font-tech text-sm mt-4 text-[#666] group-hover:text-black uppercase tracking-wider max-w-xs">
                   Audio experiments, noise, and rhythm.
                 </p>
               </div>
             </div>
          </div>
        </Link>

      </section>

      {/* 5. MANIFESTO V2 */}
      <section id="about" className="py-20 px-4 md:px-8 max-w-5xl mx-auto relative">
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

      {/* FOOTER */}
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

      {/* Cursor */}
      <motion.div 
        className="fixed w-6 h-6 border border-[#00ff00] rounded-full pointer-events-none z-50 mix-blend-difference flex items-center justify-center"
        animate={{ x: mousePosition.x - 12, y: mousePosition.y - 12 }}
      >
        <div className="w-1 h-1 bg-[#00ff00]" />
      </motion.div>

    </motion.div>
  );
}
