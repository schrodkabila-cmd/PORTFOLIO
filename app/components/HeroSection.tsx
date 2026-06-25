"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSoundContext } from "./SoundProvider";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const { playSound } = useSoundContext();

  useEffect(() => {
    if (!sectionRef.current || !headingRef.current) return;

    const ctx = gsap.context(() => {
      // Harsh brutalist entrance
      const tl = gsap.timeline({ delay: 0.2 });
      
      tl.fromTo(
        labelRef.current,
        { scaleY: 0, transformOrigin: "top" },
        { scaleY: 1, duration: 0.4, ease: "power4.inOut" }
      )
      .fromTo(
        headingRef.current!.querySelectorAll(".line"),
        { clipPath: "inset(100% 0 0 0)" },
        {
          clipPath: "inset(0% 0 0 0)",
          duration: 0.6,
          stagger: 0.15,
          ease: "power3.inOut",
        }
      )
      .fromTo(
        [subRef.current, ctaRef.current],
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.4, stagger: 0.1, ease: "power2.out" }
      );

      // Scroll-driven parallax
      gsap.to(headingRef.current, {
        y: -100,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToWorks = () => {
    playSound("click");
    const el = document.getElementById("works-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="hero-section"
      className="relative min-h-screen flex items-center justify-start px-6 sm:px-12 pt-20"
    >
      <div className="w-full max-w-7xl mx-auto z-10 flex flex-col md:flex-row gap-12 md:gap-24 items-start">
        
        {/* Left Column: Heading */}
        <div className="flex-1">
          {/* Brutalist Label */}
          <div ref={labelRef} className="brutalist-border inline-block px-3 py-1 bg-[#e4e4e7] text-[#09090b] mb-12">
            <span className="text-label">ROLE: [MULTIDISCIPLINARY MAKER]</span>
          </div>

          {/* Main brutalist heading */}
          <h1
            ref={headingRef}
            className="heading-display text-[clamp(4rem,9vw,10rem)] text-[#e4e4e7] flex flex-col items-start"
          >
            <span className="line glitch-text" data-text="BUILD">BUILD</span>
            <span className="line glitch-text text-[#38bdf8]" data-text="APPS">APPS</span>
            <span className="line glitch-text" data-text="DESIGN">DESIGN</span>
            <span className="line glitch-text text-[#a78bfa]" data-text="VISUALS">VISUALS</span>
            <span className="line glitch-text" data-text="MODEL">MODEL</span>
            <span className="line glitch-text text-[#34d399]" data-text="FINANCE">FINANCE</span>
            <span className="line glitch-text" data-text="MAKE">MAKE</span>
            <span className="line glitch-text text-[#e4e4e7]" data-text="MUSIC">MUSIC</span>
          </h1>
        </div>

        {/* Right Column: Bio & CTA */}
        <div className="w-full md:w-[400px] flex flex-col gap-10 mt-12 md:mt-[30vh]">
          {/* Subtitle */}
          <p
            ref={subRef}
            className="text-body text-lg text-[#e4e4e7] brutalist-border p-6 bg-[#0d0d12]"
          >
            I'm a second-year student at <span className="text-[#a78bfa] font-bold">BITS Goa</span> exploring the intersection of code, design, sound, and quantitative finance. Beyond the basics.
          </p>

          {/* CTA */}
          <div ref={ctaRef} className="flex flex-col gap-4 w-full">
            <button
              className="brutalist-button w-full py-4 text-center text-xl"
              onClick={scrollToWorks}
              onMouseEnter={() => playSound("hover")}
            >
              [ VIEW MY WORK ]
            </button>
            <button
              className="brutalist-button w-full py-4 text-center text-xl bg-[#e4e4e7] text-[#09090b] hover:bg-[#09090b] hover:text-[#e4e4e7]"
              onClick={() => {
                playSound("click");
                document.getElementById("contact-section")?.scrollIntoView({ behavior: "smooth" });
              }}
              onMouseEnter={() => playSound("hover")}
            >
              [ GET IN TOUCH ]
            </button>
          </div>
        </div>

      </div>

      {/* Raw scroll indicator */}
      <div className="absolute bottom-12 right-12 flex flex-col items-end gap-2">
        <span className="text-label text-[#3f3f46]">[ SCROLL ]</span>
        <div className="w-[1px] h-24 brutalist-border overflow-hidden bg-[#0d0d12]">
          <div className="w-full h-full bg-[#e4e4e7] animate-[slideDown_2s_linear_infinite]" />
        </div>
      </div>
    </section>
  );
}
