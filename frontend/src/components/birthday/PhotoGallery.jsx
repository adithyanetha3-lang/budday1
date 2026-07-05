import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { PHOTOS } from "../../data/photos";

export default function PhotoGallery() {
  const [openIdx, setOpenIdx] = useState(null);

  const next = () => setOpenIdx((i) => (i + 1) % PHOTOS.length);
  const prev = () => setOpenIdx((i) => (i - 1 + PHOTOS.length) % PHOTOS.length);

  return (
    <section
      data-testid="photo-gallery-section"
      className="relative px-6 py-20 md:py-28 z-10"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="📸 my kuuchi pics"
          title="A little photo album, just for you"
          subtitle="Polaroids straight from the vault of our best days."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {PHOTOS.map((p, i) => (
            <motion.button
              data-testid={`polaroid-${i}`}
              key={i}
              onClick={() => setOpenIdx(i)}
              initial={{ opacity: 0, y: 40, rotate: p.rotate * 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: p.rotate }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ type: "spring", stiffness: 180, damping: 15, delay: (i % 4) * 0.08 }}
              whileHover={{ rotate: 0, scale: 1.06, y: -6 }}
              className="polaroid relative text-left"
              style={{ transform: `rotate(${p.rotate}deg)` }}
            >
              <div className="tape" />
              <div className="w-full aspect-square overflow-hidden bg-[#FFE5EC]">
                <img
                  src={p.url}
                  alt={p.caption}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3 font-hand text-lg text-[#590D22] leading-tight">
                {p.caption}
              </p>
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {openIdx !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[80] bg-[#590D22]/60 backdrop-blur-md flex items-center justify-center p-6"
              onClick={() => setOpenIdx(null)}
              data-testid="photo-lightbox"
            >
              <motion.div
                initial={{ scale: 0.85, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="polaroid max-w-2xl w-full relative"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="tape" />
                <img
                  src={PHOTOS[openIdx].url}
                  alt={PHOTOS[openIdx].caption}
                  className="w-full max-h-[65vh] object-contain bg-[#FFE5EC]"
                />
                <p className="mt-4 font-hand text-2xl text-[#590D22] text-center">
                  {PHOTOS[openIdx].caption}
                </p>
                <button
                  onClick={() => setOpenIdx(null)}
                  className="absolute -top-3 -right-3 bg-white rounded-full p-2 shadow-lg"
                  data-testid="close-lightbox"
                >
                  <X size={18} />
                </button>
                <button
                  onClick={prev}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 rounded-full p-2 shadow-md"
                  data-testid="prev-photo"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={next}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 rounded-full p-2 shadow-md"
                  data-testid="next-photo"
                >
                  <ChevronRight size={20} />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
