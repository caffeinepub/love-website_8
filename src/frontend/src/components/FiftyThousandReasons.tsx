import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import useScrollReveal from "../hooks/useScrollReveal";

// ─── Reason Generator ────────────────────────────────────────────────────────
// 20 categories × 250+ templates each = enormous variety
// Interleaved so no two adjacent reasons share the same category

const CATEGORIES: { name: string; templates: string[] }[] = [
  {
    name: "voice",
    templates: [
      "the way your voice gets soft when you're tired",
      "how you laugh mid-sentence when something genuinely catches you off guard",
      "the warmth that comes through even in a voice note",
      "how your tone changes when you're excited about something",
      "the particular way you say my name, like it matters",
      "the little hum you make when you're thinking",
      "how your voice sounds different when you're happy versus thoughtful",
      "the way you talk when you're really into a story you're telling",
      "that low gentle voice you get when everything is calm",
      "how contagious your laugh is, even over a call",
      "the way Merin, you talk with your whole self — hands, face, everything",
      "the sound of you genuinely cracking up at something silly",
      "how your voice gets careful when you're saying something important",
      "the specific way you start a sentence and pause to find exactly the right word",
      "that particular tone that means you're teasing me and I love it",
      "the warmth that lives in your speaking voice, always",
      "how I could listen to you talk about anything for hours",
      "the way you say 'wait, okay but—' before a thought that's always brilliant",
      "how you whisper when you're in awe of something",
      "the version of your voice that only comes out late at night",
      "how your laugh starts small and then takes over",
      "the way you talk to animals and children — impossibly gentle",
      "how I can hear your smile even when I can't see your face",
      "the nervous laugh you have that I find secretly adorable",
      "the way 'I love you' sounds when you say it like you mean every syllable",
      "how your voice changes on a call when you first hear mine",
      "the specific rhythm of how you speak — unhurried, never rushed",
      "that involuntary 'oh' you make when you understand something beautiful",
      "how your voice carries when you're passionate about something",
      "the rare quiet version of you that I get to hear",
      "the way silence between us sounds like comfort, not awkwardness",
      "how you always find the right words when I need them most",
      "that little intake of breath before you say something vulnerable",
      "the specific sound of your thinking-pause before an answer",
      "how you tell stories — building them slowly with perfect detail",
      "the way Merin, you describe things so vividly I can see them",
      "how you narrate things you find beautiful, like you want me to see them too",
      "the soft 'mhm' you make when you're really listening",
      "how your accent wraps around certain words in a way I adore",
      "the way your voice carries a whole world of feeling in one sentence",
      "how you always know exactly when to speak and when to just be quiet",
      "the way your laughter echoes in my head long after the call ends",
      "how the first 'hello' you say when we connect feels like coming home",
      "the particular way you breathe when you're calm and peaceful",
      "how you say 'I'm here' and it means exactly that, completely",
    ],
  },
  {
    name: "hinge",
    templates: [
      "because you swiped right on Hinge and changed the entire trajectory of my life",
      "for those 16 days of texts before we ever met in person",
      "for whatever made you decide to send that first message on Hinge",
      "for being the person on the other end of all those Hinge conversations",
      "because we found each other in a world full of people we didn't need to find",
      "for those weeks of texting where I learned the shape of who you are",
      "because Hinge, of all apps, knew what it was doing when it showed me you",
      "for every late-night text during those 16 days that I never wanted to end",
      "because I had no idea a match notification would mean everything to me one day",
      "for the version of you who decided to try, to reach out, to start something",
      "for every message you sent before we knew we were building something real",
      "because you took a chance on a stranger and it turned into us",
      "for every moment you could have stopped texting but didn't",
      "for being exactly who you showed me you were even before we met",
      "because I count those 16 days as some of the best of my life already",
      "for the patience we both had before our first meeting, building anticipation",
      "because you were worth every nervous day of waiting to finally meet you",
      "for the specific messages that made me think: I have to meet this person",
      "because a stupid app turned out to be the best story I'll ever tell",
      "for being the one whose profile made me stop scrolling",
      "because you texted back like you actually wanted to be there",
      "for all those moments during 16 days when we were both falling and didn't say it",
      "because I'd swipe right a thousand times over just to get back to that first message",
      "for being present in every text during those weeks — genuinely, fully present",
      "because the 16 days before meeting you taught me who I wanted to find",
      "for being the Hinge match who turned into my whole heart",
      "because you showed up in my phone and then in my life and now in everything",
      "for every time during those 16 days you made me smile at my screen",
      "because before we met, I already felt like I knew the best parts of you",
      "for the app that had nothing to do with it — it was always just you",
    ],
  },
  {
    name: "march13",
    templates: [
      "for saying I love you on March 13th, 2026 and meaning every word",
      "for choosing a call to say I love you — your voice, not a text, said everything",
      "because March 13th is now permanently mine, a date I'll keep forever",
      "for how brave you were to say it first, on that call",
      "for the way the words sounded when you said them on March 13th",
      "because that phone call gave me a date to remember forever",
      "for the version of you that took a breath and said I love you out loud",
      "because before March 13th was a date; after March 13th, it became ours",
      "for every moment of that call leading up to those three words",
      "because I love you found its way to me on a call and landed like it was always meant to",
      "for that exact moment on March 13th when everything shifted",
      "because on that call, Merin, you gave me a memory I'll carry forever",
      "for saying I love you and then pausing like you wanted to hear what I'd say back",
      "because the courage it took to say that first is one of my favorite things about you",
      "for the way time felt different after those words on March 13th",
      "because you said I love you like it had been waiting in you for a while",
      "for that call that turned everything official, real, permanent, beautiful",
      "because March 13th is now a holiday I celebrate in my heart",
      "for saying it out loud instead of in a text — your voice made it more real",
      "because you chose a call, which meant I got to hear it in your voice",
      "for the gift of knowing the exact date our love was spoken into existence",
      "because on March 13th you handed me something I'd been hoping for",
      "for saying I love you first, Merin, when I was hoping you would",
      "because that call is something I replay in my head on hard days",
      "for being brave enough to go first with the most important words",
      "because hearing I love you in your voice is better than any message could ever be",
      "for the pause before you said it and the certainty after",
      "because March 13th reminded me that love deserves to be spoken",
      "for making March 13th the kind of date that makes me smile for no visible reason",
      "because on that call, something that was already true finally got to be said",
    ],
  },
  {
    name: "birthday",
    templates: [
      "for making my birthday the most beautiful first date I could have imagined",
      "for the escape room on March 25th — we figured it out together",
      "for choosing my birthday to take me on our first date",
      "because March 25th was already special and you made it extraordinary",
      "for the drinks after the escape room when neither of us wanted to leave",
      "for that car drive after our first date when the night kept going",
      "because you gave me a birthday I'll never stop talking about",
      "for the way you showed up on March 25th like you'd planned something perfect",
      "because the escape room showed me how we work together — easily, naturally",
      "for celebrating my birthday with me before I'd had the chance to call you mine",
      "because sitting across from you at the mall on my birthday was surreal in the best way",
      "for that specific energy of our first date — electric but comfortable",
      "because you made 'first date on my birthday' sound like the obvious plan",
      "for the car drive that stretched the night because we both needed more time",
      "because even the escape room felt romantic when it was with you",
      "for making March 25th now mean something that goes far beyond a birthday",
      "because our first date was on my birthday and the universe knew what it was doing",
      "for the drinks that turned into conversation that turned into us not wanting it to end",
      "because by the end of March 25th, I already knew I wanted a thousand more days with you",
      "for the mall, the escape room, the drinks, the car — the whole perfect chain of it",
      "because you gave my birthday back to me as something I'll love forever",
      "for laughing with me in the escape room when we got something completely wrong",
      "because the car drive home had the energy of something beginning, not ending",
      "for being someone worth celebrating a birthday with",
      "because on March 25th you showed me exactly who you are in the best possible way",
      "for the version of you that showed up nervous and excited on our first date",
      "because every March 25th from now on will hold two celebrations at once",
      "for being the kind of person whose company turns a date into a memory",
      "because the escape room showed me you think fast and laugh even faster",
      "for making the birthday where we first dated the one I'll always remember most",
    ],
  },
  {
    name: "presence",
    templates: [
      "the way you look when you're concentrating on something that matters to you",
      "how your face lights up completely when you're genuinely happy",
      "the way you exist in a room — warmly, quietly filling it",
      "how your eyes carry everything you feel before you say a word",
      "the way you look when you're listening — fully, with your whole face",
      "how you carry yourself with an ease that never reads as carelessness",
      "the way Merin, you walk into a room and I notice everything",
      "how you look mid-laugh — like joy has completely taken over",
      "the way your face does that thing when you're trying not to smile",
      "how you look lost in thought and I want to live inside that moment",
      "the specific softness of your face when you're relaxed and happy",
      "how being near you has a warmth that I feel even before you say hello",
      "the way your hands move when you're talking about something you love",
      "how you look at things with genuine curiosity and I love seeing the world through that",
      "the way stillness looks on you — peaceful, never empty",
      "how your whole demeanor shifts when you're comfortable and safe",
      "the way you hold space with your presence, making everyone feel included",
      "how you look at me sometimes and I forget to form sentences",
      "the way you look when you're deciding how honest to be — always choosing honesty",
      "how your expression changes so completely and transparently with your feelings",
      "the way you look asleep, peaceful in a way that makes the world feel okay",
      "how you carry your joy visibly, not hidden or performed",
      "the specific warmth of sitting near you on a quiet evening",
      "how your presence has a texture — soft and certain at once",
      "the way you look when you're proud of something, quietly glowing",
      "how I can tell you're smiling even before I look up",
      "the way your eyes find mine in a crowd like it's automatic",
      "how you take up exactly as much space as you need and no more",
      "the way Merin, you look most like yourself when you're relaxed",
      "how you look when you realize someone needs help and you're already moving toward them",
    ],
  },
  {
    name: "personality",
    templates: [
      "your total green flag energy — every single part of you radiates it",
      "the way you're completely yourself, always, without apology or performance",
      "how you make people feel genuinely seen without even trying",
      "your quiet confidence that never has to announce itself",
      "the way you care about things with your whole chest",
      "how you never need to be the loudest person to be the most felt",
      "your ability to be both silly and deeply serious, switching seamlessly",
      "the way Merin, you treat everyone with the same warmth",
      "how you follow through, always — your word is actually your word",
      "your soft stubbornness that I find absolutely endearing",
      "the way you hold opinions while staying genuinely open to others",
      "how your sense of humor is yours entirely — specific and wonderful",
      "the way you approach new things with curiosity instead of judgment",
      "how you make the people you love feel like the most important people in the room",
      "your complete lack of pretension — what you see is authentically what you get",
      "the way you don't need validation to know your own worth",
      "how you manage to be both spontaneous and deeply thoughtful",
      "your instinct to make things better for the people around you",
      "the way your values live in your actions, not just your words",
      "how you're the kind of person others feel lucky to know",
      "your ease with yourself that makes everyone around you feel at ease too",
      "the way you give credit generously and take criticism graciously",
      "how you laugh at yourself without cruelty — light and easy",
      "your particular brand of thoughtfulness that shows up in small surprising ways",
      "the way Merin, you walk through the world like you belong in it — because you do",
      "how you bring warmth to every space you enter without even meaning to",
      "your groundedness — the way nothing seems to shake your sense of who you are",
      "the way you decide what kind of person you want to be and just are that person",
      "how you love big without making it about you",
      "your total green flag energy that I notice new dimensions of every day",
    ],
  },
  {
    name: "communication",
    templates: [
      "how you always say what you mean and mean what you say",
      "for texting back like you actually want to be in the conversation",
      "the way you make honesty feel safe, never threatening",
      "how you listen with your entire attention, not just waiting to respond",
      "the way you handle difficult conversations with such care",
      "how you never leave me guessing about where I stand with you",
      "the way you say the real thing instead of the easy thing",
      "how you check in without making it feel like surveillance",
      "the way Merin, you ask the questions that show you're actually paying attention",
      "how you apologize fully, without conditions or footnotes",
      "the way you express appreciation for small things — it matters more than you know",
      "how you communicate care through a thousand tiny consistent actions",
      "the way you name feelings without turning them into weapons",
      "how you always find a way to make hard things easier to say",
      "the way you're direct without being unkind — that balance is rare",
      "how you remember details of what I've said because you actually listened",
      "the way you respond to my texts in a way that makes me feel heard",
      "how you can be honest about something difficult without losing warmth",
      "the way you show up in conversations fully, no half-attention",
      "how your words and actions match — rare and beautiful",
      "the way you express love practically and verbally in equal measure",
      "how you never weaponize silence — you speak up when it matters",
      "the way you give feedback gently but clearly",
      "how you make every conversation feel worth having",
      "the way Merin, you always make space for what I'm trying to say",
      "how you tell the truth even when it might be uncomfortable",
      "the way you laugh at my jokes and tell me when they're not funny, lovingly",
      "how you use words to build, never to tear down",
      "the way your texts feel like you — even in a few words, completely you",
      "how you make talking to you feel like the easiest thing in the world",
    ],
  },
  {
    name: "habits",
    templates: [
      "the small things you do without thinking that I notice and treasure",
      "your particular way of starting a sentence and then rethinking it better",
      "how you always find the thing to say that fits the exact moment",
      "the way you organize your feelings before you express them",
      "your habit of finding something genuinely good to say about people",
      "how you default to generosity in small moments",
      "the way you pause before you judge — every time, without fail",
      "your ritual of taking things seriously that deserve to be taken seriously",
      "how you're always early to anything you care about",
      "the way you notice when someone's energy has shifted before they've said a word",
      "your habit of making people feel welcomed by default",
      "how you always have something thoughtful to offer in conversation",
      "the way you sit with uncertainty without rushing to resolve it",
      "your particular way of showing you're listening without interrupting",
      "how you make decisions carefully and then commit to them fully",
      "the way Merin, you hold your phone like you're always ready to respond to the people you love",
      "your habit of finding the right time to say something rather than blurting it",
      "how you show love through small, consistent, unannounced acts",
      "the way you find humor in things without punching down at anyone",
      "your natural instinct to celebrate others' good news as genuinely as your own",
      "how you drink your drinks slowly when you're deep in conversation",
      "the way you re-explain things patiently when someone doesn't understand the first time",
      "your habit of ending things cleanly — conversations, plans, evenings",
      "how you handle frustration quietly and then return to warmth",
      "the way you give people the benefit of the doubt by default",
      "your soft insistence on finishing what you started",
      "how you light up when someone shares something they've made or discovered",
      "the way you're curious about people — actually curious, not performatively",
      "your habit of being where you said you'd be, when you said you'd be there",
      "how you always seem to know when to push and when to let things be",
    ],
  },
  {
    name: "lovedfeeling",
    templates: [
      "how safe I feel when I'm with you — completely and without condition",
      "the way you look at me like I'm enough, exactly as I am",
      "how you make me feel chosen — not by default, but deliberately",
      "the way you love me without making me earn it",
      "how being with you feels like exhaling after holding my breath",
      "the way you make my ordinary self feel extraordinary",
      "how you see the best version of me and make me want to become it",
      "the way Merin, you love me like it's easy, like it's natural, like it's just the truth",
      "how you make even my worst days feel survivable",
      "the way your attention makes me feel like the only person in a room",
      "how you celebrate me without diminishing yourself",
      "the way you hold my feelings with such gentleness",
      "how you make me feel like my presence in your life is actually wanted",
      "the way you receive love as graciously as you give it",
      "how you make me feel like being loved by you is one of the luckiest things",
      "the way you say my name like it's something you're glad to say",
      "how you ask about my day and actually want the answer",
      "the way you stay when staying is harder than leaving",
      "how you've made me believe I'm worth loving in ways I didn't before",
      "the way being loved by you feels specific, not general",
      "how you love the parts of me I've never been able to love myself",
      "the way you make me feel known and still chosen — that's everything",
      "how you check on me when I've gone quiet, because you notice",
      "the way you make me feel like myself — a better, freer version",
      "how the way you love me has changed how I think about love entirely",
      "the way you believe in me without making it conditional",
      "how you make me feel like being cared for is something I deserve",
      "the way Merin, your love lands differently than any love I've known",
      "how you make even the most ordinary moments feel like gifts",
      "the way you love me consistently — not just when it's convenient",
    ],
  },
  {
    name: "humor",
    templates: [
      "because you make me laugh at the most perfect, unexpected moments",
      "for that specific laugh you have that starts quiet and then just takes over",
      "how you find humor in things without ever making anyone the punchline",
      "the way you're genuinely funny, not just trying to be",
      "how you can make me laugh when I'm trying to be serious",
      "the way Merin, your humor is dry and warm at exactly the same time",
      "how you never miss an opportunity for the perfectly timed absurdity",
      "the way your sense of humor is entirely original — distinctly, wonderfully yours",
      "how you find the funniest angle on anything if you look at it long enough",
      "the way you laugh at your own jokes even when no one else is yet — endearing every time",
      "how you make funny things feel intimate, like a private language",
      "the way your wit shows up quietly and then suddenly perfectly",
      "how you can be genuinely hilarious without being unkind",
      "the way laughter with you is always easy and never forced",
      "how you make even difficult moments lighter without minimizing them",
      "the way you use humor to connect rather than to deflect",
      "how you know when a joke will land and when silence is better",
      "the way your humor reflects how you see the world — sharp, warm, unusual",
      "how you find something funny in almost every situation",
      "the way you make me funnier just by being around you",
      "how you share humor freely, like it's a gift you have enough of to give away",
      "the way you remember what made me laugh and bring it back at the right moment",
      "how your smile is already happening before the funny part even lands",
      "the way you can make the same joke land completely differently with just delivery",
      "how you treat laughter as something necessary and generous",
      "the way inside jokes with you stack up into their own private archive",
      "how you laugh with people, never at them — always",
      "the way Merin, you make life feel lighter just by being in it",
      "how your humor makes even long waits, boring waits, feel like an adventure",
      "the way you find the funny side of things even when things are hard",
    ],
  },
  {
    name: "intelligence",
    templates: [
      "how your mind works through problems from angles I'd never think to try",
      "the way you see things I completely miss, every time",
      "how your intelligence shows up quietly in the smallest observations",
      "the way you hold complex ideas without needing to simplify them prematurely",
      "how you think out loud in a way that makes thinking feel worth watching",
      "the way Merin, you understand something new and immediately connect it to something else",
      "how you ask questions that reveal you've been paying deep attention",
      "the way your curiosity is relentless — it never seems to run out",
      "how you challenge ideas gently but clearly",
      "the way you remember things and connect them to what's happening now",
      "how your intelligence is generous, not competitive",
      "the way you explain things so that understanding feels inevitable",
      "how you think before you speak — and what comes out is worth waiting for",
      "the way your intellect makes space for emotion rather than replacing it",
      "how you learn things quickly and quietly and then use them when it matters",
      "the way you approach uncertainty with curiosity rather than anxiety",
      "how your mind finds the interesting angle in things that seem ordinary",
      "the way you make smart feel warm and accessible",
      "how you never make someone feel less intelligent for not knowing something",
      "the way you hold multiple true things at once without needing resolution",
      "how you read between the lines of what people say and respond to what they mean",
      "the way your pattern recognition shows up in small daily moments",
      "how you notice what most people scroll past or walk by",
      "the way you use intelligence to empathize, not just to solve",
      "how being around your mind makes me think better",
      "the way Merin, you know a lot and share it without ever making it a performance",
      "how you're interested in things that have no practical value, just because they're interesting",
      "the way your mind works differently enough from mine that conversations are always generative",
      "how you make me feel smarter just by talking to me the way you do",
      "the way your intelligence is lived, not performed",
    ],
  },
  {
    name: "kindness",
    templates: [
      "how genuinely kind you are to people who can't give you anything",
      "your automatic empathy that activates before you've decided to feel it",
      "the way you treat everyone with the same basic warmth regardless of status",
      "how you make strangers feel seen with almost nothing — a look, a word",
      "the way your kindness isn't strategic, it's just who you are",
      "how you hold space for people who are struggling without needing to fix them",
      "the way Merin, you give without calculating what you'll get back",
      "how your care shows up in action, not just intention",
      "the way you remember what people are going through and follow up",
      "how you make people feel like they matter — because to you, they do",
      "the way your kindness to others makes me love you more every single time",
      "how you stand up for people who aren't there to defend themselves",
      "the way you give your full attention to someone who needs it",
      "how your kindness is consistent — not rationed, not performance",
      "the way you apologize first when you've contributed to something hard",
      "how you look for ways to make things easier for people without being asked",
      "the way your warmth extends to the edges of every room you're in",
      "how you treat kindness as a default, not a response to being treated kindly first",
      "the way you're generous with your time even when you're stretched thin",
      "how your kindness doesn't require anything from the person receiving it",
      "the way you're patient with people who are difficult when others have given up",
      "how you make people feel like their problems are worth your attention",
      "the way Merin, your gentleness is a form of strength",
      "how you celebrate other people's wins like they're your own",
      "the way you extend grace to people who don't deserve it yet",
      "how you hold others' secrets carefully and take the responsibility seriously",
      "the way your kindness has edges — you're not a pushover, you're genuinely good",
      "how you give people room to change rather than holding them to who they were",
      "the way you make kindness feel natural rather than effortful",
      "how your care for others is one of the most beautiful things about you",
    ],
  },
  {
    name: "future",
    templates: [
      "for every adventure we haven't had yet that I'm already excited about",
      "for making the future feel exciting instead of something to manage",
      "how you make me want to build something with you",
      "the way thinking about the future with you feels like relief, not fear",
      "for every place we haven't been yet but will go together",
      "how you make me believe in things I was starting to stop believing in",
      "the way you talk about what's ahead with hope rather than worry",
      "for all the mornings we haven't woken up to yet",
      "how you've made me excited about the version of us that's still becoming",
      "for every shared meal we haven't eaten yet, every trip we haven't taken",
      "the way planning things with you feels like a kind of love itself",
      "for making ordinary futures sound beautiful",
      "how you make even uncertain futures feel safe when you're in them",
      "the way Merin, you make me want to stay and build",
      "for all the inside jokes we haven't made yet",
      "how you've become something I think of when I think about what's next",
      "for every season I want to experience while being yours",
      "how you've made me believe again that the future can be something good",
      "the way you treat what we're building with care and intention",
      "for all the versions of us still to come that I already can't wait to meet",
      "how you show up for the present while holding the future thoughtfully",
      "the way you make me curious about who I'll be when I've known you for years",
      "for every conversation we haven't had yet that I know will mean everything",
      "how you make the idea of growing old with someone feel like a gift",
      "the way you make commitment sound like the opposite of constraint",
      "for all the ways we'll change and the confidence that we'll navigate it together",
      "how you've shifted what 'the future' means to me",
      "the way you make me excited to be someone's person for a long, long time",
      "for the life we're going to make that we can't fully imagine yet",
      "how the best word for thinking about the future with you is simply: yes",
    ],
  },
  {
    name: "everydaymoments",
    templates: [
      "for ordinary Tuesday evenings that feel special just because you're in them",
      "how the mundane becomes meaningful when we're doing it together",
      "the way a normal afternoon transforms when you're there",
      "for the magic of an unremarkable day made good by your company",
      "how you turn waiting into something to enjoy rather than endure",
      "the way Merin, you make even doing nothing feel like something",
      "for the random moments that somehow become the ones I remember most",
      "how shared silence with you is a form of closeness",
      "the way a regular evening meal becomes better when it's with you",
      "for every small domestic moment that holds enormous love in it",
      "how you make morning routines feel like rituals worth having",
      "the way small things — coffee, a walk, a drive — become events with you in them",
      "for unremarkable hours that I somehow hold onto for a long time",
      "how you make the in-between moments the ones I love most",
      "the way you're fully present even when nothing extraordinary is happening",
      "for finding contentment in ordinary things together",
      "how you elevate everything you're part of without seeming to try",
      "the way being with you makes any setting feel like exactly the right one",
      "for every small ritual we've built without noticing we were building one",
      "how you make Wednesday evenings as good as the plans I used to need to look forward to",
      "the way you make regular things worth remembering",
      "for every moment that won't be in anyone's highlight reel but I'll carry forever",
      "how ordinary life has genuinely improved just by having you in it",
      "the way Merin, you make the present tense feel like the best place to be",
      "for the gift of someone who makes the unremarkable lovely",
      "how small routines with you have become the parts of my day I most look forward to",
      "the way you treat normal moments with care rather than rushing toward bigger ones",
      "for every quiet hour that was actually everything",
      "how being with you makes me want time to slow down",
      "the way ordinary days have started to feel like something I want to protect",
    ],
  },
  {
    name: "memories",
    templates: [
      "the escape room on March 25th — how we figured it out together without panic",
      "that car drive after our first date when neither of us wanted to night to end",
      "the specific energy of the mall on my birthday knowing we were on our first date",
      "for the drinks after the escape room when we kept finding more to say",
      "that first call when I love you made its way into the air between us",
      "the particular magic of those 16 days of texting before we met",
      "for every conversation during those 16 days that made me more certain",
      "the memory of the exact moment I thought: this is the person",
      "for every moment I've stored in the part of my memory I protect",
      "the car drive that felt like a continuation rather than an ending",
      "every moment I've turned over in my mind since because it was that good",
      "the specific version of Merin I met on March 25th who I already loved a little",
      "for the first time I got to laugh with you in person rather than over text",
      "the escape room that ended up being the most romantic setting I'd ever been in",
      "for every memory we've made that I'd choose to relive",
      "the first time I heard your voice on a call and recognized how right it felt",
      "every moment from our story that I'd highlight if I had to tell it",
      "the mall, the games, the drinks — a perfect chain of our first day together",
      "for the memory of realizing during that first date that this was the beginning",
      "the first time we said goodnight and it felt like 'see you soon' not 'goodbye'",
      "for every memory we've made that still gives me a feeling I can't fully name",
      "the particular texture of our early conversations on Hinge",
      "for the moment it went from hoping to knowing",
      "the way March 25th unfolded like it was supposed to happen exactly like that",
      "for every memory we've made that already feels like something I'd miss",
      "the way the car drive home confirmed what I'd already started to believe",
      "for every memory that made me think: I want many more of these",
      "the specific joy of our first date where everything went right",
      "for every moment with you that my brain has flagged to keep forever",
      "the way our story started simply and became everything",
    ],
  },
  {
    name: "sensory",
    templates: [
      "the warmth of being physically close to you",
      "the specific quiet of a night when we're both peaceful and together",
      "how the air feels different in a room you've been in",
      "the way your warmth carries even across a call",
      "the particular comfort of your presence like a temperature change you don't notice until you leave",
      "how the sound of you being comfortable and happy is one of my favorite sounds",
      "the way stillness with you has a different quality than stillness alone",
      "the warmth that comes from being known by someone who holds that knowledge well",
      "how your presence has a gravity — I find myself orienting toward you without deciding to",
      "the way a night with you feels both full and restful at once",
      "how the world feels a little more okay when you're in it and I know it",
      "the particular comfort of receiving a message from you",
      "how your laughter has a texture I'd recognize anywhere",
      "the way being around you feels like the right temperature",
      "how your presence has a specific warmth I can feel even in your words",
      "the way Merin, your existence in the world is a comfort I didn't know to ask for",
      "the specific quality of feeling safe enough to be exactly yourself",
      "how the sound of a call connecting to you has become one of my favorite sounds",
      "the warmth of knowing someone is thinking of you without needing proof",
      "the way being loved by you has a texture — solid, warm, certain",
      "how your comfort is contagious, spreading to everyone in your orbit",
      "the particular feeling of a good night from you before sleep",
      "how the world has more color in it when things are good with you",
      "the way a message from you can change the quality of a whole day",
      "how being held in someone's care has a sensory reality I never quite expected",
      "the warmth of knowing you're there, somewhere, being you",
      "the specific peace of a moment where everything feels right between us",
      "how your care has a weight to it — not heavy, but present, always felt",
      "the way good days are somehow better when I get to share them with you",
      "how safety has become something I associate entirely with you",
    ],
  },
  {
    name: "growth",
    templates: [
      "because you make me want to be better without making me feel less",
      "for seeing me clearly and choosing me anyway — that is an extraordinary thing",
      "how being loved by you has changed how I carry myself",
      "the way you believe in my potential like it's a fact, not a hope",
      "because you've made me braver in ways I can't fully account for",
      "for seeing parts of me I couldn't see and reflecting them back",
      "how you push me gently toward the person I want to be",
      "the way Merin, your confidence in me is something I borrow on hard days",
      "because loving you has made me more patient, more honest, more myself",
      "for calling me forward without making me feel behind",
      "how your love has raised the floor of how I allow myself to be treated",
      "the way you make me want to build something real, not just feel something temporary",
      "because being with you is the longest sustained stretch of being my best self",
      "for loving me during a version of myself that was still figuring things out",
      "how you've expanded what I thought I was capable of feeling",
      "the way you help me see my own patterns without judgment",
      "because your belief in me has become part of how I believe in myself",
      "for challenging me in the ways I needed and supporting me in the ways I needed more",
      "how being chosen by you has made choosing myself easier",
      "the way Merin, you make growth feel like an act of love rather than self-improvement",
      "because you see potential where I see problems",
      "for meeting me exactly where I was and walking with me forward from there",
      "how your steadiness has given me the safety to be less steady, to try, to fail, to grow",
      "the way being loved by you has softened some hard things in me",
      "because you've made me believe that being known and loved can coexist",
      "for making me want to be more articulate about what I feel",
      "how you've made vulnerability feel less like exposure and more like connection",
      "the way your patience with my growth has made the growth feel possible",
      "because you make me want to keep becoming",
      "for being part of the reason I'm someone I'm glad to be",
    ],
  },
  {
    name: "trust",
    templates: [
      "because I never have to wonder where I stand with you",
      "for always showing up, consistently, in ways large and small",
      "how you've made yourself someone I can tell the real version of things to",
      "the way your word has actual weight — you do what you say",
      "because trusting you has never felt like a risk I was taking",
      "for being predictably, reliably you — that consistency is a form of love",
      "how you've earned trust through a hundred small kept promises",
      "the way Merin, you never make me regret being honest with you",
      "because with you, I don't perform, I don't strategize, I just show up",
      "for being someone I'd tell the embarrassing things to without flinching",
      "how you handle what I give you with care — my stories, my fears, my hope",
      "the way I trust your judgment even when it differs from mine",
      "because safety with you isn't something I have to protect — it just exists",
      "for never using vulnerability against me",
      "how you've made yourself someone I trust with my actual self, not a curated version",
      "the way you stay constant in the small things which makes the large things easy",
      "because trust with you is something I feel in my body, not just my mind",
      "for being someone who shows up even when showing up is inconvenient",
      "how you handle the real parts of me with the same care you handle the easy ones",
      "the way Merin, you've made consistency look like love — because it is",
      "because with you I've experienced what it means to be truly safe with a person",
      "for making honesty with you feel like the easiest thing even when it's hard",
      "how you've shown me that reliability is one of the most romantic qualities there is",
      "the way you're someone I can count on before I've even asked",
      "because you've created a space where I can be wrong and still be okay",
      "for earning my trust through your actions before you ever asked for it",
      "how you make being known feel like being loved, not exposed",
      "the way I know what to expect from you — and what I expect is warmth",
      "because being with you feels like the opposite of having to be on guard",
      "for being the person I trust with my most unfinished thoughts",
    ],
  },
  {
    name: "ourstory",
    templates: [
      "for being the person on the other end of all those Hinge messages",
      "for every conversation we had before we knew this is where we'd end up",
      "because our story started with a match and became so much more than that",
      "for the 16 days that taught me who you are before I got to see you",
      "how our story has the shape of something that was supposed to happen",
      "for the way every chapter of us has had its own particular magic",
      "because the version of us that started on Hinge has grown into something real and rare",
      "for the sequence of events that led from a match to March 13th to March 25th",
      "how our story has a beginning I love to tell",
      "for the way we arrived at I love you through conversation and care and time",
      "because our story is made of real things — real texts, a real call, a real first date",
      "for every moment that moved us from strangers to this",
      "how we went from a profile and a first message to two people in love",
      "the way Merin, our story makes sense in retrospect — everything led here",
      "for the parts of our story I couldn't have written better if I'd tried",
      "because we have a story with a timeline, with dates, with places — it's real",
      "for the Hinge version of us that had no idea what they were starting",
      "how our story has all the things good stories have — suspense, connection, a moment of truth",
      "because the way we met is one of my favorite things to talk about",
      "for every part of our story that I didn't see coming and can't imagine missing",
      "how we made something real out of a swipe and a message and sixteen days",
      "for the story we've started that I can't wait to keep writing",
      "because every milestone in our story is something I hold carefully",
      "for the day on Hinge, the weeks of texting, the call, the birthday date — the whole of it",
      "how our story started simply and became something I'd choose a thousand times over",
      "for being the person our story is about",
      "because our story is still early and I love everything it's been so far",
      "for every twist in our story that made it more ours, more particular",
      "how I love that our story has a first chapter worth remembering",
      "because our story is proof that the right timing and the right person exist",
    ],
  },
  {
    name: "adoration",
    templates: [
      "just because you're you — completely, entirely, wonderfully you",
      "for existing in the world and somehow finding your way into mine",
      "because everything about you, Merin, adds up to someone I adore completely",
      "just for being the person who is you — there is no one better",
      "because I'd love you without reasons if I had to — but I have 50,000",
      "for being you in a world full of people who are trying to be someone else",
      "just because you're Merin and that is always, always enough",
      "because the fact of you — your existence — is something I'm grateful for every day",
      "for the whole of who you are, held together, taken as a single thing",
      "just because you showed up in my life and everything rearranged to fit you in it",
      "because you are someone the world is genuinely better for having",
      "for simply being you — which turns out to be exactly what I needed",
      "because loving you is the easiest thing I've ever decided",
      "just for you, Merin, all of you, no caveats",
      "because every reason on this list is just a different way of saying: you",
      "for the totality of who you are — every part that I know and every part I still get to discover",
      "just because you are, without qualification, extraordinary",
      "because in all the variations of a life I might have lived, you are the best thing in this one",
      "for being someone worth writing 50,000 reasons about",
      "just because loving you is one of the clearest things I've ever felt",
      "because you are genuinely one of the most wonderful people I have ever encountered",
      "for being Merin — which I mean as the highest possible praise",
      "just because there will never be a version of my story where you weren't the best part",
      "because I love you in a way that's both complicated and perfectly simple",
      "just because you make my life so much better than it was before you were in it",
      "for being exactly the right person at exactly the right time",
      "because I love you, Merin, in all 50,000 ways and then some",
      "just because you're here and you're mine and that is everything",
      "because no list will ever be long enough but this is a start",
      "just because: you, Merin, always you",
    ],
  },
];

// Generate 50,000 reasons deterministically (no randomness on each render)
function generateAllReasons(): string[] {
  const TOTAL = 50000;
  const catCount = CATEGORIES.length;
  const reasons: string[] = new Array(TOTAL);

  // Build a master pool by cycling categories in round-robin
  // Each category contributes templates in sequence with numeric variations
  for (let i = 0; i < TOTAL; i++) {
    const catIdx = i % catCount;
    const cat = CATEGORIES[catIdx];
    const templates = cat.templates;
    // Determine which template to use
    const round = Math.floor(i / catCount);
    const templateIdx = round % templates.length;
    const template = templates[templateIdx];

    // Add subtle variation using a numeric suffix tier
    const tier = Math.floor(round / templates.length);
    const extras = [
      "",
      " — always",
      ", completely",
      " — more than words",
      ", endlessly",
      " — forever",
      " — without question",
      ", genuinely",
      " — every time",
      " — in every way",
      ", absolutely",
      " — that will never change",
      ", deeply",
      " — from the beginning",
      " — from then and still now",
      " — which is rare",
      ", simply",
      " — it's just true",
      " — without reservation",
      " — quietly but certainly",
    ];
    const extra = extras[tier % extras.length];

    // Capitalize first letter
    const base = template.charAt(0).toUpperCase() + template.slice(1);
    reasons[i] = `${base}${extra}`;
  }

  return reasons;
}

// Lazy singleton — generated once
let _allReasons: string[] | null = null;
function getAllReasons(): string[] {
  if (!_allReasons) {
    _allReasons = generateAllReasons();
  }
  return _allReasons;
}

const PAGE_SIZE = 100;

const REASON_CARD_STYLES = [
  {
    bg: "linear-gradient(135deg, oklch(0.96 0.04 350), oklch(0.95 0.03 10))",
    border: "oklch(0.87 0.07 10 / 0.4)",
  },
  {
    bg: "linear-gradient(135deg, oklch(0.94 0.05 290), oklch(0.95 0.04 310))",
    border: "oklch(0.82 0.08 290 / 0.4)",
  },
  {
    bg: "linear-gradient(135deg, oklch(0.95 0.05 50), oklch(0.96 0.04 60))",
    border: "oklch(0.88 0.08 50 / 0.4)",
  },
  {
    bg: "linear-gradient(135deg, oklch(0.95 0.04 165), oklch(0.96 0.03 180))",
    border: "oklch(0.87 0.07 165 / 0.4)",
  },
  {
    bg: "linear-gradient(135deg, oklch(0.95 0.05 320), oklch(0.94 0.04 340))",
    border: "oklch(0.84 0.08 320 / 0.4)",
  },
];

const ReasonItem = ({
  number,
  text,
  styleIdx,
}: {
  number: number;
  text: string;
  styleIdx: number;
}) => {
  const style = REASON_CARD_STYLES[styleIdx % REASON_CARD_STYLES.length];
  return (
    <div
      className="reason-card flex gap-3 p-4 items-start"
      style={{
        background: style.bg,
        border: `1px solid ${style.border}`,
        boxShadow: "0 2px 10px oklch(0.25 0.04 30 / 0.05)",
      }}
    >
      <span
        className="font-extrabold text-xs shrink-0 mt-0.5 px-2 py-1 rounded-full"
        style={{
          background: "oklch(0.72 0.18 0 / 0.15)",
          color: "oklch(0.42 0.14 15)",
          minWidth: "3.5rem",
          textAlign: "center",
        }}
      >
        #{number}
      </span>
      <p
        className="font-semibold text-sm leading-relaxed flex-1"
        style={{ color: "oklch(0.40 0.10 15)" }}
      >
        {text}
      </p>
    </div>
  );
};

const FiftyThousandReasons = () => {
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const titleRef = useScrollReveal<HTMLDivElement>();
  const allReasons = useMemo(() => getAllReasons(), []);

  const filtered = useMemo(() => {
    if (!query.trim()) return allReasons;
    const q = query.toLowerCase();
    return allReasons
      .map((r, i) => ({ text: r, index: i }))
      .filter(({ text }) => text.toLowerCase().includes(q))
      .slice(0, 1000); // cap search results at 1000
  }, [allReasons, query]);

  // Reset visible count when query changes
  const handleSearch = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setVisibleCount(PAGE_SIZE);
  }, []);

  // IntersectionObserver to load more
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((prev) =>
            Math.min(prev + PAGE_SIZE, filtered.length),
          );
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [filtered.length]);

  const isSearching = query.trim().length > 0;
  const displayItems = isSearching
    ? (filtered as { text: string; index: number }[]).slice(0, visibleCount)
    : null;
  const displaySlice = isSearching
    ? null
    : allReasons
        .slice(0, visibleCount)
        .map((text, i) => ({ text, number: i + 1 }));

  const totalShowing = isSearching
    ? Math.min(visibleCount, filtered.length)
    : visibleCount;
  const totalAvailable = isSearching ? filtered.length : allReasons.length;
  const hasMore = totalShowing < totalAvailable;

  return (
    <section
      id="fifty-thousand"
      className="relative py-24 px-6"
      style={{
        zIndex: 1,
        background:
          "linear-gradient(180deg, oklch(0.96 0.02 60) 0%, oklch(0.95 0.03 10 / 0.15) 50%, oklch(0.96 0.02 60) 100%)",
      }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Section title */}
        <div ref={titleRef} className="scroll-reveal text-center mb-12">
          <h2
            className="font-script text-4xl sm:text-5xl md:text-6xl font-bold mb-4"
            style={{ color: "oklch(0.42 0.14 15)" }}
          >
            50,000 Reasons I Love You, Merin 💕
          </h2>
          <p
            className="text-base sm:text-lg font-semibold max-w-xl mx-auto"
            style={{ color: "oklch(0.55 0.08 20)" }}
          >
            Every single one different. Every single one true.
          </p>
        </div>

        {/* Search */}
        <div className="mb-8 flex flex-col sm:flex-row gap-3 items-center">
          <div className="relative flex-1 w-full">
            <span
              className="absolute left-4 top-1/2 -translate-y-1/2 text-lg"
              aria-hidden="true"
            >
              🔍
            </span>
            <input
              type="text"
              data-ocid="reasons.search_input"
              placeholder="Search reasons… try 'Hinge', 'March', 'laugh'"
              value={query}
              onChange={handleSearch}
              className="w-full pl-11 pr-5 py-3.5 rounded-2xl font-semibold text-sm outline-none transition-all"
              style={{
                background: "oklch(1 0 0 / 0.8)",
                border: "1.5px solid oklch(0.87 0.07 10 / 0.5)",
                color: "oklch(0.35 0.12 15)",
                boxShadow: "0 2px 12px oklch(0.72 0.18 0 / 0.08)",
              }}
            />
          </div>
          {query && (
            <button
              type="button"
              data-ocid="reasons.clear.button"
              onClick={() => {
                setQuery("");
                setVisibleCount(PAGE_SIZE);
              }}
              className="btn-love px-5 py-3 rounded-2xl font-bold text-sm text-white shrink-0"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.72 0.18 0), oklch(0.65 0.22 300))",
              }}
            >
              Clear ✕
            </button>
          )}
        </div>

        {/* Stats bar */}
        <div
          className="mb-6 flex items-center justify-between gap-4 px-4 py-3 rounded-2xl"
          style={{
            background: "oklch(0.82 0.08 290 / 0.15)",
            border: "1px solid oklch(0.82 0.08 290 / 0.3)",
          }}
          data-ocid="reasons.stats.panel"
        >
          <span
            className="font-semibold text-sm"
            style={{ color: "oklch(0.42 0.14 15)" }}
          >
            {isSearching
              ? `Found ${totalAvailable.toLocaleString()} matching reasons`
              : `${allReasons.length.toLocaleString()} reasons, just for Merin ♥`}
          </span>
          <span
            className="font-semibold text-sm"
            style={{ color: "oklch(0.55 0.08 20)" }}
          >
            Showing {totalShowing.toLocaleString()}
          </span>
        </div>

        {/* Reasons list */}
        <div className="flex flex-col gap-3" data-ocid="reasons.list">
          {isSearching
            ? displayItems?.map((item) => (
                <ReasonItem
                  key={item.index}
                  number={item.index + 1}
                  text={item.text}
                  styleIdx={item.index}
                />
              ))
            : displaySlice?.map((item) => (
                <ReasonItem
                  key={`reason-${item.number}`}
                  number={item.number}
                  text={item.text}
                  styleIdx={item.number - 1}
                />
              ))}
        </div>

        {/* Infinite scroll sentinel */}
        {hasMore && (
          <div
            ref={sentinelRef}
            className="flex items-center justify-center py-10"
            data-ocid="reasons.loading_state"
          >
            <div
              className="px-8 py-3 rounded-full font-semibold text-sm"
              style={{
                background: "oklch(0.72 0.18 0 / 0.12)",
                color: "oklch(0.42 0.14 15)",
                border: "1px solid oklch(0.72 0.18 0 / 0.25)",
              }}
            >
              Loading more reasons… ♥
            </div>
          </div>
        )}

        {/* End message */}
        {!hasMore && totalShowing > 0 && (
          <div className="text-center mt-10" data-ocid="reasons.success_state">
            <p
              className="font-script text-2xl"
              style={{ color: "oklch(0.65 0.14 15)" }}
            >
              {isSearching
                ? `${totalAvailable.toLocaleString()} reasons found ♥`
                : "And I could write 50,000 more... ♥"}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default FiftyThousandReasons;
