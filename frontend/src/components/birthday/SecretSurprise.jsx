import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, RefreshCw } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { burstConfetti } from "../../lib/confetti";
import { playPop } from "../../lib/sounds";

const SURPRISES = [
  {
    type: "photo",
    url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/odh5yunz_image.png",
    caption: "tiny you, already glowing 💐",
    emoji: "🌼",
  },
  {
    type: "photo",
    url: "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/3t6uh50e_image.png",
    caption: "peace, love & sass ✌️",
    emoji: "✌️",
  },
];

const TYPE_LABEL = {
  photo: "Throwback Moment 📸",
};

export default function SecretSurprise() {
  const [current, setCurrent] = useState(null);
  const [spinning, setSpinning] = useState(false);

  const shuffle = () => {
    setSpinning(true);
    playPop();
    setTimeout(() => {
      const next = SURPRISES[Math.floor(Math.random() * SURPRISES.length)];
      setCurrent(next);
      setSpinning(false);
      burstConfetti(0.4);
    }, 700);
  };

  return (
    <section
      data-testid="secret-surprise-section"
      className="relative px-6 py-20 md:py-28 z-10"
    >
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          eyebrow="🎂 nikey secret Bangsuu"
          title="Open the mystery box"
          subtitle="Tap it. A little throwback moment will fall out."
        />

        <div className="flex flex-col items-center gap-8">
          <motion.button
            data-testid="mystery-box-btn"
            onClick={shuffle}
            whileHover={{ scale: 1.06, rotate: -2 }}
            whileTap={{ scale: 0.95 }}
            animate={spinning ? { rotate: [0, -12, 12, -8, 8, 0], scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.7 }}
            className="glass-card w-44 h-44 md:w-56 md:h-56 flex flex-col items-center justify-center gap-2"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,209,102,0.5), rgba(255,143,171,0.55))",
            }}
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 2.4 }}
            >
              <Gift size={72} className="text-[#590D22]" strokeWidth={1.5} />
            </motion.div>
            <span className="font-heading text-lg text-[#590D22]">Shake me!</span>
          </motion.button>

          <AnimatePresence mode="wait">
            {current && (
              <motion.div
                key={current.text || current.url}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 220, damping: 16 }}
                className="glass-card px-6 py-6 md:px-10 md:py-8 text-center max-w-xl w-full"
                data-testid="surprise-card"
              >
                <div className="text-5xl mb-3">{current.emoji}</div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 border border-white/80 mb-4 font-heading text-xs text-[#8338EC]">
                  {TYPE_LABEL[current.type]}
                </div>

                {current.type === "photo" ? (
                  <motion.div
                    initial={{ rotate: -6, scale: 0.9 }}
                    animate={{ rotate: -4, scale: 1 }}
                    transition={{ type: "spring", stiffness: 180, damping: 14 }}
                    className="polaroid inline-block"
                  >
                    <div className="tape" />
                    <div className="w-56 md:w-72 aspect-square overflow-hidden bg-[#FFE5EC]">
                      <img
                        src={current.url}
                        alt={current.caption}
                        className="w-full h-full object-cover"
                        data-testid="surprise-photo"
                      />
                    </div>
                    <p className="mt-2 font-hand text-lg text-[#590D22]">
                      {current.caption}
                    </p>
                  </motion.div>
                ) : (
                  <p className="font-hand text-2xl md:text-3xl text-[#590D22] leading-snug">
                    {current.text}
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {current && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={shuffle}
              className="glow-btn-sm inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/70 border border-white/80 text-[#590D22] font-heading"
              data-testid="another-surprise-btn"
            >
              <RefreshCw size={16} /> One more!
            </motion.button>
          )}
        </div>
      </div>
    </section>
  );
}
