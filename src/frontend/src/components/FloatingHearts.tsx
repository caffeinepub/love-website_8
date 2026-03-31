import { useMemo } from "react";

interface HeartParticle {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  color: string;
  drift: number;
  char: string;
}

const COLORS = [
  "oklch(0.82 0.12 0 / 0.45)",
  "oklch(0.78 0.14 350 / 0.4)",
  "oklch(0.75 0.12 295 / 0.38)",
  "oklch(0.82 0.08 290 / 0.42)",
  "oklch(0.72 0.18 0 / 0.35)",
  "oklch(0.8 0.1 320 / 0.4)",
];

const CHARS = ["♥", "♥", "♥", "✦", "✿", "♥"];

const DOODLE_COLORS = [
  "oklch(0.72 0.18 0 / 0.09)",
  "oklch(0.65 0.22 300 / 0.08)",
  "oklch(0.82 0.08 290 / 0.09)",
];

const FloatingHearts = () => {
  const hearts = useMemo<HeartParticle[]>(() => {
    return Array.from({ length: 22 }, (_, i) => ({
      id: i,
      left: `${(i * 4.7 + Math.sin(i * 1.3) * 5 + 5) % 95}%`,
      size: 12 + ((i * 7) % 18),
      duration: 12 + ((i * 3) % 10),
      delay: (i * 0.55) % 14,
      color: COLORS[i % COLORS.length],
      drift: ((i % 5) - 2) * 28,
      char: CHARS[i % CHARS.length],
    }));
  }, []);

  const doodles = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: `${(i * 5.5 + 3) % 96}%`,
      top: `${(i * 6.1 + 8) % 90}%`,
      size: 10 + ((i * 4) % 12),
      color: DOODLE_COLORS[i % DOODLE_COLORS.length],
      char: i % 3 === 0 ? "✦" : i % 3 === 1 ? "♥" : "✿",
      animDelay: (i * 0.4) % 5,
    }));
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    >
      {/* Static background doodles */}
      {doodles.map((d) => (
        <div
          key={`doodle-${d.id}`}
          style={{
            position: "absolute",
            left: d.left,
            top: d.top,
            fontSize: `${d.size}px`,
            color: d.color,
            lineHeight: "1",
            animation: `twinkle ${3 + (d.id % 3)}s ease-in-out ${d.animDelay}s infinite`,
            userSelect: "none",
          }}
        >
          {d.char}
        </div>
      ))}

      {/* Floating hearts animation */}
      {hearts.map((h) => (
        <div
          key={`heart-${h.id}`}
          style={
            {
              position: "absolute",
              left: h.left,
              bottom: "-60px",
              fontSize: `${h.size}px`,
              color: h.color,
              lineHeight: "1",
              userSelect: "none",
              animationName: "float-heart",
              animationDuration: `${h.duration}s`,
              animationDelay: `${h.delay}s`,
              animationTimingFunction: "linear",
              animationIterationCount: "infinite",
              "--drift": `${h.drift}px`,
            } as React.CSSProperties
          }
        >
          {h.char}
        </div>
      ))}
    </div>
  );
};

export default FloatingHearts;
