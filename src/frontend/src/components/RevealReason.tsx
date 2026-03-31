import { useRef, useState } from "react";
import useScrollReveal from "../hooks/useScrollReveal";

const REASONS = [
  "Your laugh makes everything better 🌟",
  "You make ordinary moments feel magical ✨",
  "The way you care so deeply for everyone around you 🌸",
  "Your kindness knows absolutely no bounds 💫",
  "How you always know exactly what to say 🌙",
  "The way your eyes light up when you're excited 🌟",
  "Your smile can turn even the hardest day around 😊",
  "You make me a better person just by being you 🦋",
  "The way you hold my hand makes the whole world feel safe 🤝",
  "Your creativity and passion inspire me every single day 🎨",
  "How you turn rainy days into cosy adventures 🌧️✨",
  "The way you love with your whole heart, every time 💖",
  "Your strength and resilience leave me in awe 🌺",
  "Every single moment with you feels like a gift 🎁",
];

const CONFETTI_COLORS = [
  "#FF7AAE",
  "#B07CF2",
  "#F1B3B6",
  "#C9C2F2",
  "#FFB3C1",
  "#E9A0A9",
  "#FFD6E7",
  "#D4A9F8",
];

const RevealReason = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showMessage, setShowMessage] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const sectionRef = useScrollReveal<HTMLElement>();

  const spawnConfetti = () => {
    const button = buttonRef.current;
    if (!button) return;
    const rect = button.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    for (let i = 0; i < 28; i++) {
      const particle = document.createElement("div");
      const angle = (Math.PI * 2 * i) / 28 + Math.random() * 0.4;
      const distance = 70 + Math.random() * 70;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance - 30;
      const color =
        CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
      const size = 4 + Math.random() * 5;
      const isCircle = Math.random() > 0.4;

      particle.style.cssText = `
        position: fixed;
        left: ${cx}px;
        top: ${cy}px;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border-radius: ${isCircle ? "50%" : "2px"};
        pointer-events: none;
        z-index: 9999;
        animation: confetti-fly ${0.7 + Math.random() * 0.5}s ease forwards;
        --cx: ${dx}px;
        --cy: ${dy}px;
        transform-origin: center;
      `;
      document.body.appendChild(particle);
      setTimeout(() => particle.remove(), 1200);
    }
  };

  const handleReveal = () => {
    spawnConfetti();
    setIsVisible(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % REASONS.length);
      setIsVisible(true);
      setShowMessage(true);
    }, 280);
  };

  const handleButtonClick = () => {
    if (!showMessage) {
      spawnConfetti();
      setShowMessage(true);
      return;
    }
    handleReveal();
  };

  const displayed = showMessage ? REASONS[currentIndex] : null;
  const counter = showMessage
    ? `Reason ${currentIndex + 1} of ${REASONS.length}`
    : `${REASONS.length} reasons waiting for you`;

  return (
    <section
      id="reasons"
      ref={sectionRef}
      className="scroll-reveal relative py-24 px-6"
      style={{ zIndex: 1 }}
    >
      <div className="max-w-2xl mx-auto flex flex-col items-center gap-10 text-center">
        {/* Section title */}
        <div>
          <h2
            className="font-script text-4xl sm:text-5xl font-bold mb-3"
            style={{ color: "oklch(0.42 0.14 15)" }}
          >
            Why I Love You
          </h2>
          <p className="font-semibold" style={{ color: "oklch(0.55 0.08 20)" }}>
            Every click reveals another reason from my heart
          </p>
        </div>

        {/* Counter badge */}
        <div
          className="px-5 py-2 rounded-full font-semibold text-sm"
          style={{
            background: "oklch(0.82 0.08 290 / 0.25)",
            color: "oklch(0.42 0.14 15)",
            border: "1px solid oklch(0.82 0.08 290 / 0.4)",
          }}
          data-ocid="reveal.counter.panel"
        >
          {counter}
        </div>

        {/* Big reveal button */}
        <button
          type="button"
          ref={buttonRef}
          data-ocid="reveal.primary_button"
          onClick={handleButtonClick}
          className="btn-love group relative px-12 py-6 rounded-full font-extrabold text-xl text-white shadow-love-lg"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.72 0.18 0), oklch(0.65 0.22 300))",
          }}
        >
          <span className="mr-2">Click to Reveal a Reason</span>
          <span className="text-2xl">💝</span>
        </button>

        {/* Message box */}
        {showMessage && (
          <div
            className={`reason-message w-full max-w-md rounded-3xl p-8 shadow-love ${
              isVisible ? "shown" : "hidden"
            }`}
            style={{
              background:
                "linear-gradient(135deg, oklch(0.96 0.06 350 / 0.7), oklch(0.94 0.06 290 / 0.7))",
              border: "2px solid oklch(0.82 0.08 290 / 0.35)",
              backdropFilter: "blur(8px)",
            }}
            data-ocid="reveal.message.panel"
          >
            <p
              className="font-bold text-xl sm:text-2xl leading-relaxed"
              style={{ color: "oklch(0.35 0.12 15)" }}
            >
              {displayed}
            </p>
          </div>
        )}

        {/* Navigation hint */}
        {showMessage && (
          <p
            className="text-sm font-semibold"
            style={{ color: "oklch(0.65 0.08 20)" }}
          >
            Click again to discover more ✨
          </p>
        )}
      </div>
    </section>
  );
};

export default RevealReason;
