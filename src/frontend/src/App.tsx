import { useEffect } from "react";
import FloatingHearts from "./components/FloatingHearts";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import LoveLetters from "./components/LoveLetters";
import ReasonCards from "./components/ReasonCards";
import RevealReason from "./components/RevealReason";
import SweetMessage from "./components/SweetMessage";

function App() {
  // Sparkle cursor trail effect
  useEffect(() => {
    const SPARKLE_CHARS = ["✦", "✿", "♥", "✦", "·"];
    const SPARKLE_COLORS = [
      "oklch(0.72 0.18 0)",
      "oklch(0.65 0.22 300)",
      "oklch(0.82 0.08 290)",
      "oklch(0.78 0.14 350)",
      "oklch(0.8 0.1 320)",
    ];

    let lastTime = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      if (now - lastTime < 60) return;
      lastTime = now;

      const sparkle = document.createElement("div");
      const char =
        SPARKLE_CHARS[Math.floor(Math.random() * SPARKLE_CHARS.length)];
      const color =
        SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)];
      const size = 8 + Math.random() * 8;

      sparkle.style.cssText = `
        position: fixed;
        left: ${e.clientX - size / 2}px;
        top: ${e.clientY - size / 2}px;
        font-size: ${size}px;
        color: ${color};
        pointer-events: none;
        z-index: 9998;
        line-height: 1;
        user-select: none;
        animation: sparkle-in-out 0.65s ease forwards;
        transform-origin: center;
      `;
      sparkle.textContent = char;
      document.body.appendChild(sparkle);

      setTimeout(() => sparkle.remove(), 700);
    };

    document.addEventListener("mousemove", handleMouseMove);
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div
      className="relative min-h-screen overflow-x-hidden"
      style={{ background: "oklch(0.96 0.02 60)" }}
    >
      {/* Background floating hearts layer */}
      <FloatingHearts />

      {/* Sticky header */}
      <Header />

      {/* Main content */}
      <main>
        <Hero />
        <LoveLetters />
        <RevealReason />
        <ReasonCards />
        <SweetMessage />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
