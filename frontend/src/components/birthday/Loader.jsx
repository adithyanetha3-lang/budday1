import React, { useEffect } from "react";
import { motion } from "framer-motion";

export default function Loader({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1900);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-birthday grain"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      data-testid="loader"
    >
      <div className="text-center">
        <motion.div
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 14 }}
          className="mx-auto"
        >
          <svg viewBox="0 0 200 200" className="w-40 h-40">
            <defs>
              <linearGradient id="loader-box" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#FF8FAB" />
                <stop offset="1" stopColor="#8338EC" />
              </linearGradient>
              <linearGradient id="loader-lid" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#FFD166" />
                <stop offset="1" stopColor="#FFB703" />
              </linearGradient>
            </defs>
            <rect x="30" y="80" width="140" height="100" rx="10" fill="url(#loader-box)" />
            <rect x="90" y="80" width="20" height="100" fill="#FFD166" />
            <motion.g
              animate={{ y: [0, -6, 0], rotate: [0, -3, 3, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            >
              <rect x="25" y="60" width="150" height="30" rx="8" fill="url(#loader-lid)" />
              <rect x="90" y="60" width="20" height="30" fill="#FF8FAB" />
              <circle cx="100" cy="55" r="14" fill="#FF8FAB" />
              <circle cx="86" cy="55" r="10" fill="#FFB7B2" />
              <circle cx="114" cy="55" r="10" fill="#FFB7B2" />
            </motion.g>
          </svg>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="font-hand text-3xl text-[#8338EC] mt-6"
        >
          wrapping something magical...
        </motion.p>
      </div>
    </motion.div>
  );
}
