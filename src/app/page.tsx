"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ArtistsRow, { ArtistOption } from "@/components/ArtistsRow";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import PaginationBar from "@/components/PaginationBar";
import PlayerDetailView from "@/components/PlayerDetailView";
import ScrollCrawlSection from "@/components/ScrollCrawlSection";
import ShowcaseRow, { ShowcaseItem } from "@/components/ShowcaseRow";
import SpeedListSection from "@/components/SpeedListSection";
import SplashScreen from "@/components/SplashScreen";
import SongCard from "@/components/SongCard";
import VideoPlayer from "@/components/VideoPlayer";
import {
  clearAllOfflineSongs,
  getAllOfflineSongs,
  OfflineSongRecord,
  removeOfflineSong,
  saveOfflineSong,
} from "@/lib/offlineDb";

type SearchCategory = "songs" | "albums" | "artists" | "playlists" | "gaana" | "videos" | "offline" | "settings";

interface TamilVideoItem {
  id: string;
  title: string;
  movieName: string;
  category: "Melody" | "Love" | "Kuthu" | "Mass" | "Evergreen" | "Folk";
  youtubeVideoId: string;
  quality: "2160p" | "1080p" | "720p";
  is4KVerified: boolean;
}

const INITIAL_TAMIL_VIDEOS: TamilVideoItem[] = [
  {
    id: "vid-1",
    title: "Naa Ready (From \"Leo\")",
    movieName: "Leo",
    category: "Mass",
    youtubeVideoId: "3wDiqlTNlfQ",
    quality: "2160p",
    is4KVerified: true,
  },
  {
    id: "vid-2",
    title: "Kaavaalaa (From \"Jailer\")",
    movieName: "Jailer",
    category: "Kuthu",
    youtubeVideoId: "l8zlKap1JEo",
    quality: "2160p",
    is4KVerified: true,
  },
  {
    id: "vid-3",
    title: "Hukum - Thalaivar Alappara",
    movieName: "Jailer",
    category: "Mass",
    youtubeVideoId: "1F3hm6MfR1k",
    quality: "1080p",
    is4KVerified: false,
  },
  {
    id: "vid-4",
    title: "Vaa Vaathi (From \"Vaathi\")",
    movieName: "Vaathi",
    category: "Melody",
    youtubeVideoId: "592mNGkpYig",
    quality: "1080p",
    is4KVerified: false,
  },
];

interface ImageItem {
  quality?: string;
  url?: string;
  link?: string;
}

interface DownloadItem {
  quality?: string;
  url?: string;
  link?: string;
}

interface SaavnItem {
  id?: string;
  name?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  type?: string;
  year?: string;
  language?: string;
  url?: string;
  image?: ImageItem[] | string;
  downloadUrl?: DownloadItem[];
  artists?: {
    primary?: Array<{ name?: string }>;
  };
  primaryArtists?: string;
}

const SHOW_OFFLINE_DELETE_CONTROLS = false;

const CATEGORIES: { id: SearchCategory; label: string; icon: string }[] = [
  { id: "songs", label: "Home", icon: "⌂" },
  { id: "offline", label: "Library", icon: "▤" },
];

const AVAILABLE_LANGUAGES = ["Tamil", "English", "Telugu", "Hindi", "Malayalam"];

function decodeHtml(text: string): string {
  return text
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function getImageUrl(image?: ImageItem[] | string): string | null {
  if (!image) return null;
  if (typeof image === "string") return image;
  if (Array.isArray(image) && image.length > 0) {
    const last = image[image.length - 1];
    return last?.url || last?.link || image[0]?.url || image[0]?.link || null;
  }
  return null;
}

function getAudioUrl(downloadUrl?: DownloadItem[]): string | null {
  if (!Array.isArray(downloadUrl) || downloadUrl.length === 0) return null;
  const preferred = downloadUrl[downloadUrl.length - 1];
  return preferred?.url || preferred?.link || downloadUrl[0]?.url || downloadUrl[0]?.link || null;
}

function getSubtitle(item: SaavnItem): string {
  const raw =
    item.primaryArtists ||
    (item.artists?.primary?.length
      ? item.artists.primary
          .map((a) => a.name)
          .filter(Boolean)
          .join(", ")
      : item.subtitle || item.description || item.language || item.type || "");
  return decodeHtml(raw);
}

export default function Home() {
  const [category, setCategory] = useState<SearchCategory>("songs");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SaavnItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeAudioUrl, setActiveAudioUrl] = useState<string | null>(null);
  const [activeTitle, setActiveTitle] = useState<string | null>(null);
  const [activeArt, setActiveArt] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [showFullPlayer, setShowFullPlayer] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [offlineSongs, setOfflineSongs] = useState<OfflineSongRecord[]>([]);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savingAllStatus, setSavingAllStatus] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(70);
  const [totalResults, setTotalResults] = useState<number | null>(null);
  const [showAdBanner, setShowAdBanner] = useState(true);
  const [showProModal, setShowProModal] = useState(false);
  const [actorOptions, setActorOptions] = useState<string[]>([]);
  const [singerOptions, setSingerOptions] = useState<string[]>([]);
  const [artistCards, setArtistCards] = useState<ArtistOption[]>([]);
  const [topHits, setTopHits] = useState<ShowcaseItem[]>([]);
  const [trendingSongs, setTrendingSongs] = useState<ShowcaseItem[]>([]);
  const [oldTamilSongs, setOldTamilSongs] = useState<ShowcaseItem[]>([]);
  const [melodySongs, setMelodySongs] = useState<ShowcaseItem[]>([]);
  const [kuthuSongs, setKuthuSongs] = useState<ShowcaseItem[]>([]);
  const [arrSongs, setArrSongs] = useState<ShowcaseItem[]>([]);
  const [yuvanSongs, setYuvanSongs] = useState<ShowcaseItem[]>([]);
  const [showcaseQueue, setShowcaseQueue] = useState<ShowcaseItem[]>([]);
  const [showcaseQueueIndex, setShowcaseQueueIndex] = useState<number | null>(null);
  const [openDropdown, setOpenDropdown] = useState<"actor" | "singer" | null>(null);
  const [selectedActor, setSelectedActor] = useState<string>("");
  const [selectedSinger, setSelectedSinger] = useState<string>("");
  const [dropdownFilter, setDropdownFilter] = useState("");
  const [videos, setVideos] = useState<TamilVideoItem[]>(INITIAL_TAMIL_VIDEOS);
  const [activeVideo, setActiveVideo] = useState<TamilVideoItem | null>(null);
  const [newVideoTitle, setNewVideoTitle] = useState("");
  const [newVideoMovie, setNewVideoMovie] = useState("");
  const [newVideoId, setNewVideoId] = useState("");
  const [newVideoQuality, setNewVideoQuality] = useState<"2160p" | "1080p" | "720p">("2160p");
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  function isAllowedLanguage(item: SaavnItem): boolean {
    if (!item.language) return true;
    return item.language.toLowerCase() === "tamil";
  }
  const dropdownContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownContainerRef.current &&
        !dropdownContainerRef.current.contains(e.target as Node)
      ) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    async function loadDynamicFilters() {
      try {
        const [singersRes, actorsRes, hitsRes, trendingRes] = await Promise.all([
          fetch("/api/saavn/search/artists?query=tamil&limit=25"),
          fetch("/api/saavn/search/artists?query=tamil+actor&limit=25"),
          fetch("/api/saavn/search/songs?query=tamil+hits&limit=70"),
          fetch("/api/saavn/search/songs?query=tamil+trending&limit=70"),
        ]);
        const [singersJson, actorsJson, hitsJson, trendingJson] = await Promise.all([
          singersRes.json().catch(() => null),
          actorsRes.json().catch(() => null),
          hitsRes.json().catch(() => null),
          trendingRes.json().catch(() => null),
        ]);
        const singerNames = Array.from(
          new Set(
            ((singersJson?.data?.results || []) as SaavnItem[])
              .map((a) => decodeHtml(a.name || a.title || "").trim())
              .filter(Boolean)
          )
        );
        const actorNames = Array.from(
          new Set(
            ((actorsJson?.data?.results || []) as SaavnItem[])
              .map((a) => decodeHtml(a.name || a.title || "").trim())
              .filter(Boolean)
          )
        );
        setSingerOptions(singerNames);
        setActorOptions(actorNames);
        const tamilQueries = [
          "anirudh ravichander",
          "a.r. rahman",
          "ilaiyaraaja",
          "vijay",
          "dhanush",
          "ajith kumar",
          "rajinikanth",
          "suriya",
          "sivakarthikeyan",
          "nayanthara",
          "trisha krishnan",
          "samantha",
          "sai pallavi",
          "shruti haasan",
          "yuvan shankar raja",
          "sid sriram",
          "harris jayaraj",
          "g.v. prakash kumar",
          "santhosh narayanan",
          "shreya ghoshal",
          "chinmayi",
          "s.p. balasubrahmanyam",
          "k.s. chithra",
        ];
        const artistResponses = await Promise.all(
          tamilQueries.map((q) =>
            fetch(`/api/saavn/search/artists?query=${encodeURIComponent(q)}&limit=1`)
              .then((r) => r.json())
              .catch(() => null)
          )
        );
        const tamilArtistCards: ArtistOption[] = artistResponses
          .map((json) => (json?.data?.results?.[0] as SaavnItem | undefined))
          .filter((a): a is SaavnItem => Boolean(a))
          .map((a) => ({
            name: decodeHtml(a.name || a.title || "").trim(),
            imageUrl: getImageUrl(a.image),
          }))
          .filter((a) => Boolean(a.name));
        setArtistCards(tamilArtistCards);
        const mapShowcase = (json: { data?: { results?: SaavnItem[] } } | null): ShowcaseItem[] =>
          ((json?.data?.results || []) as SaavnItem[]).map((s, idx) => ({
            id: s.id || `show-${idx}`,
            title: decodeHtml(s.name || s.title || "Untitled"),
            subtitle: getSubtitle(s),
            imageUrl: getImageUrl(s.image),
            audioUrl: getAudioUrl(s.downloadUrl),
          }));
        setTopHits(mapShowcase(hitsJson));
        setTrendingSongs(mapShowcase(trendingJson));
        const [oldJson, melodyJson, kuthuJson, arrJson, yuvanJson] = await Promise.all([
          fetch("/api/saavn/search/songs?query=90s%20tamil%20hits&limit=100").then((r) => r.json()).catch(() => null),
          fetch("/api/saavn/search/songs?query=tamil%20melody%20songs&limit=100").then((r) => r.json()).catch(() => null),
          fetch("/api/saavn/search/songs?query=tamil%20kuthu%20songs&limit=100").then((r) => r.json()).catch(() => null),
          fetch("/api/saavn/search/songs?query=ar%20rahman%20tamil&limit=100").then((r) => r.json()).catch(() => null),
          fetch("/api/saavn/search/songs?query=yuvan%20shankar%20raja%20tamil&limit=100").then((r) => r.json()).catch(() => null),
        ]);
        setOldTamilSongs(mapShowcase(oldJson));
        setMelodySongs(mapShowcase(melodyJson));
        setKuthuSongs(mapShowcase(kuthuJson));
        setArrSongs(mapShowcase(arrJson));
        setYuvanSongs(mapShowcase(yuvanJson));
      } catch {
        // Ignore filter fetch errors
      }
    }
    loadDynamicFilters();
  }, []);

  async function refreshOfflineSongs() {
    try {
      const saved = await getAllOfflineSongs();
      setOfflineSongs(saved);
    } catch {
      // Ignore IndexedDB errors during SSR or restricted contexts
    }
  }

  useEffect(() => {
    refreshOfflineSongs();
  }, []);

  async function handleSaveOffline(item: SaavnItem, idx: number) {
    const audioUrl = getAudioUrl(item.downloadUrl);
    if (!audioUrl) return;
    const id = item.id || `${item.name || item.title || "song"}-${idx}`;
    setSavingId(id);
    setError(null);
    try {
      const res = await fetch(audioUrl);
      if (!res.ok) throw new Error("Failed to download audio file.");
      const blob = await res.blob();
      await saveOfflineSong({
        id,
        title: decodeHtml(item.name || item.title || "Untitled"),
        subtitle: getSubtitle(item),
        artUrl: getImageUrl(item.image),
        audioBlob: blob,
        savedAt: Date.now(),
      });
      await refreshOfflineSongs();
    } catch (err) {
      setError(
        err instanceof Error
          ? `Offline save failed: ${err.message}`
          : "Could not save song for offline playback."
      );
    } finally {
      setSavingId(null);
    }
  }

  async function handleImportLocalFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    for (const file of Array.from(files)) {
      const cleanName = file.name.replace(/\.[^/.]+$/, "");
      await saveOfflineSong({
        id: `local-${Date.now()}-${file.name}`,
        title: cleanName,
        subtitle: "Imported Local Audio",
        artUrl: null,
        audioBlob: file,
        savedAt: Date.now(),
      });
    }
    await refreshOfflineSongs();
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleRemoveOffline(id: string) {
    await removeOfflineSong(id);
    await refreshOfflineSongs();
  }

  async function handleSaveAllTamilOffline(sourceItems?: SaavnItem[]) {
    setError(null);
    let itemsToSave = sourceItems;

    if (!itemsToSave || itemsToSave.length === 0) {
      setSavingAllStatus("Fetching Tamil songs...");
      const collected: SaavnItem[] = [];
      const seenIds = new Set<string>();
      try {
        for (let p = 1; p <= 5; p++) {
          const res = await fetch(`/api/saavn/search/songs?query=tamil&page=${p}&limit=70`);
          const payload = await res.json();
          const pageItems: SaavnItem[] =
            payload?.data?.results ||
            payload?.results ||
            (Array.isArray(payload?.data) ? payload.data : []) ||
            [];
          if (pageItems.length === 0) break;
          for (const item of pageItems) {
            if (!isAllowedLanguage(item)) continue;
            const id = item.id || item.name || item.title || "";
            if (id && !seenIds.has(id)) {
              seenIds.add(id);
              collected.push(item);
            }
          }
        }
        itemsToSave = collected;
      } catch {
        setError("Failed to fetch Tamil songs for offline saving.");
        setSavingAllStatus(null);
        return;
      }
    }

    const existingIds = new Set(offlineSongs.map((s) => s.id));
    const playable = (itemsToSave || []).filter((item, idx) => {
      const id = item.id || `${item.name || item.title || "song"}-${idx}`;
      return Boolean(getAudioUrl(item.downloadUrl)) && !existingIds.has(id);
    });
    if (playable.length === 0) {
      setSavingAllStatus(null);
      return;
    }

    let savedCount = 0;
    for (let i = 0; i < playable.length; i++) {
      const item = playable[i];
      const audioUrl = getAudioUrl(item.downloadUrl);
      if (!audioUrl) continue;
      const id = item.id || `${item.name || item.title || "song"}-${i}`;
      setSavingAllStatus(`Saving ${i + 1} / ${playable.length}...`);
      try {
        const res = await fetch(audioUrl);
        if (!res.ok) continue;
        const blob = await res.blob();
        await saveOfflineSong({
          id,
          title: decodeHtml(item.name || item.title || "Untitled"),
          subtitle: getSubtitle(item),
          artUrl: getImageUrl(item.image),
          audioBlob: blob,
          savedAt: Date.now(),
        });
        savedCount++;
      } catch {
        // Skip individual song if download fails
      }
    }

    await refreshOfflineSongs();
    setSavingAllStatus(savedCount > 0 ? null : "Could not save songs offline.");
  }

  function playOfflineAtIndex(index: number) {
    const record = offlineSongs[index];
    if (!record) return;
    const objectUrl = URL.createObjectURL(record.audioBlob);
    setActiveAudioUrl(objectUrl);
    setActiveTitle(record.title);
    setActiveArt(record.artUrl);
    setActiveIndex(index);
  }

  function playSongAtIndex(index: number) {
    const item = results[index];
    if (!item) return;
    const audioUrl = getAudioUrl(item.downloadUrl);
    if (!audioUrl) return;
    setActiveAudioUrl(audioUrl);
    setActiveTitle(decodeHtml(item.name || item.title || "Untitled"));
    setActiveArt(getImageUrl(item.image));
    setActiveIndex(index);
  }

  function playFromShowcase(items: ShowcaseItem[], item: ShowcaseItem) {
    if (!item.audioUrl) return;
    setActiveAudioUrl(item.audioUrl);
    setActiveTitle(item.title);
    setActiveArt(item.imageUrl);
    setActiveIndex(null);
    setShowcaseQueue(items);
    const idx = items.findIndex((x) => x.id === item.id);
    setShowcaseQueueIndex(idx >= 0 ? idx : 0);
  }

  function playNextSong() {
    if (category === "offline") {
      if (offlineSongs.length === 0) return;
      const nextIdx = activeIndex === null ? 0 : activeIndex + 1;
      if (nextIdx < offlineSongs.length) playOfflineAtIndex(nextIdx);
      return;
    }
    if (showcaseQueueIndex !== null && showcaseQueue.length > 0) {
      for (let i = showcaseQueueIndex + 1; i < showcaseQueue.length; i++) {
        if (showcaseQueue[i].audioUrl) {
          playFromShowcase(showcaseQueue, showcaseQueue[i]);
          return;
        }
      }
      return;
    }
    const startIdx = activeIndex === null ? 0 : activeIndex + 1;
    for (let i = startIdx; i < results.length; i++) {
      if (getAudioUrl(results[i].downloadUrl)) {
        playSongAtIndex(i);
        return;
      }
    }
  }

  function playPrevSong() {
    if (category === "offline") {
      if (offlineSongs.length === 0) return;
      const prevIdx = activeIndex === null ? 0 : activeIndex - 1;
      if (prevIdx >= 0) playOfflineAtIndex(prevIdx);
      return;
    }
    if (showcaseQueueIndex !== null && showcaseQueue.length > 0) {
      for (let i = showcaseQueueIndex - 1; i >= 0; i--) {
        if (showcaseQueue[i].audioUrl) {
          playFromShowcase(showcaseQueue, showcaseQueue[i]);
          return;
        }
      }
      return;
    }
    const startIdx = activeIndex === null ? results.length - 1 : activeIndex - 1;
    for (let i = startIdx; i >= 0; i--) {
      if (getAudioUrl(results[i].downloadUrl)) {
        playSongAtIndex(i);
        return;
      }
    }
  }

  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    if (!activeAudioUrl) return;

    navigator.mediaSession.metadata = new MediaMetadata({
      title: activeTitle || "OpenTune",
      artist: "OpenTune",
      artwork: activeArt
        ? [{ src: activeArt, sizes: "512x512", type: "image/jpeg" }]
        : [{ src: "/og-image.png", sizes: "512x512", type: "image/png" }],
    });

    navigator.mediaSession.setActionHandler("play", () => {
      audioRef.current?.play();
    });
    navigator.mediaSession.setActionHandler("pause", () => {
      audioRef.current?.pause();
    });
    navigator.mediaSession.setActionHandler("previoustrack", () => {
      playPrevSong();
    });
    navigator.mediaSession.setActionHandler("nexttrack", () => {
      playNextSong();
    });
  });

  async function runSearch(
    selectedCategory: SearchCategory,
    searchQuery: string,
    targetPage = 1,
    targetLimit = pageSize
  ) {
    setPage(targetPage);
    if (selectedCategory === "offline") {
      await refreshOfflineSongs();
      return;
    }
    if (selectedCategory === "videos") {
      return;
    }
    const trimmed = searchQuery.trim() || "tamil";

    setLoading(true);
    setError(null);

    try {
      const endpointCategory = selectedCategory === "gaana" ? "songs" : selectedCategory;
      const effectiveQuery =
        selectedCategory === "gaana" && !trimmed.toLowerCase().includes("gaana")
          ? `${trimmed} gaana`
          : trimmed;

      const res = await fetch(
        `/api/saavn/search/${endpointCategory}?query=${encodeURIComponent(effectiveQuery)}&page=${targetPage}&limit=${targetLimit}`
      );
      const payload = await res.json();

      if (!res.ok) {
        setError(payload?.error || "Failed to fetch results from JioSaavn API.");
        setResults([]);
        return;
      }

      const rawItems: SaavnItem[] =
        payload?.data?.results ||
        payload?.results ||
        (Array.isArray(payload?.data) ? payload.data : []) ||
        [];

      const items =
        selectedCategory === "songs" || selectedCategory === "gaana" || selectedCategory === "albums"
          ? rawItems.filter(isAllowedLanguage)
          : rawItems;

      setResults(items);
      setTotalResults(typeof payload?.data?.total === "number" ? payload.data.total : items.length);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error while searching.");
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    runSearch(category, query);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    runSearch(category, query);
  }

  return (
    <div className="relative min-h-screen bg-[#0B0D12] text-[#F4F6FA]">
      <SplashScreen />
      {/* Background Ambient Video (place your MP4 at public/bg-video.mp4) */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="pointer-events-none fixed inset-0 z-0 h-full w-full object-cover"
        src="/bg-video.mp4"
      />
      <div className="relative z-10 flex min-h-screen flex-col lg:flex-row">
        {/* Left App Sidebar (Minimal Icon Rail) */}
        <aside className="group flex w-full shrink-0 flex-row items-center justify-between border-b border-white/[0.08] bg-[#0B0D12] px-3 py-2 text-[#F4F6FA] lg:sticky lg:top-0 lg:z-30 lg:h-screen lg:w-20 lg:flex-col lg:justify-center lg:border-b-0 lg:border-r lg:px-0 lg:py-6">
          <nav aria-label="Main Menu" className="flex gap-3 overflow-visible lg:flex-col lg:items-center lg:gap-5">
            <button
              type="button"
              title="Home"
              onClick={() => setCategory("songs")}
              className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                category === "songs" ? "text-white" : "text-zinc-500 hover:text-white"
              }`}
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span
                className={`pointer-events-none absolute left-16 z-40 hidden whitespace-nowrap text-sm font-bold opacity-0 drop-shadow transition-opacity duration-150 lg:block lg:group-hover:opacity-100 ${
                  category === "songs" ? "text-white" : "text-zinc-400"
                }`}
              >
                Home
              </span>
            </button>

            <Link
              href="/search"
              title="Search"
              className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-zinc-500 transition hover:text-white"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
              </svg>
              <span className="pointer-events-none absolute left-16 z-40 hidden whitespace-nowrap text-sm font-bold text-zinc-400 opacity-0 drop-shadow transition-opacity duration-150 lg:block lg:group-hover:opacity-100">
                Search
              </span>
            </Link>

            <button
              type="button"
              title="Offline Songs"
              onClick={() => setCategory("offline")}
              className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                category === "offline" ? "text-white" : "text-zinc-500 hover:text-white"
              }`}
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span
                className={`pointer-events-none absolute left-16 z-40 hidden whitespace-nowrap text-sm font-bold opacity-0 drop-shadow transition-opacity duration-150 lg:block lg:group-hover:opacity-100 ${
                  category === "offline" ? "text-white" : "text-zinc-400"
                }`}
              >
                Offline
              </span>
              {offlineSongs.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FF4D00] px-1 text-[9px] font-bold text-white">
                  {offlineSongs.length}
                </span>
              )}
            </button>
          </nav>
        </aside>

        {/* Center Content Area */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Minimal Top Navbar with Search on Right */}
          <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0B0D12]/90 px-4 py-3 backdrop-blur-md sm:px-6">
            <div className="flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.png"
                alt="OpenTune Logo"
                className="h-8 w-8 rounded-lg object-cover shadow-sm"
              />
              <span className="text-sm font-bold tracking-tight text-[#F4F6FA]">OpenTune</span>
            </div>
          </div>
          {/* Main Workspace + Right Player */}
          <main className="flex-1 p-4 sm:p-6">

            {error && (
              <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 shadow-sm">
                <p className="font-semibold">API Error</p>
                <p className="mt-1 text-red-700">{error}</p>
              </div>
            )}

            {activeAudioUrl && showFullPlayer ? (
              <PlayerDetailView
                title={activeTitle || "Now Playing"}
                subtitle={
                  activeIndex !== null && results[activeIndex]
                    ? getSubtitle(results[activeIndex])
                    : "Tamil Music"
                }
                imageUrl={activeArt}
                audioUrl={activeAudioUrl}
                tracks={results.map((r, i) => ({
                  id: r.id || `track-${i}`,
                  title: decodeHtml(r.name || r.title || "Untitled"),
                  subtitle: getSubtitle(r),
                  imageUrl: getImageUrl(r.image),
                  audioUrl: getAudioUrl(r.downloadUrl),
                }))}
                activeTrackId={
                  activeIndex !== null && results[activeIndex]
                    ? results[activeIndex].id
                    : undefined
                }
                onBack={() => {
                  setShowFullPlayer(false);
                }}
                onSelectTrack={(track) => {
                  if (!track.audioUrl) return;
                  const foundIdx = results.findIndex((r, i) => (r.id || `track-${i}`) === track.id);
                  setActiveAudioUrl(track.audioUrl);
                  setActiveTitle(track.title);
                  setActiveArt(track.imageUrl);
                  setActiveIndex(foundIdx >= 0 ? foundIdx : null);
                }}
                onNext={playNextSong}
                onShuffle={() => {
                  const playable = results
                    .map((r, i) => ({ r, i, url: getAudioUrl(r.downloadUrl) }))
                    .filter((x) => Boolean(x.url));
                  if (playable.length === 0) return;
                  const pick = playable[Math.floor(Math.random() * playable.length)];
                  playSongAtIndex(pick.i);
                }}
              />
            ) : (
            <div className="flex flex-col gap-6 xl:flex-row xl:items-start">
              {/* Results Column */}
              <div className="min-w-0 flex-1">
                {category === "songs" && (
                  <>
                    <HeroSection
                      items={
                        artistCards.length >= 5
                          ? artistCards.slice(0, 20).map((a, i) => ({
                              id: `hero-artist-${i}`,
                              title: a.name,
                              subtitle: "Tamil Artist",
                              imageUrl: a.imageUrl ?? null,
                              audioUrl: null,
                            }))
                          : topHits
                      }
                      onExplore={() => {
                        const first = topHits.find((t) => t.audioUrl);
                        if (first?.audioUrl) {
                          setActiveAudioUrl(first.audioUrl);
                          setActiveTitle(first.title);
                          setActiveArt(first.imageUrl);
                          setActiveIndex(null);
                        }
                      }}
                    />
                    <SpeedListSection
                      items={topHits}
                      onPlay={(item) => {
                        if (!item.audioUrl) return;
                        setActiveAudioUrl(item.audioUrl);
                        setActiveTitle(item.title);
                        setActiveArt(item.imageUrl);
                        setActiveIndex(null);
                      }}
                    />
                    <ShowcaseRow
                      title="Top Hits"
                      items={topHits}
                      onPlay={(item) => playFromShowcase(topHits, item)}
                    />
                    <ShowcaseRow
                      title="Trending Now"
                      items={trendingSongs}
                      onPlay={(item) => playFromShowcase(trendingSongs, item)}
                    />
                    <ShowcaseRow
                      title="Old Tamil Hits"
                      items={oldTamilSongs}
                      onPlay={(item) => playFromShowcase(oldTamilSongs, item)}
                    />
                    <ShowcaseRow
                      title="Tamil Melody"
                      items={melodySongs}
                      onPlay={(item) => playFromShowcase(melodySongs, item)}
                    />
                    <ShowcaseRow
                      title="Tamil Kuthu / Dance"
                      items={kuthuSongs}
                      onPlay={(item) => playFromShowcase(kuthuSongs, item)}
                    />
                    <ShowcaseRow
                      title="A.R. Rahman Hits"
                      items={arrSongs}
                      onPlay={(item) => playFromShowcase(arrSongs, item)}
                    />
                    <ShowcaseRow
                      title="Yuvan Shankar Raja Hits"
                      items={yuvanSongs}
                      onPlay={(item) => playFromShowcase(yuvanSongs, item)}
                    />
                    {artistCards.length > 0 && (
                      <ArtistsRow
                        title="ARTISTS"
                        artists={artistCards}
                        onSelectArtist={(name) => {
                          setSelectedSinger(name);
                          setQuery(name);
                          runSearch("songs", name, 1);
                        }}
                      />
                    )}
                  </>
                )}
                {category === "settings" ? (
                  <div className="max-w-3xl space-y-6">
                    <h2 className="text-2xl font-extrabold tracking-tight text-white">Settings</h2>

                    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/80 p-5">
                      <div>
                        <p className="text-sm font-bold text-white">Sign in to PV Isai</p>
                        <p className="text-xs text-zinc-400">
                          Keep your playlists and favorites on every device.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowProModal(true)}
                        className="rounded-full bg-white px-5 py-2 text-xs font-bold text-black transition hover:bg-zinc-200"
                      >
                        Sign in with Google
                      </button>
                    </div>

                    <div className="space-y-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                        Playback
                      </p>
                      <div className="divide-y divide-zinc-800 rounded-2xl border border-zinc-800 bg-zinc-900/80">
                        <div className="flex items-center justify-between p-5">
                          <div>
                            <p className="text-sm font-semibold text-white">Audio quality</p>
                            <p className="text-xs text-zinc-400">
                              Smart Stream lowers bitrate only when your connection struggles.
                            </p>
                          </div>
                          <span className="rounded-full border border-zinc-700 bg-zinc-950 px-3.5 py-1.5 text-xs font-semibold text-white">
                            Smart Stream
                          </span>
                        </div>
                        <div className="flex items-center justify-between p-5">
                          <div>
                            <p className="text-sm font-semibold text-white">Add to queue</p>
                            <p className="text-xs text-zinc-400">
                              Where a song goes when you add it to the queue.
                            </p>
                          </div>
                          <span className="rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-black">
                            At the end
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : category === "videos" ? (
                  <div className="space-y-6">
                    {activeVideo && (
                      <div className="rounded-3xl border border-[#62A7EA]/40 bg-white/95 p-4 shadow-lg backdrop-blur-md">
                        <div className="mb-3 flex items-center justify-between">
                          <div>
                            <span className="rounded-full bg-[#F2EA1E] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#0C1B48]">
                              {activeVideo.quality} {activeVideo.is4KVerified ? "• 4K Verified" : ""}
                            </span>
                            <h2 className="mt-1.5 text-lg font-bold text-[#0C1B48]">
                              {activeVideo.title}
                            </h2>
                            <p className="text-xs text-slate-500">
                              Movie: {activeVideo.movieName} • {activeVideo.category}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setActiveVideo(null)}
                            className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-200"
                          >
                            Close
                          </button>
                        </div>
                        <VideoPlayer videoId={activeVideo.youtubeVideoId} title={activeVideo.title} />
                      </div>
                    )}

                    {/* Add Authorized YouTube Video Form */}
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!newVideoTitle.trim() || !newVideoId.trim()) return;
                        const cleanId = newVideoId.trim().replace(/^.*v=/, "").split("&")[0];
                        const created: TamilVideoItem = {
                          id: `vid-${Date.now()}`,
                          title: newVideoTitle.trim(),
                          movieName: newVideoMovie.trim() || "Tamil Movie",
                          category: "Melody",
                          youtubeVideoId: cleanId,
                          quality: newVideoQuality,
                          is4KVerified: newVideoQuality === "2160p",
                        };
                        setVideos((prev) => [created, ...prev]);
                        setActiveVideo(created);
                        setNewVideoTitle("");
                        setNewVideoMovie("");
                        setNewVideoId("");
                      }}
                      className="grid grid-cols-1 gap-2.5 rounded-2xl border border-[#62A7EA]/40 bg-white/95 p-4 shadow-sm sm:grid-cols-5"
                    >
                      <input
                        type="text"
                        value={newVideoTitle}
                        onChange={(e) => setNewVideoTitle(e.target.value)}
                        placeholder="Video title..."
                        className="rounded-xl border border-slate-200 px-3 py-2 text-xs text-[#0C1B48] focus:border-[#0C1B48] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={newVideoMovie}
                        onChange={(e) => setNewVideoMovie(e.target.value)}
                        placeholder="Movie name..."
                        className="rounded-xl border border-slate-200 px-3 py-2 text-xs text-[#0C1B48] focus:border-[#0C1B48] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={newVideoId}
                        onChange={(e) => setNewVideoId(e.target.value)}
                        placeholder="YouTube Video ID..."
                        className="rounded-xl border border-slate-200 px-3 py-2 text-xs text-[#0C1B48] focus:border-[#0C1B48] focus:outline-none"
                      />
                      <select
                        value={newVideoQuality}
                        onChange={(e) =>
                          setNewVideoQuality(e.target.value as "2160p" | "1080p" | "720p")
                        }
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0C1B48] focus:border-[#0C1B48] focus:outline-none"
                      >
                        <option value="2160p">4K (2160p)</option>
                        <option value="1080p">Full HD (1080p)</option>
                        <option value="720p">HD (720p)</option>
                      </select>
                      <button
                        type="submit"
                        className="rounded-xl bg-[#0C1B48] px-4 py-2 text-xs font-semibold text-[#F2EA1E] shadow-sm transition hover:bg-[#0C1B48]/90"
                      >
                        + Add Video
                      </button>
                    </form>

                    {/* Video Grid */}
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {videos
                        .filter(
                          (v) =>
                            !query.trim() ||
                            v.title.toLowerCase().includes(query.toLowerCase()) ||
                            v.movieName.toLowerCase().includes(query.toLowerCase())
                        )
                        .map((vid) => (
                          <div
                            key={vid.id}
                            className={`overflow-hidden rounded-2xl border bg-white/95 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                              activeVideo?.id === vid.id
                                ? "border-[#62A7EA] ring-2 ring-[#62A7EA]/40"
                                : "border-slate-200"
                            }`}
                          >
                            <div className="relative aspect-video w-full bg-slate-900">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={`https://img.youtube.com/vi/${vid.youtubeVideoId}/hqdefault.jpg`}
                                alt={vid.title}
                                className="h-full w-full object-cover"
                              />
                              <span className="absolute left-3 top-3 rounded-md bg-[#0C1B48]/90 px-2 py-0.5 text-[10px] font-bold text-[#F2EA1E]">
                                {vid.quality}
                              </span>
                            </div>
                            <div className="flex items-center justify-between gap-3 p-3.5">
                              <div className="min-w-0">
                                <h3 className="truncate text-sm font-bold text-[#0C1B48]">
                                  {vid.title}
                                </h3>
                                <p className="truncate text-xs text-slate-500">
                                  {vid.movieName} • {vid.category}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => setActiveVideo(vid)}
                                className="shrink-0 rounded-xl bg-[#0C1B48] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#0C1B48]/90"
                              >
                                ▶ Watch
                              </button>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                ) : category === "offline" ? (
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h2 className="text-2xl font-extrabold tracking-tight text-white">
                        Your Library
                      </h2>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          disabled={Boolean(savingAllStatus)}
                          onClick={() => handleSaveAllTamilOffline()}
                          className="rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800 disabled:opacity-50"
                        >
                          {savingAllStatus || "Save All Tamil Songs"}
                        </button>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="audio/*"
                          multiple
                          onChange={handleImportLocalFiles}
                          className="hidden"
                        />
                        {SHOW_OFFLINE_DELETE_CONTROLS && offlineSongs.length > 0 && (
                          <button
                            type="button"
                            onClick={async () => {
                              await clearAllOfflineSongs();
                              await refreshOfflineSongs();
                              setPage(1);
                            }}
                            className="rounded-full border border-red-500/40 bg-red-500/10 px-4 py-2 text-xs font-semibold text-red-400 transition hover:bg-red-500/20"
                          >
                            Clear All
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="rounded-full bg-white px-4 py-2 text-xs font-bold text-black shadow-sm transition hover:bg-zinc-200"
                        >
                          + Import MP3
                        </button>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <span className="rounded-full border border-zinc-800 bg-zinc-900/90 px-3.5 py-1.5 text-xs font-semibold text-zinc-300">
                        {offlineSongs.length} Offline songs
                      </span>
                    </div>

                    {offlineSongs.length === 0 ? (
                      <div className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-white/[0.08] bg-[#131720] p-12 text-center text-[#A3ACBF] shadow-sm">
                        <div className="mb-4 flex items-end gap-1.5">
                          <span className="h-5 w-1.5 animate-bounce rounded-full bg-[#6366F1]" />
                          <span className="h-9 w-1.5 animate-bounce rounded-full bg-[#22C55E] [animation-delay:150ms]" />
                          <span className="h-6 w-1.5 animate-bounce rounded-full bg-[#FF4D00] [animation-delay:300ms]" />
                          <span className="h-8 w-1.5 animate-bounce rounded-full bg-[#6366F1] [animation-delay:450ms]" />
                        </div>
                        <p className="text-base font-bold text-white">No offline songs saved yet</p>
                        <p className="mt-1 text-xs text-[#A3ACBF]">
                          Click <strong className="text-white">Save Offline</strong> on any song or{" "}
                          <strong className="text-white">Save All Tamil Songs</strong> above.
                        </p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {offlineSongs
                          .slice((page - 1) * pageSize, page * pageSize)
                          .map((record, idx) => {
                            const globalIdx = (page - 1) * pageSize + idx;
                            return (
                              <div
                                key={record.id}
                                className={`flex items-center gap-4 rounded-2xl border p-3.5 transition ${
                                  activeIndex === globalIdx
                                    ? "border-indigo-400 bg-indigo-50/70 shadow-md ring-2 ring-indigo-500/20"
                                    : "border-white/[0.08] bg-[#131720] shadow-sm hover:-translate-y-0.5 hover:border-white/20 hover:bg-[#1B2130]"
                                }`}
                              >
                                {record.artUrl ? (
                                  // eslint-disable-next-line @next/next/no-img-element
                                  <img
                                    src={record.artUrl}
                                    alt={record.title}
                                    className="h-16 w-16 shrink-0 rounded-xl object-cover shadow-sm"
                                  />
                                ) : (
                                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-lg text-indigo-600">
                                    ♫
                                  </div>
                                )}
                                <div className="min-w-0 flex-1">
                                  <h3 className="truncate text-sm font-bold text-white">
                                    {record.title}
                                  </h3>
                                  <p className="truncate text-xs text-slate-500">{record.subtitle}</p>
                                  <div className="mt-2.5 flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => playOfflineAtIndex(globalIdx)}
                                      className="rounded-lg bg-white px-3 py-1 text-xs font-semibold text-black shadow-sm transition hover:bg-zinc-200"
                                    >
                                      {activeIndex === globalIdx ? "Playing" : "Play Offline"}
                                    </button>
                                    {SHOW_OFFLINE_DELETE_CONTROLS && (
                                      <button
                                        type="button"
                                        onClick={() => handleRemoveOffline(record.id)}
                                        className="rounded-lg bg-red-50 px-2.5 py-1 text-xs font-medium text-red-600 transition hover:bg-red-100"
                                      >
                                        Remove
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    )}

                    {offlineSongs.length > 0 && (
                      <PaginationBar
                        page={page}
                        totalPages={Math.max(1, Math.ceil(offlineSongs.length / pageSize))}
                        pageSize={pageSize}
                        disablePrev={page <= 1}
                        disableNext={page >= Math.ceil(offlineSongs.length / pageSize)}
                        onPageSizeChange={(size) => {
                          setPageSize(size);
                          setPage(1);
                        }}
                        onPrev={() => setPage((p) => Math.max(1, p - 1))}
                        onNext={() => setPage((p) => p + 1)}
                      />
                    )}
                  </div>
                ) : loading ? (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {Array.from({ length: 10 }).map((_, idx) => (
                      <div
                        key={idx}
                        className="flex animate-pulse items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#131720] p-3.5 shadow-sm"
                      >
                        <div className="h-16 w-16 shrink-0 rounded-xl bg-white/10" />
                        <div className="min-w-0 flex-1 space-y-2.5">
                          <div className="h-4 w-3/4 rounded bg-white/10" />
                          <div className="h-3 w-1/2 rounded bg-white/5" />
                          <div className="flex gap-2 pt-1">
                            <div className="h-6 w-20 rounded-lg bg-white/10" />
                            <div className="h-6 w-16 rounded-lg bg-white/5" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : results.length === 0 && !error ? (
                  <div className="flex min-h-[320px] flex-col items-center justify-center rounded-3xl border border-white/[0.08] bg-[#131720] p-12 text-center text-[#A3ACBF] shadow-sm">
                    <div className="mb-4 flex items-end gap-1.5">
                      <span className="h-5 w-1.5 animate-bounce rounded-full bg-[#6366F1]" />
                      <span className="h-9 w-1.5 animate-bounce rounded-full bg-[#22C55E] [animation-delay:150ms]" />
                      <span className="h-6 w-1.5 animate-bounce rounded-full bg-[#FF4D00] [animation-delay:300ms]" />
                      <span className="h-8 w-1.5 animate-bounce rounded-full bg-[#6366F1] [animation-delay:450ms]" />
                    </div>
                    <p className="text-base font-bold text-white">No Tamil songs found</p>
                    <p className="mt-1 text-xs text-[#A3ACBF]">
                      Try searching for another song, actor, or singer.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {results.map((item, idx) => {
                        const title = decodeHtml(item.name || item.title || "Untitled");
                        const subtitle = getSubtitle(item);
                        const imageUrl = getImageUrl(item.image);
                        const audioUrl = getAudioUrl(item.downloadUrl);
                        const itemId = item.id || `${title}-${idx}`;
                        const isSaved = offlineSongs.some((s) => s.id === itemId);

                        return (
                          <div
                            key={itemId}
                            className={`flex items-center gap-4 rounded-2xl border p-3.5 transition ${
                              activeIndex === idx
                                ? "border-indigo-400 bg-indigo-50/70 shadow-md ring-2 ring-indigo-500/20"
                                : "border-white/[0.08] bg-[#131720] shadow-sm hover:-translate-y-0.5 hover:border-white/20 hover:bg-[#1B2130]"
                            }`}
                          >
                            {imageUrl ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={imageUrl}
                                alt={title}
                                className="h-16 w-16 shrink-0 rounded-xl object-cover shadow-sm"
                              />
                            ) : (
                              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-xs text-slate-400">
                                No Art
                              </div>
                            )}

                            <div className="min-w-0 flex-1">
                              <h2 className="truncate text-sm font-bold text-white" title={title}>
                                {title}
                              </h2>
                              {subtitle && (
                                <p className="truncate text-xs text-zinc-400" title={subtitle}>
                                  {subtitle}
                                </p>
                              )}
                              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                                {audioUrl && (
                                  <button
                                    type="button"
                                    onClick={() => playSongAtIndex(idx)}
                                    className="rounded-lg bg-white px-3 py-1 text-xs font-semibold text-black shadow-sm transition hover:bg-zinc-200"
                                  >
                                    {activeIndex === idx ? "Playing" : "Play Preview"}
                                  </button>
                                )}
                                {audioUrl && (
                                  <button
                                    type="button"
                                    disabled={isSaved || savingId === itemId}
                                    onClick={() => handleSaveOffline(item, idx)}
                                    className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                                      isSaved
                                        ? "bg-emerald-50 text-emerald-700"
                                        : "bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-50"
                                    }`}
                                  >
                                    {isSaved
                                      ? "Saved"
                                      : savingId === itemId
                                        ? "Saving..."
                                        : "Save Offline"}
                                  </button>
                                )}
                                {item.url && (
                                  <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-200"
                                  >
                                    Open
                                  </a>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {results.length > 0 && (
                      <PaginationBar
                        page={page}
                        pageSize={pageSize}
                        disablePrev={page <= 1 || loading}
                        disableNext={
                          loading ||
                          (totalResults !== null
                            ? page * pageSize >= totalResults
                            : results.length === 0)
                        }
                        onPageSizeChange={(nextSize) => {
                          setPageSize(nextSize);
                          runSearch(category, query, 1, nextSize);
                        }}
                        onPrev={() => runSearch(category, query, Math.max(1, page - 1))}
                        onNext={() => runSearch(category, query, page + 1)}
                      />
                    )}
                  </>
                )}
              </div>
            </div>
            )}
          </main>
          <Footer />
        </div>
      </div>

      {/* Sticky Bottom Mini-Player Bar */}
      {activeAudioUrl && !showFullPlayer && (
        <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-zinc-800 bg-[#09090b]/95 px-4 py-2.5 backdrop-blur-md">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <div className="flex min-w-0 items-center gap-3">
              {activeArt ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={activeArt}
                  alt={activeTitle || "Now Playing"}
                  className="h-11 w-11 shrink-0 rounded-lg object-cover"
                />
              ) : (
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-zinc-800 text-sm text-zinc-400">
                  ♫
                </div>
              )}
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-white">{activeTitle}</p>
                <p className="truncate text-[11px] text-zinc-400">PV Isai • Auto-next</p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <audio
                ref={audioRef}
                autoPlay
                src={activeAudioUrl}
                onPlay={() => setIsPlayingAudio(true)}
                onPause={() => setIsPlayingAudio(false)}
                onEnded={playNextSong}
              />
              <button
                type="button"
                title="Add to queue"
                className="text-zinc-400 transition hover:text-white"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 12H3M16 6H3M16 18H3M18 9v6M21 12h-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                title="Previous"
                onClick={playPrevSong}
                className="text-white transition hover:text-zinc-300"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
                </svg>
              </button>
              <button
                type="button"
                title={isPlayingAudio ? "Pause" : "Play"}
                onClick={() => {
                  if (!audioRef.current) return;
                  if (audioRef.current.paused) {
                    audioRef.current.play();
                  } else {
                    audioRef.current.pause();
                  }
                }}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-md transition hover:scale-105"
              >
                {isPlayingAudio ? (
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                  </svg>
                ) : (
                  <svg className="ml-0.5 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>
              <button
                type="button"
                title="Next"
                onClick={playNextSong}
                className="text-white transition hover:text-zinc-300"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
                </svg>
              </button>
              <button
                type="button"
                title="Favorite"
                className="text-zinc-400 transition hover:text-white"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowFullPlayer(true)}
                className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-zinc-800"
              >
                More Info
              </button>
              <button
                type="button"
                aria-label="Close mini player"
                onClick={() => {
                  setActiveAudioUrl(null);
                  setActiveIndex(null);
                }}
                className="rounded-lg px-2 py-1.5 text-xs font-semibold text-zinc-400 hover:bg-zinc-800 hover:text-white"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subscription Plans Modal (Future Ready) */}
      {showProModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700">
                PV Isai Pro (Coming Soon)
              </span>
              <button
                type="button"
                onClick={() => setShowProModal(false)}
                className="rounded-lg px-2 py-1 text-sm text-slate-500 hover:bg-slate-100"
              >
                ✕
              </button>
            </div>
            <h2 className="mt-4 text-xl font-bold text-slate-900">
              Upgrade Your Music Experience
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Subscription support is ready to be enabled with your payment provider.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              <li>✓ Ad-free listening across all pages</li>
              <li>✓ Unlimited offline Tamil song downloads</li>
              <li>✓ High-bitrate audio streaming</li>
            </ul>
            <button
              type="button"
              onClick={() => setShowProModal(false)}
              className="mt-6 w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 py-2.5 text-sm font-semibold text-white shadow-md transition hover:from-indigo-500 hover:to-violet-500"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
