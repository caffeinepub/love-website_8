const milestones = [
  {
    icon: "\u2764\uFE0F",
    date: "The Beginning",
    title: "We Matched on Hinge",
    desc: "Two souls found each other through a little app called Hinge \u2014 and nothing was ever the same again.",
    color: "#F08FB1",
    bg: "#FDE8F0",
  },
  {
    icon: "\uD83D\uDCAC",
    date: "16 Days",
    title: "Days of Texting",
    desc: "16 beautiful days of getting to know each other \u2014 every message a little more special than the last.",
    color: "#CBB3FF",
    bg: "#F0E8FF",
  },
  {
    icon: "\uD83D\uDCDE",
    date: "March 13, 2026",
    title: "First \u2018I Love You\u2019",
    desc: "On a call, Merin said the three words that changed everything. Said on a call \u2014 straight from the heart.",
    color: "#F3C19A",
    bg: "#FFF3E0",
  },
  {
    icon: "\uD83C\uDF82",
    date: "March 25, 2026",
    title: "First Date \u2014 Sherry\u2019s Birthday",
    desc: "The mall, an escape room, drinks, and a car drive. Sherry\u2019s birthday became the best first date ever.",
    color: "#A8D8A8",
    bg: "#E8F5E8",
  },
];

export default function OurStory() {
  return (
    <section
      id="our-story"
      className="py-20 px-6"
      style={{
        background: "linear-gradient(180deg, #F7EFE7 0%, #EDE0F5 100%)",
      }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl mb-4"
            style={{ fontFamily: "'Fredoka One', cursive", color: "#3B1F2A" }}
          >
            \uD83D\uDCD6 Our Story
          </h2>
          <p style={{ color: "#5A4450" }} className="text-lg">
            From a Hinge match to forever \u2014 every chapter of Sherry & Merin
          </p>
        </div>

        <div className="relative">
          <div
            className="hidden md:block absolute top-16 left-0 right-0 h-0.5"
            style={{
              background:
                "linear-gradient(90deg, #F08FB1, #CBB3FF, #F3C19A, #A8D8A8)",
            }}
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {milestones.map((m) => (
              <div
                key={m.date}
                className="flex flex-col items-center text-center"
              >
                <div
                  className="relative z-10 w-14 h-14 rounded-full flex items-center justify-center text-2xl mb-4 font-bold"
                  style={{
                    background: m.bg,
                    border: `3px solid ${m.color}`,
                    boxShadow: "0 0 0 4px white, 0 4px 12px rgba(0,0,0,0.1)",
                  }}
                >
                  {m.icon}
                </div>

                <div
                  className="w-full rounded-2xl p-5"
                  style={{
                    background: m.bg,
                    border: "2px solid #5B3B49",
                    boxShadow: "0 4px 0 #5B3B49",
                  }}
                >
                  <div
                    className="text-xs font-bold mb-1"
                    style={{ color: m.color }}
                  >
                    {m.date}
                  </div>
                  <h3
                    className="text-lg mb-2"
                    style={{
                      fontFamily: "'Fredoka One', cursive",
                      color: "#3B1F2A",
                    }}
                  >
                    {m.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "#5A4450" }}
                  >
                    {m.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
