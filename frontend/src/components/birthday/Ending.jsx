import React from "react";
import { motion } from "framer-motion";
import { RotateCcw, Heart } from "lucide-react";

export default function Ending({ onReplay }) {
  return (
    <section
      data-testid="ending-section"
      className="relative px-6 py-24 md:py-32 z-10"
    >
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-card px-8 py-12 md:px-12 md:py-16"
        >
          <div className="text-5xl mb-6">🕊️</div>
          <h3 className="font-heading text-2xl md:text-3xl text-[#590D22] mb-4">
            I hope this little website made you smile.
          </h3>
          <p className="text-[#4A4E69] mb-2">
            <Heart className="inline text-[#FF8FAB]" fill="#FF8FAB" size={16} />{" "}
            Made with lots of love and friendship{" "}
            <Heart className="inline text-[#FF8FAB]" fill="#FF8FAB" size={16} />
          </p>
          <p className="font-hand text-2xl text-[#8338EC] mt-4">
            now go eat cake.
          </p>

          <div className="mt-10">
            <motion.button
              data-testid="replay-btn"
              onClick={onReplay}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glow-btn inline-flex items-center gap-2"
            >
              <RotateCcw size={18} /> Replay the Surprise
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
