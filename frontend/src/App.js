import React, { useState, useEffect } from "react";
import "./App.css";
import { AnimatePresence, motion } from "framer-motion";
import FloatingDecor from "./components/birthday/FloatingDecor";
import MusicPlayer from "./components/birthday/MusicPlayer";
import Loader from "./components/birthday/Loader";
import Landing from "./components/birthday/Landing";
import GiftAcceptance from "./components/birthday/GiftAcceptance";
import Reveal from "./components/birthday/Reveal";
import ChooseGift from "./components/birthday/ChooseGift";
import PhotoGallery from "./components/birthday/PhotoGallery";
import BirthdayLetter from "./components/birthday/BirthdayLetter";
import SecretSurprise from "./components/birthday/SecretSurprise";
import Cake from "./components/birthday/Cake";
import Wish from "./components/birthday/Wish";
import MemoryWall from "./components/birthday/MemoryWall";
import ComplimentGenerator from "./components/birthday/ComplimentGenerator";
import FriendshipMeter from "./components/birthday/FriendshipMeter";
import FinalSurprise from "./components/birthday/FinalSurprise";
import FavoritePicture from "./components/birthday/FavoritePicture";
import Ending from "./components/birthday/Ending";
import { playTap } from "./lib/sounds";

// Steps:
// 0 loader, 1 landing, 2 gift acceptance, 3 reveal, 4 main scroll journey
function App() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step === 4) {
      // Scroll top when entering journey
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [step]);

  // Global tap sound on every button click (nice UI polish)
  useEffect(() => {
    const handler = (e) => {
      const btn = e.target.closest("button, a");
      if (!btn) return;
      // Skip the music toggle itself — it has its own semantics
      if (btn.getAttribute("data-testid") === "music-toggle-btn") return;
      playTap();
    };
    document.addEventListener("pointerdown", handler);
    return () => document.removeEventListener("pointerdown", handler);
  }, []);

  const replay = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setStep(1);
  };

  return (
    <div className="App min-h-screen bg-birthday grain relative overflow-x-hidden">
      <FloatingDecor density={step >= 3 ? "heavy" : "normal"} />
      <MusicPlayer shouldPlay={step >= 3} />

      <AnimatePresence mode="wait">
        {step === 0 && <Loader key="loader" onDone={() => setStep(1)} />}

        {step === 1 && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
          >
            <Landing onOpen={() => setStep(2)} />
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="gift-acceptance"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
          >
            <GiftAcceptance onAccept={() => setStep(3)} />
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="reveal"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
          >
            <Reveal onContinue={() => setStep(4)} />
          </motion.div>
        )}

        {step === 4 && (
          <motion.main
            key="journey"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            <ChooseGift />
            <PhotoGallery />
            <BirthdayLetter />
            <SecretSurprise />
            <Cake />
            <Wish />
            <MemoryWall />
            <ComplimentGenerator />
            <FriendshipMeter />
            <FinalSurprise />
            <FavoritePicture />
            <Ending onReplay={replay} />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
