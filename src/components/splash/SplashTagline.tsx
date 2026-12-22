"use client";

import { motion } from "framer-motion";

export function SplashTagline() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 3.0, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-20 mt-2 text-center"
    >
      <p
        className="font-black uppercase tracking-wider text-white"
        style={{ fontSize: "clamp(1.25rem, 3.5vw, 2.25rem)" }}
      >
        FRESH. <span className="text-[#FFC400]">CRISPY.</span> DELICIOUS.
      </p>
    </motion.div>
  );
}
