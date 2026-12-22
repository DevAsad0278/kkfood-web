"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function LogoReveal() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.75, y: "20svh" }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        opacity: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
        scale: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
        y: { duration: 0.85, delay: 1.0, ease: [0.16, 1, 0.3, 1] },
      }}
      className="relative z-30 flex flex-col items-center pt-2 text-center"
    >
      {/* Glowing Circular Red Ring Light */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: [0.5, 1, 0.7], scale: [0.96, 1.04, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full border-2 border-[#C90016] shadow-[0_0_55px_14px_rgba(201,0,22,0.75)]"
      />

      <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white p-1 shadow-2xl ring-2 ring-[#FFC400] sm:h-20 sm:w-20">
        <Image
          src="/KK Fast Food Pizza Café Logo.png"
          alt="K.K Fast Food Logo"
          width={80}
          height={80}
          priority
          className="h-full w-full rounded-full object-contain"
        />
      </div>

      <h1
        className="relative mt-2 font-black italic uppercase tracking-tight text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]"
        style={{ fontSize: "clamp(1.75rem, 4.2vw, 2.75rem)" }}
      >
        K.K
      </h1>
      <div className="relative h-0.5 w-20 rounded-full bg-[#FFC400]" />
      <p className="relative mt-1 text-[11px] font-bold uppercase tracking-[0.24em] text-white/95 sm:text-xs">
        FAST FOOD &amp; RESTAURANT
      </p>
    </motion.div>
  );
}
