"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Particles from "../Particles";

const REASONS = [
  {
    number: "01",
    title: "Tawamu",
    text: "Cara kamu tertawa bisa mengubah hari terburukku menjadi sesuatu yang indah. Itu suara terindah yang nggak akan pernah bosan aku dengar.",
  },
  {
    number: "02",
    title: "Kekuatanmu",
    text: "Kamu menghadapi segala hal dengan begitu hebat dan anggun, bahkan di saat semuanya terasa berat. Ketangguhan kamu selalu menginspirasiku setiap hariku.",
  },
  {
    number: "03",
    title: "Ketulusan Hatimu",
    text: "Kamu menyayangi dengan begitu tulus dan tumpah ruah. Kamu selalu berhasil membuat orang-orang di sekitarmu merasa berharga, terutama aku sayang.",
  },
  {
    number: "04",
    title: "Kehadiranmu",
    text: "Hanya dengan berada di dekatmu, momen yang biasa bisa berubah menjadi kenangan manis yang akan kuingat selamanya. Bersamamu selalu terasa seperti rumah.",
  },
  {
    number: "05",
    title: "Kesabaranmu",
    text: "Caramu mendengarkan, memahami, dan memaafkan segala kekuranganku. Kamu mengajariku arti sabar yang sesungguhnya dengan cara yang paling lembut.",
  },
  {
    number: "06",
    title: "Mata Indahmu",
    text: "Setiap kali aku menatap matamu, aku selalu menemukan ketenangan dan kepastian bahwa bersamamu adalah takdir terbaik dalam hidupku, meski saltingku ditahan tahan setelah natap mata kamu.",
  },
];

export default function TheWhy({ onComplete }: { onComplete: () => void }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const allRevealed = visibleCount >= REASONS.length;

  const revealNext = () => {
    if (visibleCount < REASONS.length) {
      setVisibleCount((c) => c + 1);
    }
  };

  return (
    <motion.div
      className="relative flex min-h-dvh flex-col items-center overflow-hidden px-6 py-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at 20% 30%, rgba(168,85,247,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 70%, rgba(244,63,94,0.06) 0%, transparent 60%)",
        }}
      />
      <Particles count={15} color="rgba(168,85,247,0.1)" />
      <div className="noise-overlay" />

      {/* Header */}
      <motion.div
        className="relative z-10 mb-16 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <p
          className="font-space mb-3 text-[10px] font-bold tracking-[0.35em] uppercase"
          style={{ color: "rgba(168,85,247,0.5)" }}
        >
          ── chapter one ──
        </p>
        <h2 className="font-playfair text-4xl font-semibold italic sm:text-5xl">
          <span className="text-gradient-rose">Why I Love You</span>
        </h2>
      </motion.div>

      {/* Reasons */}
      <div className="relative z-10 flex w-full max-w-lg flex-col gap-8">
        <AnimatePresence>
          {REASONS.slice(0, visibleCount).map((reason, i) => (
            <motion.div
              key={reason.number}
              className="glass rounded-2xl p-6"
              initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-2 flex items-baseline gap-3">
                <span
                  className="font-space text-2xl font-bold"
                  style={{ color: "rgba(244,63,94,0.3)" }}
                >
                  {reason.number}
                </span>
                <h3
                  className="font-playfair text-xl font-semibold italic"
                  style={{ color: "rgba(255,255,255,0.9)" }}
                >
                  {reason.title}
                </h3>
              </div>
              <p
                className="text-sm font-light leading-relaxed"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                {reason.text}
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Action button */}
      <motion.div
        className="relative z-10 mt-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        {!allRevealed ? (
          <motion.button
            onClick={revealNext}
            className="glass rounded-full px-8 py-3 text-sm font-medium tracking-wider transition-all"
            style={{ color: "rgba(255,255,255,0.7)" }}
            whileHover={{ scale: 1.05, background: "rgba(255,255,255,0.08)" }}
            whileTap={{ scale: 0.95 }}
          >
            {visibleCount === 0 ? "Reveal" : "Next reason"} →
          </motion.button>
        ) : (
          <motion.button
            onClick={onComplete}
            className="rounded-full px-8 py-3 text-sm font-medium tracking-wider"
            style={{
              background: "linear-gradient(135deg, rgba(244,63,94,0.2), rgba(168,85,247,0.2))",
              border: "1px solid rgba(244,63,94,0.2)",
              color: "rgba(255,255,255,0.8)",
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Continue →
          </motion.button>
        )}
      </motion.div>
    </motion.div>
  );
}
