import React, { useMemo } from "react";
import { Heart, Star, Sparkles } from "lucide-react";

const BALLOON_COLORS = ["#FF8FAB", "#A2D2FF", "#CDB4DB", "#FFD166", "#FFB7B2"];

function Balloon({ delay, left, color, size }) {
  return (
    <div
      className="absolute pointer-events-none"
      style={{
        left: `${left}%`,
        bottom: "-120px",
        animation: `float-up ${18 + Math.random() * 10}s linear ${delay}s infinite`,
      }}
    >
      <div
        style={{
          width: size,
          height: size * 1.2,
          background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.7), ${color} 55%, ${color})`,
          borderRadius: "50%",
          boxShadow: `0 0 20px ${color}55, inset -6px -8px 12px rgba(0,0,0,0.08)`,
          position: "relative",
        }}
      />
      <div className="balloon-string" />
    </div>
  );
}

function FloatingIcon({ Icon, delay, left, color, size }) {
  return (
    <div
      className="absolute pointer-events-none"
      style={{
        left: `${left}%`,
        bottom: "-40px",
        animation: `float-up ${14 + Math.random() * 8}s linear ${delay}s infinite`,
        color,
      }}
    >
      <Icon size={size} fill={color} strokeWidth={1.5} />
    </div>
  );
}

function Sparkle({ top, left, delay, size }) {
  return (
    <div
      className="absolute pointer-events-none"
      style={{
        top: `${top}%`,
        left: `${left}%`,
        animation: `sparkle 2.4s ease-in-out ${delay}s infinite`,
      }}
    >
      <Sparkles size={size} className="text-[#FFD166]" fill="#FFD166" />
    </div>
  );
}

export default function FloatingDecor({ density = "normal" }) {
  const config = useMemo(() => {
    const balloons = density === "heavy" ? 14 : 9;
    const hearts = density === "heavy" ? 10 : 6;
    const stars = density === "heavy" ? 12 : 8;
    const sparkles = density === "heavy" ? 22 : 14;
    return { balloons, hearts, stars, sparkles };
  }, [density]);

  const balloons = useMemo(
    () =>
      Array.from({ length: config.balloons }).map((_, i) => ({
        left: Math.random() * 96,
        delay: Math.random() * 20,
        color: BALLOON_COLORS[i % BALLOON_COLORS.length],
        size: 42 + Math.random() * 36,
        key: `b-${i}`,
      })),
    [config.balloons]
  );

  const hearts = useMemo(
    () =>
      Array.from({ length: config.hearts }).map((_, i) => ({
        left: Math.random() * 96,
        delay: Math.random() * 15,
        color: ["#FF8FAB", "#FFB7B2", "#CDB4DB"][i % 3],
        size: 20 + Math.random() * 18,
        key: `h-${i}`,
      })),
    [config.hearts]
  );

  const stars = useMemo(
    () =>
      Array.from({ length: config.stars }).map((_, i) => ({
        left: Math.random() * 96,
        delay: Math.random() * 15,
        color: ["#FFD166", "#A2D2FF"][i % 2],
        size: 14 + Math.random() * 14,
        key: `s-${i}`,
      })),
    [config.stars]
  );

  const sparkles = useMemo(
    () =>
      Array.from({ length: config.sparkles }).map((_, i) => ({
        top: Math.random() * 100,
        left: Math.random() * 100,
        delay: Math.random() * 3,
        size: 12 + Math.random() * 16,
        key: `sp-${i}`,
      })),
    [config.sparkles]
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[2]" aria-hidden>
      {balloons.map((b) => (
        <Balloon key={b.key} {...b} />
      ))}
      {hearts.map((h) => (
        <FloatingIcon key={h.key} Icon={Heart} {...h} />
      ))}
      {stars.map((s) => (
        <FloatingIcon key={s.key} Icon={Star} {...s} />
      ))}
      {sparkles.map((sp) => (
        <Sparkle key={sp.key} {...sp} />
      ))}
    </div>
  );
}
