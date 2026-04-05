import { useEffect, useRef } from "react";
import useScrollReveal from "../hooks/useScrollReveal";

const LANGUAGES = [
  {
    lang: "English",
    phrase: "I love you, Merin",
    romanized: null,
    flag: "🇬🇧",
  },
  {
    lang: "Spanish",
    phrase: "Te amo, Merin",
    romanized: null,
    flag: "🇪🇸",
  },
  {
    lang: "French",
    phrase: "Je t'aime, Merin",
    romanized: null,
    flag: "🇫🇷",
  },
  {
    lang: "Italian",
    phrase: "Ti amo, Merin",
    romanized: null,
    flag: "🇮🇹",
  },
  {
    lang: "Portuguese",
    phrase: "Eu te amo, Merin",
    romanized: null,
    flag: "🇧🇷",
  },
  {
    lang: "German",
    phrase: "Ich liebe dich, Merin",
    romanized: null,
    flag: "🇩🇪",
  },
  {
    lang: "Dutch",
    phrase: "Ik hou van jou, Merin",
    romanized: null,
    flag: "🇳🇱",
  },
  {
    lang: "Russian",
    phrase: "Я люблю тебя, Merin",
    romanized: "Ya lyublyu tebya, Merin",
    flag: "🇷🇺",
  },
  {
    lang: "Japanese",
    phrase: "愛してる、Merin",
    romanized: "Ai shiteru, Merin",
    flag: "🇯🇵",
  },
  {
    lang: "Korean",
    phrase: "사랑해, Merin",
    romanized: "Saranghae, Merin",
    flag: "🇰🇷",
  },
  {
    lang: "Chinese",
    phrase: "我爱你，Merin",
    romanized: "Wǒ ài nǐ, Merin",
    flag: "🇨🇳",
  },
  {
    lang: "Arabic",
    phrase: "أحبك يا مرين",
    romanized: "Uhibbuka ya Merin",
    flag: "🇸🇦",
  },
  {
    lang: "Hindi",
    phrase: "मैं तुमसे प्यार करता हूँ, Merin",
    romanized: "Main tumse pyaar karta hoon, Merin",
    flag: "🇮🇳",
  },
  {
    lang: "Turkish",
    phrase: "Seni seviyorum, Merin",
    romanized: null,
    flag: "🇹🇷",
  },
  {
    lang: "Greek",
    phrase: "Σ'αγαπώ, Merin",
    romanized: "S'agapo, Merin",
    flag: "🇬🇷",
  },
  {
    lang: "Polish",
    phrase: "Kocham cię, Merin",
    romanized: null,
    flag: "🇵🇱",
  },
  {
    lang: "Swedish",
    phrase: "Jag älskar dig, Merin",
    romanized: null,
    flag: "🇸🇪",
  },
  {
    lang: "Norwegian",
    phrase: "Jeg elsker deg, Merin",
    romanized: null,
    flag: "🇳🇴",
  },
  {
    lang: "Danish",
    phrase: "Jeg elsker dig, Merin",
    romanized: null,
    flag: "🇩🇰",
  },
  {
    lang: "Finnish",
    phrase: "Rakastan sinua, Merin",
    romanized: null,
    flag: "🇫🇮",
  },
  {
    lang: "Hebrew",
    phrase: "אני אוהב אותך, Merin",
    romanized: "Ani ohev otcha, Merin",
    flag: "🇮🇱",
  },
  {
    lang: "Swahili",
    phrase: "Nakupenda, Merin",
    romanized: null,
    flag: "🌍",
  },
  {
    lang: "Indonesian",
    phrase: "Aku cinta kamu, Merin",
    romanized: null,
    flag: "🇮🇩",
  },
  {
    lang: "Thai",
    phrase: "ฉันรักคุณ Merin",
    romanized: "Chan rak khun, Merin",
    flag: "🇹🇭",
  },
  {
    lang: "Ukrainian",
    phrase: "Я тебе кохаю, Merin",
    romanized: "Ya tebe kokhayu, Merin",
    flag: "🇺🇦",
  },
];

// Pastel gradient backgrounds cycling through palette
const CARD_GRADIENTS = [
  "linear-gradient(135deg, oklch(0.95 0.05 350), oklch(0.93 0.06 10))",
  "linear-gradient(135deg, oklch(0.93 0.06 290), oklch(0.94 0.05 310))",
  "linear-gradient(135deg, oklch(0.94 0.06 50), oklch(0.95 0.05 60))",
  "linear-gradient(135deg, oklch(0.93 0.05 165), oklch(0.95 0.04 180))",
  "linear-gradient(135deg, oklch(0.94 0.05 320), oklch(0.93 0.06 340))",
];

const CARD_BORDERS = [
  "oklch(0.82 0.1 10 / 0.4)",
  "oklch(0.78 0.12 290 / 0.4)",
  "oklch(0.82 0.1 50 / 0.4)",
  "oklch(0.82 0.08 165 / 0.4)",
  "oklch(0.80 0.1 320 / 0.4)",
];

const LanguageCard = ({
  item,
  index,
}: {
  item: (typeof LANGUAGES)[0];
  index: number;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const gradIdx = index % CARD_GRADIENTS.length;

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add("visible"), index * 40);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={cardRef}
      data-ocid={`languages.item.${index + 1}`}
      className="scroll-reveal reason-card p-5 flex flex-col gap-2 cursor-default"
      style={{
        background: CARD_GRADIENTS[gradIdx],
        border: `1.5px solid ${CARD_BORDERS[gradIdx]}`,
        boxShadow: "0 4px 18px oklch(0.25 0.04 30 / 0.06)",
      }}
    >
      {/* Flag + language name */}
      <div className="flex items-center gap-2">
        <span className="text-xl" role="img" aria-hidden="true">
          {item.flag}
        </span>
        <span
          className="font-extrabold text-sm tracking-wide uppercase"
          style={{ color: "oklch(0.42 0.14 15)" }}
        >
          {item.lang}
        </span>
      </div>

      {/* Native phrase */}
      <p
        className="font-script text-xl sm:text-2xl font-bold leading-snug"
        style={{ color: "oklch(0.35 0.14 15)" }}
      >
        {item.phrase}
      </p>

      {/* Romanization */}
      {item.romanized && (
        <p
          className="text-xs italic font-medium"
          style={{ color: "oklch(0.58 0.08 20)" }}
        >
          {item.romanized}
        </p>
      )}

      {/* Heart accent */}
      <div
        className="mt-1 text-sm"
        style={{ color: "oklch(0.72 0.18 0 / 0.6)" }}
      >
        ♥
      </div>
    </div>
  );
};

const TwentyFiveLanguages = () => {
  const titleRef = useScrollReveal<HTMLDivElement>();

  return (
    <section
      id="languages"
      className="relative py-24 px-6"
      style={{
        zIndex: 1,
        background:
          "linear-gradient(180deg, oklch(0.96 0.02 60) 0%, oklch(0.95 0.04 295 / 0.18) 50%, oklch(0.96 0.02 60) 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section title */}
        <div ref={titleRef} className="scroll-reveal text-center mb-14">
          <h2
            className="font-script text-4xl sm:text-5xl md:text-6xl font-bold mb-4"
            style={{ color: "oklch(0.42 0.14 15)" }}
          >
            I Love You in 25 Languages 🌍💕
          </h2>
          <p
            className="text-base sm:text-lg font-semibold max-w-xl mx-auto"
            style={{ color: "oklch(0.55 0.08 20)" }}
          >
            In every tongue, across every border, one truth remains — I love
            you, Merin
          </p>
        </div>

        {/* Languages grid */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
          data-ocid="languages.list"
        >
          {LANGUAGES.map((item, i) => (
            <LanguageCard key={item.lang} item={item} index={i} />
          ))}
        </div>

        {/* Bottom note */}
        <div className="text-center mt-12">
          <p
            className="font-script text-2xl"
            style={{ color: "oklch(0.65 0.14 15)" }}
          >
            ...and in every language that has ever existed ♥
          </p>
        </div>
      </div>
    </section>
  );
};

export default TwentyFiveLanguages;
