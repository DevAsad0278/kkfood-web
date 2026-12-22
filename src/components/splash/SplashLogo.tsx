"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function SplashLogo() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.72 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-20 flex flex-col items-center text-center"
    >
      {/* Subtle Red Glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-full bg-[#C90016]/35 blur-3xl"
      />

      <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white p-1.5 shadow-2xl ring-4 ring-[#FFC400]/60 sm:h-24 sm:w-24">
        <Image
          src="/KK Fast Food Pizza Café Logo.png"
          alt="K.K Fast Food Logo"
          width={96}
          height={96}
          priority
          className="h-full w-full rounded-full object-contain"
        />
      </div>

      <h1
        className="relative mt-4 font-black italic uppercase tracking-tight text-white drop-shadow-lg"
        style={{ fontSize: "clamp(1.75rem, 4.5vw, 3rem)" }}
      >
        K.K <span className="text-[#FFC400]">FAST FOOD</span>
      </h1>
      <p className="relative text-xs font-semibold uppercase tracking-[0.25em] text-white/80">
        &amp; Restaurant
      </p>
    </motion.div>
  );
}
