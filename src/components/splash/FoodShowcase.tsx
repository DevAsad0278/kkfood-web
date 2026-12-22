"use client";

import { motion } from "framer-motion";
import { FoodIntroduction } from "./FoodIntroduction";

export function FoodShowcase() {
  return (
    <motion.div
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 3.5, delay: 2.0, repeat: Infinity, ease: "easeInOut" }}
      className="relative w-full"
    >
      {/* Subtle Warm Steam / Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 bottom-0 h-24 rounded-full bg-[#FFC400]/15 blur-2xl"
      />
      <FoodIntroduction />
    </motion.div>
  );
}
