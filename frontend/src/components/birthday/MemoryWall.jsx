import React from "react";
import { motion } from "framer-motion";
import { Heart, Star, Sparkles, Flower2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { SCRAPBOOK_PHOTOS } from "../../data/photos";

const IMAGES = SCRAPBOOK_PHOTOS;

const STICKERS = [
  { Icon: Heart, color: "#FF8FAB", top: "8%", left: "6%", size: 32, r: -12 },
  { Icon: Star, color: "#FFD166", top: "14%", right: "8%", size: 30, r: 15 },
  { Icon: Sparkles, color: "#8338EC", bottom: "10%", left: "10%", size: 28, r: -8 },
  { Icon: Flower2, color: "#CDB4DB", bottom: "18%", right: "6%", size: 32, r: 12 },
  { Icon: Heart, color: "#FFB7B2", top: "48%", left: "48%", size: 22, r: 20 },
];

export default function MemoryWall() {
  return (
    <section
      data-testid="memory-wall-section"
      className="relative px-6 py-20 md:py-28 z-10"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="🧸 Memory Wall"
          title="A scrapbook we made together"
          subtitle="Every polaroid taped up like the fridge of your childhood."
        />

        <div
          className="relative glass-card p-8 md:p-14 min-h-[520px]"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.55), rgba(255,229,236,0.55))",
          }}
        >
          {STICKERS.map((s, i) => {
            const Icon = s.Icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: "spring", stiffness: 200 }}
                className="absolute pointer-events-none"
                style={{
                  top: s.top,
                  left: s.left,
                  right: s.right,
                  bottom: s.bottom,
                  transform: `rotate(${s.r}deg)`,
                }}
              >
                <Icon
                  size={s.size}
                  color={s.color}
                  fill={s.color}
                  style={{ filter: `drop-shadow(0 4px 10px ${s.color}66)` }}
                />
              </motion.div>
            );
          })}

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-10 relative z-10">
            {IMAGES.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40, rotate: img.rotate * 2, scale: 0.8 }}
                whileInView={{ opacity: 1, y: 0, rotate: img.rotate, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ type: "spring", stiffness: 160, damping: 15, delay: (i % 3) * 0.1 }}
                whileHover={{ rotate: 0, scale: 1.05 }}
                className="polaroid relative"
              >
                <div className="tape" />
                <div className="w-full aspect-square overflow-hidden bg-[#FFE5EC]">
                  <img
                    src={img.url}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
