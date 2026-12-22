"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import PaginationBar from "@/components/PaginationBar";

type SearchTab = "songs" | "albums" | "playlists" | "artists";

interface SaavnResult {
  id?: string;
  name?: string;
  title?: string;
  subtitle?: string;
  language?: string;
  url?: string;
  image?: Array<{ url?: string; link?: string }> | string;
  downloadUrl?: Array<{ url?: string; link?: string }>;
  primaryArtists?: string;
}

const TABS: { id: SearchTab; label: string }[] = [
  { id: "songs", label: "Songs" },
  { id: "albums", label: "Albums" },
  { id: "playlists", label: "Playlists" },
  { id: "artists", label: "Artists" },
];

function getImageUrl(image?: SaavnResult["image"]): string | null {
  if (!image) return null;
  if (typeof image === "string") return image;
  if (Array.isArray(image) && image.length > 0) {
    const last = image[image.length - 1];
    return last?.url || last?.link || image[0]?.url || image[0]?.link || null;
  }
  return null;
}

function getAudioUrl(downloadUrl?: SaavnResult["downloadUrl"]): string | null {
  if (!Array.isArray(downloadUrl) || downloadUrl.length === 0) return null;
  const last = downloadUrl[downloadUrl.length - 1];
  return last?.url || last?.link || downloadUrl[0]?.url || downloadUrl[0]?.link || null;
}

export default function SearchPage() {
  const [tab, setTab] = useState<SearchTab>("songs");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SaavnResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeAudio, setActiveAudio] = useState<string | null>(null);
  const [activeTitle, setActiveTitle] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q") || "";
    if (q) {
      setQuery(q);
      performSearch("songs", q);
    } else {
      performSearch("songs", "tamil");
    }
  }, []);

  useEffect(() => {
    const trimmed = query.trim() || "tamil";
    const timer = setTimeout(() => {
      performSearch(tab, trimmed);
    }, 300);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, tab]);

  async function performSearch(selectedTab: SearchTab, searchQuery: string, targetPage = 1) {
    setPage(targetPage);
    const trimmed = searchQuery.trim() || "tamil";
    setLoading(true);
    try {
      const res = await fetch(
        `/api/saavn/search/${selectedTab}?query=${encodeURIComponent(trimmed)}&page=${targetPage}&limit=70`
      );
      const json = await res.json();
      const items: SaavnResult[] = json?.data?.results || [];
      setResults(
        selectedTab === "songs" || selectedTab === "albums"
          ? items.filter((i) => !i.language || i.language.toLowerCase() === "tamil")
          : items
      );
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0D12] text-[#F4F6FA] lg:flex-row">
      {/* Minimal Left Rail (Top bar on mobile, Left rail on desktop) */}
      <aside className="flex w-full shrink-0 flex-row items-center justify-center gap-6 border-b border-white/[0.08] bg-[#0B0D12] py-3 lg:sticky lg:top-0 lg:h-screen lg:w-20 lg:flex-col lg:gap-5 lg:border-b-0 lg:border-r lg:py-6">
        <Link
          href="/"
          title="Home"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-zinc-500 transition hover:text-white"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
        <span
          title="Search"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
          </svg>
        </span>
        <Link
          href="/?tab=offline"
          title="Offline Songs"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-zinc-500 transition hover:text-white"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </aside>

      {/* Main Search Area */}
      <main className="flex-1 p-6 sm:p-10">
        <div className="flex flex-col gap-8 xl:flex-row xl:items-start">
          <div className="min-w-0 flex-1">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                performSearch(tab, query);
              }}
              className="relative"
            >
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by song, actor (e.g., Vijay, Suriya), singer, or album..."
                autoFocus
                className="h-12 w-full rounded-full border border-zinc-800 bg-zinc-900/90 px-6 text-sm text-white placeholder-zinc-500 focus:border-zinc-600 focus:outline-none"
              />
            </form>

            {/* Filter Pills */}
            <div className="mt-4 flex flex-wrap gap-2">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setTab(t.id);
                    if (query.trim()) performSearch(t.id, query);
                  }}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    tab === t.id
                      ? "bg-white text-black"
                      : "border border-zinc-800 bg-transparent text-zinc-400 hover:border-zinc-600 hover:text-white"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {activeAudio && (
              <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-zinc-800 bg-zinc-900 p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="truncate text-sm font-bold text-white">{activeTitle}</p>
                <audio controls autoPlay src={activeAudio} className="w-full sm:w-80" />
              </div>
            )}

            <div className="mt-6">
              {loading ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {Array.from({ length: 10 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="flex animate-pulse items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#131720] p-3.5"
                    >
                      <div className="h-14 w-14 shrink-0 rounded-xl bg-white/10" />
                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="h-3.5 w-3/4 rounded bg-white/10" />
                        <div className="h-3 w-1/2 rounded bg-white/5" />
                        <div className="h-6 w-14 rounded-lg bg-white/10" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : results.length === 0 ? (
                <p className="text-sm text-zinc-500">
                  Start typing to explore Tamil songs, albums, artists or playlists.
                </p>
              ) : (
                <>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {results.map((item, idx) => {
                    const title = item.name || item.title || "Untitled";
                    const img = getImageUrl(item.image);
                    const audio = getAudioUrl(item.downloadUrl);
                    return (
                      <div
                        key={item.id || idx}
                        className="flex items-center gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/80 p-3.5"
                      >
                        {img ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={img}
                            alt={title}
                            className="h-14 w-14 shrink-0 rounded-xl object-cover"
                          />
                        ) : (
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-zinc-800 text-zinc-500">
                            ♫
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <h2 className="truncate text-sm font-bold text-white">{title}</h2>
                          <p className="truncate text-xs text-zinc-400">
                            {item.primaryArtists || item.subtitle || ""}
                          </p>
                          {audio && (
                            <button
                              type="button"
                              onClick={() => {
                                setActiveAudio(audio);
                                setActiveTitle(title);
                              }}
                              className="mt-2 rounded-lg bg-white px-3 py-1 text-xs font-semibold text-black hover:bg-zinc-200"
                            >
                              Play
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <PaginationBar
                  page={page}
                  pageSize={70}
                  disablePrev={page <= 1 || loading}
                  disableNext={results.length === 0 || loading}
                  onPageSizeChange={() => {}}
                  onPrev={() => performSearch(tab, query, Math.max(1, page - 1))}
                  onNext={() => performSearch(tab, query, page + 1)}
                />
                </>
              )}
            </div>
          </div>

          {/* Right Advertisements Slot */}
          <aside className="w-full shrink-0 xl:w-80">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
              Advertisements
            </p>
            <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#131720] p-5 text-center shadow-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/ad-banner.jpg"
                alt="Sponsored by Praveen"
                className="h-80 w-full rounded-xl object-cover object-top"
              />
              <p className="mt-4 text-sm font-bold text-white">Sponsored by Praveen</p>
              <p className="mt-1 text-xs text-zinc-400">
                Full-Stack Web &amp; App Development — Next.js, React &amp; AI solutions.
              </p>
              <a
                href="https://praveenkumarselvan.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block w-full rounded-xl bg-white py-2 text-xs font-bold text-black transition hover:bg-zinc-200"
              >
                Visit Portfolio →
              </a>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

