"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSoundContext } from "./SoundProvider";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    title: "QuantEngine",
    category: "Quantitative Finance",
    description: "A Python-based algorithmic trading backtester and portfolio optimization tool.",
    techStack: ["Python", "Pandas", "Scikit-Learn"],
  },
  {
    title: "Kreats",
    category: "Mobile App",
    description: "A modern food reviewing application for discovering, rating, and sharing culinary experiences.",
    techStack: ["React Native", "Node.js", "MongoDB", "Express"],
  },
  {
    title: "PlateCalc",
    category: "Utility",
    description: "A smart calculator designed for quick barbell plate math and seamless workout tracking.",
    techStack: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Day After Tuesday",
    category: "Audio Production",
    description: "Exploring sound design, synthesis, and music production under my creative moniker.",
    techStack: ["Ableton Live", "Sound Design", "Mixing"],
  },
  {
    title: "Visual Design",
    category: "Creative",
    description: "Creating digital art, brand identities, and visually engaging graphics for various projects.",
    techStack: ["Figma", "Photoshop", "Illustrator"],
  },
];

function ProjectPanel({ project, index }: { project: (typeof PROJECTS)[number]; index: number }) {
  const { playSound } = useSoundContext();

  return (
    <div className="project-panel flex-shrink-0 w-[90vw] sm:w-[70vw] md:w-[60vw] h-full flex flex-col justify-center px-4 sm:px-12">
      {/* Folder Tab */}
      <div className="flex">
        <div className="folder-tab text-label text-[#e4e4e7] bg-[#0d0d12]">
          [{String(index + 1).padStart(2, "0")}] {project.category.toUpperCase()}
        </div>
      </div>
      
      {/* Folder Content */}
      <div 
        className="folder-content p-6 sm:p-12 w-full group cursor-pointer hover:bg-[#121214] transition-colors"
        onMouseEnter={() => playSound("hover")}
        onClick={() => playSound("click")}
      >
        <div className="horizontal-lines absolute inset-0 opacity-20 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start justify-between">
          <div className="flex-1">
            <h3 className="heading-display text-5xl sm:text-7xl text-[#e4e4e7] mb-6 uppercase glitch-text" data-text={project.title}>
              {project.title}
            </h3>
            
            <p className="text-body text-lg text-[#e4e4e7] max-w-lg mb-8">
              {project.description}
            </p>
            
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span key={tech} className="text-label text-[#09090b] bg-[#e4e4e7] px-2 py-1">
                  {tech.toUpperCase()}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HorizontalProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const panels = track.querySelectorAll(".project-panel");
      const totalWidth = Array.from(panels).reduce(
        (acc, panel) => acc + (panel as HTMLElement).offsetWidth,
        0
      );
      const scrollDistance = totalWidth - window.innerWidth + 200;

      // Horizontal scroll pin
      gsap.to(track, {
        x: -scrollDistance,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${scrollDistance}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="works-section" className="relative overflow-hidden min-h-screen bg-[#0d0d12]">
      
      {/* Brutalist Section Header */}
      <div className="absolute top-20 left-8 sm:left-16 z-20">
        <h2 className="heading-display text-4xl sm:text-6xl text-[#e4e4e7] brutalist-border inline-block px-4 py-2 bg-[#0d0d12]">
          SELECTED WORKS
        </h2>
      </div>

      {/* Horizontal scroll track */}
      <div ref={trackRef} className="flex items-center h-screen will-change-transform pt-32" style={{ width: "fit-content" }}>
        
        {/* Initial spacer */}
        <div className="flex-shrink-0 w-[5vw]" />

        {PROJECTS.map((project, i) => (
          <ProjectPanel key={project.title} project={project} index={i} />
        ))}

        {/* End spacer */}
        <div className="flex-shrink-0 w-[20vw] flex items-center justify-center brutalist-border mx-8 h-[60vh] bg-[#121214]">
          <span className="text-label text-[#3f3f46]">/// END OF DIRECTORY</span>
        </div>
      </div>
    </section>
  );
}
