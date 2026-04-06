// Seeded Linear Congruential Generator for deterministic output
function createLCG(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) & 0xffffffff;
    return Math.abs(state) / 0xffffffff;
  };
}

function pickRng(arr: string[], r: () => number): string {
  return arr[Math.floor(r() * arr.length)];
}

// Template arrays per category
const VOICE_TEMPLATES = [
  "The way you say my name, Sherry, like it's the most beautiful word",
  "Your laugh that I could listen to for the rest of my life",
  "The softness in your voice when you're tired at night",
  "The way you hum when you're thinking of something",
  "Your voice note messages that make my whole day",
  "The way your voice gets quieter when you're being sincere",
  "That little laugh you do before a good joke",
  "Your voice on that call — the one where everything changed",
  "The way you say 'I love you' and mean every syllable",
  "Your voice is home to me",
  "The way you say goodnight like you mean it as a promise",
  "Your excited voice when you talk about things you love",
  "The gentle way you speak when I'm struggling",
  "Your voice at 2am, still warm and close",
  "The way you pronounce my name differently when you're happy vs. serious",
];

const EYES_SMILE_TEMPLATES = [
  "Your eyes that light up when you're genuinely excited",
  "The way your whole face smiles, not just your lips",
  "Those eyes that saw me for exactly who I am",
  "Your smile that makes everything feel okay",
  "The sparkle in your eyes when you talk about your passions",
  "Your laugh lines — the map of all your joy",
  "The way your eyes look when you're really listening",
  "That smile you save for moments you're truly happy",
  "Your eyes that hold so much warmth it's overwhelming",
  "The way you look at me like I'm enough",
  "Your sleepy smile that I want to see every morning",
  "The way your eyes crinkle at the corners when you're laughing",
  "Your smile in photos that I keep going back to",
  "Those eyes that were the first thing I noticed",
];

const HINGE_TEMPLATES = [
  "That you matched with me on Hinge, changing everything",
  "The moment you swiped right and set our story in motion",
  "Your first message — I re-read it so many times",
  "The fact that an algorithm somehow brought us together",
  "How your Hinge profile made me feel like I already knew you",
  "The butterflies of waiting to see if you'd match me back",
  "Your prompt answers that made me think 'this person is different'",
  "The way you wrote about yourself — honest and completely yourself",
  "That Hinge icon I kept checking for your response",
  "How it felt when the match notification appeared",
  "Your first words to me — perfectly imperfect and entirely you",
  "That I almost didn't download Hinge that week",
  "The photos you chose for your profile, every single one",
  "How fast you responded, like you were waiting too",
  "The app that introduced me to the love of my life",
  "Your bio that I must have read thirty times",
];

const TEXTING_TEMPLATES = [
  "Those 16 days of texting that felt like falling",
  "Staying up past midnight just to keep talking to you",
  "The way our conversations never ran dry",
  "Every notification from you made my heart jump",
  "How you texted first in the morning sometimes",
  "The way you opened up, slowly, perfectly",
  "Our jokes that no one else would understand",
  "The voice notes we traded when texting wasn't enough",
  "How I'd reread our conversations when I missed you",
  "The night I realized I was already falling for you",
  "Your typos that I found endearing every single time",
  "How you remembered small things I mentioned in passing",
  "The way time disappeared when we were talking",
  "The anticipation before each new message from you",
  "How you made me feel heard through a screen",
  "Our conversation threads that became my favorite story",
];

const MARCH13_TEMPLATES = [
  "March 13th — the day you said it first",
  "The courage you had to say 'I love you' on that call",
  "How my heart stopped and then started beating differently",
  "The butterfly feeling that hasn't gone away since that call",
  "That you made the first move with your whole heart",
  "The way your voice sounded when you said those three words",
  "How everything became clearer on March 13th",
  "That I knew before you said it — I just needed you to say it",
  "The moment the world split into before and after",
  "How I remember exactly where I was when you said it",
  "The call that changed everything between us",
  "That you said it and meant it completely",
  "How saying it back felt like the easiest and most important thing",
  "March 13, 2026 — tattooed on my heart",
  "The love story officially beginning on that call",
  "That night will be my favorite memory forever",
  "The way the world felt softer after you said it",
  "How I smiled for the rest of the night after your call",
];

const BIRTHDAY_DATE_TEMPLATES = [
  "Making my birthday, March 25th, the best day of my life",
  "Our mall adventure — walking, laughing, being us",
  "The escape room where we figured things out together",
  "Drinks together — our first toast as a couple",
  "The car drive where we just talked and everything was perfect",
  "How you made my birthday about us, together",
  "The way the day felt like a dream I didn't want to leave",
  "That you planned something just for me on March 25th",
  "The escape room laughter I still think about",
  "The drive home when I didn't want the day to end",
  "How comfortable and right everything felt on our first date",
  "The way you held my hand that day",
  "Our first date being my favorite birthday present ever",
  "How you made me feel special without trying so hard",
  "March 25, 2026 — Sherry's birthday and our beginning",
  "The butterflies during the entire mall walk",
];

const PERSONALITY_TEMPLATES = [
  "Your kindness that is completely effortless",
  "The way you approach everything with curiosity",
  "Your emotional intelligence that floors me",
  "How you make everyone around you feel seen",
  "Your resilience — how you keep going",
  "The warmth you carry into every room",
  "How genuine you are — no performance, just you",
  "Your integrity in small moments, not just big ones",
  "The way you grow and evolve so intentionally",
  "Your ability to be fully present with me",
  "How you hold others' pain with such care",
  "The patience you have, especially with me",
  "Your loyalty — quiet and absolute",
  "How you lead with your heart in everything",
  "The way you make hard things feel manageable",
  "Your openness to being known, truly known",
];

const LITTLE_THINGS_TEMPLATES = [
  "The way you make tea or coffee just how I like it",
  "How you remember my little preferences without being asked",
  "The random good morning messages that aren't random at all",
  "Your habit of checking in when you know I'm stressed",
  "The way you share things you find online just for me",
  "How you leave little thoughtful notes in your messages",
  "The way you always make time even when you're busy",
  "Your tiny gestures that say I love you without words",
  "How you celebrate small wins like they're enormous",
  "The way you remember exact things I said weeks ago",
  "Your weird little habits I've completely fallen for",
  "The playlist you made that I listen to on repeat",
  "How you always ask what I need, not just what's wrong",
  "The way you notice when something's off even through a screen",
  "Your kindness to strangers — I see it and I love you more",
];

const FEELINGS_TEMPLATES = [
  "How you make me feel safe in a way I've never felt before",
  "The way you love me makes me want to be better",
  "Feeling completely accepted, exactly as I am",
  "How my anxiety quiets when I'm talking to you",
  "The peace I feel knowing you're in my life",
  "How you make even ordinary days feel worth remembering",
  "The way loving you feels like breathing — necessary and natural",
  "How I feel brave when I'm with you",
  "Being loved by you is the greatest gift",
  "The way you make me feel like I'm enough",
  "How you make me feel understood without having to explain everything",
  "Feeling chosen, every single day",
  "The safety of your love when the world is overwhelming",
  "How being loved by you has healed things I didn't know needed healing",
];

const DREAMS_TEMPLATES = [
  "The future I imagine that always has you in it",
  "Dreams of growing old with you",
  "Building something meaningful together",
  "All the places I want to take you someday",
  "The life I want to create with you, piece by piece",
  "Every plan I make, I picture you beside me",
  "The adventures still ahead of us",
  "How the future looks brighter because you're in it",
  "Planning small things and big things together",
  "The home we'll make wherever we are",
  "All the firsts still ahead of us",
  "The milestones I want to reach with you by my side",
];

const INTELLIGENCE_TEMPLATES = [
  "How your mind works — the way you connect ideas",
  "Your perspective that always challenges me to think deeper",
  "The conversations with you that leave me inspired",
  "How you ask questions before making judgments",
  "Your intellectual curiosity about everything",
  "The way you explain complex things simply and clearly",
  "How you're always learning, always growing",
  "Your thoughtfulness in forming opinions",
  "The depth of your thinking that I never tire of exploring",
  "How you make me want to read, learn, grow more",
];

const HUMOR_TEMPLATES = [
  "Your jokes that are somehow perfectly timed every time",
  "The way you make me laugh so hard it hurts",
  "Your sense of humor that is uniquely, perfectly yours",
  "How you find lightness even in hard moments",
  "The witty replies that catch me off guard",
  "Your ability to make anything funny without being cruel",
  "How laughter is always part of being with you",
  "The inside jokes only we understand",
  "Your humor that makes even hard days bearable",
  "The fact that you find my humor funny too",
];

const KINDNESS_TEMPLATES = [
  "How you treat everyone with genuine care",
  "Your compassion for people who are struggling",
  "The way you show up for the people you love",
  "How you give without expecting anything in return",
  "Your generosity with your time and energy",
  "The way you notice when others need help",
  "How you stand up for what's right quietly and consistently",
  "Your patience with people who are difficult",
  "The way small acts of kindness come naturally to you",
  "How your kindness is consistent, not just performative",
];

const TRUST_TEMPLATES = [
  "How safe I feel being completely honest with you",
  "The way you've never made me feel judged for being vulnerable",
  "Your consistency — doing what you say you'll do",
  "How I know I can tell you anything",
  "The security of knowing you're in my corner",
  "How trust with you was built gently and genuinely",
  "The way you handle my fears with such care",
  "That I don't have to pretend with you",
  "How you've earned my trust completely",
  "The way I believe in us because I believe in you",
];

const CARE_TEMPLATES = [
  "How you show love in a hundred quiet ways",
  "The way your care shows even in small gestures",
  "How you check in on me without me asking",
  "Your way of making me feel prioritized",
  "How you love me actively, not just passively",
  "The thoughtfulness behind everything you do for me",
  "The way you hold space for my feelings",
  "How your affection makes me feel so deeply valued",
  "The way love flows naturally from you",
  "How you make ordinary moments feel cherished",
];

const ADVENTURES_TEMPLATES = [
  "The escape room where we laughed through every puzzle",
  "Our first date that lasted beautifully long",
  "Every moment we've built together since March 25th",
  "The simple magic of walking with you at the mall",
  "The night drive that felt like its own movie",
  "All the little adventures woven into our story",
  "How we make even ordinary outings memorable",
  "The drinks we shared while talking about everything",
  "How being with you turns any plan into a perfect day",
  "Every memory we've made, I hold so carefully",
];

const SUPPORT_TEMPLATES = [
  "How you've been there through everything since we met",
  "The way you encourage me without pushing me",
  "How you believe in me even when I don't",
  "Your emotional support that never feels conditional",
  "The way you help me see myself more clearly",
  "How you make hard conversations feel safe",
  "That you show up, consistently, without being asked",
  "How you hold me together when I'm falling apart",
  "The steadiness you bring when everything else is chaotic",
  "How your support feels like the ground under my feet",
];

const PHYSICAL_TEMPLATES = [
  "Your face — every angle, every expression",
  "The warmth of being near you",
  "Your hands and everything they say without speaking",
  "How tall you are — the way I feel safe beside you",
  "The way your face changes when you're really happy",
  "Your presence — the way a room changes when you walk in",
  "How you look when you're completely at ease",
  "Every little detail of you that I notice and adore",
  "The way you look when you're focused",
  "Your face in morning light — the most beautiful thing",
];

const INTERESTS_TEMPLATES = [
  "The music you love that I now love because of you",
  "Your passion for the things you care about",
  "The interests we share that bring us even closer",
  "How you talk about your favorite things with such joy",
  "The things you've introduced me to that changed my world",
  "Your taste — in music, in life — that I admire",
  "How enthusiastic you are about what you love",
  "The playlists you make that feel like letters to me",
  "Your interests that make you endlessly fascinating",
  "How your passions make you so wonderfully you",
];

const JUST_BECAUSE_TEMPLATES = [
  "Because you exist and that is enough",
  "Because you chose me, and I am still amazed",
  "Because loving you is the best thing I've ever done",
  "Because you are my home, wherever we are",
  "Because every day with you is a gift",
  "Because you make being alive feel like an adventure",
  "Because you are worth every word in every language",
  "Because you are my person, completely",
  "Because you loved me first, and I'll love you longest",
  "Because you are the answer to questions I didn't know I had",
  "Because our story is my favorite story",
  "Because Sherry loves Merin, always",
  "Because you are rare and I know it",
  "Because I can't imagine my life without you in it",
  "Because you are everything I didn't know I was looking for",
  "Because being yours is the greatest honor",
  "Because March 13th made everything make sense",
  "Because you are worth 60,000 reasons and infinitely more",
];

const CATEGORIES = [
  { templates: VOICE_TEMPLATES, count: 500 },
  { templates: EYES_SMILE_TEMPLATES, count: 500 },
  { templates: HINGE_TEMPLATES, count: 2000 },
  { templates: TEXTING_TEMPLATES, count: 2000 },
  { templates: MARCH13_TEMPLATES, count: 3000 },
  { templates: BIRTHDAY_DATE_TEMPLATES, count: 3000 },
  { templates: PERSONALITY_TEMPLATES, count: 5000 },
  { templates: LITTLE_THINGS_TEMPLATES, count: 5000 },
  { templates: FEELINGS_TEMPLATES, count: 5000 },
  { templates: DREAMS_TEMPLATES, count: 3000 },
  { templates: INTELLIGENCE_TEMPLATES, count: 2000 },
  { templates: HUMOR_TEMPLATES, count: 2000 },
  { templates: KINDNESS_TEMPLATES, count: 2000 },
  { templates: TRUST_TEMPLATES, count: 2000 },
  { templates: CARE_TEMPLATES, count: 3000 },
  { templates: ADVENTURES_TEMPLATES, count: 2000 },
  { templates: SUPPORT_TEMPLATES, count: 2000 },
  { templates: PHYSICAL_TEMPLATES, count: 2000 },
  { templates: INTERESTS_TEMPLATES, count: 1500 },
  { templates: JUST_BECAUSE_TEMPLATES, count: 9500 },
];

const ADORNMENTS = [
  "",
  ", Merin",
  " — always",
  ", my love",
  " (and always will be)",
  ", every day",
  " — this is true",
  ", my heart",
  " ♥",
  ", and I mean it",
  ", forever",
  " — today and every day",
  ", for real",
];

let _reasons: string[] | null = null;

export function getReasons(): string[] {
  if (_reasons) return _reasons;

  const r = createLCG(20260313);
  const result: string[] = [];

  for (const cat of CATEGORIES) {
    for (let i = 0; i < cat.count; i++) {
      const base = pickRng(cat.templates, r);
      const adornment = pickRng(ADORNMENTS, r);
      const prefixes = [
        "",
        "I love ",
        "I adore ",
        "I appreciate ",
        "I treasure ",
        "I'm grateful for ",
        "I'm obsessed with ",
        "I cherish ",
      ];
      const prefix =
        r() < 0.35
          ? pickRng(
              prefixes.filter((p) => p !== ""),
              r,
            )
          : "";
      const lowerBase = base.charAt(0).toLowerCase() + base.slice(1);
      const reason = prefix
        ? `${prefix}${lowerBase}${adornment}`
        : `${base}${adornment}`;
      result.push(reason);
    }
  }

  _reasons = result;
  return result;
}
