import { useRef, useState } from "react";
import useScrollReveal from "../hooks/useScrollReveal";

const REASONS = [
  "The way your eyes crinkle at the corners when you smile — it's the most beautiful thing I've ever seen 🌟",
  "How you always make me feel heard, truly heard, in a way no one else ever has ✨",
  "Your contagious laugh that fills every room and makes everyone around you feel light 🎶",
  "The way you remember little things I mention offhand, weeks or months later 🌸",
  "How patient you are, even when I'm being difficult or slow or needy 💫",
  "Your ridiculous but absolutely perfect sense of humor that always gets me 😂",
  "The way you say my name — like it means something precious just being in your mouth 🌙",
  "How you make any place, any room, any ordinary Tuesday feel like home 🏡",
  "Your boundless, instinctive kindness toward absolutely everyone you meet 🌺",
  "The way you get excited and animated when you talk about things you love ✨",
  "How you love with your whole heart, completely, without holding anything back 💖",
  "The specific way you make me braver just by believing in me so fully 🦋",
  "How you notice when someone is struggling even before they say a single word 🌸",
  "The warmth you radiate that makes every room feel ten degrees softer 🔆",
  "Your stubbornness, which is secretly one of my absolute favorite things about you 💪",
  "The way you dance with total unselfconscious joy like no one is watching 🎵",
  "How thoughtfully and fully you apologize when you know you've gotten something wrong 🤝",
  "Every road trip we've taken together, every wrong turn that became its own adventure 🗺️",
  "The way you hold my hand — like it's the most natural and necessary thing in the world 🤲",
  "How you cook with so much love that I can taste it in every single bite 🍳",
  "Your voice when you're singing softly to yourself, completely unselfconsciously 🎤",
  "The big, generous dreams you carry and chase with such brave determination 🌠",
  "How your forgiveness is full and genuine and never used as a weapon against anyone 💛",
  "The way you sleep so peacefully, looking completely at home in the world 😴",
  "Your creativity — the original, unexpected way your mind makes connections and finds beauty 🎨",
  "All the inside jokes we've built into our own private, precious language 😄",
  "How you handle hard days with resilience and grace and an open heart 🌧️",
  "The way your eyes carry everything you feel before you've said a single word 👁️",
  "How proud of you I am, every single day, in ways I can barely contain 🌟",
  "The specific way you hug me — complete and warm and utterly unhurried 🫂",
  "Your ambition, which burns bright and steady without dimming your warmth at all 🔥",
  "How you make the most ordinary days feel genuinely, quietly magical ✨",
  "The fact that being your biggest fan is one of my greatest honors and joys 🏆",
  "The way you lose yourself in a book so completely the whole world falls away 📚",
  "How enthusiastically you enjoy food — the little happy sounds, the shared bites 🍰",
  "Your nervous habits, which I find completely and utterly endearing 🙈",
  "How being near you is the only definition of home I need now 🏠",
  "The first time I saw you, when something in me registered you as important 💫",
  "How deeply and fiercely you love the people who are lucky enough to be yours ❤️",
  "The way your passionate speeches about things you care about make me see the world fresh 🌍",
  "Your silly faces and goofy moments that you share only with me — they are a treasure 😜",
  "How you move through the world with a gentleness that leaves people better than you found them 🌱",
  "The way your smell is one of the most comforting things I have ever known 🌷",
  "Every late-night conversation we've had that stretched all the way into morning 🌙",
  "Your warmth with strangers — full, genuine, freely given without accounting 💞",
  "How you've made me a better and braver and more honest version of myself 🦋",
  "The specific way you love me — particular and paying attention and completely real 💗",
  "Every rainy day we've spent inside, cozy and unhurried and completely content 🌧️",
  "How grateful I am, every single day, that you are in my life and in my heart 🙏",
  "Simply everything about you, Merin — every last beautiful, wonderful bit of you 💝",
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
