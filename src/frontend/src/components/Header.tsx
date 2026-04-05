import { Menu, X } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "50K Reasons", id: "fifty-thousand" },
  { label: "25 Languages", id: "languages" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <header
      className="sticky top-0 z-50"
      style={{
        background: "oklch(0.96 0.02 60 / 0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid oklch(0.88 0.05 15 / 0.5)",
        boxShadow: "0 2px 20px oklch(0.72 0.18 0 / 0.08)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div
          className="font-script text-2xl font-bold select-none"
          style={{ color: "oklch(0.42 0.14 15)" }}
        >
          💕 With Love
        </div>

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex items-center gap-6"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              data-ocid={`nav.${link.id}.link`}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(link.id);
              }}
              className="font-semibold text-sm transition-all duration-200 hover:scale-105"
              style={{ color: "oklch(0.42 0.14 15)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "oklch(0.72 0.18 0)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "oklch(0.42 0.14 15)";
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            data-ocid="nav.story.button"
            onClick={() => scrollTo("fifty-thousand")}
            className="hidden md:block btn-love px-6 py-2 rounded-full font-bold text-sm text-white shadow-love"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.72 0.18 0), oklch(0.65 0.22 300))",
            }}
          >
            50K Reasons ♥
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            data-ocid="nav.menu.toggle"
            className="md:hidden p-2 rounded-full btn-love"
            style={{ color: "oklch(0.42 0.14 15)" }}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      {menuOpen && (
        <nav
          className="md:hidden px-6 pb-5 flex flex-col gap-4"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              data-ocid={`nav.mobile.${link.id}.link`}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(link.id);
              }}
              className="font-semibold text-base py-2"
              style={{ color: "oklch(0.42 0.14 15)" }}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            data-ocid="nav.mobile.story.button"
            onClick={() => scrollTo("fifty-thousand")}
            className="btn-love w-full py-3 rounded-full font-bold text-sm text-white shadow-love"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.72 0.18 0), oklch(0.65 0.22 300))",
            }}
          >
            50K Reasons ♥
          </button>
        </nav>
      )}
    </header>
  );
};

export default Header;
