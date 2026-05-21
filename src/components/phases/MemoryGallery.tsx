"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Particles from "../Particles";
import { MEMORIES } from "../../config/private-data";

export default function MemoryGallery({ onComplete }: { onComplete: () => void }) {
  return (
    <motion.div
      className="relative flex h-dvh flex-col items-center overflow-y-auto overflow-x-hidden px-4 py-16 sm:px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background: "radial-gradient(ellipse at 60% 20%, rgba(251,191,36,0.06) 0%, transparent 60%), radial-gradient(ellipse at 30% 80%, rgba(244,63,94,0.06) 0%, transparent 60%)",
        }}
      />
      <div className="fixed inset-0 pointer-events-none">
        <Particles count={12} color="rgba(251,191,36,0.08)" />
      </div>
      <div className="noise-overlay fixed inset-0" />

      {/* Header */}
      <motion.div
        className="relative z-10 mb-20 mt-10 text-center shrink-0"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <p className="font-space mb-3 text-[10px] font-bold tracking-[0.35em] uppercase" style={{ color: "rgba(251,191,36,0.5)" }}>
          ── chapter two ──
        </p>
        <h2 className="font-playfair text-4xl font-semibold italic sm:text-5xl">
          <span className="text-gradient-gold">Our Moments</span>
        </h2>
        <p className="mt-4 text-xs font-light tracking-widest opacity-50 uppercase">scroll down</p>
      </motion.div>

      {/* Photo Stack - One by One */}
      <div className="relative z-10 flex w-full flex-col items-center gap-10 pb-16 sm:gap-40 shrink-0">
        {MEMORIES.map((mem, i) => (
          <motion.div
            key={i}
            className="group relative overflow-hidden rounded-xl bg-white/5 p-2 sm:p-3 w-[85vw] max-w-[340px] aspect-[4/5]"
            initial={{ opacity: 0, y: 120, rotate: mem.rotate * 4 }}
            whileInView={{ opacity: 1, y: 0, rotate: mem.rotate }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
              duration: 1.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
            style={{
              boxShadow: "0 15px 40px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.1)",
            }}
          >
            <div className="relative h-full w-full overflow-hidden rounded-lg">
              <Image
                src={mem.src}
                alt={mem.caption}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 640px) 85vw, 340px"
              />

              {/* Dynamic Glare Effect */}
              <motion.div
                className="pointer-events-none absolute inset-0 z-20"
                initial={{ x: "-150%", opacity: 0 }}
                animate={{ x: "150%", opacity: 1 }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  repeatDelay: 5 + i * 0.5, // Staggered delays
                  ease: "easeInOut",
                  delay: i * 0.2,
                }}
                style={{
                  background: "linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.1) 25%, rgba(255,255,255,0.4) 28%, rgba(255,255,255,0.1) 31%, transparent 36%)",
                }}
              />

              {/* Permanent Caption Overlay */}
              <div
                className="absolute inset-0 flex items-end p-4 z-30"
                style={{
                  background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 50%)",
                }}
              >
                <p className="font-playfair text-sm sm:text-base italic" style={{ color: "rgba(255,255,255,0.95)" }}>
                  {mem.caption}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Continue */}
      <motion.button
        onClick={onComplete}
        className="glass relative z-10 mt-16 mb-24 rounded-full px-8 py-4 text-sm font-medium tracking-wider shrink-0"
        style={{ color: "rgba(255,255,255,0.8)" }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8 }}
        whileHover={{ scale: 1.05, background: "rgba(255,255,255,0.12)" }}
        whileTap={{ scale: 0.95 }}
      >
        There&apos;s more →
      </motion.button>
    </motion.div>
  );
}
