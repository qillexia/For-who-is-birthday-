"use client";
import { motion } from "framer-motion";
import { useMemo, useState, useEffect } from "react";

export default function Particles({ count = 40, color = "rgba(244,63,94,0.15)" }: { count?: number; color?: string }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const dots = useMemo(() => {
    if (!mounted) return [];
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 8 + 6,
      delay: Math.random() * 4,
    }));
  }, [count, mounted]);

  if (!mounted) {
    return <div className="pointer-events-none fixed inset-0 overflow-hidden" style={{ zIndex: 0 }} />;
  }

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" style={{ zIndex: 0 }}>
      {dots.map((d) => (
        <motion.div
          key={d.id}
          className="absolute rounded-full"
          style={{
            left: `${d.x}%`,
            top: `${d.y}%`,
            width: d.size,
            height: d.size,
            background: color,
          }}
          animate={{
            y: [0, -30, 10, 0],
            opacity: [0.2, 0.6, 0.3, 0.2],
          }}
          transition={{
            duration: d.duration,
            delay: d.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
