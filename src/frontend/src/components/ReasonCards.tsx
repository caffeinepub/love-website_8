import useScrollReveal from "../hooks/useScrollReveal";

interface ReasonCard {
  emoji: string;
  title: string;
  description: string;
  bg: string;
  border: string;
}

const CARDS: ReasonCard[] = [
  {
    emoji: "🎶",
    title: "Your Laugh",
    description:
      "The most contagious, joyful sound I've ever heard — it lights up every room",
    bg: "linear-gradient(135deg, oklch(0.93 0.04 350), oklch(0.96 0.03 10))",
    border: "oklch(0.87 0.07 10 / 0.5)",
  },
  {
    emoji: "🌸",
    title: "Your Warmth",
    description:
      "You make every single person around you feel loved, seen, and deeply welcome",
    bg: "linear-gradient(135deg, oklch(0.92 0.05 290), oklch(0.94 0.04 310))",
    border: "oklch(0.82 0.08 290 / 0.5)",
  },
  {
    emoji: "💪",
    title: "Your Resilience",
    description:
      "The quiet strength you carry through everything — it inspires me every day",
    bg: "linear-gradient(135deg, oklch(0.93 0.05 50), oklch(0.95 0.04 60))",
    border: "oklch(0.88 0.08 50 / 0.5)",
  },
  {
    emoji: "🌿",
    title: "Your Gentleness",
    description:
      "The soft, caring way you move through the world, leaving it better behind you",
    bg: "linear-gradient(135deg, oklch(0.93 0.04 350), oklch(0.96 0.03 10))",
    border: "oklch(0.87 0.07 10 / 0.5)",
  },
  {
    emoji: "✨",
    title: "Your Mind",
    description:
      "The beautiful, curious, original way you think about absolutely everything",
    bg: "linear-gradient(135deg, oklch(0.92 0.05 290), oklch(0.94 0.04 310))",
    border: "oklch(0.82 0.08 290 / 0.5)",
  },
  {
    emoji: "💖",
    title: "Your Heart",
    description:
      "The enormous, tender heart you share so freely and so generously with others",
    bg: "linear-gradient(135deg, oklch(0.93 0.05 165), oklch(0.95 0.04 180))",
    border: "oklch(0.87 0.07 165 / 0.5)",
  },
];

const CardItem = ({ card, index }: { card: ReasonCard; index: number }) => {
  const ref = useScrollReveal<HTMLDivElement>(index * 80);

  return (
    <div
      ref={ref}
      data-ocid={`cards.item.${index + 1}`}
      className="scroll-reveal reason-card p-8 flex flex-col items-center text-center gap-4 cursor-default"
      style={{
        background: card.bg,
        border: `1.5px solid ${card.border}`,
        boxShadow: "0 4px 20px oklch(0.25 0.04 30 / 0.06)",
      }}
    >
      <span className="text-5xl" role="img" aria-label={card.title}>
        {card.emoji}
      </span>
      <h3
        className="font-extrabold text-xl"
        style={{ color: "oklch(0.35 0.12 15)" }}
      >
        {card.title}
      </h3>
      <p
        className="font-semibold text-base leading-relaxed"
        style={{ color: "oklch(0.5 0.07 20)" }}
      >
        {card.description}
      </p>
    </div>
  );
};

const ReasonCards = () => {
  const titleRef = useScrollReveal<HTMLDivElement>();

  return (
    <section
      className="relative py-24 px-6"
      style={{
        zIndex: 1,
        background:
          "linear-gradient(180deg, oklch(0.96 0.02 60 / 0) 0%, oklch(0.96 0.04 350 / 0.15) 50%, oklch(0.96 0.02 60 / 0) 100%)",
      }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Section title */}
        <div ref={titleRef} className="scroll-reveal text-center mb-16">
          <h2
            className="font-script text-4xl sm:text-5xl font-bold mb-4"
            style={{ color: "oklch(0.42 0.14 15)" }}
          >
            All the Reasons I Love You
          </h2>
          <p
            className="text-lg font-semibold max-w-md mx-auto"
            style={{ color: "oklch(0.55 0.08 20)" }}
          >
            Just a few of the countless ways you've made my world beautiful
          </p>
        </div>

        {/* Cards grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          data-ocid="cards.list"
        >
          {CARDS.map((card, i) => (
            <CardItem key={card.title} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReasonCards;
