"use client";
import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Particles from "../Particles";

const PASSCODE = process.env.NEXT_PUBLIC_PASSCODE ?? "";
// Target: May 20, 2026 at 20:25:00 local time (for testing)
const TARGET_DATE = new Date(2026, 4, 20, 0, 0, 0, 0); // month is 0-indexed

interface TimeLeft {
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
}

function getTimeLeft(): TimeLeft {
  const now = new Date();
  const diff = TARGET_DATE.getTime() - now.getTime();
  if (diff <= 0) return { hours: 0, minutes: 0, seconds: 0, total: 0 };
  return {
    hours: Math.floor(diff / (1000 * 60 * 60)),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    total: diff,
  };
}

export default function CipherGate({ onUnlock }: { onUnlock: () => void }) {
  const [code, setCode] = useState("");
  const [shake, setShake] = useState(false);
  const [success, setSuccess] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft);
  const [unlocked, setUnlocked] = useState(() => getTimeLeft().total <= 0);
  const [justUnlocked, setJustUnlocked] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Countdown timer
  useEffect(() => {
    if (unlocked) return;

    intervalRef.current = setInterval(() => {
      const tl = getTimeLeft();
      setTimeLeft(tl);
      if (tl.total <= 0) {
        setUnlocked(true);
        setJustUnlocked(true);
        if (intervalRef.current) clearInterval(intervalRef.current);
        // Reset "just unlocked" glow after animation
        setTimeout(() => setJustUnlocked(false), 3000);
      }
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [unlocked]);

  const handleDigit = useCallback((d: string) => {
    if (success || !unlocked) return;
    setCode((prev) => {
      if (prev.length >= 6) return prev;
      const next = prev + d;
      if (next.length === 6) {
        if (next === PASSCODE) {
          setSuccess(true);
          setTimeout(onUnlock, 1400);
        } else {
          setShake(true);
          setTimeout(() => { setShake(false); setCode(""); }, 600);
        }
      }
      return next;
    });
  }, [success, onUnlock, unlocked]);

  const handleDelete = useCallback(() => {
    if (success || !unlocked) return;
    setCode((p) => p.slice(0, -1));
  }, [success, unlocked]);

  // keyboard support
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (/^\d$/.test(e.key)) handleDigit(e.key);
      if (e.key === "Backspace") handleDelete();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [handleDigit, handleDelete]);

  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "⌫", "0", ""];

  const pad = (n: number) => n.toString().padStart(2, "0");

  return (
    <motion.div
      className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
      transition={{ duration: 0.8 }}
    >
      {/* Animated aurora background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at 30% 20%, rgba(139,92,246,0.12) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(244,63,94,0.08) 0%, transparent 60%)",
        }}
      />
      <Particles count={25} />
      <div className="noise-overlay" />

      {/* Just-unlocked celebration flash */}
      <AnimatePresence>
        {justUnlocked && (
          <motion.div
            className="pointer-events-none absolute inset-0 z-30"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.6, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.5, ease: "easeOut" }}
            style={{
              background: "radial-gradient(circle at center, rgba(168,85,247,0.25) 0%, rgba(244,63,94,0.1) 40%, transparent 70%)",
            }}
          />
        )}
      </AnimatePresence>

      {/* Title (Only shown when unlocked) */}
      <AnimatePresence>
        {unlocked && (
          <motion.div
            className="relative z-10 mb-8 text-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <p className="font-space mb-2 text-[10px] font-bold tracking-[0.35em] uppercase" style={{ color: "rgba(244,63,94,0.6)" }}>
              ── UNLOCKED ──
            </p>
            <h1 className="font-space text-lg font-bold tracking-[0.2em] uppercase" style={{ color: "rgba(255,255,255,0.8)" }}>
              Access Required
            </h1>
            <p className="mt-3 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
              Masukin Angka 6 digit yang aku kasih tau
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── COUNTDOWN SECTION ── */}
      <AnimatePresence mode="wait">
        {!unlocked && (
          <motion.div
            key="countdown"
            className="relative z-10 mb-10 flex flex-col items-center justify-center min-h-[300px]"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5, filter: "blur(16px)" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Pulsing glow behind countdown */}
            <motion.div
              className="absolute -inset-8 rounded-3xl"
              animate={{
                opacity: [0.3, 0.6, 0.3],
                scale: [0.95, 1.05, 0.95],
              }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              style={{
                background: "radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)",
              }}
            />

            {/* Timer digits */}
            <div className="relative flex items-center gap-3">
              {[
                { value: pad(timeLeft.hours), label: "JAM" },
                { value: pad(timeLeft.minutes), label: "MENIT" },
                { value: pad(timeLeft.seconds), label: "DETIK" },
              ].map((unit, idx) => (
                <div key={unit.label} className="flex items-center gap-3">
                  <div className="flex flex-col items-center">
                    <motion.div
                      className="glass flex items-center justify-center rounded-2xl"
                      style={{
                        width: 72,
                        height: 84,
                        boxShadow: "0 0 30px rgba(168,85,247,0.15), inset 0 1px 0 rgba(255,255,255,0.05)",
                      }}
                    >
                      <motion.span
                        key={unit.value}
                        className="font-space text-3xl font-bold"
                        style={{
                          background: "linear-gradient(135deg, #a855f7, #f43f5e)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                        }}
                        initial={{ opacity: 0, y: -10, scale: 1.2 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        {unit.value}
                      </motion.span>
                    </motion.div>
                    <span
                      className="font-space mt-2 text-[9px] font-bold tracking-[0.3em]"
                      style={{ color: "rgba(255,255,255,0.25)" }}
                    >
                      {unit.label}
                    </span>
                  </div>
                  {idx < 2 && (
                    <motion.span
                      className="font-space -mt-5 text-2xl font-bold"
                      style={{ color: "rgba(168,85,247,0.5)" }}
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ repeat: Infinity, duration: 1 }}
                    >
                      :
                    </motion.span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── PIN INPUT SECTION (only visible after unlock) ── */}
      <AnimatePresence mode="wait">
        {unlocked && !success && (
          <motion.div
            key="pin-section"
            className="relative z-10 flex flex-col items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: justUnlocked ? 1.2 : 0, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Code dots */}
            <motion.div
              className="mb-10 flex gap-4"
              animate={shake ? { x: [0, -12, 12, -8, 8, 0] } : {}}
              transition={{ duration: 0.4 }}
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="flex h-4 w-4 items-center justify-center rounded-full"
                  style={{
                    background: success
                      ? "#fbbf24"
                      : i < code.length
                        ? shake ? "#ef4444" : "#f43f5e"
                        : "rgba(255,255,255,0.1)",
                    boxShadow: success
                      ? "0 0 20px rgba(251,191,36,0.6)"
                      : i < code.length
                        ? "0 0 12px rgba(244,63,94,0.4)"
                        : "none",
                  }}
                  animate={
                    success
                      ? { scale: [1, 1.8, 0], opacity: [1, 1, 0] }
                      : i < code.length
                        ? { scale: [0.5, 1.2, 1] }
                        : {}
                  }
                  transition={
                    success
                      ? { delay: i * 0.08, duration: 0.6 }
                      : { duration: 0.2 }
                  }
                />
              ))}
            </motion.div>

            {/* Numpad */}
            <motion.div
              className="grid grid-cols-3 gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: justUnlocked ? 1.5 : 0.3, duration: 0.6 }}
            >
              {keys.map((key, i) => {
                if (key === "") return <div key={i} />;
                return (
                  <motion.button
                    key={key}
                    onClick={() => key === "⌫" ? handleDelete() : handleDigit(key)}
                    className="glass flex h-16 w-16 items-center justify-center rounded-2xl text-lg font-medium transition-colors active:scale-95"
                    style={{ color: "rgba(255,255,255,0.8)" }}
                    whileHover={{ background: "rgba(255,255,255,0.08)" }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {key}
                  </motion.button>
                );
              })}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success flash */}
      <AnimatePresence>
        {success && (
          <motion.div
            className="absolute inset-0 z-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              background: "radial-gradient(circle at center, rgba(251,191,36,0.15) 0%, transparent 70%)",
            }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
