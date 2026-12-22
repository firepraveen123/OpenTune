"use client";

interface PaginationBarProps {
  page: number;
  totalPages?: number;
  pageSize: number;
  disablePrev?: boolean;
  disableNext?: boolean;
  onPageSizeChange: (size: number) => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function PaginationBar({
  disablePrev,
  disableNext,
  onPrev,
  onNext,
}: PaginationBarProps) {
  return (
    <div className="mt-6 flex items-center justify-end gap-2">
      <button
        type="button"
        aria-label="Previous page"
        disabled={disablePrev}
        onClick={onPrev}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#131720] text-sm font-bold text-white transition hover:bg-[#1B2130] disabled:opacity-40"
      >
        &lt;
      </button>
      <button
        type="button"
        aria-label="Next page"
        disabled={disableNext}
        onClick={onNext}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-bold text-black shadow-sm transition hover:bg-zinc-200 disabled:opacity-40"
      >
        &gt;
      </button>
    </div>
  );
}
