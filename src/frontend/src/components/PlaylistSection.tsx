import { motion } from "motion/react";
import { useState } from "react";

const TRACKS = [
  {
    id: 1,
    title: "Lover",
    artist: "Taylor Swift",
    duration: "3:41",
    color: "oklch(80% 0.12 15)",
  },
  {
    id: 2,
    title: "Perfect",
    artist: "Ed Sheeran",
    duration: "4:23",
    color: "oklch(75% 0.1 200)",
  },
  {
    id: 3,
    title: "All of Me",
    artist: "John Legend",
    duration: "4:29",
    color: "oklch(72% 0.09 280)",
  },
  {
    id: 4,
    title: "Thinking Out Loud",
    artist: "Ed Sheeran",
    duration: "4:41",
    color: "oklch(78% 0.11 60)",
  },
  {
    id: 5,
    title: "A Thousand Years",
    artist: "Christina Perri",
    duration: "4:45",
    color: "oklch(74% 0.12 330)",
  },
  {
    id: 6,
    title: "Can't Help Falling in Love",
    artist: "Elvis Presley",
    duration: "3:01",
    color: "oklch(76% 0.09 240)",
  },
  {
    id: 7,
    title: "Photograph",
    artist: "Ed Sheeran",
    duration: "4:19",
    color: "oklch(80% 0.08 100)",
  },
  {
    id: 8,
    title: "Make You Feel My Love",
    artist: "Adele",
    duration: "3:32",
    color: "oklch(70% 0.1 260)",
  },
  {
    id: 9,
    title: "Lucky",
    artist: "Jason Mraz ft. Colbie Caillat",
    duration: "3:08",
    color: "oklch(82% 0.12 80)",
  },
  {
    id: 10,
    title: "I Will Always Love You",
    artist: "Whitney Houston",
    duration: "4:31",
    color: "oklch(76% 0.13 20)",
  },
  {
    id: 11,
    title: "At Last",
    artist: "Etta James",
    duration: "3:01",
    color: "oklch(75% 0.09 45)",
  },
  {
    id: 12,
    title: "The Way You Look Tonight",
    artist: "Frank Sinatra",
    duration: "3:24",
    color: "oklch(70% 0.07 220)",
  },
  {
    id: 13,
    title: "Everything",
    artist: "Michael Bublé",
    duration: "3:30",
    color: "oklch(77% 0.1 165)",
  },
  {
    id: 14,
    title: "Better Together",
    artist: "Jack Johnson",
    duration: "3:19",
    color: "oklch(79% 0.11 90)",
  },
  {
    id: 15,
    title: "XO",
    artist: "Beyoncé",
    duration: "3:35",
    color: "oklch(82% 0.13 50)",
  },
  {
    id: 16,
    title: "Just the Way You Are",
    artist: "Bruno Mars",
    duration: "3:40",
    color: "oklch(74% 0.1 290)",
  },
  {
    id: 17,
    title: "Grow Old With Me",
    artist: "Tom Odell",
    duration: "3:12",
    color: "oklch(72% 0.08 180)",
  },
  {
    id: 18,
    title: "First Day of My Life",
    artist: "Bright Eyes",
    duration: "3:39",
    color: "oklch(80% 0.09 30)",
  },
  {
    id: 19,
    title: "You Are the Best Thing",
    artist: "Ray LaMontagne",
    duration: "3:53",
    color: "oklch(75% 0.12 340)",
  },
  {
    id: 20,
    title: "I Found",
    artist: "Amber Run",
    duration: "3:45",
    color: "oklch(73% 0.1 260)",
  },
];

export default function PlaylistSection() {
  const [activeTrack, setActiveTrack] = useState<number | null>(null);
  const [hoveredTrack, setHoveredTrack] = useState<number | null>(null);

  const totalMinutes = 70;

  return (
    <section
      id="playlist"
      className="py-20 px-4"
      style={{ background: "oklch(14% 0.06 240)" }}
    >
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <p
            className="text-xs font-medium tracking-[0.3em] uppercase mb-3"
            style={{
              color: "oklch(55% 0.05 270)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            The soundtrack of us
          </p>
          <h2
            className="font-serif font-bold mb-4"
            style={{
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              color: "white",
            }}
          >
            Songs of Our Story
          </h2>
          <p
            className="text-sm"
            style={{
              color: "oklch(65% 0.04 270)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            20 songs · {totalMinutes} minutes
          </p>
        </motion.div>

        {/* Spotify-style player card */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="rounded-2xl overflow-hidden"
          style={{ background: "oklch(18% 0.07 240)" }}
        >
          {/* Playlist header */}
          <div
            className="p-6"
            style={{
              background:
                "linear-gradient(180deg, oklch(28% 0.1 290 / 0.7) 0%, oklch(18% 0.07 240) 100%)",
            }}
          >
            <div className="flex items-end gap-5">
              {/* Playlist cover */}
              <div
                className="w-28 h-28 rounded-xl flex-shrink-0 flex items-center justify-center shadow-[0_8px_32px_oklch(0%_0_0/0.4)]"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(35% 0.12 330), oklch(25% 0.1 270))",
                }}
              >
                <span className="text-4xl">♥</span>
              </div>

              <div className="flex-1 min-w-0">
                <p
                  className="text-xs uppercase tracking-widest mb-1"
                  style={{ color: "oklch(65% 0.04 270)" }}
                >
                  Playlist
                </p>
                <h3 className="font-serif font-bold text-xl text-white mb-1 truncate">
                  Sherry &amp; Merin
                </h3>
                <p
                  className="text-sm"
                  style={{
                    color: "oklch(65% 0.04 270)",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  Made with love · {TRACKS.length} songs
                </p>

                {/* Controls row */}
                <div className="flex items-center gap-3 mt-3">
                  <button
                    type="button"
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
                    style={{ background: "oklch(58% 0.2 150)" }}
                    onClick={() => setActiveTrack(activeTrack ? null : 1)}
                    aria-label="Play/Pause"
                    data-ocid="playlist.toggle"
                  >
                    {activeTrack ? (
                      <svg
                        role="img"
                        aria-label="Pause"
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="white"
                      >
                        <rect x="2" y="2" width="4" height="10" rx="1" />
                        <rect x="8" y="2" width="4" height="10" rx="1" />
                      </svg>
                    ) : (
                      <svg
                        role="img"
                        aria-label="Play"
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="white"
                      >
                        <path d="M3 2l10 5-10 5V2z" />
                      </svg>
                    )}
                  </button>
                  <a
                    href="https://www.spotify.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold px-3 py-1.5 rounded-full transition-all hover:opacity-80"
                    style={{
                      background: "oklch(58% 0.2 150)",
                      color: "white",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                    data-ocid="playlist.button"
                  >
                    Open Spotify ↗
                  </a>
                </div>
              </div>
            </div>

            {/* Progress bar */}
            <div
              className="mt-5 h-1 rounded-full overflow-hidden"
              style={{ background: "oklch(30% 0.05 240)" }}
            >
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{
                  width: activeTrack
                    ? `${(activeTrack / TRACKS.length) * 100}%`
                    : "15%",
                  background: "oklch(58% 0.2 150)",
                }}
              />
            </div>
          </div>

          {/* Track list */}
          <div className="px-2 pb-4">
            {/* Header row */}
            <div
              className="grid grid-cols-[2rem_1fr_auto] gap-3 px-4 py-2 text-xs font-medium uppercase tracking-widest border-b"
              style={{
                color: "oklch(50% 0.04 270)",
                borderColor: "oklch(25% 0.05 240)",
              }}
            >
              <span>#</span>
              <span>Title</span>
              <span>Time</span>
            </div>

            {TRACKS.map((track, idx) => {
              const isActive = activeTrack === track.id;
              const isHovered = hoveredTrack === track.id;

              return (
                <button
                  type="button"
                  key={track.id}
                  className="w-full grid grid-cols-[2rem_1fr_auto] gap-3 items-center px-4 py-2.5 rounded-lg text-left transition-colors"
                  style={{
                    background: isActive
                      ? "oklch(25% 0.06 240)"
                      : isHovered
                        ? "oklch(22% 0.05 240)"
                        : "transparent",
                  }}
                  onMouseEnter={() => setHoveredTrack(track.id)}
                  onMouseLeave={() => setHoveredTrack(null)}
                  onClick={() => setActiveTrack(isActive ? null : track.id)}
                  data-ocid={`playlist.item.${idx + 1}`}
                >
                  {/* Number / play icon */}
                  <span
                    className="text-xs text-center"
                    style={{
                      color: isActive
                        ? "oklch(58% 0.2 150)"
                        : "oklch(50% 0.04 270)",
                    }}
                  >
                    {isActive && activeTrack ? "▶" : idx + 1}
                  </span>

                  {/* Track info */}
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Color swatch */}
                    <div
                      className="w-8 h-8 rounded-md flex-shrink-0 flex items-center justify-center text-xs"
                      style={{ background: track.color }}
                    >
                      ♪
                    </div>
                    <div className="min-w-0">
                      <p
                        className="text-sm font-medium truncate"
                        style={{
                          color: isActive ? "oklch(58% 0.2 150)" : "white",
                          fontFamily: "'DM Sans', sans-serif",
                        }}
                      >
                        {track.title}
                      </p>
                      <p
                        className="text-xs truncate"
                        style={{
                          color: "oklch(55% 0.04 270)",
                          fontFamily: "'DM Sans', sans-serif",
                        }}
                      >
                        {track.artist}
                      </p>
                    </div>
                  </div>

                  {/* Duration */}
                  <span
                    className="text-xs"
                    style={{
                      color: "oklch(55% 0.04 270)",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    {track.duration}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
