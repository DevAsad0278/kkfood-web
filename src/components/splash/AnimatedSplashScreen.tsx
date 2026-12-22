"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function AnimatedSplashScreen() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const timer = setTimeout(() => {
      setVisible(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="kk-splash-gif"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#151515]"
          style={{
            paddingTop: "env(safe-area-inset-top)",
            paddingBottom: "env(safe-area-inset-bottom)",
          }}
        >
          <img
            src="/Video_ad_instagram_reel_e7970ae3.gif"
            alt="K.K Fast Food"
            className="h-[100svh] w-full object-cover"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
