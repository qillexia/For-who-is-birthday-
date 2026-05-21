"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import CipherGate from "@/components/phases/CipherGate";
import CinematicBoot from "@/components/phases/CinematicBoot";
import TheWhy from "@/components/phases/TheWhy";
import MemoryGallery from "@/components/phases/MemoryGallery";
import InteractivePrompt from "@/components/phases/InteractivePrompt";
import GrandFinale from "@/components/phases/GrandFinale";

type Phase = 0 | 1 | 2 | 3 | 4 | 5;

export default function Home() {
  const [phase, setPhase] = useState<Phase>(0);
  const [isMounted, setIsMounted] = useState(false);
  const isPopState = useRef(false);

  // Initialize: restore from history state or sessionStorage, then replace current entry
  useEffect(() => {
    let initialPhase: Phase = 0;

    // 1) Check if browser history state has a phase (e.g. forward/back into the page)
    if (window.history.state?.phase != null) {
      initialPhase = window.history.state.phase as Phase;
    } else {
      // 2) Fallback to sessionStorage
      try {
        const saved = sessionStorage.getItem("surprise_phase");
        if (saved) {
          initialPhase = parseInt(saved, 10) as Phase;
        }
      } catch (e) {
        console.warn("sessionStorage not available:", e);
      }
    }

    setPhase(initialPhase);

    // Replace the current history entry so it has the correct phase state
    window.history.replaceState({ phase: initialPhase }, "");

    setIsMounted(true);
  }, []);

  // Listen for back/forward navigation
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      if (event.state?.phase != null) {
        isPopState.current = true;
        const targetPhase = event.state.phase as Phase;
        setPhase(targetPhase);
        try {
          sessionStorage.setItem("surprise_phase", targetPhase.toString());
        } catch (e) {
          console.warn("Failed to save phase:", e);
        }
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const advance = useCallback(() => {
    setPhase((p) => {
      const nextPhase = Math.min(p + 1, 5) as Phase;

      // Push a new history entry for the new phase
      window.history.pushState({ phase: nextPhase }, "");

      try {
        sessionStorage.setItem("surprise_phase", nextPhase.toString());
      } catch (e) {
        console.warn("Failed to save phase:", e);
      }
      return nextPhase;
    });
  }, []);

  // Prevent hydration mismatch
  if (!isMounted) {
    return (
      <main className="relative min-h-dvh overflow-hidden flex items-center justify-center" style={{ background: "#050510" }}>
        <div className="text-white/30 text-xs font-mono tracking-widest uppercase">Initializing...</div>
      </main>
    );
  }

  return (
    <main className="relative min-h-dvh overflow-hidden" style={{ background: "#050510" }}>
      <AnimatePresence mode="wait">
        {phase === 0 && <CipherGate key="cipher" onUnlock={advance} />}
        {phase === 1 && <CinematicBoot key="boot" onComplete={advance} />}
        {phase === 2 && <TheWhy key="why" onComplete={advance} />}
        {phase === 3 && <MemoryGallery key="gallery" onComplete={advance} />}
        {phase === 4 && <InteractivePrompt key="prompt" onComplete={advance} />}
        {phase === 5 && <GrandFinale key="finale" />}
      </AnimatePresence>
    </main>
  );
}