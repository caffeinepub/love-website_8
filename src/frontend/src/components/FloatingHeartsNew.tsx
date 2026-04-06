import { useEffect, useRef } from "react";

const HEART_CHARS = ["♥", "♡", "❤", "💗", "💕"];

interface HeartConfig {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  rotation: number;
  char: string;
  opacity: number;
}

export default function FloatingHeartsNew() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hearts: HeartConfig[] = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: 5 + ((i * 5.5) % 90),
      size: 10 + ((i * 3) % 14),
      duration: 8 + ((i * 2.3) % 12),
      delay: (i * 1.4) % 10,
      drift: -30 + ((i * 7) % 60),
      rotation: 90 + ((i * 27) % 180),
      char: HEART_CHARS[i % HEART_CHARS.length],
      opacity: 0.2 + ((i * 0.04) % 0.4),
    }));

    const container = containerRef.current;
    if (!container) return;

    for (const h of hearts) {
      const el = document.createElement("span");
      el.textContent = h.char;
      el.className = "heart-float";
      el.style.cssText = `
        --size: ${h.size}px;
        --duration: ${h.duration}s;
        --delay: ${h.delay}s;
        --drift: ${h.drift}px;
        --rotation: ${h.rotation}deg;
        left: ${h.left}%;
        color: oklch(${55 + h.opacity * 30}% 0.12 ${h.id % 2 === 0 ? "15" : "330"});
        font-size: ${h.size}px;
      `;
      container.appendChild(el);
    }

    return () => {
      if (container) container.innerHTML = "";
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
