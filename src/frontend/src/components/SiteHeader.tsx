import { useEffect, useState } from "react";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Languages", href: "#languages" },
    { label: "Playlist", href: "#playlist" },
    { label: "Reasons", href: "#reasons" },
  ];

  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3 shadow-[0_2px_24px_oklch(16%_0.07_240/0.4)]" : "py-4"
      }`}
      style={{
        background: scrolled
          ? "oklch(16% 0.07 240 / 0.98)"
          : "oklch(16% 0.07 240 / 0.92)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo - scroll to top */}
        <button
          type="button"
          className="flex items-center gap-2 text-white no-underline group cursor-pointer bg-transparent border-none p-0"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          data-ocid="nav.link"
        >
          <span
            className="text-xl transition-transform group-hover:scale-110"
            style={{ color: "oklch(72% 0.14 15)" }}
          >
            ♥
          </span>
          <span
            className="font-serif font-semibold tracking-wide"
            style={{ fontSize: "1.1rem", color: "white" }}
          >
            Sherry &amp; Merin
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-wide transition-colors hover:opacity-100"
              style={{
                color: "oklch(82% 0.04 270)",
                fontFamily: "'DM Sans', sans-serif",
              }}
              data-ocid="nav.link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA pill */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#reasons"
            className="px-5 py-2 text-sm font-semibold rounded-full transition-all hover:opacity-90 hover:shadow-love"
            style={{
              background:
                "linear-gradient(135deg, oklch(68% 0.14 15), oklch(62% 0.12 330))",
              color: "white",
              fontFamily: "'DM Sans', sans-serif",
            }}
            data-ocid="nav.primary_button"
          >
            60,000 Reasons ♥
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          data-ocid="nav.toggle"
        >
          <svg
            role="img"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            {menuOpen ? (
              <path d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" />
            ) : (
              <path
                d="M3 5h14M3 10h14M3 15h14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <div
          className="md:hidden px-4 pb-4 pt-2 flex flex-col gap-3"
          style={{ borderTop: "1px solid oklch(30% 0.06 240)" }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium py-2"
              style={{ color: "oklch(82% 0.04 270)" }}
              onClick={() => setMenuOpen(false)}
              data-ocid="nav.link"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            className="px-4 py-2 text-sm font-semibold rounded-full text-center"
            style={{
              background:
                "linear-gradient(135deg, oklch(68% 0.14 15), oklch(62% 0.12 330))",
              color: "white",
            }}
            onClick={() => scrollToSection("#reasons")}
            data-ocid="nav.primary_button"
          >
            60,000 Reasons ♥
          </button>
        </div>
      )}
    </header>
  );
}
