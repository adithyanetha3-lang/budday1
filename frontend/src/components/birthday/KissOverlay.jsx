import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

export default function KissOverlay({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          data-testid="kiss-overlay"
          style={{
            background:
              "radial-gradient(circle at center, rgba(255,143,171,0.35), rgba(131,56,236,0.55) 70%)",
            backdropFilter: "blur(6px)",
          }}
        >
          <div className="relative text-center">
            {/* Cat face */}
            <motion.div
              initial={{ scale: 0, rotate: -15 }}
              animate={{ scale: [0, 1.2, 1], rotate: [0, -8, 8, 0] }}
              transition={{ duration: 1.1, ease: [0.2, 0.9, 0.3, 1.2] }}
              className="text-[9rem] md:text-[12rem] leading-none drop-shadow-[0_0_40px_rgba(255,143,171,0.7)]"
            >
              😽
            </motion.div>

            {/* Flying hearts from the cat's kiss */}
            {[...Array(7)].map((_, i) => {
              const angle = (i / 7) * Math.PI * 2;
              const dist = 180 + Math.random() * 60;
              return (
                <motion.div
                  key={i}
                  className="absolute left-1/2 top-1/2 text-4xl md:text-5xl"
                  initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
                  animate={{
                    x: Math.cos(angle) * dist,
                    y: Math.sin(angle) * dist,
                    opacity: [0, 1, 1, 0],
                    scale: [0, 1.2, 1, 0.5],
                    rotate: [0, 20, -20, 0],
                  }}
                  transition={{
                    duration: 2,
                    delay: 0.4 + i * 0.06,
                    ease: "easeOut",
                  }}
                >
                  ❤️
                </motion.div>
              );
            })}

            {/* Floating hearts */}
            {[...Array(10)].map((_, i) => (
              <motion.div
                key={`h-${i}`}
                className="absolute"
                style={{
                  left: `${15 + Math.random() * 70}%`,
                  bottom: "-20px",
                }}
                initial={{ y: 0, opacity: 0 }}
                animate={{ y: -300 - Math.random() * 120, opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: 2.6,
                  delay: 0.2 + i * 0.12,
                  ease: "easeOut",
                }}
              >
                <Heart
                  size={22 + Math.random() * 14}
                  fill="#FF8FAB"
                  className="text-[#FF8FAB] drop-shadow-[0_0_10px_rgba(255,143,171,0.8)]"
                />
              </motion.div>
            ))}

            {/* Caption */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.7 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.6, type: "spring", stiffness: 200, damping: 14 }}
              className="mt-6 font-heading"
            >
              <div
                className="text-5xl md:text-7xl bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(255,143,171,0.5)]"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #FFF 0%, #FFD166 45%, #FF8FAB 100%)",
                }}
              >
                ummahh 😘
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1 }}
                className="mt-3 font-hand text-2xl md:text-3xl text-white/95"
              >
                with all the love in the world 💕
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
