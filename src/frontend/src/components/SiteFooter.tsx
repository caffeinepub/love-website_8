export default function SiteFooter() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer
      className="py-12 px-4"
      style={{
        background:
          "linear-gradient(180deg, oklch(16% 0.07 240) 0%, oklch(13% 0.06 240) 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Main footer content */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">
          {/* Brand */}
          <div>
            <div
              className="font-serif font-bold text-2xl mb-2"
              style={{ color: "white" }}
            >
              ♥ Sherry &amp; Merin
            </div>
            <p
              className="text-sm"
              style={{
                color: "oklch(60% 0.04 270)",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Est. March 13, 2026
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap gap-6 justify-center">
            {[
              { label: "50 Languages", href: "#languages" },
              { label: "Our Playlist", href: "#playlist" },
              { label: "60,000 Reasons", href: "#reasons" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm transition-colors hover:opacity-100"
                style={{
                  color: "oklch(65% 0.04 270)",
                  fontFamily: "'DM Sans', sans-serif",
                }}
                data-ocid="nav.link"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Heart decoration */}
          <div
            className="text-3xl"
            style={{
              background:
                "linear-gradient(135deg, oklch(68% 0.14 15), oklch(62% 0.12 330))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            ♥
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-px w-full mb-8"
          style={{ background: "oklch(25% 0.05 240)" }}
        />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
          <p
            className="text-sm"
            style={{
              color: "oklch(50% 0.04 270)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Built with love by Sherry for Merin ♥ · Est. March 2026
          </p>
          <p
            className="text-sm"
            style={{
              color: "oklch(40% 0.04 270)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            © {year} ·{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
              style={{ color: "oklch(55% 0.08 290)" }}
            >
              Built with ♥ using caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
