"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [counter, setCounter] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Prevent scrolling while preloader is active
    document.body.style.overflow = "hidden";

    let count = 0;
    const updateCounter = () => {
      count += Math.floor(Math.random() * 10) + 1; // Random fast increments
      if (count >= 100) {
        count = 100;
        setCounter(100);
        setTimeout(() => {
          setIsLoaded(true);
          setTimeout(() => {
            document.body.style.overflow = "auto";
            onComplete();
          }, 1200); // Wait for exit animation
        }, 500); // Hold at 100 for a split second
      } else {
        setCounter(count);
        requestAnimationFrame(() => {
          setTimeout(updateCounter, 30); // 30ms tick
        });
      }
    };

    updateCounter();
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100000] flex flex-col items-center justify-center bg-[#09090b]"
          exit={{ y: "-100%" }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }} // Cinematic heavy ease
        >
          {/* Animated Noise Texture Overlay for grit */}
          <div 
            className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-screen" 
            style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}
          />

          <div className="relative z-10 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-[#a78bfa] text-xs tracking-[0.3em] uppercase mb-4"
            >
              System Initialization
            </motion.div>
            
            <div className="flex items-baseline overflow-hidden">
              <motion.span 
                className="heading-display text-[8rem] md:text-[12rem] font-[200] leading-none text-zinc-100"
                initial={{ y: 200 }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
              >
                {counter}
              </motion.span>
              <span className="heading-display text-4xl md:text-6xl text-zinc-500 ml-2">%</span>
            </div>

            <motion.div 
              className="w-48 h-[1px] bg-zinc-800 mt-8 relative overflow-hidden"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <motion.div 
                className="absolute top-0 left-0 h-full bg-[#a78bfa]"
                style={{ width: `${counter}%` }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
