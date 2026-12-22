"use client";

import { useEffect, useState } from "react";
import { ShowcaseItem } from "@/components/ShowcaseRow";

interface HeroSectionProps {
  items: ShowcaseItem[];
  onExplore: () => void;
}

const CARD_COLORS = [
  "bg-blue-600",
  "bg-emerald-500",
  "bg-orange-500",
  "bg-amber-400",
  "bg-pink-500",
];

const CARD_HEIGHTS = [
  "h-56 sm:h-72",
  "h-64 sm:h-80",
  "h-52 sm:h-68",
  "h-72 sm:h-88",
  "h-60 sm:h-76",
];

export default function HeroSection({ items, onExplore }: HeroSectionProps) {
  const pool = items.slice(0, 20);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (pool.length <= 1) return;
    const timer = setInterval(() => {
      setOffset((prev) => (prev + 1) % pool.length);
    }, 2500);
    return () => clearInterval(timer);
  }, [pool.length]);

  const visibleCards =
    pool.length > 0
      ? Array.from({ length: Math.min(5, pool.length) }, (_, i) => pool[(offset + i) % pool.length])
      : [];

  return (
    <section className="mb-8 flex items-center overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#131720] via-[#0B0D12] to-[#1B2130] p-6 shadow-2xl sm:min-h-[460px] sm:p-12">
      <div className="flex w-full flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-md">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A3ACBF]">
            Trending Playlist
          </p>
          <h2 className="mt-2 text-4xl font-black tracking-tight text-[#F4F6FA] sm:text-5xl">
            Tamil Hits
          </h2>
          <p className="mt-3 text-xs font-medium uppercase tracking-wider text-[#A3ACBF]">
            Kick back to the best new and recent Tamil hits
          </p>
          <button
            type="button"
            onClick={onExplore}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-black shadow-lg transition hover:bg-zinc-200"
          >
            <span>▶</span>
            <span>Explore Playlist</span>
          </button>
        </div>

        <div className="flex w-full flex-col items-center gap-4 lg:w-auto lg:items-end">
          <div className="pointer-events-none flex w-full items-end justify-center gap-3 overflow-hidden select-none lg:w-auto lg:justify-end">
            {visibleCards.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className={`relative w-24 shrink-0 overflow-hidden rounded-2xl shadow-xl transition-all duration-500 sm:w-36 lg:w-44 ${
                  CARD_COLORS[idx % CARD_COLORS.length]
                } ${CARD_HEIGHTS[idx % CARD_HEIGHTS.length]}`}
              >
                {item.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-full w-full object-cover object-top mix-blend-luminosity contrast-125"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-black/40">
                    ♫
                  </div>
                )}
              </div>
            ))}
          </div>

          {pool.length > 1 && (
            <div className="flex items-center justify-center gap-2">
              {pool.slice(0, 6).map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  aria-label={`Slide ${dotIdx + 1}`}
                  onClick={() => setOffset(dotIdx)}
                  className={`h-2 rounded-full transition-all ${
                    offset % Math.min(6, pool.length) === dotIdx
                      ? "w-6 bg-white"
                      : "w-2 bg-zinc-600 hover:bg-zinc-400"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
