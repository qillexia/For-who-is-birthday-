"use client";
import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import Particles from "../Particles";
import { LETTER, MUSIC_SRC, TELEGRAM_USERNAME, BIRTHDAY_NAME } from "../../config/private-data";

const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function GrandFinale() {
  const [windowSize, setWindowSize] = useState({ w: 0, h: 0 });
  const [displayedText, setDisplayedText] = useState("");
  const [typingDone, setTypingDone] = useState(false);
  const [showConfetti, setShowConfetti] = useState(true);
  const [tapHearts, setTapHearts] = useState<{ id: number; x: number; y: number }[]>([]);
  const [wish, setWish] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const tapHeartId = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const charIndex = useRef(0);

  // Window size for confetti
  useEffect(() => {
    const update = () => setWindowSize({ w: window.innerWidth, h: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Play music
  useEffect(() => {
    try {
      const audio = new Audio(MUSIC_SRC);
      audio.volume = 0.4;
      audio.loop = true;
      audio.play().catch(() => { });
      audioRef.current = audio;
    } catch { }
    return () => { audioRef.current?.pause(); };
  }, []);

  // Typewriter effect
  useEffect(() => {
    const timer = setInterval(() => {
      if (charIndex.current < LETTER.length) {
        charIndex.current += 1;
        setDisplayedText(LETTER.slice(0, charIndex.current));
      } else {
        setTypingDone(true);
        clearInterval(timer);
      }
    }, 30);
    return () => clearInterval(timer);
  }, []);

  // Stop confetti after 8s
  useEffect(() => {
    const t = setTimeout(() => setShowConfetti(false), 8000);
    return () => clearTimeout(t);
  }, []);

  // Floating hearts
  const hearts = useMemo(() =>
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 16 + 10,
      delay: Math.random() * 6,
      duration: Math.random() * 6 + 8,
    })), []);

  const handleScreenClick = (e: React.MouseEvent) => {
    const id = tapHeartId.current++;
    const newHeart = { id, x: e.clientX, y: e.clientY };
    setTapHearts((prev) => [...prev, newHeart]);

    setTimeout(() => {
      setTapHearts((prev) => prev.filter((h) => h.id !== id));
    }, 2000);
  };

  const handleSendWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wish.trim()) return;
    setIsSubmitting(true);

    const text = `Halo sayang! Ini 3 harapan ulang tahunku hari ini:\n\n${wish}\n\nAminnn... 🥺💖`;
    const url = `https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(text)}`;

    // Animate envelope flying away, then open telegram
    setTimeout(() => {
      window.open(url, "_blank");
      setWish("");
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <motion.div
      onClick={handleScreenClick}
      className="relative flex min-h-dvh flex-col items-center overflow-hidden px-5 py-16 sm:px-8 cursor-pointer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
    >
      {/* Warm background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at 50% 0%, rgba(251,191,36,0.08) 0%, transparent 50%), radial-gradient(ellipse at 50% 100%, rgba(244,63,94,0.06) 0%, transparent 50%)",
        }}
      />
      <Particles count={20} color="rgba(251,191,36,0.12)" />
      <div className="noise-overlay" />

      {/* Confetti */}
      {showConfetti && windowSize.w > 0 && (
        <ReactConfetti
          width={windowSize.w}
          height={windowSize.h}
          recycle={false}
          numberOfPieces={300}
          gravity={0.08}
          colors={["#f43f5e", "#ec4899", "#a855f7", "#fbbf24", "#f59e0b", "#ffffff"]}
          style={{ position: "fixed", top: 0, left: 0, zIndex: 50 }}
        />
      )}

      {/* Floating hearts */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" style={{ zIndex: 1 }}>
        {hearts.map((h) => (
          <motion.div
            key={h.id}
            className="absolute"
            style={{
              left: `${h.x}%`,
              bottom: "-30px",
              fontSize: h.size,
              color: "rgba(244,63,94,0.15)",
            }}
            animate={{ y: [0, -(windowSize.h + 100)], rotate: [0, 45], opacity: [0.6, 0] }}
            transition={{
              duration: h.duration,
              delay: h.delay,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            ♡
          </motion.div>
        ))}
      </div>

      {/* Title */}
      <motion.div
        className="relative z-10 mb-10 text-center"
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.p
          className="font-space mb-3 text-[10px] font-bold tracking-[0.35em] uppercase"
          style={{ color: "rgba(251,191,36,0.5)" }}
        >
          ── the final chapter ──
        </motion.p>
        <h2 className="font-playfair text-4xl font-bold italic sm:text-7xl">
          <span className="text-gradient-gold">Happy Birthday</span>
        </h2>
        <motion.p
          className="font-playfair mt-4 text-l italic sm:text-2xl"
          style={{ color: "rgba(255,255,255,0.5)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          {BIRTHDAY_NAME} ♡
        </motion.p>
      </motion.div>

      {/* Letter */}
      <motion.div
        className="glass relative z-10 w-full max-w-xl rounded-3xl p-6 sm:p-8"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <div
          className="min-h-[200px] whitespace-pre-wrap text-sm leading-relaxed sm:text-base sm:leading-loose"
          style={{ fontFamily: "var(--font-inter)", color: "rgba(255,255,255,0.75)" }}
        >
          {displayedText}
          {!typingDone && (
            <motion.span
              className="inline-block h-4 w-[2px] translate-y-[2px] bg-rose-400"
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.6, repeat: Infinity }}
            />
          )}
        </div>
      </motion.div>

      {/* Wish Envelope */}
      <AnimatePresence>
        {typingDone && (
          <motion.div
            className="glass relative z-20 mt-8 w-full max-w-xl rounded-3xl p-6 sm:p-8 cursor-default overflow-hidden min-h-[340px] flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <AnimatePresence mode="wait">
              {!isSubmitting ? (
                <motion.form
                  key="form"
                  onSubmit={handleSendWish}
                  className="flex flex-col items-center w-full"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="font-playfair mb-3 text-center text-2xl italic text-amber-300">
                    Make a Wish
                  </h3>
                  <p className="mb-6 text-center text-xs text-white/60">
                    Tulis 3 harapan di ulang tahunmu kali ini
                  </p>
                  <textarea
                    className="mb-6 w-full resize-none rounded-xl bg-white/10 p-4 text-sm text-white placeholder-white/40 outline-none backdrop-blur-md focus:bg-white/10 focus:ring-1 focus:ring-amber-300/50 transition-all"
                    rows={4}
                    placeholder="Tuliskan harapanmu disini sayang.."
                    value={wish}
                    onChange={(e) => setWish(e.target.value)}
                  />
                  <motion.button
                    type="submit"
                    disabled={!wish.trim()}
                    className="rounded-full bg-gradient-to-r from-rose-500 to-purple-600 px-8 py-3 text-sm font-semibold tracking-wider text-white shadow-lg disabled:opacity-80"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Fly a wish
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div
                  key="envelope"
                  className="flex flex-col items-center justify-center py-8"
                  initial={{ scale: 0, rotate: -180, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 100, damping: 15 }}
                >
                  <motion.div
                    animate={{
                      y: [0, -600],
                      scale: [1, 0.05],
                      opacity: [1, 0],
                      rotate: [0, 20]
                    }}
                    transition={{ delay: 0.8, duration: 1.2, ease: [0.6, -0.28, 0.735, 0.045] }}
                    className="flex flex-col items-center"
                  >
                    {/* Glowing SVG Envelope */}
                    <div className="relative">
                      {/* Trail particles behind the envelope */}
                      <motion.div
                        className="absolute inset-0 bg-amber-400 rounded-full blur-xl opacity-30 scale-150"
                        animate={{ scale: [1.2, 1.8, 1.2] }}
                        transition={{ repeat: Infinity, duration: 1 }}
                      />
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-28 w-28 text-amber-300 drop-shadow-[0_0_20px_rgba(251,191,36,0.8)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 19v-8.93a2 2 0 01.89-1.664l8-5.333a2 2 0 012.22 0l8 5.333A2 2 0 0121 10.07V19M3 19a2 2 0 002 2h14a2 2 0 002-2M3 19l6.75-4.5M21 19l-6.75-4.5M3 10l6.75 4.5M21 10l-6.75 4.5m0 0l-2.25-1.5a2 2 0 00-2.22 0l-2.25 1.5" />
                      </svg>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <motion.p
        className="font-space relative z-10 mt-12 text-center text-[10px] tracking-[0.3em] uppercase"
        style={{ color: "rgba(255,255,255,0.15)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
      >
        dibuat dengan cinta, just for you.
      </motion.p>

      {/* Interactive Tap Hearts */}
      <div className="pointer-events-none fixed inset-0" style={{ zIndex: 100 }}>
        {tapHearts.map((heart) => (
          <motion.div
            key={heart.id}
            className="absolute text-2xl sm:text-3xl"
            initial={{ opacity: 1, scale: 0.5, x: heart.x - 16, y: heart.y - 16 }}
            animate={{
              opacity: 0,
              scale: 1.5,
              y: heart.y - 100 - Math.random() * 50,
              x: heart.x - 16 + (Math.random() - 0.5) * 60,
              rotate: (Math.random() - 0.5) * 60
            }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{ textShadow: "0 0 10px rgba(244,63,94,0.6)" }}
          >
            💖
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
