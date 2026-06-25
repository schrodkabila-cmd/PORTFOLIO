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

