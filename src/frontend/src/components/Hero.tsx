import { useEffect, useRef } from "react";

const DECORATIONS = [
  {
    char: "✦",
    top: "top-16",
    left: "left-10",
    color: "oklch(0.82 0.08 290 / 0.6)",
    delay: "0s",
    size: "text-3xl",
  },
  {
    char: "♥",
    top: "top-24",
    left: "right-14",
    color: "oklch(0.72 0.18 0 / 0.5)",
    delay: "1.2s",
    size: "text-2xl",
  },
  {
    char: "✿",
    top: "top-40",
    left: "left-[15%]",
    color: "oklch(0.78 0.14 350 / 0.45)",
    delay: "2.1s",
    size: "text-xl",
  },
  {
    char: "✦",
    top: "bottom-32",
    left: "right-[12%]",
    color: "oklch(0.65 0.22 300 / 0.4)",
    delay: "0.7s",
    size: "text-3xl",
  },
  {
    char: "♥",
    top: "top-20",
    left: "right-[30%]",
    color: "oklch(0.72 0.18 0 / 0.4)",
    delay: "1.8s",
    size: "text-lg",
  },
  {
    char: "✿",
    top: "bottom-40",
    left: "left-[20%]",
    color: "oklch(0.82 0.08 290 / 0.45)",
    delay: "3s",
    size: "text-2xl",
  },
];

const Hero = () => {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = headlineRef.current;
    if (!el) return;
    const timer = setTimeout(() => {
      el.classList.add("visible");
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToReasons = () => {
    document
      .getElementById("fifty-thousand")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex flex-col items-center justify-center px-6 py-20 overflow-hidden"
      style={{ zIndex: 1 }}
    >
      {/* Decorative sparkles */}
      {DECORATIONS.map((d) => (
        <div
          key={`${d.char}-${d.delay}`}
          className={`absolute ${d.top} ${d.left} ${d.size} animate-float-gentle`}
          style={{ color: d.color, animationDelay: d.delay }}
          aria-hidden="true"
        >
          {d.char}
        </div>
      ))}

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto gap-8">
        {/* Headline */}
        <h1
          ref={headlineRef}
          className="scroll-reveal font-script text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight"
          style={{ color: "oklch(0.42 0.14 15)" }}
        >
          For You, Merin ♥
        </h1>

        {/* Subtitle */}
        <p
          className="text-lg sm:text-xl md:text-2xl font-semibold animate-fade-in-up"
          style={{
            color: "oklch(0.55 0.08 20)",
            animationDelay: "0.3s",
            opacity: 0,
            animationFillMode: "forwards",
          }}
        >
          50,000 reasons why I love you, in 25 languages — all for Merin
        </p>

        {/* Pulsing Gradient Heart */}
        <div
          className="animate-heartbeat animate-pulse-glow my-4"
          style={{ width: "200px", height: "200px" }}
        >
          <svg
            viewBox="0 0 100 90"
            xmlns="http://www.w3.org/2000/svg"
            width="200"
            height="200"
            role="img"
            aria-label="Beating heart"
          >
            <title>Beating heart</title>
            <defs>
              <linearGradient
                id="heroHeartGrad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#FF7AAE" />
                <stop offset="48%" stopColor="#B07CF2" />
                <stop offset="100%" stopColor="#6FA0FF" />
              </linearGradient>
              <filter
                id="heartGlow"
                x="-30%"
                y="-30%"
                width="160%"
                height="160%"
              >
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d="M50 85 C50 85 5 58 5 36 C5 20 18 13 32 13 C39 13 46 17 50 24 C54 17 61 13 68 13 C82 13 95 20 95 36 C95 58 50 85 50 85 Z"
              fill="url(#heroHeartGrad)"
              filter="url(#heartGlow)"
            />
          </svg>
        </div>

        {/* CTA button */}
        <button
          type="button"
          data-ocid="hero.primary_button"
          onClick={scrollToReasons}
          className="btn-love px-10 py-4 rounded-full font-bold text-base text-white shadow-love-lg"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.72 0.18 0), oklch(0.65 0.22 300))",
          }}
        >
          See the Reasons 💕
        </button>

        {/* Scroll indicator */}
        <div
          className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          style={{ opacity: 0.5 }}
        >
          <div
            className="animate-bounce text-2xl"
            style={{ color: "oklch(0.72 0.18 0)" }}
          >
            ↓
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
