import React from "react";
import { motion } from "framer-motion";
import { Camera, Mail, Package } from "lucide-react";
import SectionHeading from "./SectionHeading";

const GIFTS = [
  {
    id: "memories",
    icon: Camera,
    title: "my kuuchi pics",
    subtitle: "Photo album, polaroid style",
    color: "linear-gradient(135deg, #FF8FAB, #FFB7B2)",
    emoji: "📸",
    target: "photo-gallery-section",
  },
  {
    id: "letter",
    icon: Mail,
    title: "Letteru to my Bangsuu",
    subtitle: "The soft, sappy one",
    color: "linear-gradient(135deg, #8338EC, #CDB4DB)",
    emoji: "💌",
    target: "birthday-letter-section",
  },
  {
    id: "mystery",
    icon: Package,
    title: "nikey secret Bangsuu",
    subtitle: "Mystery box, tap to shake",
    color: "linear-gradient(135deg, #FFD166, #FFB703)",
    emoji: "🎂",
    target: "secret-surprise-section",
  },
];

export default function ChooseGift() {
  const scrollTo = (id) => {
    const el = document.querySelector(`[data-testid="${id}"]`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      data-testid="choose-gift-section"
      className="relative px-6 py-20 md:py-28 z-10"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="🎁 Choose Your Gift"
          title="Three tiny presents. Pick one, or greedy-pick all three."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {GIFTS.map((g, i) => {
            const Icon = g.icon;
            return (
              <motion.button
                key={g.id}
                data-testid={`gift-${g.id}-btn`}
                onClick={() => scrollTo(g.target)}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ type: "spring", stiffness: 180, damping: 14, delay: i * 0.12 }}
                whileHover={{ y: -8, rotate: -2, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="glass-card p-6 md:p-8 text-center relative overflow-hidden group"
              >
                <div
                  className="absolute -top-16 -right-16 w-48 h-48 rounded-full opacity-40 group-hover:opacity-70 transition-opacity"
                  style={{ background: g.color, filter: "blur(30px)" }}
                />
                <div
                  className="relative mx-auto w-20 h-20 rounded-2xl flex items-center justify-center mb-5"
                  style={{
                    background: g.color,
                    boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
                  }}
                >
                  <Icon size={32} className="text-white" strokeWidth={2} />
                  <span className="absolute -top-3 -right-3 text-2xl">{g.emoji}</span>
                </div>
                <h3 className="font-heading text-xl md:text-2xl text-[#590D22]">
                  {g.title}
                </h3>
                <p className="mt-2 text-sm text-[#4A4E69]">{g.subtitle}</p>
                <div className="mt-5 font-heading text-sm text-[#8338EC] group-hover:text-[#FF8FAB] transition-colors">
                  Tap to open →
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
