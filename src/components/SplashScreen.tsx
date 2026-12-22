"use client";

import { useEffect, useState } from "react";

export default function SplashScreen() {
  const [visible, setVisible] = useState(false);
  const [singerImages, setSingerImages] = useState<string[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("opentune-splash-shown")) {
        return;
      }
    } catch {
      // Ignore storage errors
    }
    setVisible(true);
    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem("opentune-splash-shown", "1");
      } catch {
        // Ignore storage errors
      }
      setVisible(false);
    }, 5000);

    const singers = [
      "anirudh ravichander",
      "a.r. rahman",
      "ilaiyaraaja",
      "vijay",
      "dhanush",
      "yuvan shankar raja",
      "sid sriram",
      "harris jayaraj",
      "g.v. prakash kumar",
      "santhosh narayanan",
    ];

    Promise.all(
      singers.map((q) =>
        fetch(`/api/saavn/search/artists?query=${encodeURIComponent(q)}&limit=1`)
          .then((r) => r.json())
          .catch(() => null)
      )
    ).then((responses) => {
      const imgs = responses
        .map((json) => {
          const a = json?.data?.results?.[0];
          if (!a?.image) return null;
          if (typeof a.image === "string") return a.image;
          if (Array.isArray(a.image) && a.image.length > 0) {
            const last = a.image[a.image.length - 1];
            return last?.url || last?.link || a.image[0]?.url || null;
          }
          return null;
        })
        .filter((u): u is string => Boolean(u));
      setSingerImages(imgs);
    });

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!visible || singerImages.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % singerImages.length);
    }, 500);
    return () => clearInterval(interval);
  }, [visible, singerImages.length]);

  if (!visible) return null;

  const currentBg = singerImages[activeIdx];

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0B0D12] text-white">
      {/* Centered monochrome singer portrait */}
      {currentBg && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={currentBg}
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top grayscale contrast-125 opacity-45 transition-opacity duration-150"
        />
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D12] via-[#0B0D12]/40 to-[#0B0D12]/70" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <h1 className="text-5xl font-black uppercase tracking-tighter text-white drop-shadow-2xl sm:text-7xl">
          OPENTUNE
        </h1>
        <p className="mt-2 text-xs font-medium tracking-wide text-zinc-200 sm:text-sm">
          Spinning Up the Tracks
        </p>
      </div>

      <div className="absolute bottom-14 z-10 flex flex-col items-center gap-2">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/25 border-t-white" />
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-300">
          LOADING
        </span>
      </div>

      <p className="absolute bottom-4 z-10 text-[11px] text-zinc-400">
        Powered by{" "}
        <a
          href="https://praveenkumarselvan.vercel.app/"
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-white underline"
        >
          Praveen
        </a>
      </p>
    </div>
  );
}
