"use client";

import { createContext, useContext, ReactNode } from "react";
import { useSoundEffects } from "../hooks/useSoundEffects";

type SoundType = "hover" | "click" | "whoosh" | "glitch";

interface SoundContextType {
  playSound: (type: SoundType) => void;
  isMuted: boolean;
  toggleMute: () => void;
}

const SoundContext = createContext<SoundContextType>({
  playSound: () => {},
  isMuted: true,
  toggleMute: () => {},
});

export function useSoundContext() {
  return useContext(SoundContext);
}

export function SoundProvider({ children }: { children: ReactNode }) {
  const sound = useSoundEffects();

  return (
    <SoundContext.Provider value={sound}>{children}</SoundContext.Provider>
  );
}
