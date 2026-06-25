"use client";

import dynamic from "next/dynamic";
import HUDOverlay from "./components/HUDOverlay";
import HeroSection from "./components/HeroSection";
import HorizontalProjects from "./components/HorizontalProjects";
import ContactSection from "./components/ContactSection";
import { SoundProvider } from "./components/SoundProvider";
import SmoothScroll from "./components/SmoothScroll";

const CursorTrail = dynamic(() => import("./components/CursorTrail"), {
  ssr: false,
});

export default function Home() {
  return (
    <SoundProvider>
      <SmoothScroll>
        <main className="relative w-full min-h-screen bg-[#09090b]">
          {/* Navigation */}
          <HUDOverlay />

          {/* Custom cursor */}
          <CursorTrail />

          {/* Subtle Terminal Background Annotations */}
          <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-[0.08] select-none font-mono text-[10px] z-0 text-[#e4e4e7]">
            <span className="absolute top-24 left-10">[SYS_REF: BITS_GOA_2026]</span>
            <span className="absolute top-1/4 right-20">[COORD: 15.3533° N, 73.8778° E]</span>
            <span className="absolute bottom-1/3 left-16">[ENGINE: QUANT_FINANCE_v1.0]</span>
            <span className="absolute top-2/3 left-2/3">[STATUS: SCHRODKABILLA_SYS_ACTIVE]</span>
            <span className="absolute bottom-24 right-24">[SRC: schrodkabilla/portfolio.git]</span>
            
            {/* Blueprint corner crosshairs */}
            <span className="absolute top-20 left-6 text-xs text-zinc-500">+</span>
            <span className="absolute top-20 right-6 text-xs text-zinc-500">+</span>
            <span className="absolute bottom-20 left-6 text-xs text-zinc-500">+</span>
            <span className="absolute bottom-20 right-6 text-xs text-zinc-500">+</span>
          </div>

          {/* Scrollable content sections */}
          <div className="relative z-[5]">
            <HeroSection />
            
            <HorizontalProjects />
            
            <div className="relative">
              <div className="absolute inset-0 bg-[#09090b]/85 pointer-events-none" />
              <ContactSection />
            </div>

            {/* Footer */}
            <div className="relative py-16 flex flex-col items-center gap-3">
              <div className="absolute inset-0 bg-[#09090b]/90 pointer-events-none" />
              <div className="relative text-center">
                <p className="text-xs text-zinc-700">
                  Designed & built with care
                </p>
                <p className="text-xs text-zinc-800 mt-1">
                  © {new Date().getFullYear()}
                </p>
              </div>
            </div>
          </div>
        </main>
      </SmoothScroll>
    </SoundProvider>
  );
}

