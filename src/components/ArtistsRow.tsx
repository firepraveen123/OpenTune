"use client";

import { useEffect, useRef } from "react";

export interface ArtistOption {
  name: string;
  imageUrl?: string | null;
}

interface ArtistsRowProps {
  title?: string;
  artists: ArtistOption[];
  onSelectArtist: (name: string) => void;
}

export default function ArtistsRow({
  title = "ARTISTS",
  artists,
  onSelectArtist,
}: ArtistsRowProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || artists.length === 0) return;
    const timer = setInterval(() => {
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 10) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: 320, behavior: "smooth" });
      }
    }, 3000);
    return () => clearInterval(timer);
  }, [artists.length]);

  if (artists.length === 0) return null;

  function scrollByAmount(amount: number) {
    scrollRef.current?.scrollBy({ left: amount, behavior: "smooth" });
  }

  // Group into alternating: [1 large], [2x2 small], [1 large], [1 large], [2 small]...
  const blocks: Array<
    | { type: "large"; artist: ArtistOption }
    | { type: "grid"; items: ArtistOption[] }
  > = [];

  let i = 0;
  let step = 0;
  while (i < artists.length) {
    if (step % 3 === 1 && i + 3 < artists.length) {
      blocks.push({ type: "grid", items: artists.slice(i, i + 4) });
      i += 4;
    } else {
      blocks.push({ type: "large", artist: artists[i] });
      i += 1;
    }
    step += 1;
  }

  return (
    <section className="my-12 py-6">
      <div className="mb-6 flex items-center justify-center gap-3">
        <h2 className="text-base font-extrabold uppercase tracking-[0.3em] text-white sm:text-lg">
          {title}
        </h2>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Scroll artists left"
            onClick={() => scrollByAmount(-360)}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-xs text-zinc-300 transition hover:border-zinc-600 hover:text-white"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Scroll artists right"
            onClick={() => scrollByAmount(360)}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-xs text-zinc-300 transition hover:border-zinc-600 hover:text-white"
          >
            →
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex items-center gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {blocks.map((block, bIdx) =>
          block.type === "large" ? (
            <div
              key={`${block.artist.name}-${bIdx}`}
              title={block.artist.name}
              className="pointer-events-none h-44 w-44 shrink-0 select-none overflow-hidden rounded-full border-2 border-zinc-800 bg-zinc-900 sm:h-80 sm:w-80"
            >
              {block.artist.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={block.artist.imageUrl}
                  alt={block.artist.name}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-zinc-400">
                  {block.artist.name.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
          ) : (
            <div key={`grid-${bIdx}`} className="grid shrink-0 grid-cols-2 gap-2.5">
              {block.items.map((artist, gIdx) => (
                <div
                  key={`${artist.name}-${gIdx}`}
                  title={artist.name}
                  className="pointer-events-none h-20 w-20 select-none overflow-hidden rounded-full border-2 border-zinc-800 bg-zinc-900 sm:h-36 sm:w-36"
                >
                  {artist.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={artist.imageUrl}
                      alt={artist.name}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm font-bold text-zinc-400">
                      {artist.name.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </section>
  );
}
