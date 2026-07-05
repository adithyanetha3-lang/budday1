import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { burstConfetti, sideCannons, confettiRain } from "../../lib/confetti";
import { useInView } from "framer-motion";
import { useRef } from "react";

const FRIEND_NAME = "Bangssss Babuuuuuuuuuu";

export default function FinalSurprise() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  useEffect(() => {
    if (!inView) return;
    burstConfetti(1.5);
    setTimeout(() => sideCannons(), 400);
    setTimeout(() => confettiRain(4000), 900);
  }, [inView]);

  return (
    <section
      data-testid="final-surprise-section"
      className="relative px-6 py-24 md:py-32 z-10"
      ref={ref}
    >
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex justify-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 180, damping: 12 }}
            className="relative"
          >
            <Heart
              size={140}
              fill="#FF8FAB"
              className="text-[#FF8FAB] heart-beat drop-shadow-[0_0_40px_rgba(255,143,171,0.7)]"
            />
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,143,171,0.5), transparent 70%)",
                filter: "blur(20px)",
                zIndex: -1,
              }}
            />
          </motion.div>
        </div>

        <SectionHeading
          title="Thank you for being part of my life."
          subtitle="You make everything softer, funnier, brighter — and impossibly hard to imagine without you."
        />

        <motion.h2
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.3 }}
          className="font-heading text-3xl md:text-5xl lg:text-6xl mt-4 text-glow"
        >
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #FF8FAB 0%, #8338EC 45%, #FFB703 100%)",
            }}
          >
            🎉 HAPPY BIRTHDAY {FRIEND_NAME} 🎉
          </span>
        </motion.h2>
      </div>
    </section>
  );
}
