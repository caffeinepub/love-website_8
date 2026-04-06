import { motion } from "motion/react";
import { useEffect, useRef } from "react";

export default function HeroSection() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (titleRef.current) {
      titleRef.current.style.opacity = "1";
    }
  }, []);

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden"
      style={{ paddingTop: "80px" }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-love-bg.dim_1400x600.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
      {/* Dark overlay for readability */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(180deg, oklch(16% 0.07 240 / 0.75) 0%, oklch(22% 0.09 310 / 0.85) 60%, oklch(16% 0.07 240 / 0.95) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p
            className="text-sm font-medium tracking-[0.3em] uppercase mb-4"
            style={{ color: "oklch(72% 0.14 15)" }}
          >
            A love story, beautifully told
          </p>
          <h1
            ref={titleRef}
            className="font-serif font-bold uppercase tracking-[0.12em] leading-tight mb-6"
            style={{
              fontSize: "clamp(2.5rem, 8vw, 5rem)",
              color: "white",
              textShadow: "0 2px 24px oklch(22% 0.09 310 / 0.5)",
            }}
          >
            SHERRY &amp; MERIN
          </h1>
          <p
            className="font-serif italic text-xl md:text-2xl mb-3"
            style={{ color: "oklch(85% 0.06 20)", lineHeight: 1.5 }}
          >
            Our Infinite Love Story
          </p>
          <p
            className="text-sm mb-10 tracking-wide"
            style={{
              color: "oklch(70% 0.04 270)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Est. March 13, 2026 · Built with love by Sherry for Merin
          </p>

          {/* Scroll CTA links */}
          <div className="flex flex-wrap gap-4 justify-center">
            {[
              { label: "50 Languages", href: "#languages", icon: "🌍" },
              { label: "Our Playlist", href: "#playlist", icon: "🎵" },
              { label: "60,000 Reasons", href: "#reasons", icon: "♥" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-6 py-3 rounded-full text-sm font-semibold transition-all hover:scale-105 active:scale-95"
                style={{
                  background: "oklch(100% 0 0 / 0.08)",
                  border: "1px solid oklch(100% 0 0 / 0.2)",
                  color: "white",
                  backdropFilter: "blur(8px)",
                  fontFamily: "'DM Sans', sans-serif",
                }}
                data-ocid="nav.link"
              >
                {item.icon} {item.label}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <div
            className="w-6 h-10 rounded-full border-2 flex items-start justify-center pt-2"
            style={{ borderColor: "oklch(100% 0 0 / 0.3)" }}
          >
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-white"
              animate={{ y: [0, 12, 0] }}
              transition={{
                duration: 1.5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
