import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading";

const COMPLIMENTS = [
  "You're awesome — like, aggressively so.",
  "You're the funniest person I know, and I know some clowns.",
  "You have the kindest heart in every room you enter.",
  "The world is genuinely better because you're in it.",
  "You deserve the happiest birthday ever — with sprinkles.",
  "You're the reason 'main character energy' exists as a concept.",
  "Even your resting face looks like it's about to laugh.",
  "You're my favourite notification.",
  "You could roast me and I'd still say thank you.",
  "Being your friend is basically a personality trait now.",
];

export default function ComplimentGenerator() {
  const [current, setCurrent] = useState(null);
  const [pool, setPool] = useState([...COMPLIMENTS]);

  const click = () => {
    let next = pool;
    if (next.length === 0) next = [...COMPLIMENTS];
    const idx = Math.floor(Math.random() * next.length);
    const chosen = next[idx];
    const remaining = next.filter((_, i) => i !== idx);
    setPool(remaining);
    setCurrent(chosen);
  };

  return (
    <section
      data-testid="compliment-section"
      className="relative px-6 py-20 md:py-28 z-10"
    >
      <div className="max-w-2xl mx-auto text-center">
        <SectionHeading
          eyebrow="💖 Compliment Machine"
          title="Free compliments, unlimited refills"
          subtitle="Warning: side effects may include a small ego boost."
        />

        <div className="glass-card px-8 py-10 md:px-12 md:py-14">
          <motion.button
            data-testid="compliment-btn"
            onClick={click}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            className="glow-btn inline-flex items-center gap-2"
          >
            <Sparkles size={20} /> Click Me
          </motion.button>

          <div className="mt-8 min-h-[80px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              {current && (
                <motion.p
                  key={current}
                  initial={{ opacity: 0, y: 30, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.85 }}
                  transition={{ type: "spring", stiffness: 220, damping: 14 }}
                  className="font-hand text-2xl md:text-3xl text-[#590D22]"
                  data-testid="compliment-text"
                >
                  {current}
                </motion.p>
              )}
              {!current && (
                <motion.p
                  key="empty"
                  className="font-hand text-xl text-[#8338EC]/70"
                >
                  Tap the button. I dare you.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
