import { useEffect, useState } from "react";

export default function GameHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(13, 0, 32, 0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(203, 179, 255, 0.3)" : "none",
        boxShadow: scrolled ? "0 2px 20px rgba(0,255,255,0.1)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <button
          type="button"
          className="text-2xl cursor-pointer select-none bg-transparent border-none p-0"
          style={{
            fontFamily: "'Fredoka One', cursive",
            color: "#00FFCC",
            textShadow: "0 0 10px #00FFCC, 0 0 20px #00FFCC",
          }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          data-ocid="nav.link"
        >
          S♥M
        </button>

        <nav className="hidden md:flex items-center gap-6">
          {[
            { label: "Home", id: "hero" },
            { label: "Our Story", id: "our-story" },
            { label: "Battle", id: "battle" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className="text-sm font-semibold transition-all hover:opacity-80"
              style={{
                color: "#CBB3FF",
                fontFamily: "'Nunito', sans-serif",
                textShadow: "0 0 8px rgba(203,179,255,0.5)",
              }}
              data-ocid="nav.link"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => scrollTo("battle")}
          className="neon-pulse px-5 py-2 text-sm font-bold rounded-full transition-all hover:scale-105 active:scale-95"
          style={{
            background: "#CBB3FF",
            color: "#1A0040",
            border: "2px solid #5B3B49",
            fontFamily: "'Nunito', sans-serif",
          }}
          data-ocid="nav.primary_button"
        >
          ⚔️ Fight!
        </button>
      </div>
    </header>
  );
}
