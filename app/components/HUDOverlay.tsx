"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSoundContext } from "./SoundProvider";

// ─── NAV LINK ───────────────────────────────────────────────────────────────────

function NavLink({ label, target }: { label: string; target: string }) {
  const { playSound } = useSoundContext();

  const handleClick = () => {
    playSound("click");
    const el = document.getElementById(target);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <button
      className="text-label text-[#e4e4e7] hover:bg-[#e4e4e7] hover:text-[#09090b] transition-colors cursor-pointer px-2 py-1 mx-1 brutalist-border"
      onClick={handleClick}
      onMouseEnter={() => playSound("hover")}
    >
      [{label}]
    </button>
  );
}

// ─── AUDIO VISUALIZER ────────────────────────────────────────────────────────────

function AudioVisualizer() {
  const { isMuted, toggleMute, playSound } = useSoundContext();

  return (
    <button
      className="flex items-center gap-2 px-2 py-1 cursor-pointer hover:bg-[#e4e4e7] hover:text-[#09090b] transition-colors brutalist-border text-label text-[#e4e4e7] group"
      onClick={() => {
        toggleMute();
        if (isMuted) setTimeout(() => playSound("click"), 50);
      }}
    >
      <div className="flex items-center gap-[2px] h-3">
        {[1, 2, 3].map((bar) => (
          <motion.div
            key={bar}
            className="w-[3px] bg-current"
            initial={{ height: 3 }}
            animate={{
              height: isMuted ? 3 : [4, 10, 5, 12, 4],
            }}
            transition={{
              repeat: isMuted ? 0 : Infinity,
              duration: 0.4 + (bar * 0.1),
              repeatType: "mirror",
              ease: "linear",
            }}
          />
        ))}
      </div>
      <span>{isMuted ? "[SND:OFF]" : "[SND:ON]"}</span>
    </button>
  );
}

// ─── MOBILE MENU ────────────────────────────────────────────────────────────────

function MobileMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { playSound } = useSoundContext();

  const handleNavClick = (target: string) => {
    playSound("click");
    onClose();
    setTimeout(() => {
      const el = document.getElementById(target);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-40 bg-[#0d0d12] flex items-center justify-center p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Brutalist Frame inside Mobile Menu */}
          <div className="w-full h-full brutalist-border flex flex-col items-center justify-center relative bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-blend-screen bg-opacity-20">
            <nav className="flex flex-col items-center gap-6">
              {[
                { label: "HOME", target: "hero-section" },
                { label: "WORK", target: "works-section" },
                { label: "CONTACT", target: "contact-section" },
              ].map((item, idx) => (
                <button
                  key={item.target}
                  className="text-body text-4xl text-[#e4e4e7] hover:bg-[#e4e4e7] hover:text-[#09090b] transition-colors cursor-pointer px-4 py-2 brutalist-border uppercase tracking-widest"
                  onClick={() => handleNavClick(item.target)}
                >
                  [{item.label}]
                </button>
              ))}
            </nav>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── MAIN NAVIGATION ────────────────────────────────────────────────────────────

export default function HUDOverlay() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      <header
        className={`fixed top-0 left-0 right-0 z-30 transition-all duration-200 border-b ${
          scrolled
            ? "bg-[#0d0d12] border-[#3f3f46]"
            : "bg-transparent border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero-section"
            className="heading-display text-xl text-[#e4e4e7] hover:text-[#a78bfa] transition-colors duration-150"
          >
            schrodkabilla
            <span className="text-body text-[#a78bfa]">_</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-2">
            <NavLink label="HOME" target="hero-section" />
            <NavLink label="WORK" target="works-section" />
            <NavLink label="CONTACT" target="contact-section" />
            <span className="text-[#3f3f46] mx-2">|</span>
            <AudioVisualizer />
          </nav>

          {/* Mobile burger */}
          <button
            className="md:hidden brutalist-border px-3 py-1 text-label hover:bg-[#e4e4e7] hover:text-[#09090b] transition-colors cursor-pointer z-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? "[CLOSE]" : "[MENU]"}
          </button>
        </div>
      </header>
    </>
  );
}
