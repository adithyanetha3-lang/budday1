import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { burstConfetti, sideCannons } from "../../lib/confetti";
import { playChime } from "../../lib/sounds";

export default function Wish() {
  const [wished, setWished] = useState(false);

  const makeWish = () => {
    setWished(true);
    playChime();
    burstConfetti(1);
    setTimeout(() => sideCannons(), 400);
  };

  return (
    <section
      data-testid="wish-section"
      className="relative px-6 py-20 md:py-28 z-10"
    >
      <div className="max-w-2xl mx-auto text-center">
        <SectionHeading
          eyebrow="✨ Make A Wish"
          title="Close your eyes"
          subtitle="Take a slow breath, think of something huge, and then press the button."
        />

        <AnimatePresence mode="wait">
          {!wished ? (
            <motion.button
              key="wish-btn"
              onClick={makeWish}
              data-testid="wish-btn"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glow-btn glow-btn-gold inline-flex items-center gap-3 text-lg"
            >
              <Sparkles size={22} /> I Made My Wish
            </motion.button>
          ) : (
            <motion.div
              key="wish-msg"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 16 }}
              className="glass-card px-8 py-10 md:px-12 md:py-14"
              data-testid="wish-message"
            >
              <div className="text-6xl mb-4">🌟</div>
              <h3 className="font-heading text-2xl md:text-3xl text-glow mb-2">
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, #FF8FAB, #8338EC, #FFB703)",
                  }}
                >
                  I hope every wish comes true ❤️
                </span>
              </h3>
              <p className="font-hand text-2xl text-[#4A4E69] mt-2">
                and the ones you&apos;re too shy to say too.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
