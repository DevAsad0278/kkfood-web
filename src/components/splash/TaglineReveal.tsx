"use client";

import { motion } from "framer-motion";

export function TaglineReveal() {
  const words = [
    { text: "FRESH.", color: "text-white", delay: 3.0 },
    { text: "CRISPY.", color: "text-white", delay: 3.2 },
    { text: "DELICIOUS.", color: "text-[#FFC400]", delay: 3.4 },
  ];

  return (
    <div className="relative z-30 my-2 flex flex-col items-center text-center leading-none">
      {words.map((w) => (
        <motion.span
          key={w.text}
          initial={{ opacity: 0, y: 18, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, delay: w.delay, ease: [0.16, 1, 0.3, 1] }}
          className={`font-black italic uppercase tracking-tight drop-shadow-md ${w.color}`}
          style={{ fontSize: "clamp(1.75rem, 5vw, 3rem)" }}
        >
          {w.text}
        </motion.span>
      ))}
    </div>
  );
}
