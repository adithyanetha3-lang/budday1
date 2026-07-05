import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { burstConfetti, sideCannons } from "../../lib/confetti";
import { playPop } from "../../lib/sounds";

export default function Reveal({ onContinue }) {
  useEffect(() => {
    playPop();
    burstConfetti(1.5);
    setTimeout(() => sideCannons(), 400);
    setTimeout(() => burstConfetti(1), 900);
  }, []);

  return (
    <section
      data-testid="reveal-section"
      className="relative min-h-screen flex items-center justify-center px-6 py-24 z-10"
    >
      <div className="max-w-3xl w-full text-center">
        <motion.div
          initial={{ scale: 0.4, opacity: 0, rotate: -10 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 14 }}
          className="glass-card px-8 py-14 md:px-14 md:py-20 relative"
        >
          <motion.div
            className="text-7xl md:text-8xl mb-6"
            animate={{ scale: [1, 1.15, 1], rotate: [0, 10, -8, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 1 }}
          >
            🎁
          </motion.div>

          <h2 className="font-heading text-3xl md:text-5xl text-glow mb-4">
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #FF8FAB 0%, #8338EC 55%, #FFB703 100%)",
              }}
            >
              You unlocked your birthday surprise!
            </span>
          </h2>
          <p className="text-lg text-[#4A4E69] mb-10 font-hand text-2xl">
            Now scroll gently... your adventure has just begun ✨.
          </p>

          <motion.button
            data-testid="continue-btn"
            onClick={onContinue}
            className="glow-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Let&apos;s Begin →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
