import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Lock } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { heartBurst, burstConfetti } from "../../lib/confetti";
import { playChime } from "../../lib/sounds";

const FAV_URL =
  "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/fasozpq4_image17.jpeg";

export default function FavoritePicture() {
  const [open, setOpen] = useState(false);

  const reveal = () => {
    setOpen(true);
    playChime();
    setTimeout(() => heartBurst(), 300);
    setTimeout(() => burstConfetti(0.7), 500);
  };

  return (
    <section
      data-testid="favorite-picture-section"
      className="relative px-6 py-20 md:py-28 z-10"
    >
      <div className="max-w-3xl mx-auto text-center">
        <SectionHeading
          eyebrow="🤫 One Last Thing"
          title="My favorite picture of us"
          subtitle="I saved the best for last. Tap the frame to open it."
        />

        <div className="flex justify-center">
          <AnimatePresence mode="wait">
            {!open ? (
              <motion.button
                key="closed-frame"
                data-testid="fav-picture-btn"
                onClick={reveal}
                whileHover={{ scale: 1.04, rotate: -1 }}
                whileTap={{ scale: 0.96 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ type: "spring", stiffness: 180, damping: 16 }}
                className="relative group"
              >
                <div
                  className="relative w-72 h-72 md:w-96 md:h-96 rounded-3xl overflow-hidden flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, #FFB7B2 0%, #FF8FAB 40%, #8338EC 100%)",
                    boxShadow:
                      "0 20px 60px rgba(131,56,236,0.45), inset 0 1px 0 rgba(255,255,255,0.4)",
                  }}
                >
                  {/* Bow decoration */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-full"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent, rgba(255,209,102,0.85), transparent)",
                      }}
                    />
                    <div
                      className="absolute left-0 top-1/2 -translate-y-1/2 h-16 w-full"
                      style={{
                        background:
                          "linear-gradient(0deg, transparent, rgba(255,209,102,0.85), transparent)",
                      }}
                    />
                    <motion.div
                      animate={{ scale: [1, 1.08, 1], rotate: [0, -3, 3, 0] }}
                      transition={{ repeat: Infinity, duration: 2.4 }}
                      className="relative w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center"
                      style={{
                        background:
                          "linear-gradient(135deg, #FFD166, #FFB703)",
                        boxShadow: "0 0 30px rgba(255,183,3,0.75)",
                      }}
                    >
                      <Lock size={30} className="text-[#590D22]" />
                    </motion.div>
                  </div>
                </div>
                <div className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-card font-heading text-[#590D22]">
                  <Heart size={16} className="text-[#FF8FAB]" fill="#FF8FAB" />
                  Tap to reveal
                </div>
              </motion.button>
            ) : (
              <motion.div
                key="opened-frame"
                initial={{ scale: 0.4, opacity: 0, rotate: -8 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 160, damping: 14 }}
                className="polaroid relative"
                data-testid="fav-picture-reveal"
              >
                <div className="tape" />
                <div
                  className="w-72 md:w-[26rem] aspect-square overflow-hidden bg-[#FFE5EC]"
                  style={{
                    boxShadow: "inset 0 0 30px rgba(131,56,236,0.15)",
                  }}
                >
                  <motion.img
                    src={FAV_URL}
                    alt="My favorite picture of us"
                    initial={{ scale: 1.15 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.4, ease: "easeOut" }}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-4 font-hand text-2xl md:text-3xl text-[#590D22]">
                  us. always us. 💛
                </p>

                {/* Floating hearts */}
                {[0, 1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    className="absolute pointer-events-none"
                    style={{ left: `${10 + i * 20}%`, bottom: 10 }}
                    initial={{ y: 0, opacity: 0 }}
                    animate={{ y: -260, opacity: [0, 1, 1, 0] }}
                    transition={{
                      duration: 3.5,
                      delay: 0.6 + i * 0.25,
                      repeat: Infinity,
                      repeatDelay: 1.2,
                    }}
                  >
                    <Heart
                      size={18}
                      fill="#FF8FAB"
                      className="text-[#FF8FAB] drop-shadow-[0_0_10px_rgba(255,143,171,0.7)]"
                    />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
