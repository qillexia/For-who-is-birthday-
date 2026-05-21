"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";
import Particles from "../Particles";

export default function CinematicBoot({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 5500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 1 }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at 50% 40%, rgba(244,63,94,0.06) 0%, transparent 70%)",
        }}
      />
      <Particles count={20} color="rgba(251,191,36,0.1)" />
      <div className="noise-overlay" />

      {/* Greeting line */}
      <motion.p
        className="relative z-10 text-sm font-light tracking-[0.3em] uppercase"
        style={{ color: "rgba(255,255,255,0.4)" }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        Hello
      </motion.p>

      {/* Name reveal */}
      <motion.h1
        className="font-playfair relative z-10 mt-3 text-6xl font-semibold italic sm:text-8xl"
        initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ delay: 1.2, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="text-gradient-rose">Sayang</span>
      </motion.h1>

      {/* Underline */}
      <motion.div
        className="relative z-10 mt-4 h-[1px] rounded-full"
        style={{ background: "linear-gradient(90deg, transparent, rgba(244,63,94,0.5), transparent)" }}
        initial={{ width: 0 }}
        animate={{ width: 200 }}
        transition={{ delay: 2.2, duration: 1.2, ease: "easeOut" }}
      />

      {/* Date */}
      <motion.p
        className="font-space relative z-10 mt-6 text-xs tracking-[0.4em]"
        style={{ color: "rgba(255,255,255,0.35)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
      >
        21 · 05 · 2026
      </motion.p>

      {/* Tagline */}
      <motion.p
        className="font-playfair relative z-10 mt-8 text-base italic"
        style={{ color: "rgba(255,255,255,0.25)" }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3.8, duration: 1 }}
      >
        This is for you ♡
      </motion.p>
    </motion.div>
  );
}
