"use client";

export interface TrackItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string | null;
  audioUrl: string | null;
}

interface PlayerDetailViewProps {
  title: string;
  subtitle: string;
  imageUrl: string | null;
  audioUrl: string;
  tracks: TrackItem[];
  activeTrackId?: string;
  onBack: () => void;
  onSelectTrack: (track: TrackItem) => void;
  onNext: () => void;
  onShuffle: () => void;
}

export default function PlayerDetailView({
  title,
  subtitle,
  imageUrl,
  audioUrl,
  tracks,
  activeTrackId,
  onBack,
  onSelectTrack,
  onNext,
  onShuffle,
}: PlayerDetailViewProps) {
  return (
    <div className="min-h-[85vh] rounded-3xl bg-gradient-to-b from-[#2a0a0e] via-[#120608] to-[#09090b] p-6 sm:p-8">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-2 text-xs font-semibold text-zinc-300 transition hover:text-white"
      >
        <span>&lt;</span>
        <span>Back</span>
      </button>

      <div className="flex flex-col gap-8 xl:flex-row xl:items-start">
        {/* Left: Hero + Tracklist */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
            {imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={imageUrl}
                alt={title}
                className="h-44 w-44 shrink-0 rounded-2xl object-cover shadow-2xl sm:h-52 sm:w-52"
              />
            ) : (
              <div className="flex h-44 w-44 shrink-0 items-center justify-center rounded-2xl bg-zinc-800 text-4xl text-zinc-500 sm:h-52 sm:w-52">
                ♫
              </div>
            )}

            <div className="min-w-0 flex-1">
              <h1 className="truncate text-3xl font-black tracking-tight text-white sm:text-4xl">
                {title}
              </h1>
              <p className="mt-2 truncate text-xs font-medium text-zinc-400">
                {subtitle || "Tamil Music"} • {tracks.length} songs
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-bold text-black shadow-md transition hover:bg-zinc-200"
                >
                  <span>▶</span>
                  <span>Next</span>
                </button>
                <button
                  type="button"
                  onClick={onShuffle}
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-800/80 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-zinc-700"
                >
                  <span>⇄</span>
                  <span>Shuffle</span>
                </button>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-800/80 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-zinc-700"
                >
                  <span>📌</span>
                  <span>Pin to Library</span>
                </button>
              </div>

              <audio
                controls
                autoPlay
                src={audioUrl}
                onEnded={onNext}
                className="mt-5 w-full max-w-md"
              />
            </div>
          </div>

          {/* Tracklist Table */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/50">
            <div className="grid grid-cols-12 border-b border-zinc-800 px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-zinc-500">
              <div className="col-span-1">#</div>
              <div className="col-span-7">Name</div>
              <div className="col-span-4">Artists</div>
            </div>
            <div className="divide-y divide-zinc-800/60">
              {tracks.map((track, idx) => {
                const isCurrent = track.id === activeTrackId || track.title === title;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => onSelectTrack(track)}
                    className={`grid w-full grid-cols-12 items-center px-4 py-3 text-left text-xs transition ${
                      isCurrent
                        ? "bg-white/10 text-white"
                        : "text-zinc-300 hover:bg-zinc-800/60"
                    }`}
                  >
                    <div className="col-span-1 font-semibold text-zinc-500">
                      {isCurrent ? "▶" : idx + 1}
                    </div>
                    <div className="col-span-7 flex items-center gap-3 pr-3">
                      {track.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={track.imageUrl}
                          alt={track.title}
                          className="h-9 w-9 shrink-0 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-800 text-xs">
                          ♫
                        </div>
                      )}
                      <span className="truncate font-semibold text-white">{track.title}</span>
                    </div>
                    <div className="col-span-4 truncate text-zinc-400">{track.subtitle}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Advertisements Slot */}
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
    </div>
  );
}
