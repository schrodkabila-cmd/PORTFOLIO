"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollTextProps {
  children: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  splitBy?: "word" | "char";
  scrub?: boolean | number;
  start?: string;
  end?: string;
  stagger?: number;
}

export default function ScrollText({
  children,
  as: Tag = "h2",
  className = "",
  splitBy = "word",
  scrub = true,
  start = "top 85%",
  end = "top 20%",
  stagger = 0.05,
}: ScrollTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const elements = containerRef.current.querySelectorAll(".split-unit");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start,
        end,
        scrub: scrub === true ? 1 : scrub,
      },
    });

    tl.fromTo(
      elements,
      {
        opacity: 0.1,
        y: 20,
        filter: "blur(4px)",
      },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        stagger,
        ease: "power2.out",
      }
    );

    return () => {
      tl.kill();
    };
  }, [children, start, end, scrub, stagger]);

  const units =
    splitBy === "word"
      ? children.split(" ").map((word, i) => (
          <span key={i} className="split-unit inline-block opacity-[0.1]" style={{ marginRight: "0.3em" }}>
            {word}
          </span>
        ))
      : children.split("").map((char, i) => (
          <span key={i} className="split-unit inline-block opacity-[0.1]">
            {char === " " ? "\u00A0" : char}
          </span>
        ));

  return (
    <div ref={containerRef}>
      <Tag className={className}>{units}</Tag>
    </div>
  );
}
