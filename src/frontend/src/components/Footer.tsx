export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="py-12 px-6"
      style={{
        background: "#3B1F2A",
        borderTop: "3px solid #5B3B49",
      }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div
              className="text-3xl mb-1"
              style={{ fontFamily: "'Fredoka One', cursive", color: "#F08FB1" }}
            >
              S\u2665M
            </div>
            <div className="text-sm" style={{ color: "#CBB3FF" }}>
              Made with \u2665 by Sherry, for Merin
            </div>
          </div>

          <div className="text-center">
            <div className="text-2xl mb-2">
              \u2665 \u2665 \u2665 \u2665 \u2665
            </div>
            <div className="text-sm" style={{ color: "#F6D7E3" }}>
              From a Hinge match to forever
            </div>
          </div>

          <div className="flex gap-6 text-sm" style={{ color: "#CBB3FF" }}>
            {["Home", "Our Story", "Battle"].map((link) => (
              <button
                key={link}
                type="button"
                className="hover:opacity-70 transition-opacity"
                onClick={() => {
                  const id =
                    link === "Home"
                      ? "hero"
                      : link === "Our Story"
                        ? "our-story"
                        : "battle";
                  document
                    .getElementById(id)
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {link}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-6 text-center text-xs" style={{ color: "#7B4F6A" }}>
          \u00a9 {year} Sherry & Merin \u00b7 Love&apos;s Quest \u00b7 All
          rights reserved \u2665
        </div>
        <div className="mt-2 text-center text-xs" style={{ color: "#7B4F6A" }}>
          Built with \u2665 using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:opacity-80"
          >
            caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
