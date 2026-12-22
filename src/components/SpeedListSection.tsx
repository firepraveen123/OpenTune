"use client";

import { useState } from "react";
import { ShowcaseItem } from "@/components/ShowcaseRow";

interface SpeedListSectionProps {
  items: ShowcaseItem[];
  onPlay: (item: ShowcaseItem) => void;
}

export default function SpeedListSection({ items, onPlay }: SpeedListSectionProps) {
  const list = items.slice(0, 6);
  const [activeIdx, setActiveIdx] = useState(0);

  if (list.length === 0) return null;

  const active = list[activeIdx] || list[0];

  return (
    <section aria-label="Speed List" className="mb-8 flex flex-col gap-3">
      <h2 className="text-lg font-bold tracking-tight text-[#F4F6FA]">Speed List</h2>

      <div className="flex min-h-52 items-stretch overflow-hidden rounded-2xl border border-white/[0.08] bg-[#131720]">
        {/* Expanded Active Panel */}
        <div className="flex min-w-0 flex-1 items-stretch">
          <div className="flex w-11 shrink-0 items-center justify-center border-r border-white/[0.08] bg-[#1B2130] px-1 py-3">
            <span
              className="whitespace-nowrap text-xs font-semibold text-[#F4F6FA]"
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              {active.title}
            </span>
          </div>

          <div className="flex min-w-0 flex-1 items-center gap-5 p-4 sm:p-5">
            <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0D12]">
              {active.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={active.imageUrl}
                  alt={active.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-2xl text-zinc-500">
                  ♫
                </div>
              )}
              <div className="absolute inset-0 flex flex-col justify-end gap-1.5 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-3">
                <span className="truncate text-[10px] font-bold uppercase tracking-wider text-[#A3ACBF]">
                  {active.subtitle || "Tamil"}
                </span>
                <button
                  type="button"
                  onClick={() => onPlay(active)}
                  className="inline-flex w-fit items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-black transition hover:bg-zinc-200"
                >
                  <span>▶</span>
                  <span>Play</span>
                </button>
              </div>
            </div>

            <div className="hidden min-w-0 flex-col gap-1 sm:flex">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#A3ACBF]">
                Now Selected in Speed List
              </span>
              <h3 className="truncate text-lg font-bold text-[#F4F6FA]">{active.title}</h3>
              <p className="truncate text-xs text-[#A3ACBF]">{active.subtitle || "Tamil Hit"}</p>
            </div>
          </div>
        </div>

        {/* Collapsed Vertical Tabs */}
        <div className="flex shrink-0 items-stretch">
          {list.map((item, idx) => {
            if (idx === activeIdx) return null;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className="flex w-11 shrink-0 items-center justify-center border-l border-white/[0.08] bg-[#131720] px-1 py-3 transition hover:bg-[#1B2130]"
              >
                <span
                  className="max-h-40 truncate whitespace-nowrap text-xs font-medium text-[#A3ACBF]"
                  style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                >
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

