import useScrollReveal from "../hooks/useScrollReveal";

const SweetMessage = () => {
  const sectionRef = useScrollReveal<HTMLElement>();
  const quoteRef = useScrollReveal<HTMLQuoteElement>(200);

  return (
    <section
      id="messages"
      ref={sectionRef}
      className="scroll-reveal relative py-24 px-6"
      style={{ zIndex: 1 }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Section title */}
        <div className="text-center mb-16">
          <h2
            className="font-script text-4xl sm:text-5xl font-bold mb-4"
            style={{ color: "oklch(0.42 0.14 15)" }}
          >
            A Message From My Heart
          </h2>
        </div>

        {/* Main quote block */}
        <div
          className="relative rounded-3xl p-10 sm:p-16 text-center shadow-love-lg overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.93 0.07 350 / 0.5), oklch(0.92 0.08 290 / 0.45), oklch(0.94 0.06 220 / 0.4))",
            border: "2px solid oklch(0.87 0.07 10 / 0.3)",
          }}
        >
          {/* Decorative quotation marks */}
          <div
            className="absolute top-6 left-8 font-script text-8xl sm:text-9xl leading-none select-none pointer-events-none"
            style={{ color: "oklch(0.72 0.18 0 / 0.2)", lineHeight: 1 }}
            aria-hidden="true"
          >
            &ldquo;
          </div>
          <div
            className="absolute bottom-2 right-8 font-script text-8xl sm:text-9xl leading-none select-none pointer-events-none"
            style={{ color: "oklch(0.65 0.22 300 / 0.2)", lineHeight: 1 }}
            aria-hidden="true"
          >
            &rdquo;
          </div>

          {/* Inner decorative sparkles */}
          <div
            className="absolute top-8 right-12 text-xl animate-float-gentle"
            style={{
              color: "oklch(0.72 0.18 0 / 0.4)",
              animationDelay: "0.5s",
            }}
            aria-hidden="true"
          >
            ✦
          </div>
          <div
            className="absolute bottom-10 left-16 text-lg animate-float-gentle"
            style={{
              color: "oklch(0.65 0.22 300 / 0.4)",
              animationDelay: "1.8s",
            }}
            aria-hidden="true"
          >
            ✿
          </div>

          <blockquote
            ref={quoteRef}
            className="scroll-reveal relative z-10 space-y-6"
            data-ocid="messages.panel"
          >
            <p
              className="font-bold text-xl sm:text-2xl md:text-3xl leading-relaxed italic"
              style={{ color: "oklch(0.35 0.12 15)" }}
            >
              "In all the world, there is no heart for me like yours.
              <br className="hidden sm:block" /> In all the world, there is no
              love for you like mine."
            </p>
            <footer
              className="font-semibold text-base"
              style={{ color: "oklch(0.55 0.1 15)" }}
            >
              — With all my love ♥
            </footer>
          </blockquote>
        </div>

        {/* Three polaroid-style cards */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 items-center">
          {/* Left polaroid */}
          <div
            className="animate-float-gentle rounded-2xl p-5 shadow-love"
            style={{
              background: "oklch(1 0 0)",
              transform: "rotate(-3deg)",
              animationDelay: "0.2s",
            }}
          >
            <div
              className="w-full h-36 rounded-xl mb-4 flex items-center justify-center text-5xl"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.93 0.07 350), oklch(0.92 0.08 290))",
              }}
            >
              🌸
            </div>
            <p
              className="text-center font-semibold text-sm"
              style={{ color: "oklch(0.5 0.07 20)" }}
            >
              Every moment with you
            </p>
          </div>

          {/* Center quote block */}
          <div className="text-center py-6 px-4">
            <div
              className="font-script text-6xl mb-4"
              style={{ color: "oklch(0.72 0.18 0 / 0.5)" }}
            >
              ♥
            </div>
            <p
              className="font-bold text-lg leading-relaxed"
              style={{ color: "oklch(0.42 0.14 15)" }}
            >
              You are my today and all of my tomorrows
            </p>
            <div
              className="mt-4 w-12 h-0.5 mx-auto rounded-full"
              style={{ background: "oklch(0.72 0.18 0 / 0.4)" }}
            />
          </div>

          {/* Right polaroid */}
          <div
            className="animate-float-gentle rounded-2xl p-5 shadow-love"
            style={{
              background: "oklch(1 0 0)",
              transform: "rotate(3deg)",
              animationDelay: "1.1s",
            }}
          >
            <div
              className="w-full h-36 rounded-xl mb-4 flex items-center justify-center text-5xl"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.92 0.08 290), oklch(0.94 0.07 220))",
              }}
            >
              💫
            </div>
            <p
              className="text-center font-semibold text-sm"
              style={{ color: "oklch(0.5 0.07 20)" }}
            >
              Is my favourite memory
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SweetMessage;
