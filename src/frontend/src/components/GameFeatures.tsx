const features = [
  {
    icon: "💌",
    title: "Our Love Story",
    desc: "Relive every milestone of Sherry & Merin's journey — from a Hinge match to their first 'I love you' and beyond.",
    color: "#FF88CC",
    bg: "linear-gradient(135deg, #200015 0%, #3D001A 100%)",
    glowColor: "#FF44AA",
  },
  {
    icon: "🃏",
    title: "Battle Together",
    desc: "Choose your moves wisely — Heart Blast, Shield of Love, Couple's Combo and more. Turn-based strategy meets romance in the ultimate love battle!",
    color: "#CBB3FF",
    bg: "linear-gradient(135deg, #120020 0%, #280040 100%)",
    glowColor: "#9966FF",
  },
  {
    icon: "⚡",
    title: "Level Up Together",
    desc: "Every fight, every wave, every victory — Sherry and Merin grow stronger together. True love is the ultimate power-up.",
    color: "#00FFCC",
    bg: "linear-gradient(135deg, #001A15 0%, #003320 100%)",
    glowColor: "#00FFCC",
  },
];

export default function GameFeatures() {
  return (
    <section
      className="py-20 px-6"
      style={{
        background: "linear-gradient(180deg, #1A0040 0%, #0D0020 100%)",
      }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2
            className="text-4xl md:text-5xl mb-4"
            style={{
              fontFamily: "'Fredoka One', cursive",
              color: "#CBB3FF",
              textShadow: "0 0 20px rgba(203,179,255,0.6)",
            }}
          >
            ✨ The Adventure Awaits
          </h2>
          <p style={{ color: "#A080C0" }} className="text-lg">
            Everything on this site is made with love, just for Merin
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl p-8 text-center transition-all duration-300 hover:-translate-y-2"
              style={{
                background: f.bg,
                border: `1px solid ${f.glowColor}40`,
                boxShadow: `0 4px 20px ${f.glowColor}20`,
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  `0 0 20px ${f.glowColor}, 0 0 40px ${f.glowColor}40`;
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  f.glowColor;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  `0 4px 20px ${f.glowColor}20`;
                (e.currentTarget as HTMLDivElement).style.borderColor =
                  `${f.glowColor}40`;
              }}
            >
              <div
                className="text-5xl mb-4"
                style={{ filter: `drop-shadow(0 0 8px ${f.glowColor})` }}
              >
                {f.icon}
              </div>
              <h3
                className="text-2xl mb-3"
                style={{
                  fontFamily: "'Fredoka One', cursive",
                  color: f.color,
                  textShadow: `0 0 10px ${f.glowColor}80`,
                }}
              >
                {f.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#A090B0" }}
              >
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
