import React, { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import SectionHeading from "./SectionHeading";

export default function FriendshipMeter() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const id = setInterval(() => {
      current += 1;
      setPct(current);
      if (current >= 100) clearInterval(id);
    }, 25);
    return () => clearInterval(id);
  }, [inView]);

  const done = pct >= 100;

  return (
    <section
      data-testid="friendship-meter-section"
      className="relative px-6 py-20 md:py-28 z-10"
    >
      <div className="max-w-3xl mx-auto text-center" ref={ref}>
        <SectionHeading
          eyebrow="📊 Friendship Meter"
          title="Officially certified: unstoppable"
        />

        <div className="glass-card p-8 md:p-12">
          <div className="relative w-full h-8 rounded-full bg-white/60 border border-white/70 overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full overflow-hidden"
              style={{
                width: `${pct}%`,
                background:
                  "linear-gradient(90deg, #FF8FAB 0%, #8338EC 50%, #FFD166 100%)",
                boxShadow: "0 0 20px rgba(255,143,171,0.6)",
              }}
              transition={{ duration: 0.1 }}
            >
              <div className="shine-bar" />
            </motion.div>
          </div>

          <div className="mt-4 flex items-center justify-between font-heading">
            <span className="text-[#4A4E69]">0%</span>
            <motion.span
              key={pct}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="text-xl md:text-2xl text-[#590D22]"
              data-testid="friendship-pct"
            >
              {done ? "∞ Infinite Friendship ❤️" : `${pct}%`}
            </motion.span>
            <span className="text-[#4A4E69]">∞</span>
          </div>

          {done && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 font-hand text-2xl text-[#8338EC]"
            >
              Certified permanent. No refunds. No exit clause.
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
