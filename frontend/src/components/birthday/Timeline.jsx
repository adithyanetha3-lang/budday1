import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Heart, Coffee, Plane, Cake, Star } from "lucide-react";
import SectionHeading from "./SectionHeading";

const EVENTS = [
  {
    icon: Sparkles,
    title: "The day we met",
    text: "Somewhere between a nervous laugh and a shared snack, the universe went 'these two, definitely'.",
    color: "#FF8FAB",
  },
  {
    icon: Coffee,
    title: "First hangout that went past midnight",
    text: "We planned 'just coffee'. It ended at 2am. Perfect record maintained since.",
    color: "#8338EC",
  },
  {
    icon: Heart,
    title: "The moment I knew you were 'my person'",
    text: "You showed up on a random Tuesday like it was nothing. That was everything.",
    color: "#FFB703",
  },
  {
    icon: Plane,
    title: "That one trip we still bring up",
    text: "Half the photos are blurry. All of them are perfect.",
    color: "#A2D2FF",
  },
  {
    icon: Star,
    title: "Every dumb, brilliant idea in between",
    text: "The plans, the plots, the 3am rants, the future houses. Reserved seat: always yours.",
    color: "#CDB4DB",
  },
  {
    icon: Cake,
    title: "Right now — this birthday",
    text: "One more year of you. Statistically the best year of my calendar.",
    color: "#FF8FAB",
  },
];

export default function Timeline() {
  return (
    <section
      data-testid="timeline-section"
      className="relative px-6 py-20 md:py-28 z-10"
    >
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          eyebrow="⏳ Our Timeline"
          title="A little history of us"
          subtitle="Scroll gently. Each moment earned its place."
        />

        <div className="relative pl-4 md:pl-0">
          <div
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[3px] rounded-full"
            style={{
              background:
                "linear-gradient(180deg, #FF8FAB, #8338EC, #A2D2FF, #FFD166)",
            }}
          />

          <div className="flex flex-col gap-10 md:gap-16">
            {EVENTS.map((e, i) => {
              const Icon = e.icon;
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.05 * i }}
                  className={`relative md:grid md:grid-cols-2 md:gap-10 items-center ${
                    left ? "" : "md:[direction:rtl]"
                  }`}
                  data-testid={`timeline-event-${i}`}
                >
                  <div
                    className="absolute left-4 md:left-1/2 -translate-x-1/2 top-4 md:top-1/2 md:-translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center z-10"
                    style={{
                      background: `linear-gradient(135deg, ${e.color}, #fff)`,
                      boxShadow: `0 0 20px ${e.color}80`,
                      border: "2px solid white",
                    }}
                  >
                    <Icon size={18} className="text-[#590D22]" />
                  </div>
                  <div
                    className={`ml-14 md:ml-0 ${left ? "md:pr-16" : "md:pl-16 md:col-start-2"} [direction:ltr]`}
                  >
                    <div className="glass-card p-5 md:p-6">
                      <h4 className="font-heading text-lg md:text-xl text-[#590D22]">
                        {e.title}
                      </h4>
                      <p className="mt-2 text-[#4A4E69] text-sm md:text-base leading-relaxed">
                        {e.text}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
