import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { playPop } from "../../lib/sounds";

const LETTER = `🎂❤️ Happy Birthday to my Bangsss Babuuuu luuuuuuuuuuuuu... 😘😘😘❤️🎂

Today is all about celebrating the most amazing person in my life. Some people come into our lives and leave memories, but you became a part of my heart forever. You are one of the greatest blessings life has ever given me, and I'm thankful every single day that I have you.

You are more than anything to me. You are my Bangsuu, my Beta, my Kuthuru, my Chelleluu, my Buddodu, my Buddadhi, my pig 🐷, my best friend, my favorite enemy, my partner in crime, my biggest supporter, my safe place, my comfort, my happiness, my family, and my home, everything 😘😘😘😘😘😘. No single relationship can define what you mean to me because you are everything my heart could ever ask for.

Thank you for believing in me, understanding me without judging, making me smile when I wanted to cry, standing beside me through every happiness and every hardship, and loving me exactly as I am. Every late-night conversation, every silly fight, every laugh, every secret, every hug, and every memory we've created together is something I'll treasure forever. My life is so much more beautiful because you're in it.

On your special day, I pray that God blesses you with endless happiness, good health, peace, success, and unconditional love. May every dream you have come true, every prayer be answered, and every step you take lead you to a future filled with joy and countless blessings. You deserve all the beautiful things this world has to offer because your heart is one of the purest I've ever known.

No matter what happens, no matter how busy life gets or how far we are, I'll always be here for you. I'll celebrate your victories, stand beside you during your toughest days, laugh with you, cry with you, annoy you, protect you, and remind you every single day how incredibly special you are to me.

Thank you for being my person, my strength, my peace, and one of the best gifts life has ever given me. Words will never be enough to express how much I love and cherish you, but I hope you always feel it through my actions.

Happy Birthday once again, my Bangsss Babuuuu gankiiii Ummah 😘 May your smile never fade, may your heart always be filled with hope, and may this new year of your life be your happiest one yet.

I love you endlessly—today, tomorrow, forever, and always. You'll always be my favorite person.

Happy -4th Birthday to my bangs buddodu! 🤍🎉✨😍😘❤️🥰🥰🥰😘😘😘😘😘😘😘`;

function Envelope({ open, onOpen }) {
  return (
    <button
      onClick={onOpen}
      data-testid="open-envelope-btn"
      className={`relative w-64 h-44 md:w-80 md:h-52 mx-auto ${open ? "envelope-open" : ""}`}
      aria-label="Open envelope"
    >
      <div
        className="absolute inset-0 rounded-lg"
        style={{
          background: "linear-gradient(135deg, #FFB7B2 0%, #FF8FAB 100%)",
          boxShadow: "0 12px 40px rgba(255, 143, 171, 0.45)",
        }}
      />
      <div
        className="absolute inset-x-6 inset-y-6 rounded bg-white/95 flex items-center justify-center"
        style={{ boxShadow: "inset 0 2px 12px rgba(0,0,0,0.06)" }}
      >
        <span className="font-hand text-3xl text-[#8338EC]">Open me 💌</span>
      </div>
      <div
        className="envelope-flap absolute inset-x-0 top-0 h-1/2"
        style={{
          background: "linear-gradient(180deg, #FF8FAB 0%, #FFB7B2 100%)",
          clipPath: "polygon(0 0, 100% 0, 50% 100%)",
          borderRadius: "8px 8px 0 0",
        }}
      />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center"
        style={{
          background: "linear-gradient(135deg, #FFD166, #FFB703)",
          boxShadow: "0 0 20px rgba(255,183,3,0.7)",
          opacity: open ? 0 : 1,
          transition: "opacity 0.6s",
        }}
      >
        <Heart size={16} fill="#590D22" className="text-[#590D22]" />
      </div>
    </button>
  );
}

function TypewriterText({ text }) {
  const [displayed, setDisplayed] = useState("");
  const idxRef = useRef(0);
  const chars = React.useMemo(() => Array.from(text), [text]);

  useEffect(() => {
    idxRef.current = 0;
    setDisplayed("");
    const id = setInterval(() => {
      idxRef.current += 1;
      setDisplayed(chars.slice(0, idxRef.current).join(""));
      if (idxRef.current >= chars.length) clearInterval(id);
    }, 12);
    return () => clearInterval(id);
  }, [chars]);

  return (
    <pre
      data-testid="letter-content"
      className="font-typewriter text-[#4A4E69] whitespace-pre-wrap text-sm md:text-base leading-relaxed"
    >
      {displayed}
      <span className="inline-block w-1 h-4 bg-[#8338EC] align-middle animate-pulse" />
    </pre>
  );
}

function FloatingHeart({ delay, left }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: `${left}%`, bottom: 0 }}
      initial={{ y: 0, opacity: 0 }}
      animate={{ y: -400, opacity: [0, 1, 1, 0] }}
      transition={{ duration: 4.5, delay, repeat: Infinity, repeatDelay: 0.5 }}
    >
      <Heart size={20} fill="#FF8FAB" className="text-[#FF8FAB] drop-shadow-[0_0_10px_rgba(255,143,171,0.7)]" />
    </motion.div>
  );
}

export default function BirthdayLetter() {
  const [open, setOpen] = useState(false);

  return (
    <section
      data-testid="birthday-letter-section"
      className="relative px-6 py-20 md:py-28 z-10"
    >
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          eyebrow="💌 Letteru to my Bangsuu"
          title="A little something I wrote"
          subtitle="Because some things are better on paper (even digital paper)."
        />

        {!open && <Envelope open={open} onOpen={() => { playPop(); setOpen(true); }} />}

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 30, rotateX: -10 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.8, type: "spring", stiffness: 120, damping: 18 }}
              className="glass-card p-6 md:p-10 relative overflow-hidden"
            >
              {[...Array(6)].map((_, i) => (
                <FloatingHeart key={i} delay={i * 0.6} left={10 + i * 15} />
              ))}
              <TypewriterText text={LETTER} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
