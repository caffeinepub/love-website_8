const FOOTER_LINKS = [
  { label: "Home", id: "home" },
  { label: "50K Reasons", id: "fifty-thousand" },
  { label: "25 Languages", id: "languages" },
];

const SOCIAL_BUTTONS = [
  { icon: "💌", label: "Email" },
  { icon: "📸", label: "Instagram" },
  { icon: "🎵", label: "Music" },
  { icon: "💝", label: "Favourite" },
];

const MINI_HEARTS = [
  { left: "15%", size: 10, duration: 8, delay: 0, drift: -20 },
  { left: "35%", size: 12, duration: 10, delay: 1.2, drift: 0 },
  { left: "55%", size: 14, duration: 12, delay: 2.4, drift: 20 },
  { left: "75%", size: 16, duration: 9, delay: 3.6, drift: -10 },
  { left: "90%", size: 18, duration: 11, delay: 4.8, drift: 10 },
];

const Footer = () => {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer
      style={{
        background:
          "linear-gradient(135deg, oklch(0.92 0.06 350), oklch(0.90 0.07 10))",
        borderTop: "1px solid oklch(0.87 0.07 10 / 0.3)",
        position: "relative",
        zIndex: 1,
      }}
    >
      {/* Mini floating hearts */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        {MINI_HEARTS.map((h) => (
          <div
            key={h.left}
            style={
              {
                position: "absolute",
                left: h.left,
                bottom: "-20px",
                fontSize: `${h.size}px`,
                color: "oklch(0.72 0.18 0 / 0.25)",
                animationName: "float-heart",
                animationDuration: `${h.duration}s`,
                animationDelay: `${h.delay}s`,
                animationTimingFunction: "linear",
                animationIterationCount: "infinite",
                "--drift": `${h.drift}px`,
              } as React.CSSProperties
            }
          >
            ♥
          </div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12 relative">
        {/* 3-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Left: logo + links */}
          <div className="flex flex-col gap-4">
            <div
              className="font-script text-2xl font-bold"
              style={{ color: "oklch(0.42 0.14 15)" }}
            >
              💕 With Love
            </div>
            <nav className="flex flex-col gap-2">
              <p
                className="font-bold text-xs uppercase tracking-widest mb-1"
                style={{ color: "oklch(0.55 0.08 20)" }}
              >
                Quick Links
              </p>
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  data-ocid={`footer.${link.id}.link`}
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById(link.id)
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="font-semibold text-sm transition-colors"
                  style={{ color: "oklch(0.45 0.1 15)" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "oklch(0.72 0.18 0)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "oklch(0.45 0.1 15)";
                  }}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Center: love message */}
          <div className="flex flex-col items-center justify-center text-center gap-3">
            <div
              className="font-script text-4xl"
              style={{ color: "oklch(0.72 0.18 0)" }}
            >
              ♥
            </div>
            <p
              className="font-bold text-lg"
              style={{ color: "oklch(0.42 0.14 15)" }}
            >
              Made with ♥ just for you
            </p>
            <p
              className="font-semibold text-sm"
              style={{ color: "oklch(0.55 0.08 20)" }}
            >
              With Love · Since Forever
            </p>
          </div>

          {/* Right: social icons */}
          <div className="flex flex-col items-start md:items-end gap-4">
            <p
              className="font-bold text-xs uppercase tracking-widest"
              style={{ color: "oklch(0.55 0.08 20)" }}
            >
              Share the Love
            </p>
            <div className="flex gap-3">
              {SOCIAL_BUTTONS.map(({ icon, label }) => (
                <button
                  key={label}
                  type="button"
                  data-ocid={`footer.${label.toLowerCase()}.button`}
                  className="btn-love w-10 h-10 rounded-full flex items-center justify-center text-lg shadow-soft"
                  style={{
                    background: "oklch(1 0 0 / 0.6)",
                    border: "1px solid oklch(0.87 0.07 10 / 0.4)",
                  }}
                  aria-label={label}
                  title={label}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="w-full h-px mb-6"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.72 0.18 0 / 0.3), transparent)",
          }}
        />

        {/* Bottom micro-footer */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-semibold"
          style={{ color: "oklch(0.55 0.08 20)" }}
        >
          <span>
            © {year}. Built with love using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="footer.caffeine.link"
              style={{ color: "oklch(0.45 0.12 15)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "oklch(0.72 0.18 0)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "oklch(0.45 0.12 15)";
              }}
            >
              caffeine.ai
            </a>
          </span>
          <span>All the love in the world ♥</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
