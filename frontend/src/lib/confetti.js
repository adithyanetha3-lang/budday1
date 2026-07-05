import confetti from "canvas-confetti";

const COLORS = ["#FF8FAB", "#8338EC", "#A2D2FF", "#FFD166", "#FFB7B2", "#CDB4DB"];

export function burstConfetti(intensity = 1) {
  const count = 200 * intensity;
  const defaults = { origin: { y: 0.7 }, colors: COLORS };

  function fire(particleRatio, opts) {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio),
    });
  }

  fire(0.25, { spread: 26, startVelocity: 55 });
  fire(0.2, { spread: 60 });
  fire(0.35, { spread: 100, decay: 0.91, scalar: 0.9 });
  fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
  fire(0.1, { spread: 120, startVelocity: 45 });
}

export function sideCannons() {
  const end = Date.now() + 1200;
  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: COLORS,
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: COLORS,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

export function confettiRain(durationMs = 3500) {
  const end = Date.now() + durationMs;
  (function frame() {
    confetti({
      particleCount: 3,
      startVelocity: 0,
      ticks: 200,
      origin: { x: Math.random(), y: -0.05 },
      colors: COLORS,
      gravity: 0.6,
      scalar: 1.1,
      shapes: ["circle", "square"],
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

export function heartBurst() {
  const scalar = 2;
  const heart = confetti.shapeFromText({ text: "❤️", scalar });
  confetti({
    shapes: [heart],
    scalar,
    particleCount: 40,
    spread: 100,
    origin: { y: 0.6 },
  });
}
