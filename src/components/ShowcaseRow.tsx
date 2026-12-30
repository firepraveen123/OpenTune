"use client";

import { useRef, useState } from "react";

export interface ShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string | null;
  audioUrl: string | null;
}

interface ShowcaseRowProps {
  title: string;
  items: ShowcaseItem[];
  onPlay: (item: ShowcaseItem) => void;
}

export default function ShowcaseRow({ title, items, onPlay }: ShowcaseRowProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [showMore, setShowMore] = useState(false);
  const [modalPage, setModalPage] = useState(1);
  const pageSize = 100;
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const pagedItems = items.slice((modalPage - 1) * pageSize, modalPage * pageSize);

  if (items.length === 0) return null;

  function scrollByAmount(amount: number) {
    scrollRef.current?.scrollBy({ left: amount, behavior: "smooth" });
  }

  return (
    <section className="mb-6">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-base font-bold tracking-tight text-white">{title}</h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowMore(true)}
            className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-[11px] font-semibold text-zinc-300 transition hover:border-zinc-600 hover:text-white"
          >
            Show more
          </button>
          <button
            type="button"
            aria-label={`Scroll ${title} left`}
            onClick={() => scrollByAmount(-340)}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-zinc-300 transition hover:border-zinc-600 hover:text-white"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label={`Scroll ${title} right`}
            onClick={() => scrollByAmount(340)}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-zinc-300 transition hover:border-zinc-600 hover:text-white"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onPlay(item)}
            className="group w-[calc(50%-0.5rem)] shrink-0 text-left sm:w-56"
          >
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-md">
              {item.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-2xl text-zinc-600">
                  ♫
                </div>
              )}
              {item.audioUrl && (
                <span className="absolute bottom-2.5 right-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-white text-xs font-bold text-black opacity-0 shadow-lg transition group-hover:opacity-100">
                  ▶
                </span>
              )}
            </div>
            <p className="mt-2 truncate text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
              {item.subtitle || "Tamil"}
            </p>
            <p className="truncate text-sm font-bold text-white group-hover:text-zinc-200">
              {item.title}
            </p>
          </button>
        ))}
      </div>

      {showMore && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#0B0D12] p-6 sm:p-10">
          <div className="w-full">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setShowMore(false)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#131720] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1B2130]"
                >
                  <span>←</span>
                  <span>Back</span>
                </button>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                    All Songs
                  </p>
                  <h3 className="text-xl font-extrabold text-white">{title}</h3>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6">
              {pagedItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setShowMore(false);
                    onPlay(item);
                  }}
                  className="group text-left"
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
                    {item.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-2xl text-zinc-600">
                        ♫
                      </div>
                    )}
                  </div>
                  <p className="mt-2 truncate text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                    {item.subtitle || "Tamil"}
                  </p>
                  <p className="truncate text-xs font-bold text-white">{item.title}</p>
                </button>
              ))}
            </div>
            {totalPages > 1 && (
              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={modalPage <= 1}
                  onClick={() => setModalPage((p) => Math.max(1, p - 1))}
                  className="rounded-full border border-zinc-800 bg-zinc-900 px-4 py-1.5 text-xs font-semibold text-zinc-300 transition hover:border-zinc-600 hover:text-white disabled:opacity-40"
                >
                  Prev
                </button>
                <span className="text-xs font-medium text-zinc-400">
                  Page {modalPage} of {totalPages}
                </span>
                <button
                  type="button"
                  disabled={modalPage >= totalPages}
                  onClick={() => setModalPage((p) => Math.min(totalPages, p + 1))}
                  className="rounded-full border border-zinc-800 bg-zinc-900 px-4 py-1.5 text-xs font-semibold text-zinc-300 transition hover:border-zinc-600 hover:text-white disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

