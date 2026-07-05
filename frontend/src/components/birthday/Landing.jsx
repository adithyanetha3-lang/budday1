import React, { useState } from "react";
import { motion } from "framer-motion";
import { Gift, Sparkles } from "lucide-react";
import KissOverlay from "./KissOverlay";
import { playChime } from "../../lib/sounds";

const FRIEND_NAME = "Bangssss Babuuuuuuuuuu";

export default function Landing({ onOpen }) {
  const [showKiss, setShowKiss] = useState(false);

  const handleOpen = () => {
    setShowKiss(true);
    playChime();
    // Let the kiss animation play, then continue
    setTimeout(() => {
      onOpen();
    }, 2600);
  };

  return (
    <section
      data-testid="landing-section"
      className="relative min-h-screen flex items-center justify-center px-6 py-24 z-10"
    >
      <KissOverlay show={showKiss} />

      <div className="relative max-w-4xl w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 180, damping: 20, delay: 0.1 }}
          className="glass-card px-8 py-12 md:px-14 md:py-16 relative overflow-hidden"
        >
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.35 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 border border-white/70 mb-6"
          >
            <Sparkles size={16} className="text-[#FFB703]" />
            <span className="text-sm font-medium text-[#8338EC] font-heading">
              A tiny magical gift, just for you
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7 }}
            className="font-heading text-4xl sm:text-5xl lg:text-6xl leading-tight text-glow"
          >
            <span className="block">🎉 Happy Birthday,</span>
            <span
              className="block mt-2 bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #FF8FAB 0%, #8338EC 55%, #A2D2FF 100%)",
              }}
            >
              {FRIEND_NAME}! 🎂
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-6 text-base md:text-lg text-[#4A4E69] max-w-xl mx-auto"
          >
            I made something special just for you <span className="text-[#FF8FAB]">❤️</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="mt-10 flex flex-col items-center gap-4"
          >
            <motion.button
              data-testid="open-surprise-btn"
              onClick={handleOpen}
              disabled={showKiss}
              className="glow-btn text-lg inline-flex items-center gap-3 animate-soft-bob"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <Gift size={22} />
              Open Your Surprise
            </motion.button>
            <span className="font-hand text-xl text-[#8338EC]/80">
              tap the button, silly →
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
