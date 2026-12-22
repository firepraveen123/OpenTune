"use client";

interface SongCardProps {
  title: string;
  subtitle?: string;
  imageUrl?: string | null;
  isPlaying?: boolean;
  hasAudio?: boolean;
  isSaved?: boolean;
  isSaving?: boolean;
  externalUrl?: string;
  onPlay?: () => void;
  onSaveOffline?: () => void;
}

export default function SongCard({
  title,
  subtitle,
  imageUrl,
  isPlaying,
  hasAudio,
  isSaved,
  isSaving,
  externalUrl,
  onPlay,
  onSaveOffline,
}: SongCardProps) {
  return (
    <div
      className={`flex items-center gap-4 rounded-2xl border p-3.5 transition ${
        isPlaying
          ? "border-white/40 bg-zinc-800/90 shadow-md ring-1 ring-white/30"
          : "border-zinc-800 bg-zinc-900/80 shadow-sm hover:-translate-y-0.5 hover:border-zinc-700 hover:bg-zinc-900"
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
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-zinc-800 text-xs text-zinc-500">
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
          {hasAudio && onPlay && (
            <button
              type="button"
              onClick={onPlay}
              className="rounded-lg bg-white px-3 py-1 text-xs font-semibold text-black shadow-sm transition hover:bg-zinc-200"
            >
              {isPlaying ? "Playing" : "Play Preview"}
            </button>
          )}
          {hasAudio && onSaveOffline && (
            <button
              type="button"
              disabled={isSaved || isSaving}
              onClick={onSaveOffline}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                isSaved
                  ? "bg-emerald-500/20 text-emerald-300"
                  : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700 disabled:opacity-50"
              }`}
            >
              {isSaved ? "Saved" : isSaving ? "Saving..." : "Save Offline"}
            </button>
          )}
          {externalUrl && (
            <a
              href={externalUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-300 transition hover:bg-zinc-700"
            >
              Open
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

