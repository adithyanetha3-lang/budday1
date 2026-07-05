import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, HeartCrack } from "lucide-react";

const NO_MESSAGES = [
  "Are you really sure? 🥺",
  "The gift spent hours waiting for you 😭",
  "Think again... I promise it's worth it! 🎂",
  "Okay fine, but the No button is getting shy...",
  "Yes is getting bigger. No is losing weight...",
];

function GiftBox() {
  return (
    <svg viewBox="0 0 200 200" className="w-40 h-40 md:w-52 md:h-52 drop-shadow-xl">
      <defs>
        <linearGradient id="box" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#FF8FAB" />
          <stop offset="1" stopColor="#8338EC" />
        </linearGradient>
        <linearGradient id="lid" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#FFD166" />
          <stop offset="1" stopColor="#FFB703" />
        </linearGradient>
      </defs>
      <motion.g
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
      >
        <rect x="30" y="80" width="140" height="100" rx="10" fill="url(#box)" />
        <rect x="90" y="80" width="20" height="100" fill="#FFD166" />
        <rect x="25" y="60" width="150" height="30" rx="8" fill="url(#lid)" />
        <rect x="90" y="60" width="20" height="30" fill="#FF8FAB" />
        <circle cx="100" cy="55" r="14" fill="#FF8FAB" />
        <circle cx="86" cy="55" r="10" fill="#FFB7B2" />
        <circle cx="114" cy="55" r="10" fill="#FFB7B2" />
      </motion.g>
    </svg>
  );
}

export default function GiftAcceptance({ onAccept }) {
  const [attempts, setAttempts] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  const handleNo = () => {
    setAttempts((a) => a + 1);
  };

  // Move No when hovered on attempts >= 4
  const handleNoHover = () => {
    if (attempts >= 3 && attempts < 5) {
      const bounds = containerRef.current?.getBoundingClientRect();
      const w = bounds?.width || 320;
      const h = bounds?.height || 220;
      setNoPos({
        x: (Math.random() - 0.5) * w * 0.6,
        y: (Math.random() - 0.5) * h * 0.6,
      });
    }
  };

  const yesScale = Math.min(1 + attempts * 0.15, 1.9);
  const noScale = Math.max(1 - attempts * 0.18, 0.15);
  const noHidden = attempts >= 6;

  const message =
    attempts === 0
      ? "I have a special birthday gift for you."
      : NO_MESSAGES[Math.min(attempts - 1, NO_MESSAGES.length - 1)];

  return (
    <section
      data-testid="gift-acceptance-section"
      className="relative min-h-screen flex items-center justify-center px-6 py-24 z-10"
    >
      <div className="w-full max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-card px-8 py-12 md:px-12 md:py-14 text-center relative overflow-visible"
        >
          <div className="flex justify-center mb-4">
            <GiftBox />
          </div>

          <AnimatePresence mode="wait">
            <motion.h2
              key={message}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="font-heading text-2xl md:text-3xl text-[#590D22] mb-2"
            >
              {message}
            </motion.h2>
          </AnimatePresence>

          <p className="text-[#4A4E69] mb-10">
            {attempts === 0 ? "Would you like to open it?" : "Come on, don't be like that..."}
          </p>

          <div
            ref={containerRef}
            className="relative flex flex-wrap items-center justify-center gap-6 min-h-[110px]"
          >
            <motion.button
              data-testid="yes-btn"
              onClick={onAccept}
              animate={{ scale: yesScale }}
              transition={{ type: "spring", stiffness: 200, damping: 14 }}
              whileHover={{ scale: yesScale * 1.05 }}
              whileTap={{ scale: yesScale * 0.95 }}
              className="glow-btn glow-btn-gold inline-flex items-center gap-2"
            >
              <Gift size={20} />
              YES! I want it
            </motion.button>

            {!noHidden && (
              <motion.button
                data-testid="no-btn"
                onClick={handleNo}
                onMouseEnter={handleNoHover}
                animate={{ scale: noScale, x: noPos.x, y: noPos.y }}
                transition={{ type: "spring", stiffness: 200, damping: 14 }}
                className="glow-btn-sm inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 border border-white/80 text-[#590D22] font-heading"
                style={{
                  boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                  pointerEvents: attempts >= 6 ? "none" : "auto",
                }}
              >
                <HeartCrack size={16} />
                No Thanks
              </motion.button>
            )}
          </div>

          {attempts >= 6 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 font-hand text-2xl text-[#8338EC]"
            >
              See? Only YES exists here 💖
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
