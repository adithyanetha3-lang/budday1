import React, { useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

const MUSIC_URL =
  "https://customer-assets.emergentagent.com/job_birthday-magic-186/artifacts/998i9dn3_soundgallerybydmitrytaras-happy-birthday-122428.mp3";

export default function MusicPlayer({ shouldPlay }) {
  const audioRef = useRef(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.loop = true;
    audio.volume = 0.45;
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (shouldPlay && !muted) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [shouldPlay, muted]);

  const toggle = () => {
    setMuted((m) => {
      const next = !m;
      const audio = audioRef.current;
      if (audio) {
        if (!next && shouldPlay) audio.play().catch(() => {});
        else audio.pause();
      }
      return next;
    });
  };

  return (
    <>
      <audio ref={audioRef} src={MUSIC_URL} preload="auto" data-testid="birthday-audio" />
      <motion.button
        data-testid="music-toggle-btn"
        onClick={toggle}
        whileHover={{ scale: 1.08, rotate: -5 }}
        whileTap={{ scale: 0.92 }}
        className="fixed bottom-16 right-6 z-[60] glass-card w-14 h-14 flex items-center justify-center"
        aria-label={muted ? "Unmute music" : "Mute music"}
        style={{ borderRadius: "999px" }}
      >
        {muted ? (
          <VolumeX className="text-[#8338EC]" size={22} />
        ) : (
          <Music className="text-[#FF8FAB]" size={22} />
        )}
      </motion.button>
    </>
  );
}
