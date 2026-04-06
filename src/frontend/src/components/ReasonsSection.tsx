import { Input } from "@/components/ui/input";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { getReasons } from "../utils/reasonsGenerator";

const PAGE_SIZE = 50;

export default function ReasonsSection() {
  const [allReasons] = useState<string[]>(() => getReasons());
  const [search, setSearch] = useState("");
  const [displayed, setDisplayed] = useState<string[]>([]);
  const [page, setPage] = useState(0);
  const [filteredReasons, setFilteredReasons] = useState<string[]>([]);
  const loaderRef = useRef<HTMLDivElement>(null);

  // Filter reasons when search changes
  useEffect(() => {
    const query = search.trim().toLowerCase();
    if (!query) {
      setFilteredReasons(allReasons);
    } else {
      setFilteredReasons(
        allReasons.filter((r) => r.toLowerCase().includes(query)),
      );
    }
    setPage(0);
    setDisplayed([]);
  }, [search, allReasons]);

  // Load page of reasons
  useEffect(() => {
    const slice = filteredReasons.slice(0, (page + 1) * PAGE_SIZE);
    setDisplayed(slice);
  }, [page, filteredReasons]);

  // Infinite scroll via IntersectionObserver
  const handleObserver = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const [entry] = entries;
      if (entry.isIntersecting && displayed.length < filteredReasons.length) {
        setPage((prev) => prev + 1);
      }
    },
    [displayed.length, filteredReasons.length],
  );

  useEffect(() => {
    const el = loaderRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(handleObserver, {
      rootMargin: "200px",
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [handleObserver]);

  return (
    <section
      id="reasons"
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
          className="text-center mb-12"
        >
          <p
            className="text-sm font-medium tracking-[0.3em] uppercase mb-3"
            style={{
              color: "oklch(65% 0.12 15)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Because love is infinite
          </p>
          <h2
            className="font-serif font-bold mb-4"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              color: "oklch(20% 0.08 240)",
              lineHeight: 1.2,
            }}
          >
            60,000 Reasons I Love You
          </h2>
          <p
            className="text-2xl font-serif italic mb-4"
            style={{ color: "oklch(62% 0.12 15)" }}
          >
            Merin ♥
          </p>
          <p
            className="text-base max-w-xl mx-auto mb-6"
            style={{
              color: "oklch(45% 0.04 270)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Each one is real. Each one is true. From March 13, 2026, until
            forever.
          </p>
          <div
            className="mt-2 mx-auto h-px w-32"
            style={{
              background:
                "linear-gradient(90deg, transparent, oklch(65% 0.12 15), transparent)",
            }}
          />
        </motion.div>

        {/* Search bar */}
        <div className="max-w-lg mx-auto mb-10 relative">
          <span
            className="absolute left-4 top-1/2 -translate-y-1/2 text-base pointer-events-none"
            style={{ color: "oklch(60% 0.08 290)" }}
          >
            ♡
          </span>
          <Input
            type="search"
            placeholder="Search reasons… (try 'Hinge', 'laugh', 'March')"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 h-12 rounded-full text-sm"
            style={{
              background: "white",
              border: "1.5px solid oklch(85% 0.05 290)",
              fontFamily: "'DM Sans', sans-serif",
              color: "oklch(20% 0.08 240)",
              boxShadow: "0 2px 12px oklch(65% 0.08 290 / 0.12)",
            }}
            data-ocid="reasons.search_input"
          />
        </div>

        {/* Results count */}
        <div className="text-center mb-8">
          <p
            className="text-sm"
            style={{
              color: "oklch(55% 0.05 270)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            {search ? (
              <>
                <span style={{ color: "oklch(55% 0.12 15)", fontWeight: 600 }}>
                  {filteredReasons.length.toLocaleString()}
                </span>{" "}
                reasons match ·{" "}
              </>
            ) : null}
            Showing{" "}
            <span style={{ color: "oklch(55% 0.12 15)", fontWeight: 600 }}>
              {displayed.length.toLocaleString()}
            </span>{" "}
            of{" "}
            <span style={{ color: "oklch(55% 0.12 15)", fontWeight: 600 }}>
              {filteredReasons.length.toLocaleString()}
            </span>
          </p>
        </div>

        {/* Reasons grid */}
        {displayed.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {displayed.map((reason, idx) => {
              const isSpecial = idx % 15 === 0;
              return (
                <motion.div
                  key={`${idx}-${reason.slice(0, 12)}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: Math.min((idx % PAGE_SIZE) * 0.01, 0.3),
                  }}
                  className="card-lift rounded-2xl p-5 relative overflow-hidden"
                  style={{
                    background: isSpecial
                      ? "linear-gradient(135deg, oklch(20% 0.08 240), oklch(28% 0.1 290))"
                      : "white",
                    boxShadow: "0 2px 12px oklch(20% 0.06 240 / 0.08)",
                    border: isSpecial
                      ? "none"
                      : "1px solid oklch(90% 0.03 270)",
                  }}
                  data-ocid={`reasons.item.${(idx % 3) + 1}`}
                >
                  {/* Number badge */}
                  <span
                    className="absolute top-4 right-4 text-xs font-medium"
                    style={{
                      color: isSpecial
                        ? "oklch(72% 0.14 15)"
                        : "oklch(75% 0.06 290)",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    #{idx + 1}
                  </span>

                  {/* Heart decoration on special cards */}
                  {isSpecial && (
                    <span
                      className="absolute -bottom-3 -left-3 text-6xl pointer-events-none select-none"
                      style={{ opacity: 0.08, color: "white" }}
                    >
                      ♥
                    </span>
                  )}

                  <p
                    className="text-sm leading-relaxed pr-6"
                    style={{
                      color: isSpecial ? "white" : "oklch(20% 0.08 240)",
                      fontFamily: "'DM Sans', sans-serif",
                      lineHeight: 1.65,
                    }}
                  >
                    {reason}
                  </p>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16" data-ocid="reasons.empty_state">
            <p className="text-4xl mb-4">♡</p>
            <p
              className="text-lg font-serif"
              style={{ color: "oklch(50% 0.05 270)" }}
            >
              No reasons found for that search
            </p>
            <p
              className="text-sm mt-2"
              style={{
                color: "oklch(65% 0.04 270)",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Try "laugh", "Hinge", "March", or "escape room"
            </p>
          </div>
        )}

        {/* Infinite scroll loader */}
        <div
          ref={loaderRef}
          className="py-8 text-center"
          data-ocid="reasons.loading_state"
        >
          {displayed.length < filteredReasons.length && (
            <p
              className="text-sm"
              style={{
                color: "oklch(65% 0.05 270)",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Loading more reasons ♥
            </p>
          )}
          {displayed.length >= filteredReasons.length &&
            filteredReasons.length > 0 &&
            !search && (
              <div className="text-center">
                <p
                  className="text-2xl font-serif italic mb-2"
                  style={{ color: "oklch(62% 0.12 15)" }}
                >
                  And infinitely more.
                </p>
                <p
                  className="text-sm"
                  style={{
                    color: "oklch(55% 0.05 270)",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  60,000 reasons · all for Merin · all forever true
                </p>
              </div>
            )}
        </div>
      </div>
    </section>
  );
}
