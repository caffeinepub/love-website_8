const CLOUDS = [
  { left: "5%", top: "15%", w: 120, h: 50 },
  { left: "70%", top: "10%", w: 160, h: 60 },
  { left: "40%", top: "20%", w: 100, h: 40 },
];

const HEART_LEFTS = ["10%", "25%", "75%", "88%", "50%"];

const STARS = Array.from({ length: 40 }, (_, i) => ({
  id: `star-${i}`,
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 23 + 7) % 70}%`,
  size: i % 3 === 0 ? 3 : 2,
  color: i % 5 === 0 ? "#00FFCC" : i % 4 === 0 ? "#FF44FF" : "white",
  opacity: 0.4 + (i % 6) * 0.1,
  glow: i % 4 === 0 ? `0 0 4px ${i % 5 === 0 ? "#00FFCC" : "#FF44FF"}` : "none",
}));

export default function GameHero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      style={{
        background:
          "linear-gradient(180deg, #1A0040 0%, #3D0060 40%, #8B0040 80%, #2A0030 100%)",
      }}
    >
      {/* Stars */}
      {STARS.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            background: star.color,
            opacity: star.opacity,
            boxShadow: star.glow,
          }}
        />
      ))}

      {CLOUDS.map((cloud) => (
        <div
          key={cloud.left}
          className="absolute rounded-full"
          style={{
            left: cloud.left,
            top: cloud.top,
            width: cloud.w,
            height: cloud.h,
            background: "rgba(180,100,220,0.18)",
            filter: "blur(4px)",
          }}
        />
      ))}

      {HEART_LEFTS.map((left, i) => (
        <div
          key={left}
          className="absolute text-2xl pointer-events-none"
          style={{
            left,
            top: `${30 + i * 12}%`,
            animation: `pulse-scale ${2 + i * 0.3}s ease-in-out infinite`,
            opacity: 0.3 + i * 0.08,
            textShadow: "0 0 10px #FF44FF",
          }}
        >
          ♥
        </div>
      ))}

      {/* Pixel characters */}
      <div className="absolute bottom-32 left-1/2 -translate-x-1/2 flex items-end gap-4">
        <div className="flex flex-col items-center">
          <div
            style={{
              width: 20,
              height: 8,
              background: "#E05090",
              borderRadius: "4px 4px 0 0",
              boxShadow: "0 0 8px #FF44AA",
            }}
          />
          <div
            style={{
              width: 16,
              height: 14,
              background: "#FDBCB4",
              border: "2px solid #5B3B49",
              borderRadius: 3,
            }}
          />
          <div
            style={{
              width: 14,
              height: 20,
              background: "#F08FB1",
              border: "2px solid #5B3B49",
              marginTop: -1,
              boxShadow: "0 0 8px #FF44AA",
            }}
          />
          <div className="flex gap-1">
            <div
              style={{
                width: 5,
                height: 12,
                background: "#E07090",
                border: "1px solid #5B3B49",
              }}
            />
            <div
              style={{
                width: 5,
                height: 12,
                background: "#E07090",
                border: "1px solid #5B3B49",
              }}
            />
          </div>
          <div
            className="text-xs font-bold mt-1"
            style={{
              color: "#FF88CC",
              fontFamily: "'Fredoka One', cursive",
              textShadow: "0 0 6px #FF44AA",
            }}
          >
            Sherry
          </div>
        </div>

        <div
          className="text-3xl mb-8"
          style={{
            color: "#FF44FF",
            textShadow: "0 0 15px #FF44FF, 0 0 30px #FF44FF",
          }}
        >
          ♥
        </div>

        <div className="flex flex-col items-center">
          <div
            style={{
              width: 16,
              height: 6,
              background: "#4A6FA5",
              borderRadius: "3px 3px 0 0",
              boxShadow: "0 0 8px #44AAFF",
            }}
          />
          <div
            style={{
              width: 16,
              height: 14,
              background: "#FDBCB4",
              border: "2px solid #5B3B49",
              borderRadius: 3,
            }}
          />
          <div
            style={{
              width: 14,
              height: 20,
              background: "#7BB8F0",
              border: "2px solid #5B3B49",
              marginTop: -1,
              boxShadow: "0 0 8px #44AAFF",
            }}
          />
          <div className="flex gap-1">
            <div
              style={{
                width: 5,
                height: 12,
                background: "#5A90C0",
                border: "1px solid #5B3B49",
              }}
            />
            <div
              style={{
                width: 5,
                height: 12,
                background: "#5A90C0",
                border: "1px solid #5B3B49",
              }}
            />
          </div>
          <div
            className="text-xs font-bold mt-1"
            style={{
              color: "#88CCFF",
              fontFamily: "'Fredoka One', cursive",
              textShadow: "0 0 6px #44AAFF",
            }}
          >
            Merin
          </div>
        </div>
      </div>

      {/* Ground */}
      <div
        className="absolute bottom-0 left-0 right-0 h-28"
        style={{
          background: "linear-gradient(180deg, #1A4020 0%, #0D2010 100%)",
          borderTop: "2px solid #00FF88",
          boxShadow: "0 -4px 20px rgba(0,255,136,0.3)",
        }}
      />

      {/* Castle silhouette */}
      <div className="absolute bottom-28 right-16 opacity-40 hidden md:block">
        <div className="flex items-end gap-0.5">
          <div
            style={{
              width: 20,
              height: 60,
              background: "#3D1060",
              border: "1px solid #6B30A0",
            }}
          />
          <div
            style={{
              width: 30,
              height: 40,
              background: "#3D1060",
              border: "1px solid #6B30A0",
            }}
          />
          <div
            style={{
              width: 20,
              height: 70,
              background: "#3D1060",
              border: "1px solid #6B30A0",
            }}
          />
        </div>
      </div>

      <div className="relative z-10 text-center px-6 mb-32">
        <div
          className="rainbow-title text-5xl md:text-7xl mb-4 leading-tight"
          style={{
            fontFamily: "'Fredoka One', cursive",
            color: "#FF88CC",
            textShadow: "3px 3px 0 rgba(0,0,0,0.4), 0 0 20px #FF44FF",
          }}
        >
          Sherry & Merin
        </div>
        <div
          className="text-2xl md:text-3xl mb-3"
          style={{
            fontFamily: "'Fredoka One', cursive",
            color: "#CBB3FF",
            textShadow: "0 0 12px rgba(203,179,255,0.7)",
          }}
        >
          Love&apos;s Quest ⚔️♥
        </div>
        <p
          className="text-lg mb-8 max-w-md mx-auto"
          style={{ color: "#D4A0CC" }}
        >
          A love story worth fighting for. Together, unstoppable.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            type="button"
            onClick={() => scrollTo("our-story")}
            className="px-8 py-3 text-lg font-bold rounded-full transition-all hover:scale-105 active:scale-95"
            style={{
              background: "rgba(243,193,154,0.15)",
              color: "#F3C19A",
              border: "2px solid #F3C19A",
              boxShadow: "0 0 15px rgba(243,193,154,0.4)",
              fontFamily: "'Nunito', sans-serif",
            }}
            data-ocid="hero.primary_button"
          >
            📖 Our Story
          </button>
          <button
            type="button"
            onClick={() => scrollTo("battle")}
            className="px-8 py-3 text-lg font-bold rounded-full transition-all hover:scale-105 active:scale-95"
            style={{
              background: "rgba(203,179,255,0.15)",
              color: "#CBB3FF",
              border: "2px solid #CBB3FF",
              boxShadow: "0 0 15px rgba(203,179,255,0.5)",
              fontFamily: "'Nunito', sans-serif",
            }}
            data-ocid="hero.secondary_button"
          >
            🃏 Battle the Devils
          </button>
        </div>

        {/* Arcade PRESS START */}
        <div
          className="blink-arcade mt-8 text-lg tracking-widest font-bold"
          style={{
            fontFamily: "monospace",
            color: "#00FF88",
            textShadow: "0 0 10px #00FF88, 0 0 20px #00FF88",
            letterSpacing: "0.2em",
          }}
        >
          — PRESS START —
        </div>
      </div>
    </section>
  );
}
