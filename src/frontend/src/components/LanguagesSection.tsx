import { motion } from "motion/react";
import { useState } from "react";

const LANGUAGES = [
  { id: 1, phrase: "I love you", language: "English", romanization: null },
  { id: 2, phrase: "Te amo", language: "Spanish", romanization: null },
  { id: 3, phrase: "Je t'aime", language: "French", romanization: null },
  { id: 4, phrase: "Ti amo", language: "Italian", romanization: null },
  { id: 5, phrase: "Eu te amo", language: "Portuguese", romanization: null },
  { id: 6, phrase: "Ich liebe dich", language: "German", romanization: null },
  { id: 7, phrase: "Ik hou van jou", language: "Dutch", romanization: null },
  { id: 8, phrase: "Jag älskar dig", language: "Swedish", romanization: null },
  {
    id: 9,
    phrase: "Jeg elsker deg",
    language: "Norwegian",
    romanization: null,
  },
  { id: 10, phrase: "Jeg elsker dig", language: "Danish", romanization: null },
  { id: 11, phrase: "Rakastan sinua", language: "Finnish", romanization: null },
  {
    id: 12,
    phrase: "Я тебя люблю",
    language: "Russian",
    romanization: "Ya tebya lyublyu",
  },
  {
    id: 13,
    phrase: "Я тебе кохаю",
    language: "Ukrainian",
    romanization: "Ya tebe kokhayu",
  },
  { id: 14, phrase: "Kocham cię", language: "Polish", romanization: null },
  { id: 15, phrase: "Miluji tě", language: "Czech", romanization: null },
  { id: 16, phrase: "Volim te", language: "Croatian", romanization: null },
  { id: 17, phrase: "Σ'αγαπώ", language: "Greek", romanization: "S'agapo" },
  { id: 18, phrase: "Te iubesc", language: "Romanian", romanization: null },
  { id: 19, phrase: "Szeretlek", language: "Hungarian", romanization: null },
  { id: 20, phrase: "Seni seviyorum", language: "Turkish", romanization: null },
  { id: 21, phrase: "أحبك", language: "Arabic", romanization: "Uhibbuka" },
  {
    id: 22,
    phrase: "אני אוהב אותך",
    language: "Hebrew",
    romanization: "Ani ohev otcha",
  },
  {
    id: 23,
    phrase: "دوستت دارم",
    language: "Persian / Farsi",
    romanization: "Doostat daram",
  },
  {
    id: 24,
    phrase: "मैं तुमसे प्यार करता हूँ",
    language: "Hindi",
    romanization: "Main tumse pyaar karta hoon",
  },
  {
    id: 25,
    phrase: "আমি তোমাকে ভালোবাসি",
    language: "Bengali",
    romanization: "Ami tomake bhalobashi",
  },
  {
    id: 26,
    phrase: "ਮੈਂ ਤੁਹਾਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ",
    language: "Punjabi",
    romanization: "Main tuhaanu pyaar karda haan",
  },
  {
    id: 27,
    phrase: "میں تم سے محبت کرتا ہوں",
    language: "Urdu",
    romanization: "Main tumse mohabbat karta hoon",
  },
  {
    id: 28,
    phrase: "நான் உன்னை காதலிக்கிறேன்",
    language: "Tamil",
    romanization: "Naan unnai kaadhalikkiren",
  },
  {
    id: 29,
    phrase: "నేను నిన్ను ప్రేమిస్తున్నాను",
    language: "Telugu",
    romanization: "Nenu ninnu premistunnanu",
  },
  {
    id: 30,
    phrase: "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ",
    language: "Kannada",
    romanization: "Naanu ninnanu preetisuttene",
  },
  {
    id: 31,
    phrase: "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു",
    language: "Malayalam",
    romanization: "Njaan ninne snehikkunnu",
  },
  {
    id: 32,
    phrase: "මම ඔයාට ආදරෙයි",
    language: "Sinhala",
    romanization: "Mama oyata aadareyi",
  },
  {
    id: 33,
    phrase: "म तिमीलाई माया गर्छु",
    language: "Nepali",
    romanization: "Ma timilaai maayaa garchu",
  },
  {
    id: 34,
    phrase: "愛してる",
    language: "Japanese",
    romanization: "Aishiteru",
  },
  { id: 35, phrase: "사랑해", language: "Korean", romanization: "Saranghae" },
  {
    id: 36,
    phrase: "我爱你",
    language: "Mandarin Chinese",
    romanization: "Wǒ ài nǐ",
  },
  {
    id: 37,
    phrase: "我愛你",
    language: "Cantonese",
    romanization: "Ngo oi nei",
  },
  { id: 38, phrase: "ฉันรักคุณ", language: "Thai", romanization: "Chan rak khun" },
  { id: 39, phrase: "Anh yêu em", language: "Vietnamese", romanization: null },
  {
    id: 40,
    phrase: "Aku cinta kamu",
    language: "Indonesian",
    romanization: null,
  },
  { id: 41, phrase: "Aku cinta kamu", language: "Malay", romanization: null },
  { id: 42, phrase: "Mahal kita", language: "Tagalog", romanization: null },
  { id: 43, phrase: "Nakupenda", language: "Swahili", romanization: null },
  {
    id: 44,
    phrase: "እወድሃለሁ",
    language: "Amharic",
    romanization: "Iwedihalehu",
  },
  { id: 45, phrase: "Ina sonki", language: "Hausa", romanization: null },
  { id: 46, phrase: "Mo nifẹ rẹ", language: "Yoruba", romanization: null },
  { id: 47, phrase: "Ngiyakuthanda", language: "Zulu", romanization: null },
  {
    id: 48,
    phrase: "Ek is lief vir jou",
    language: "Afrikaans",
    romanization: null,
  },
  { id: 49, phrase: "T'estimo", language: "Catalan", romanization: null },
  { id: 50, phrase: "Maite zaitut", language: "Basque", romanization: null },
];

const CARD_VARIANTS = [
  "lang-card-dark",
  "lang-card-lavender",
  "lang-card-blush",
  "lang-card-plum",
  "lang-card-periwinkle",
];

export default function LanguagesSection() {
  const [flipped, setFlipped] = useState<Set<number>>(new Set());

  const toggleFlip = (id: number) => {
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <section
      id="languages"
      className="py-20 px-4"
      style={{ background: "oklch(97.5% 0.003 270)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p
            className="text-sm font-medium tracking-[0.3em] uppercase mb-3"
            style={{
              color: "oklch(65% 0.12 15)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            A declaration in every tongue
          </p>
          <h2
            className="font-serif font-bold mb-4"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              color: "oklch(20% 0.08 240)",
              lineHeight: 1.2,
            }}
          >
            I Love You, Merin
          </h2>
          <p
            className="text-base max-w-xl mx-auto"
            style={{
              color: "oklch(45% 0.04 270)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            In 50 languages, one truth: you are everything.
          </p>
          <div
            className="mt-6 mx-auto h-px w-32"
            style={{
              background:
                "linear-gradient(90deg, transparent, oklch(65% 0.12 15), transparent)",
            }}
          />
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {LANGUAGES.map((lang, idx) => {
            const variantClass = CARD_VARIANTS[idx % CARD_VARIANTS.length];
            const isDark =
              variantClass === "lang-card-dark" ||
              variantClass === "lang-card-plum";

            return (
              <motion.div
                key={lang.id}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (idx % 10) * 0.04 }}
                className={`card-lift rounded-2xl p-5 cursor-pointer select-none relative overflow-hidden shadow-card ${variantClass}`}
                style={{ minHeight: "130px" }}
                onClick={() => toggleFlip(lang.id)}
                data-ocid={`languages.item.${lang.id}`}
              >
                {/* Background heart decoration */}
                <span
                  className="absolute -right-2 -top-2 text-5xl select-none pointer-events-none"
                  style={{ opacity: 0.08 }}
                >
                  ♥
                </span>

                <div className="relative z-10">
                  <p
                    className="font-serif font-semibold leading-tight mb-2"
                    style={{
                      fontSize: lang.phrase.length > 20 ? "0.95rem" : "1.1rem",
                      color: isDark ? "white" : "oklch(20% 0.08 240)",
                    }}
                  >
                    {lang.phrase}
                  </p>

                  {lang.romanization && (
                    <p
                      className="text-xs italic mb-1"
                      style={{
                        color: isDark
                          ? "oklch(80% 0.04 270)"
                          : "oklch(40% 0.06 270)",
                        fontFamily: "'DM Sans', sans-serif",
                      }}
                    >
                      {lang.romanization}
                    </p>
                  )}

                  <p
                    className="text-xs font-medium tracking-wide uppercase mt-auto"
                    style={{
                      color: isDark ? "oklch(70% 0.1 15)" : "oklch(50% 0.1 15)",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    {lang.language}
                  </p>
                </div>

                {/* Hover heart */}
                <span
                  className="absolute bottom-3 right-3 text-sm transition-all"
                  style={{
                    color: isDark ? "oklch(72% 0.14 15)" : "oklch(62% 0.12 15)",
                    opacity: flipped.has(lang.id) ? 1 : 0.4,
                    transform: flipped.has(lang.id) ? "scale(1.3)" : "scale(1)",
                  }}
                >
                  ♥
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Counter */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p
            className="text-sm"
            style={{
              color: "oklch(55% 0.05 270)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            50 languages · one heart · infinite love
          </p>
        </motion.div>
      </div>
    </section>
  );
}
