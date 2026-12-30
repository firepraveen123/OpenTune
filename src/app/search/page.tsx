"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import PaginationBar from "@/components/PaginationBar";
import { getAllOfflineSongs } from "@/lib/offlineDb";

type SearchTab = "songs" | "albums" | "playlists" | "artists" | "gaana";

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
  { id: "gaana", label: "Gaana" },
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
  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [collectionTracks, setCollectionTracks] = useState<SaavnResult[]>([]);
  const [offlineCount, setOfflineCount] = useState<number>(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  function formatTime(sec: number) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  }
  const [page, setPage] = useState(1);

  useEffect(() => {
    getAllOfflineSongs()
      .then((songs) => setOfflineCount(songs.length))
      .catch(() => setOfflineCount(0));
  }, []);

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
    async function handlePlayCollection(item: SaavnResult, fallbackTitle: string) {
    if (!item.id) return;
    setPlayingId(item.id);
    try {
      const endpoint =
        tab === "playlists"
          ? `/api/saavn/playlists?id=${encodeURIComponent(item.id)}`
          : tab === "albums"
            ? `/api/saavn/albums?id=${encodeURIComponent(item.id)}`
            : `/api/saavn/artists/${encodeURIComponent(item.id)}/songs`;
      const res = await fetch(endpoint);
      const json = await res.json();
      const tracks: SaavnResult[] = Array.isArray(json?.data?.songs) ? json.data.songs : [];
      setExpandedId(item.id);
      setCollectionTracks(tracks);
      const firstSong: SaavnResult | undefined = tracks[0];
      const songAudio = getAudioUrl(firstSong?.downloadUrl);
      if (songAudio) {
        setActiveAudio(songAudio);
        setActiveTitle(firstSong?.name || firstSong?.title || fallbackTitle);
      }
    } catch {
      // ignore fetch errors
    } finally {
      setPlayingId(null);
    }
  }

  return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, tab]);

  async function performSearch(selectedTab: SearchTab, searchQuery: string, targetPage = 1) {
    setPage(targetPage);
    const trimmed = searchQuery.trim() || "tamil";
    setLoading(true);
    try {
      if (selectedTab === "gaana") {
        const res = await fetch(`/api/gaana?key=${encodeURIComponent(trimmed)}`);
        const json = await res.json();
        const albums = Array.isArray(json?.album) ? json.album : [];
        const mapped: SaavnResult[] = albums.map(
          (a: {
            album_id?: string;
            title?: string;
            name?: string;
            artwork?: string;
            atw?: string;
            artist?: Array<{ name?: string }>;
          }) => ({
            id: a.album_id,
            name: a.title || a.name || "Untitled",
            image: a.artwork || a.atw || undefined,
            primaryArtists: Array.isArray(a.artist)
              ? a.artist.map((ar) => ar.name).filter(Boolean).join(", ")
              : "",
          })
        );
        setResults(mapped);
        return;
      }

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

  async function handlePlayCollection(item: SaavnResult, fallbackTitle: string) {
    if (!item.id) return;
    setPlayingId(item.id);
    try {
      const endpoint =
        tab === "playlists"
          ? `/api/saavn/playlists?id=${encodeURIComponent(item.id)}`
          : tab === "albums"
            ? `/api/saavn/albums?id=${encodeURIComponent(item.id)}`
            : `/api/saavn/artists/${encodeURIComponent(item.id)}/songs`;
      const res = await fetch(endpoint);
      const json = await res.json();
      const tracks: SaavnResult[] = Array.isArray(json?.data?.songs) ? json.data.songs : [];
      setExpandedId(item.id);
      setCollectionTracks(tracks);
      const firstSong: SaavnResult | undefined = tracks[0];
      const songAudio = getAudioUrl(firstSong?.downloadUrl);
      if (songAudio) {
        setActiveAudio(songAudio);
        setActiveTitle(firstSong?.name || firstSong?.title || fallbackTitle);
      }
    } catch {
      // ignore fetch errors
    } finally {
      setPlayingId(null);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0D12] text-[#F4F6FA] lg:flex-row">
      {/* Minimal Left Rail (Top bar on mobile, Left rail on desktop) */}
      <aside className="flex w-full shrink-0 flex-row items-center justify-start gap-6 border-b border-white/[0.08] bg-[#0B0D12] px-6 py-3 lg:sticky lg:top-0 lg:h-screen lg:w-20 lg:flex-col lg:justify-center lg:gap-5 lg:border-b-0 lg:border-r lg:px-0 lg:py-6">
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
          className="relative flex h-10 w-10 items-center justify-center rounded-xl text-zinc-500 transition hover:text-white"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {offlineCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#FF4D00] px-1 text-[10px] font-bold text-white">
              {offlineCount}
            </span>
          )}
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
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2">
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
              <span className="rounded-full border border-zinc-800 bg-zinc-900/90 px-3.5 py-1.5 text-xs font-semibold text-zinc-300">
                Total: {results.length}
              </span>
            </div>

            {/* Quick Category Pills */}
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                { label: "Trending Tamil", q: "latest tamil songs" },
                { label: "90s Hits", q: "90s tamil hits" },
                { label: "Tamil Melody", q: "tamil melody songs" },
                { label: "Tamil Kuthu", q: "tamil kuthu songs" },
                { label: "A.R. Rahman", q: "ar rahman tamil" },
                { label: "Yuvan Shankar Raja", q: "yuvan shankar raja tamil" },
              ].map((cat) => (
                <button
                  key={cat.label}
                  type="button"
                  onClick={() => {
                    setTab("songs");
                    setQuery(cat.q);
                    performSearch("songs", cat.q);
                  }}
                  className="rounded-full border border-zinc-800 bg-zinc-900/60 px-3 py-1 text-[11px] font-medium text-zinc-300 transition hover:border-zinc-600 hover:bg-zinc-800 hover:text-white"
                >
                  {cat.label}
                </button>
              ))}
            </div>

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
                <div className="flex min-h-[60vh] flex-col items-center justify-center">
                  <div className="flex items-end gap-1.5 h-10">
                    <span className="w-1.5 h-4 rounded-full bg-white/40 animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-8 rounded-full bg-white/70 animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-10 rounded-full bg-white animate-bounce" />
                    <span className="w-1.5 h-6 rounded-full bg-white/70 animate-bounce [animation-delay:-0.2s]" />
                    <span className="w-1.5 h-4 rounded-full bg-white/40 animate-bounce [animation-delay:-0.35s]" />
                  </div>
                  <p className="mt-4 text-sm font-medium text-zinc-400">No data found</p>
                </div>
              ) : (
                <>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {results.map((item, idx) => {
                    const title = item.name || item.title || "Untitled";
                    const img = getImageUrl(item.image);
                    const audio = getAudioUrl(item.downloadUrl);
                    async function handlePlayCollection(item: SaavnResult, fallbackTitle: string) {
    if (!item.id) return;
    setPlayingId(item.id);
    try {
      const endpoint =
        tab === "playlists"
          ? `/api/saavn/playlists?id=${encodeURIComponent(item.id)}`
          : tab === "albums"
            ? `/api/saavn/albums?id=${encodeURIComponent(item.id)}`
            : `/api/saavn/artists/${encodeURIComponent(item.id)}/songs`;
      const res = await fetch(endpoint);
      const json = await res.json();
      const tracks: SaavnResult[] = Array.isArray(json?.data?.songs) ? json.data.songs : [];
      setExpandedId(item.id);
      setCollectionTracks(tracks);
      const firstSong: SaavnResult | undefined = tracks[0];
      const songAudio = getAudioUrl(firstSong?.downloadUrl);
      if (songAudio) {
        setActiveAudio(songAudio);
        setActiveTitle(firstSong?.name || firstSong?.title || fallbackTitle);
      }
    } catch {
      // ignore fetch errors
    } finally {
      setPlayingId(null);
    }
  }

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
                          {(audio || item.id) && (() => {
                            const isCurrent =
                              (item.id && activeItemId === item.id) ||
                              (audio && activeAudio === audio);
                            const isItemPlaying = Boolean(isCurrent && isPlaying);
                            if (isCurrent && activeAudio) {
                              const progress = duration > 0 ? (currentTime / duration) * 100 : 0;
                              return (
                                <div className="mt-2.5 flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#0B0D12]/90 px-3 py-2">
                                  <audio
                                    ref={audioRef}
                                    autoPlay
                                    src={activeAudio}
                                    onPlay={() => setIsPlaying(true)}
                                    onPause={() => setIsPlaying(false)}
                                    onEnded={() => {
                                      for (let nextIdx = idx + 1; nextIdx < results.length; nextIdx++) {
                                        const nextItem = results[nextIdx];
                                        const nextAudio = getAudioUrl(nextItem.downloadUrl);
                                        if (nextAudio) {
                                          setActiveItemId(nextItem.id || null);
                                          setActiveAudio(nextAudio);
                                          setActiveTitle(nextItem.name || nextItem.title || "Untitled");
                                          return;
                                        }
                                      }
                                    }}
                                    onTimeUpdate={() =>
                                      setCurrentTime(audioRef.current?.currentTime || 0)
                                    }
                                    onLoadedMetadata={() =>
                                      setDuration(audioRef.current?.duration || 0)
                                    }
                                    className="hidden"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (!audioRef.current) return;
                                      const next = Math.max(0, audioRef.current.currentTime - 10);
                                      audioRef.current.currentTime = next;
                                      setCurrentTime(next);
                                    }}
                                    className="shrink-0 rounded-md px-1.5 py-0.5 text-[11px] font-semibold text-zinc-400 transition hover:bg-white/10 hover:text-white"
                                    title="Rewind 10s"
                                  >
                                    -10s
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (!audioRef.current) return;
                                      if (audioRef.current.paused) {
                                        audioRef.current.play();
                                      } else {
                                        audioRef.current.pause();
                                      }
                                    }}
                                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-black transition hover:scale-105"
                                    title={isItemPlaying ? "Pause" : "Play"}
                                  >
                                    {isItemPlaying ? (
                                      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                                      </svg>
                                    ) : (
                                      <svg className="h-3.5 w-3.5 translate-x-[0.5px]" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M8 5v14l11-7z" />
                                      </svg>
                                    )}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (!audioRef.current) return;
                                      const maxDur = audioRef.current.duration || duration || 0;
                                      const next = Math.min(maxDur, audioRef.current.currentTime + 10);
                                      audioRef.current.currentTime = next;
                                      setCurrentTime(next);
                                    }}
                                    className="shrink-0 rounded-md px-1.5 py-0.5 text-[11px] font-semibold text-zinc-400 transition hover:bg-white/10 hover:text-white"
                                    title="Forward 10s"
                                  >
                                    +10s
                                  </button>
                                  <div className="flex min-w-0 flex-1 items-center gap-2.5">
                                    <input
                                      type="range"
                                      min={0}
                                      max={duration || 0}
                                      value={currentTime}
                                      onChange={(e) => {
                                        const next = Number(e.target.value);
                                        setCurrentTime(next);
                                        if (audioRef.current) {
                                          audioRef.current.currentTime = next;
                                        }
                                      }}
                                      style={{
                                        background: `linear-gradient(to right, #ffffff ${progress}%, rgba(255,255,255,0.15) ${progress}%)`,
                                      }}
                                      className="h-1 w-full cursor-pointer appearance-none rounded-full accent-white"
                                    />
                                    <span className="shrink-0 text-[11px] tabular-nums text-zinc-400">
                                      {formatTime(currentTime)} / {formatTime(duration)}
                                    </span>
                                  </div>
                                </div>
                              );
                            }
                            return (
                              <button
                                type="button"
                                disabled={playingId === item.id}
                                onClick={() => {
                                  if (isCurrent && audioRef.current) {
                                    if (audioRef.current.paused) {
                                      audioRef.current.play();
                                    } else {
                                      audioRef.current.pause();
                                    }
                                    return;
                                  }
                                  if (audio) {
                                    setActiveItemId(item.id || null);
                                    setActiveAudio(audio);
                                    setActiveTitle(title);
                                  } else {
                                    setActiveItemId(item.id || null);
                                    handlePlayCollection(item, title);
                                  }
                                }}
                                className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1 text-xs font-semibold text-black hover:bg-zinc-200 disabled:opacity-50"
                              >
                                {playingId === item.id ? (
                                  "Loading..."
                                ) : isItemPlaying ? (
                                  <>
                                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                                      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                                    </svg>
                                    <span>Pause</span>
                                  </>
                                ) : (
                                  <>
                                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                                      <path d="M8 5v14l11-7z" />
                                    </svg>
                                    <span>Play</span>
                                  </>
                                )}
                              </button>
                            );
                          })()}
                          {expandedId === item.id && collectionTracks.length > 0 && (
                            <div className="mt-3 space-y-1.5 border-t border-zinc-800 pt-2.5">
                              {collectionTracks.map((track, tIdx) => {
                                const trackAudio = getAudioUrl(track.downloadUrl);
                                const trackTitle = track.name || track.title || `Track ${tIdx + 1}`;
                                return (
                                  <div
                                    key={track.id || tIdx}
                                    className="flex items-center justify-between gap-2 rounded-lg bg-[#0B0D12]/70 px-2.5 py-1.5 text-xs"
                                  >
                                    <span className="truncate text-zinc-200">
                                      {tIdx + 1}. {trackTitle}
                                    </span>
                                    {trackAudio && (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setActiveItemId(item.id || null);
                                          setActiveAudio(trackAudio);
                                          setActiveTitle(trackTitle);
                                        }}
                                        className="shrink-0 rounded bg-white px-2 py-0.5 text-[11px] font-semibold text-black hover:bg-zinc-200"
                                      >
                                        Play
                                      </button>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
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
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

