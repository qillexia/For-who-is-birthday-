"use client";
import { motion } from "framer-motion";

export default function InteractivePrompt({ onComplete }: { onComplete: () => void }) {
  return (
    <motion.div
      className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.3, filter: "blur(30px)" }}
      transition={{ duration: 1 }}
    >
      <div className="noise-overlay" />

      {/* Subtle text above */}
      <motion.p
        className="font-space relative z-10 mb-12 text-[10px] font-bold tracking-[0.4em] uppercase"
        style={{ color: "rgba(255, 255, 255, 0.9)" }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        One more thing
      </motion.p>

      {/* The Orb */}
      <motion.button
        onClick={onComplete}
        className="group relative z-10 flex h-40 w-40 items-center justify-center sm:h-48 sm:w-48"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {/* Outer glow rings */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(244,63,94,0.15) 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.1, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute inset-4 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(168,85,247,0.2) 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.15, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
        />
        <motion.div
          className="absolute inset-8 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(251,191,36,0.15) 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        />

        {/* Core orb */}
        <motion.div
          className="relative flex h-24 w-24 items-center justify-center rounded-full sm:h-28 sm:w-28"
          style={{
            background: "linear-gradient(135deg, rgba(244,63,94,0.3), rgba(168,85,247,0.3), rgba(251,191,36,0.2))",
            boxShadow: "0 0 60px rgba(244,63,94,0.2), 0 0 120px rgba(168,85,247,0.1), inset 0 0 40px rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            backdropFilter: "blur(20px)",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <motion.span
            className="text-3xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ♡
          </motion.span>
        </motion.div>
      </motion.button>

      {/* Text below */}
      <motion.p
        className="font-playfair relative z-10 mt-12 text-center text-lg italic sm:text-xl"
        style={{ color: "rgba(255, 255, 255, 0.9)" }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        Are you ready for the final surprise?
      </motion.p>

      <motion.p
        className="relative z-10 mt-4 text-xs"
        style={{ color: "rgba(255,255,255,0.2)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.5, 0] }}
        transition={{ delay: 2.5, duration: 2, repeat: Infinity }}
      >
        tap the heart
      </motion.p>
    </motion.div>
  );
}
