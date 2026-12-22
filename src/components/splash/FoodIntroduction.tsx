"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function FoodIntroduction() {
  return (
    <div className="pointer-events-none relative mx-auto flex h-48 w-full max-w-2xl items-end justify-center sm:h-64">
      {/* Crispy Fried Chicken - Left (1.0s - 2.0s) */}
      <motion.div
        initial={{ opacity: 0, x: -90, y: 40, scale: 0.85 }}
        animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-2 left-1 z-20 h-28 w-28 sm:left-6 sm:h-40 sm:w-40"
      >
        <Image
          src="/images/fried.jpg"
          alt="Crispy Fried Chicken"
          width={180}
          height={180}
          priority
          className="h-full w-full object-contain mix-blend-multiply drop-shadow-[0_20px_28px_rgba(0,0,0,0.75)]"
        />
      </motion.div>

      {/* Zinger Burger - Right, slightly behind pizza (1.1s - 2.0s) */}
      <motion.div
        initial={{ opacity: 0, x: 90, scale: 0.85 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 1.15, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-12 right-12 z-10 h-28 w-28 sm:bottom-16 sm:right-24 sm:h-40 sm:w-40"
      >
        <Image
          src="/images/burger.jpg"
          alt="Zinger Burger"
          width={180}
          height={180}
          priority
          className="h-full w-full object-contain mix-blend-multiply drop-shadow-[0_20px_28px_rgba(0,0,0,0.75)]"
        />
      </motion.div>

      {/* Golden French Fries - Upper Right (1.2s - 2.0s) */}
      <motion.div
        initial={{ opacity: 0, x: 70, y: -50, scale: 0.85 }}
        animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 1.25, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-2 right-1 z-20 h-24 w-24 sm:right-6 sm:h-36 sm:w-36"
      >
        <Image
          src="/images/fries.jpg"
          alt="Golden French Fries"
          width={160}
          height={160}
          priority
          className="h-full w-full object-contain mix-blend-multiply drop-shadow-[0_20px_28px_rgba(0,0,0,0.75)]"
        />
      </motion.div>

      {/* Pepperoni Pizza - Foreground Center (1.0s - 2.0s) */}
      <motion.div
        initial={{ opacity: 0, x: -100, scale: 0.85 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-30 h-36 w-36 sm:h-48 sm:w-48"
      >
        <Image
          src="/images/pizza.jpg"
          alt="Pepperoni Pizza"
          width={220}
          height={220}
          priority
          className="h-full w-full object-contain mix-blend-multiply drop-shadow-[0_25px_35px_rgba(0,0,0,0.85)]"
        />
      </motion.div>
    </div>
  );
}
