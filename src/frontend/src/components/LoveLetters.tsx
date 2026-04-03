import { useEffect, useRef, useState } from "react";
import useScrollReveal from "../hooks/useScrollReveal";

interface Letter {
  number: number;
  subject: string;
  body: string;
}

const LETTERS: Letter[] = [
  {
    number: 1,
    subject: "The Hinge Match That Changed Everything",
    body: "Of all the profiles, all the swipes, all the tiny moments that could have gone differently — yours was the one that landed. I remember seeing you on Hinge and feeling something shift, some quiet certainty that this one was different. I didn't know then that you'd become the person I'd write love letters for. But that little app brought me to you, Merin, and I will be grateful for it every single day.",
  },
  {
    number: 2,
    subject: "The First Text",
    body: "Do you remember the first thing we said to each other? I replayed it more times than I'd ever admit. There's something thrilling about that very first message — the beginning of something you can't yet name, the start of learning someone entirely new. Every conversation we'd ever have was still ahead of us, waiting. That first text to you, Merin, was the first sentence of the best story I've ever been part of.",
  },
  {
    number: 3,
    subject: "Learning You Through a Screen",
    body: "There's an intimacy in texting that surprises you — the way you learn someone through their word choices, through what they notice and share, through the rhythm of how they reply. Learning you through a screen felt like unwrapping something precious, carefully, layer by layer. You showed me who you were through those early messages in a way that made me want to know everything. I was already falling for you, Merin, before we ever heard each other's voices.",
  },
  {
    number: 4,
    subject: "The Way You Texted Back",
    body: "There's a specific kind of joy in seeing a notification from someone you like — that little flutter before you open the message, the way your whole mood lifts. You had a way of texting that felt like you actually wanted to be there, like the conversation mattered to you as much as it mattered to me. I kept my phone close in those early days, hoping you'd write again. Every message from you, Merin, felt like a tiny gift.",
  },
  {
    number: 5,
    subject: "Nervous in the Best Way",
    body: "Those early days of talking to you came with a particular kind of butterflies — the sweet, nervous kind that makes you check your phone too often and reread what you wrote before sending. I was genuinely nervous, Merin, which told me everything I needed to know about how much you already meant to me. Some nervousness is just care wearing its truest form. You made me nervous in the most beautiful way, and I never wanted it to stop.",
  },
  {
    number: 6,
    subject: "Sixteen Days of Waiting",
    body: "Sixteen days. I know that doesn't sound like very long, but when you're texting someone and getting to know them and already liking them more than you expected — sixteen days feels like a season. We built something in those sixteen days before we ever met: a foundation of words and jokes and small revelations that made the anticipation both sweet and almost unbearable. Every one of those sixteen days with you, Merin, was its own quiet adventure.",
  },
  {
    number: 7,
    subject: "Everything We Talked About",
    body: "In those sixteen days before we met, we talked about so many things — the big things and the small things, the serious and the ridiculous. I was always a little surprised by how easy it was, how naturally one topic tumbled into the next, how the hours disappeared when I was talking to you. That ease was a green flag I didn't need to question. You were someone I could just talk to, Merin, and that is rarer and more precious than almost anything.",
  },
  {
    number: 8,
    subject: "Already Knowing It Was You",
    body: "Somewhere in those sixteen days of getting to know each other, I started knowing — not hoping, knowing — that you were someone special. It wasn't one big moment; it was the accumulation of small ones, the way you kept surprising me and delighting me and making me feel comfortable and curious all at once. By the time we finally met, you were already someone I was certain about. I knew it was you, Merin, before I ever saw your face in person.",
  },
  {
    number: 9,
    subject: "The Anticipation of You",
    body: "The anticipation of finally meeting you was something I carried around like a secret happiness — a warmth I kept returning to throughout the day. I imagined a hundred versions of how it would go, what you'd be like in person, what it would feel like to close the distance between screen and real life. That waiting had its own particular sweetness. Knowing I'd get to meet you, Merin, made everything those sixteen days a little bit brighter.",
  },
  {
    number: 10,
    subject: "Counting Down to You",
    body: "I was counting down to you even when I wasn't trying to. The plan was forming, the date was approaching, and underneath all of it was this hum of excitement that wouldn't quite settle. What would your voice sound like in person? Would you be exactly as you felt through a screen? Those questions lived in me like a low, sweet hum during every ordinary moment of those sixteen days. You were worth every second of waiting, Merin. Every single one.",
  },
  {
    number: 11,
    subject: "The Cutest Being When You Talk",
    body: "I don't know how to explain it except that when you talk — really talk, about something you care about or something funny or just whatever's on your mind — you are the cutest thing I have ever seen. Your expressions, the way you move, the way your face does all these little things that you're completely unaware of: it does something to me every time. You have no idea, Merin, how completely adorable you are when you just open your mouth and speak.",
  },
  {
    number: 12,
    subject: "Total Green Flag",
    body: "From the very beginning you were a green flag — not just one, but a whole field of them, stretching as far as I could see. The way you communicated, the things you valued, the way you treated people, the way you showed up in conversation — all of it said: this is someone good, this is someone real, this is someone you can trust. You never gave me a reason to second-guess you, Merin. You were always exactly what you appeared to be, and that is so rare.",
  },
  {
    number: 13,
    subject: "Your Voice Is My Favorite Sound",
    body: "I cannot tell you what your voice does to me — how it settles me and excites me at the same time, how it sounds like home even when I'm far from everything familiar. There's a warmth in it, a particular quality I could pick out anywhere, that makes me want to lean in closer and never stop listening. When you talk, I'm all the way there with you. Your voice, Merin, is genuinely my favorite sound in the entire world.",
  },
  {
    number: 14,
    subject: "How You Make Talking Feel Easy",
    body: "You have this gift of making conversation feel effortless — no awkward silences that need filling, no performance, just two people genuinely interested in each other and enjoying every minute of it. From those first texts to the calls we started having, I was always surprised by how natural it felt. I've never been so consistently entertained, moved, and delighted by one person's company. Talking to you, Merin, never once felt like work.",
  },
  {
    number: 15,
    subject: "The Way Your Face Does That Thing",
    body: "You do this thing when you're talking that I've noticed and quietly catalogued every single time: your face opens up, your eyes get soft or bright depending on what you're saying, and you are completely, utterly present in the moment. It's unselfconscious and real and it undoes me a little every time. I watch you talk and I think: how did I get so lucky. You are the most captivating person, Merin, and I don't think you even know it.",
  },
  {
    number: 16,
    subject: "The Night of March 13th",
    body: "March 13th. I will remember that date for the rest of my life — the night we were on a call and everything changed in the best possible way. The air between us had been building to something, and then it was just there: three words, real and unstoppable, offered and received. My heart was going so fast. I don't think I breathed properly until after. That night, Merin, changed the shape of everything.",
  },
  {
    number: 17,
    subject: "I Love You, On a Call",
    body: "There's something about hearing it — not reading it, but actually hearing it — that hits differently than any text ever could. On a call, with your voice right there, it lands in a whole other place. I heard it in your voice and I felt it everywhere at once, like all the warmth in the world rushed in at the same time. That first 201cI love you201d on the phone, Merin, is a sound I'll be chasing the memory of forever.",
  },
  {
    number: 18,
    subject: "The Nerves Before Saying It",
    body: "I wonder if you felt the same nerves I did — that particular stomach-drop of being about to say something you can't unsay, something huge and real and true. The nerves were part of it, proof that it mattered. Saying 201cI love you201d for the first time is terrifying and beautiful all at once, like stepping off a ledge and finding out the air holds you. I was so nervous, Merin, and so completely certain at the same time.",
  },
  {
    number: 19,
    subject: "After We Said It",
    body: "After we said it — after the words were out and the world hadn't ended and everything was actually better — I remember this extraordinary lightness, like something I'd been holding on to had finally been set down gently. The call felt different, softer, more full. I kept thinking: this is real, this is actually real. Those hours after our first 201cI love you,201d Merin, were some of the most quietly joyful of my whole life.",
  },
  {
    number: 20,
    subject: "Loving You Out Loud",
    body: "Before March 13th, love was something I was carrying around silently, this thing I knew but hadn't said, and there's a specific weight to that — not bad, just present. After we said it, everything got easier and more open and more full. I got to love you out loud from that point on, and Merin, that is one of my greatest joys. Loving you quietly was wonderful. Loving you out loud is extraordinary.",
  },
  {
    number: 21,
    subject: "My Birthday, With You",
    body: "Of all the ways a birthday could go, I could not have written a more perfect one than March 25th with you. My birthday became one of the best days of my life because you were in it, and everything we did together became a memory I'll return to for years. I didn't know when I woke up that day that I was about to have a first date worth writing forty-two love letters about. You made my birthday magic, Merin, simply by being there.",
  },
  {
    number: 22,
    subject: "Arriving at the Mall",
    body: "When I saw you in person for the first time, something clicked into place — the shift from imagining you to actually having you right there, real and close and exactly as wonderful as I'd hoped. The mall was just a mall, but with you beside me it became the setting of the best day. I remember every small thing about those first moments: where we were, how it felt, how much I already wanted to remember it. You arrived, Merin, and the whole day came alive.",
  },
  {
    number: 23,
    subject: "Escape Room, With You",
    body: "An escape room on a first date is brave, honestly — there's no hiding who you are when you're problem-solving under pressure together. But with you it was just fun, genuinely delightful, full of ideas and laughter and that particular satisfaction of figuring things out side by side. I loved seeing how your mind worked, the way you approached problems, the way you kept us both going. Doing that together, Merin, felt like a preview of everything that was ahead.",
  },
  {
    number: 24,
    subject: "Drinks and Easy Conversation",
    body: "There's something about settling into drinks with someone where the real conversation starts — no more getting-to-know-you pressure, just talking the way people do when they've decided they like each other. With you it was warm and easy and full of the kind of laughter that makes other people look over smiling. I didn't want it to end. Every hour of that evening with you, Merin, felt like borrowed time I wanted to keep forever.",
  },
  {
    number: 25,
    subject: "The Car Drive",
    body: "I love that we ended the night with a car drive — windows, maybe music, the city moving past, the whole beautiful ease of being somewhere in motion with someone you feel completely comfortable with. There's a particular intimacy to a car at night: you're close, you're going somewhere, the conversation goes wherever it wants. That drive felt like the world giving us a little more time before the day had to end. Every mile of that drive, Merin, was a gift.",
  },
  {
    number: 26,
    subject: "Everything About That Day",
    body: "Mall, escape room, drinks, car drive — it sounds like a list but it was so much more than that. It was a whole day of first times with you, a whole day of discovering what being with you actually feels like, and everything was better than I'd imagined. A birthday and a first date in one, and you made both of them unforgettable. March 25th belongs to us now, Merin. I'll celebrate it for as long as you'll let me.",
  },
  {
    number: 27,
    subject: "What Makes You, You",
    body: "There are a thousand small things that add up to you — the specific way you think, the things you care about, the way you move through the world with that particular mix of warmth and realness that is uniquely yours. I have spent so much time paying attention to you and I still keep noticing things that are new and wonderful. You are endlessly interesting to me, Merin, and I don't think I'll ever be done being fascinated by who you are.",
  },
  {
    number: 28,
    subject: "The Way You Make Me Feel Seen",
    body: "You see me in a way that very few people ever have — not just the easy parts but the complicated ones, not just what I show but what I try to hide. And you look at all of it with the same steadiness, the same warmth, the same absence of judgment. Being truly seen is one of the rarest gifts one person can give another. You've given it to me again and again, Merin, and I am more myself because of it.",
  },
  {
    number: 29,
    subject: "You Are So Genuinely Good",
    body: "One of the things I love most about you is how genuinely, uncomplicated good you are — not perfect, but good in the deep sense, in the way that shows in your choices and your honesty and the way you treat people. You don't perform goodness; you just have it, quietly and consistently. Being near someone that good makes me want to be better too. You are one of the most genuinely good people I have ever known, Merin, and I love you for it.",
  },
  {
    number: 30,
    subject: "How You Show Up",
    body: "You show up. That sounds so simple but it's everything — you show up when it matters, you show up consistently, you show up in the small ways that nobody notices and in the big ways that count. I have never wondered where you are or where I stand with you. That reliability, that steadiness, is one of the most loving things about you. The fact that I can count on you, Merin, is one of the greatest gifts of my life.",
  },
  {
    number: 31,
    subject: "Everyday Love",
    body: "I love the way love has settled into everyday life with you — how it's not just in the grand gestures or the milestone moments but in the ordinary ones, the ones that make up most of a life. The small check-ins, the easy conversations, the way you're just there. Everyday love with you is more than enough; it's actually the whole thing. I want a thousand ordinary days with you, Merin, every single one of them.",
  },
  {
    number: 32,
    subject: "How Lucky I Feel",
    body: "I think about luck sometimes — about how unlikely it is that we found each other, that Hinge happened to put us in front of each other, that we both felt what we felt, that everything lined up the way it did. And I just feel so incredibly lucky. Not just lucky that you exist, but lucky that somehow I get to be the one who gets to love you. Of all the things I've been grateful for, Merin, you are the biggest one by so much.",
  },
  {
    number: 33,
    subject: "What You've Added to My Life",
    body: "My life is genuinely fuller since you came into it — more laughter, more warmth, more of the feeling that whatever's happening is worth it because I'll get to tell you about it. You've added texture and joy and an aliveness that I didn't know I was missing before. The difference between before you and after you is extraordinary. Everything is better with you in it, Merin, and I mean that in the most complete and literal way.",
  },
  {
    number: 34,
    subject: "All the Versions of You",
    body: "I love every version of you — the bright, energetic one and the quiet, thoughtful one; the silly one and the serious one; the one who's tired and the one who's lit up about something. You contain multitudes and I want all of them. I never want you to perform happiness around me or hide the parts that are harder. Every version of you is someone I love and want to be close to. All of you, Merin, is what I signed up for and exactly what I want.",
  },
  {
    number: 35,
    subject: "The Feeling After a Day With You",
    body: "After a day with you there's this particular kind of full feeling — not tired exactly, but satisfied, like you've had something real and good and worth having. I come away from time with you feeling more like myself, more settled, more at home in my own life. That's rare and I know it. You do something to me that I can't fully explain, Merin, but I feel it every time. Every single time we're together.",
  },
  {
    number: 36,
    subject: "Thank You for Swiping Right",
    body: "I know it's a small thing — a tap on a screen, a split-second decision — but thank you for whatever made you swipe right on that Hinge profile. Thank you for taking the chance, for sending the first message, for showing up to those sixteen days of texting with your whole self. Every good thing between us started from that one tiny moment of yes. I'm so glad you said yes, Merin. I'm so glad it was you.",
  },
  {
    number: 37,
    subject: "March Is My Favorite Month Now",
    body: "March used to be just a month — the end of winter, unremarkable — but you have changed that forever. Now March is the month you first said you loved me, the month we had our first date, the month everything became real and beautiful and ours. It's the month that holds some of the best moments of my whole life. I will carry March differently from now on, Merin. Every year it comes around, I will think of you and smile.",
  },
  {
    number: 38,
    subject: "Everything I Want For You",
    body: "I want everything for you — every dream you're chasing, every good thing you deserve, every day full of the kind of joy you bring to the rest of us so effortlessly. I want you to know how extraordinary you are and to move through the world with the full confidence of someone who is genuinely, completely loved. You deserve the best of everything, Merin, and I will spend as long as you'll let me trying to be part of giving it to you.",
  },
  {
    number: 39,
    subject: "I Choose You",
    body: "Love is a choice made over and over again, in big moments and small ones, on easy days and hard ones. And I want you to know that I choose you — clearly and completely and without reservation, every time. Not because I have to or because there's no one else, but because you are specifically, exactly the person I want to keep choosing. Every day, for as many days as I get, Merin. I choose you.",
  },
  {
    number: 40,
    subject: "Here's What I Know For Certain",
    body: "I've been uncertain about many things in my life, but I am not uncertain about this: loving you is the most right thing I've ever done. From the first conversation on Hinge to the calls, to March 13th, to your birthday and everything since — every step has made me more sure, not less. That kind of certainty is a gift I don't take lightly. I know with my whole self, Merin, that you are exactly where I'm supposed to be.",
  },
  {
    number: 41,
    subject: "Everything Still Ahead",
    body: "We have all these firsts behind us now — the first text, the first call, the first 201cI love you,201d the first date — and I think about all the firsts still ahead of us, the ones we haven't made yet, the ones waiting for us in time. That future feels so full and bright and worth looking forward to. I want to make a hundred more memories with you, Merin, and I want every single one of them to matter. Here's to everything still ahead.",
  },
  {
    number: 42,
    subject: "Forty-Two Letters In",
    body: "Here we are at forty-two letters and I've barely scratched the surface of what I feel for you. Forty-two letters about Hinge and sixteen days and the way you talk and March 13th and your birthday and every beautiful thing in between — and still, the feeling is bigger than all of it. You cannot be fully contained in words, Merin, and I mean that as the highest compliment I know how to give. I will spend my whole life trying to say it anyway, and I will never mind.",
  },
];

interface LetterCardProps {
  letter: Letter;
  onOpen: () => void;
  index: number;
}

const LetterCard = ({ letter, onOpen, index }: LetterCardProps) => {
  const ref = useScrollReveal<HTMLButtonElement>(index * 40);

  const gradients = [
    "linear-gradient(135deg, oklch(0.93 0.07 350 / 0.6), oklch(0.92 0.08 290 / 0.5))",
    "linear-gradient(135deg, oklch(0.92 0.06 10 / 0.6), oklch(0.94 0.07 350 / 0.5))",
    "linear-gradient(135deg, oklch(0.94 0.05 290 / 0.6), oklch(0.93 0.06 310 / 0.5))",
    "linear-gradient(135deg, oklch(0.93 0.06 50 / 0.6), oklch(0.94 0.05 30 / 0.5))",
    "linear-gradient(135deg, oklch(0.93 0.06 165 / 0.6), oklch(0.94 0.05 180 / 0.5))",
  ];

  const bg = gradients[(letter.number - 1) % gradients.length];

  return (
    <button
      type="button"
      ref={ref}
      data-ocid={`letters.item.${letter.number}`}
      onClick={onOpen}
      className="scroll-reveal reason-card w-full text-left p-4 flex flex-col items-center text-center gap-2 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      style={{
        background: bg,
        border: "1.5px solid oklch(0.87 0.07 10 / 0.4)",
        minHeight: "140px",
      }}
      aria-label={`Open letter ${letter.number}: ${letter.subject}`}
    >
      {/* Number badge */}
      <span
        className="self-start text-xs font-bold px-2 py-0.5 rounded-full mb-1"
        style={{
          background: "oklch(0.72 0.18 0 / 0.2)",
          color: "oklch(0.35 0.12 15)",
        }}
      >
        #{letter.number}
      </span>

      {/* Envelope icon */}
      <span className="text-3xl group-hover:scale-110 transition-transform duration-200">
        💌
      </span>

      {/* Subject */}
      <p
        className="font-bold text-xs sm:text-sm leading-snug"
        style={{ color: "oklch(0.35 0.12 15)" }}
      >
        {letter.subject}
      </p>

      {/* Open hint */}
      <p
        className="text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200 mt-auto"
        style={{ color: "oklch(0.55 0.1 15)" }}
      >
        Open Letter ↗
      </p>
    </button>
  );
};

const LoveLetters = () => {
  const [openLetter, setOpenLetter] = useState<Letter | null>(null);
  const titleRef = useScrollReveal<HTMLDivElement>();
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Open/close native dialog
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (openLetter) {
      if (!dialog.open) dialog.showModal();
    } else {
      if (dialog.open) dialog.close();
    }
  }, [openLetter]);

  // Handle native dialog close (Escape key)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => setOpenLetter(null);
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = openLetter ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [openLetter]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const rect = dialogRef.current?.getBoundingClientRect();
    if (!rect) return;
    const clickedOutside =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom;
    if (clickedOutside) setOpenLetter(null);
  };

  return (
    <section id="letters" className="relative py-24 px-6" style={{ zIndex: 1 }}>
      <div className="max-w-7xl mx-auto">
        {/* Section title */}
        <div ref={titleRef} className="scroll-reveal text-center mb-12">
          <h2
            className="font-script text-4xl sm:text-5xl md:text-6xl font-bold mb-4"
            style={{ color: "oklch(0.42 0.14 15)" }}
          >
            42 Love Letters to Merin
          </h2>
          <p
            className="text-base sm:text-lg font-semibold max-w-lg mx-auto"
            style={{ color: "oklch(0.55 0.08 20)" }}
          >
            Open each envelope to read a love letter written just for you
          </p>
          <div
            className="mt-4 w-20 h-0.5 mx-auto rounded-full"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.72 0.18 0), oklch(0.65 0.22 300))",
            }}
          />
        </div>

        {/* Grid of envelope cards */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4"
          data-ocid="letters.list"
        >
          {LETTERS.map((letter, i) => (
            <LetterCard
              key={letter.number}
              letter={letter}
              index={i}
              onOpen={() => setOpenLetter(letter)}
            />
          ))}
        </div>
      </div>

      {/* Letter modal — native <dialog> for semantics + Escape handling */}
      <dialog
        ref={dialogRef}
        data-ocid="letters.dialog"
        onClick={handleBackdropClick}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpenLetter(null);
        }}
        aria-label={
          openLetter ? `Love letter: ${openLetter.subject}` : "Love letter"
        }
        className="p-0 bg-transparent max-w-none w-full m-0 h-full max-h-none"
        style={{
          border: "none",
          outline: "none",
        }}
      >
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          style={{
            background: "oklch(0.2 0.04 30 / 0.6)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
          }}
        >
          {openLetter && (
            <div
              className="relative w-full max-w-lg rounded-3xl p-8 sm:p-10 shadow-love-lg overflow-hidden animate-bounce-in"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.96 0.06 350 / 0.97), oklch(0.94 0.07 290 / 0.97), oklch(0.95 0.05 220 / 0.95))",
                border: "2px solid oklch(0.87 0.07 10 / 0.4)",
                maxHeight: "90vh",
                overflowY: "auto",
              }}
            >
              {/* Decorative corner sparkles */}
              <div
                className="absolute top-5 right-8 text-xl animate-float-gentle"
                style={{
                  color: "oklch(0.72 0.18 0 / 0.4)",
                  animationDelay: "0.3s",
                }}
                aria-hidden="true"
              >
                ✦
              </div>
              <div
                className="absolute bottom-8 left-8 text-lg animate-float-gentle"
                style={{
                  color: "oklch(0.65 0.22 300 / 0.4)",
                  animationDelay: "1.5s",
                }}
                aria-hidden="true"
              >
                ✿
              </div>

              {/* Close button */}
              <button
                type="button"
                data-ocid="letters.close_button"
                onClick={() => setOpenLetter(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm hover:scale-110 transition-transform"
                style={{
                  background: "oklch(0.72 0.18 0 / 0.2)",
                  color: "oklch(0.35 0.12 15)",
                }}
                aria-label="Close letter"
              >
                ×
              </button>

              {/* Letter number badge */}
              <div className="flex items-center gap-3 mb-6">
                <span
                  className="text-xs font-bold px-3 py-1 rounded-full"
                  style={{
                    background: "oklch(0.72 0.18 0 / 0.2)",
                    color: "oklch(0.35 0.12 15)",
                  }}
                >
                  Letter #{openLetter.number} of 42
                </span>
                <span className="text-xl">💌</span>
              </div>

              {/* Salutation */}
              <p
                className="font-script text-2xl sm:text-3xl mb-3"
                style={{ color: "oklch(0.42 0.14 15)" }}
              >
                Dearest Merin,
              </p>

              {/* Subject */}
              <h3
                className="font-bold text-xl sm:text-2xl mb-5"
                style={{ color: "oklch(0.35 0.12 15)" }}
              >
                {openLetter.subject}
              </h3>

              {/* Letter body */}
              <p
                className="text-base sm:text-lg leading-relaxed font-medium"
                style={{ color: "oklch(0.42 0.1 15)" }}
              >
                {openLetter.body}
              </p>

              {/* Sign-off */}
              <p
                className="font-script text-xl sm:text-2xl mt-8 text-right"
                style={{ color: "oklch(0.55 0.14 350)" }}
              >
                With all my love ♥
              </p>

              {/* Navigation arrows */}
              <div
                className="flex items-center justify-between mt-8 pt-6"
                style={{ borderTop: "1px solid oklch(0.87 0.07 10 / 0.3)" }}
              >
                <button
                  type="button"
                  data-ocid="letters.pagination_prev"
                  onClick={() => {
                    const prev = LETTERS.find(
                      (l) => l.number === openLetter.number - 1,
                    );
                    if (prev) setOpenLetter(prev);
                  }}
                  disabled={openLetter.number === 1}
                  className="btn-love px-4 py-2 rounded-full text-sm font-bold text-white disabled:opacity-30 disabled:cursor-not-allowed"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.72 0.18 0), oklch(0.65 0.22 300))",
                  }}
                >
                  ← Previous
                </button>
                <span
                  className="text-xs font-semibold"
                  style={{ color: "oklch(0.65 0.08 20)" }}
                >
                  {openLetter.number} / 42
                </span>
                <button
                  type="button"
                  data-ocid="letters.pagination_next"
                  onClick={() => {
                    const next = LETTERS.find(
                      (l) => l.number === openLetter.number + 1,
                    );
                    if (next) setOpenLetter(next);
                  }}
                  disabled={openLetter.number === 42}
                  className="btn-love px-4 py-2 rounded-full text-sm font-bold text-white disabled:opacity-30 disabled:cursor-not-allowed"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.65 0.22 300), oklch(0.72 0.18 0))",
                  }}
                >
                  Next →
                </button>
              </div>
            </div>
          )}
        </div>
      </dialog>
    </section>
  );
};

export default LoveLetters;
