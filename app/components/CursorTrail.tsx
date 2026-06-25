"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export default function CursorTrail() {
  const [isHovering, setIsHovering] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Raw, snappy tracking
  const springConfig = { damping: 20, stiffness: 800, mass: 0.05 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouch(true);
      return;
    }

    document.documentElement.classList.add("cursor-hidden");

    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX - 16);
      mouseY.set(e.clientY - 16);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest("a") ||
        target.closest("button") ||
        target.closest(".magnetic-target") ||
        target.closest(".folder-content") ||
        window.getComputedStyle(target).cursor === "pointer"
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseLeave = () => setIsHidden(true);
    const handleMouseEnter = () => setIsHidden(false);

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      document.documentElement.classList.remove("cursor-hidden");
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [mouseX, mouseY]);

  if (isTouch) return null;

  return (
    <>
      {/* Brutalist Crosshair Box */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 border-2 border-[#e4e4e7] pointer-events-none z-[10000] mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          opacity: isHidden ? 0 : 1,
        }}
        animate={{
          scale: isHovering ? 1.5 : 1,
          rotate: isHovering ? 45 : 0,
          backgroundColor: isHovering ? "#e4e4e7" : "transparent",
        }}
        transition={{ type: "spring", stiffness: 600, damping: 20 }}
      />
      {/* Inner cross */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-[#e4e4e7] pointer-events-none z-[10001] mix-blend-difference"
        style={{
          x: mouseX,
          y: mouseY,
          marginLeft: "13px",
          marginTop: "13px",
          opacity: isHovering || isHidden ? 0 : 1,
        }}
      />
    </>
  );
}
