"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSoundContext } from "./SoundProvider";

gsap.registerPlugin(ScrollTrigger);

const CONTACT_LINKS = [
  { platform: "GITHUB", handle: "@schrodkabila-cmd", href: "https://github.com/schrodkabila-cmd" },
  { platform: "LINKEDIN", handle: "ritwik-wadhawan", href: "https://www.linkedin.com/in/ritwik-wadhawan/" },
  { platform: "EMAIL", handle: "ritwikrtik@gmail.com", href: "mailto:ritwikrtik@gmail.com" },
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const { playSound } = useSoundContext();

  useEffect(() => {
    if (!sectionRef.current || !cardsRef.current) return;

    const ctx = gsap.context(() => {
      // Harsh reveal
      gsap.fromTo(
        cardsRef.current!.querySelectorAll(".contact-card"),
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          stagger: 0.1,
          duration: 0.4,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="contact-section" className="relative py-32 px-6 sm:px-12 bg-[#09090b]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-start">
        
        {/* Left Column: Heading */}
        <div className="flex-1">
          <div className="brutalist-border inline-block px-3 py-1 bg-[#e4e4e7] text-[#09090b] mb-8">
            <span className="text-label">[ GET IN TOUCH ]</span>
          </div>
          <h2 className="heading-display text-5xl sm:text-7xl md:text-8xl text-[#e4e4e7] uppercase">
            Let's<br/>Work<br/><span className="text-[#38bdf8] glitch-text" data-text="Together">Together</span>
          </h2>
          <p className="text-body text-lg text-[#e4e4e7] max-w-sm mt-8 p-4 brutalist-border bg-[#0d0d12]">
            Have a project in mind? I'm always open to new opportunities and interesting conversations.
          </p>

          {/* Availability badge */}
          <div ref={badgeRef} className="mt-8 inline-block brutalist-border px-4 py-2 bg-[#121214]">
            <span className="text-label text-[#a78bfa] flex items-center gap-2">
              <span className="w-2 h-2 bg-[#a78bfa] block animate-pulse"></span>
              STATUS: AVAILABLE
            </span>
          </div>
        </div>

        {/* Right Column: Links */}
        <div ref={cardsRef} className="w-full md:w-1/2 flex flex-col gap-0 border-t border-[#3f3f46]">
          {CONTACT_LINKS.map((link) => (
            <a
              key={link.platform}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card flex items-center justify-between p-6 border-b border-[#3f3f46] border-l border-r hover:bg-[#e4e4e7] hover:text-[#09090b] transition-colors cursor-pointer group"
              onMouseEnter={() => playSound("hover")}
              onClick={() => playSound("click")}
            >
              <div className="text-body text-3xl font-bold uppercase tracking-tight group-hover:text-[#09090b]">
                {link.platform}
              </div>
              <div className="text-label text-[#a1a1aa] group-hover:text-[#09090b]">
                [{link.handle}]
              </div>
            </a>
          ))}
        </div>
        
      </div>
    </section>
  );
}
