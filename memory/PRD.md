# Birthday Surprise Website — PRD

## Original Problem Statement
Interactive, animated one-page birthday surprise website for a best friend called **Bangssss Babuuuuuuuuuu**. Feels like opening a magical digital gift. Theme: cute, colorful, premium, playful, emotional. Colors: pink, purple, sky blue, white, gold accents. Glassmorphism, floating balloons/hearts/sparkles, confetti, fireworks.

## User Persona
- One person: Bangssss Babuuuuuuuuuu (the friend being surprised)
- Gifted by: her best friend (site owner)

## Architecture
- Frontend-only React SPA (FastAPI backend kept as template scaffold, unused by app logic)
- Framer Motion for animations, canvas-confetti for confetti bursts
- Web Audio API for synthesized UI tap/pop/chime/whoosh sounds
- Music player streams a user-uploaded MP3 from customer-assets CDN
- Global mute toggle for background music; SFX always on for delight

## Sections (in flow order)
1. Loader (wrapped-gift animation, ~1.9s)
2. Landing — "Happy Birthday, Bangssss Babuuuuuuuuuu!" + Open Your Surprise
   - On click: 😽 Kiss overlay with flying hearts + "ummahh 😘"
3. Gift Acceptance — YES/NO game (NO shrinks, moves, disappears)
4. Reveal — confetti + fireworks + "Let's Begin"
5. ChooseGift picker — 3 gift cards (my kuuchi pics, Letteru to my Bangsuu, nikey secret Bangsuu)
6. Photo Gallery ("my kuuchi pics") — 15 polaroids with captions + lightbox
7. Birthday Letter ("Letteru to my Bangsuu") — envelope opens, long personal typewriter letter
8. Secret Surprise ("nikey secret Bangsuu") — mystery box that reveals 2 throwback photos
9. Cake — 5 candles, teddy 🧸 blows them out cinematically ("take this rasmalai cake by bangs gaadu")
10. Wish — button reveals a heartfelt closing message with confetti + chime
11. Memory Wall — 14 taped polaroids (scrapbook, no captions)
12. Compliment Generator — 10 rotating compliments
13. Friendship Meter — animated bar to ∞ Infinite Friendship
14. Final Surprise — giant heart + fireworks + HAPPY BIRTHDAY headline
15. Favorite Picture ("🤫 One Last Thing") — locked golden frame reveals the couple photo with hearts + chime
16. Ending — "Made with love" + Replay button

## Design/Content Choices
- Fonts: Fredoka (heading), Quicksand (body), Caveat (handwritten), Courier Prime (typewriter)
- Palette: pink #FF8FAB, purple #8338EC, sky blue #A2D2FF, gold #FFD166, deep burgundy #590D22
- Music: user-uploaded MP3 "soundgallerybydmitrytaras-happy-birthday-122428.mp3"
- Photos: 15 solo photos in gallery, 14 in scrapbook, 2 throwbacks in mystery box, 1 special couple photo in favorite reveal
- Timeline section: removed per user request
- All ambient text sections (compliment gen, wish, meter, ending) use warm generic content

## What's Been Implemented — 2026-02-04 to 2026-02-05
- Full 16-section magical scroll experience with progressive reveals
- Framer Motion transitions across all state changes
- Confetti bursts, side cannons, confetti rain, heart bursts
- Synthesized SFX (tap on every button, pop for openings, chime for reveals, whoosh for candles)
- Kiss overlay animation with cat + flying hearts + "ummahh 😘"
- Cinematic teddy candle-blowing (enter → inhale → blow → cheer, staggered candle extinguish)
- Envelope open + typewriter for the personal letter
- Mystery box randomizer showing throwback polaroids
- Photo gallery with polaroid + lightbox (prev/next/close)
- Scrapbook with tape + tilted polaroids + sticker overlays
- Favorite picture reveal with locked golden frame + gilded chime
- Music toggle button (bottom-right) — mute/unmute persistent

## Deferred / Future Enhancements (P1)
- Add more mystery-box throwback pics (currently 2)
- Optional: skip-typewriter button on the long letter for repeat visits
- Optional: share/download-as-image button so recipient can share a snapshot

## Deployment
- Status: PASSED deployment_agent readiness check on 2026-02-05
- Ready to ship to Emergent Kubernetes
