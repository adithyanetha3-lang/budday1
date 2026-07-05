import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { burstConfetti } from "../../lib/confetti";
import { playWhoosh } from "../../lib/sounds";

function Candle({ blown, onClick, idx, windActive }) {
  return (
    <button
      onClick={onClick}
      data-testid={`candle-${idx}`}
      className="relative flex flex-col items-center"
      aria-label={`Candle ${idx + 1}`}
    >
      <div className="relative h-12 flex items-end justify-center">
        <AnimatePresence>
          {!blown && (
            <motion.div
              className="absolute bottom-full mb-1"
              initial={{ scale: 0 }}
              animate={
                windActive
                  ? {
                      scale: [1, 1.4, 0.6, 1.2, 0.4, 1],
                      rotate: [0, 35, -20, 40, -25, 0],
                      x: [0, 6, -4, 8, -2, 0],
                    }
                  : { scale: 1, rotate: 0, x: 0 }
              }
              transition={
                windActive
                  ? { duration: 1.1, repeat: Infinity, ease: "easeInOut" }
                  : { type: "spring", stiffness: 220 }
              }
              exit={{ scale: 0, opacity: 0, y: -6 }}
              style={{ transformOrigin: "50% 100%", filter: "drop-shadow(0 0 8px rgba(255,183,3,0.85))" }}
            >
              <svg width="22" height="30" viewBox="0 0 22 30">
                <defs>
                  <radialGradient id={`flame-${idx}`} cx="50%" cy="70%" r="60%">
                    <stop offset="0" stopColor="#FFF3B0" />
                    <stop offset="0.5" stopColor="#FFD166" />
                    <stop offset="1" stopColor="#FF8FAB" />
                  </radialGradient>
                </defs>
                <path
                  d="M11 2 C 4 12, 4 22, 11 28 C 18 22, 18 12, 11 2 Z"
                  fill={`url(#flame-${idx})`}
                />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>
        {blown &&
          [0, 1, 2].map((s) => (
            <div key={s} className="smoke" style={{ animationDelay: `${s * 0.15}s` }} />
          ))}
      </div>
      <motion.div
        className="w-3 h-16 rounded-sm relative"
        animate={windActive ? { rotate: [0, 4, -3, 5, 0] } : { rotate: 0 }}
        transition={windActive ? { duration: 0.9, repeat: Infinity } : {}}
        style={{
          background:
            "linear-gradient(180deg, #FF8FAB 0%, #FFB7B2 40%, #A2D2FF 100%)",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          transformOrigin: "50% 100%",
        }}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-2 bg-[#590D22]" />
      </motion.div>
    </button>
  );
}

// Teddy animation phases:
//   idle   – nothing happening
//   enter  – slides in from off-screen left
//   inhale – puffs cheeks / tilts back
//   blow   – leans forward and blows out candles in sequence
//   cheer  – happy bounce after all candles are out
export default function Cake() {
  const [blownStates, setBlownStates] = useState([false, false, false, false, false]);
  const [teddyPhase, setTeddyPhase] = useState("idle");
  const allBlown = blownStates.every(Boolean);

  const blowCandle = (i) => {
    setBlownStates((s) => {
      const next = [...s];
      if (!next[i]) {
        next[i] = true;
        playWhoosh();
        if (next.every(Boolean)) {
          setTimeout(() => burstConfetti(1.2), 200);
        }
      }
      return next;
    });
  };

  const blowAll = () => {
    setTeddyPhase("enter");
    setTimeout(() => setTeddyPhase("inhale"), 700);
    setTimeout(() => {
      setTeddyPhase("blow");
      // Stagger blow-outs from left to right, one whoosh per candle
      [0, 1, 2, 3, 4].forEach((i) => {
        setTimeout(() => {
          playWhoosh();
          setBlownStates((prev) => {
            const next = [...prev];
            next[i] = true;
            return next;
          });
        }, 250 + i * 260);
      });
    }, 1100);
    setTimeout(() => {
      setTeddyPhase("cheer");
      burstConfetti(1.3);
    }, 1100 + 250 + 4 * 260 + 250);
    setTimeout(() => setTeddyPhase("idle"), 1100 + 250 + 4 * 260 + 1800);
  };

  const reset = () => {
    setBlownStates([false, false, false, false, false]);
    setTeddyPhase("idle");
  };

  // Teddy visual props per phase
  const teddyAnim = (() => {
    switch (teddyPhase) {
      case "enter":
        return { x: "-6%", y: "0%", rotate: [0, -8, 6, -3, 0], scale: 1 };
      case "inhale":
        return { x: "-6%", y: "-4%", rotate: -10, scale: 1.15 };
      case "blow":
        return { x: "-2%", y: "-2%", rotate: 12, scale: 1 };
      case "cheer":
        return { x: "-6%", y: [0, -18, 0], rotate: [0, -10, 10, 0], scale: 1.05 };
      default:
        return { x: "-120%", y: "0%", rotate: -10, scale: 0.7 };
    }
  })();

  const showTeddy = teddyPhase !== "idle";
  const windActive = teddyPhase === "blow";

  return (
    <section
      data-testid="cake-section"
      className="relative px-6 py-20 md:py-28 z-10"
    >
      <div className="max-w-3xl mx-auto text-center">
        <SectionHeading
          eyebrow="🎂 The Cake"
          title="Click the candles to blow them out"
          subtitle="Yes, all of them. No shortcuts. (Okay, one shortcut ↓)"
        />

        <div className="glass-card px-6 py-10 md:px-10 md:py-14 relative overflow-hidden">
          {/* Teddy blower */}
          <AnimatePresence>
            {showTeddy && (
              <motion.div
                key="teddy"
                data-testid="teddy-blow"
                className="absolute left-0 top-1/2 pointer-events-none z-30 select-none"
                initial={{ x: "-120%", y: "0%", rotate: -10, scale: 0.7, opacity: 0 }}
                animate={{ ...teddyAnim, opacity: 1 }}
                exit={{ x: "-140%", opacity: 0 }}
                transition={
                  teddyPhase === "enter"
                    ? { type: "spring", stiffness: 130, damping: 15 }
                    : teddyPhase === "inhale"
                    ? { duration: 0.4, ease: "easeOut" }
                    : teddyPhase === "blow"
                    ? { duration: 0.5, ease: [0.2, 0.9, 0.3, 1.2] }
                    : { duration: 0.9, ease: "easeInOut" }
                }
                style={{ transformOrigin: "70% 90%", translate: "0 -50%" }}
              >
                <div className="relative">
                  <div
                    className={`text-[6rem] md:text-[9rem] leading-none drop-shadow-[0_10px_30px_rgba(131,56,236,0.35)] transition-all ${
                      teddyPhase === "inhale" ? "scale-x-90" : ""
                    }`}
                  >
                    🧸
                  </div>
                  {/* Little "puff" bubble at teddy's mouth during inhale */}
                  {teddyPhase === "inhale" && (
                    <motion.span
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute -top-2 right-2 text-2xl md:text-3xl"
                    >
                      💨
                    </motion.span>
                  )}
                  {teddyPhase === "cheer" && (
                    <motion.span
                      initial={{ scale: 0, y: 0 }}
                      animate={{ scale: 1, y: -10 }}
                      className="absolute -top-6 -right-2 text-2xl md:text-3xl"
                    >
                      ✨
                    </motion.span>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Wind streams during blow phase */}
          <AnimatePresence>
            {windActive &&
              [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <motion.span
                  key={`wind-${i}`}
                  className="absolute text-2xl md:text-4xl pointer-events-none z-20"
                  style={{
                    top: `${28 + (i % 4) * 8}%`,
                    left: "16%",
                    color: "#A2D2FF",
                  }}
                  initial={{ x: 0, opacity: 0, scale: 0.5 }}
                  animate={{
                    x: ["0%", "180%", "360%", "520%"],
                    opacity: [0, 0.85, 0.85, 0],
                    scale: [0.5, 1.05, 1.25, 1.45],
                    y: [0, -6, 4, -3],
                  }}
                  transition={{
                    duration: 1.4,
                    delay: i * 0.09,
                    ease: "easeOut",
                    repeat: 1,
                  }}
                >
                  💨
                </motion.span>
              ))}
          </AnimatePresence>

          <div className="flex justify-center items-end gap-3 md:gap-5 mb-4 relative z-10">
            {blownStates.map((b, i) => (
              <Candle
                key={i}
                idx={i}
                blown={b}
                windActive={windActive && !b}
                onClick={() => blowCandle(i)}
              />
            ))}
          </div>

          {/* Cake tiers */}
          <div className="relative mx-auto max-w-md">
            <div
              className="mx-auto rounded-t-3xl h-8 w-40 md:w-56"
              style={{
                background: "linear-gradient(180deg, #FFF 0%, #FFE5EC 100%)",
                borderTop: "4px solid #FF8FAB",
              }}
            />
            <div
              className="mx-auto h-16 md:h-20 w-56 md:w-72 rounded-lg relative"
              style={{
                background:
                  "linear-gradient(180deg, #FFB7B2 0%, #FF8FAB 60%, #CDB4DB 100%)",
                boxShadow: "inset 0 -8px 20px rgba(0,0,0,0.08), 0 12px 30px rgba(255,143,171,0.35)",
              }}
            >
              {[10, 30, 50, 70, 90].map((x) => (
                <div
                  key={x}
                  className="absolute bottom-0 w-4 h-4 rounded-full"
                  style={{
                    left: `${x}%`,
                    transform: "translate(-50%, 50%)",
                    background: x % 20 === 0 ? "#A2D2FF" : "#FFD166",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                  }}
                />
              ))}
            </div>
            <div
              className="mx-auto h-20 md:h-24 w-72 md:w-96 rounded-lg relative"
              style={{
                background:
                  "linear-gradient(180deg, #A2D2FF 0%, #CDB4DB 100%)",
                boxShadow: "inset 0 -8px 20px rgba(0,0,0,0.08), 0 16px 34px rgba(131,56,236,0.25)",
              }}
            >
              {"⋆✦⋆✦⋆✦⋆".split("").map((c, i) => (
                <span
                  key={i}
                  className="absolute text-[#FFD166] text-lg"
                  style={{ left: `${8 + i * 12}%`, top: "40%" }}
                >
                  {c}
                </span>
              ))}
            </div>
            <div
              className="mx-auto mt-1 h-4 w-80 md:w-[26rem] rounded"
              style={{ background: "linear-gradient(180deg, #8338EC, #590D22)" }}
            />
          </div>

          <div className="mt-8 flex justify-center gap-3 flex-wrap">
            {!allBlown ? (
              <button
                data-testid="blow-all-btn"
                onClick={blowAll}
                disabled={teddyPhase !== "idle"}
                className="glow-btn glow-btn-sm disabled:opacity-70"
              >
                {teddyPhase === "idle"
                  ? "Send teddy to blow them all 🧸💨"
                  : "Teddy is blowing... 🌬️"}
              </button>
            ) : (
              <>
                <motion.p
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 14 }}
                  className="w-full font-hand text-3xl md:text-4xl text-[#8338EC] flex items-center justify-center gap-2 flex-wrap"
                  data-testid="rasmalai-caption"
                >
                  <span className="text-4xl md:text-5xl">🧸</span>
                  take this rasmalai cake by bangs gaadu
                  <span>🎂💛</span>
                </motion.p>
                <button
                  data-testid="relight-btn"
                  onClick={reset}
                  className="glow-btn-sm px-5 py-2 rounded-full bg-white/70 border border-white/80 text-[#590D22] font-heading"
                >
                  Relight the candles
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
