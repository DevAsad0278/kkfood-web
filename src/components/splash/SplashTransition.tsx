"use client";

import { AnimatePresence, motion } from "framer-motion";

interface SplashTransitionProps {
  show: boolean;
  children: React.ReactNode;
}

export function SplashTransition({ show, children }: SplashTransitionProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="kk-splash-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.75, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex min-h-[100svh] w-full flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-[#210000] via-[#790009] to-[#C90016] px-4 py-6"
          style={{
            paddingTop: "max(1.5rem, env(safe-area-inset-top))",
            paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))",
          }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
