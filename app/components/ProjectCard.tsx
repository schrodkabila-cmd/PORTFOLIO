"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useSoundContext } from "./SoundProvider";

interface ProjectCardProps {
  title: string;
  category: string;
  description: string;
  techStack: string[];
  index: number;
}

export default function ProjectCard({
  title,
  category,
  description,
  techStack,
  index,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const { playSound } = useSoundContext();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;

    setRotation({
      x: (-mouseY / (rect.height / 2)) * 8,
      y: (mouseX / (rect.width / 2)) * 8,
    });

    setGlarePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    playSound("hover");
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotation({ x: 0, y: 0 });
    setGlarePosition({ x: 50, y: 50 });
  };

  return (
    <motion.div
      ref={cardRef}
      className="relative group cursor-pointer"
      style={{ perspective: "1000px" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => playSound("click")}
    >
      <motion.div
        className="relative p-6 sm:p-8 rounded-2xl border border-zinc-800/60 bg-[#111113]/80 backdrop-blur-sm 
                   overflow-hidden card-shine transition-all duration-500
                   group-hover:border-zinc-700/80 group-hover:bg-[#151517]/90"
        style={{ transformStyle: "preserve-3d" }}
        animate={{
          rotateX: rotation.x,
          rotateY: rotation.y,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 30,
        }}
      >
        {/* Glare effect */}
        {isHovered && (
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.06] transition-opacity duration-300 rounded-2xl"
            style={{
              background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, #a78bfa, transparent 60%)`,
            }}
          />
        )}

        {/* Top row: index + category */}
        <div className="flex items-center justify-between mb-5">
          <span className="text-xs font-medium text-zinc-600">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-label text-[11px] text-zinc-500 px-2.5 py-1 rounded-full bg-zinc-800/40 border border-zinc-800/30">
            {category}
          </span>
        </div>

        {/* Title */}
        <h3 className="heading-display-bold text-xl sm:text-2xl text-zinc-100 mb-3 
                       group-hover:text-[#a78bfa] transition-colors duration-400">
          {title}
        </h3>

        {/* Description */}
        <p className="text-body text-sm text-zinc-500 leading-relaxed mb-6 group-hover:text-zinc-400 transition-colors duration-400">
          {description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="text-xs text-zinc-500 px-2.5 py-1 rounded-lg bg-zinc-800/30 border border-zinc-800/20
                         group-hover:border-[#a78bfa15] group-hover:text-zinc-400 transition-all duration-400"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-4 right-4 h-[1px] bg-zinc-800/30 overflow-hidden rounded-full">
          <div
            className="h-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700"
            style={{ background: "linear-gradient(90deg, #a78bfa44, #38bdf844, transparent)" }}
          />
        </div>

        {/* View hint */}
        <div className="absolute bottom-5 right-6 flex items-center gap-2 opacity-0 group-hover:opacity-100 
                       translate-x-2 group-hover:translate-x-0 transition-all duration-500">
          <span className="text-xs text-zinc-500">View</span>
          <svg
            className="w-3.5 h-3.5 text-[#a78bfa] opacity-60"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </motion.div>
    </motion.div>
  );
}
