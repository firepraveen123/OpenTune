"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-14 border-t border-white/[0.08] bg-[#0B0D12] px-4 pb-10 pt-10 text-[#F4F6FA] sm:px-6">
      <div className="w-full overflow-hidden rounded-3xl border border-white/[0.08] bg-[#131720] shadow-2xl">
        <div className="h-[2px] w-full bg-gradient-to-r from-[#6366F1] via-purple-500 to-[#22C55E]" />

        <div className="p-6 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.png"
                alt="OpenTune Logo"
                className="h-11 w-11 rounded-2xl object-cover ring-1 ring-white/15"
              />
              <div>
                <p className="text-lg font-extrabold tracking-tight text-white">
                  OpenTune
                </p>
                <p className="text-xs font-medium text-[#A3ACBF]">
                  Pure Tamil Music • Offline Ready • Zero Clutter
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/"
                className="rounded-full border border-white/10 bg-[#1B2130] px-4 py-1.5 text-xs font-semibold text-white transition hover:border-[#6366F1] hover:bg-[#6366F1]"
              >
                Home
              </Link>
              <Link
                href="/search"
                className="rounded-full border border-white/10 bg-[#1B2130] px-4 py-1.5 text-xs font-semibold text-white transition hover:border-[#6366F1] hover:bg-[#6366F1]"
              >
                Search
              </Link>
              <span className="rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 px-4 py-1.5 text-xs font-semibold text-[#22C55E]">
                Tamil Edition
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/[0.08] pt-6 text-xs text-[#A3ACBF] sm:flex-row sm:items-center">
            <p>
              © 2026 OpenTune. Powered by{" "}
              <a
                href="https://praveenkumarselvan.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="font-bold text-white underline hover:text-[#6366F1]"
              >
                Praveen
              </a>
              .
            </p>
            <div className="flex items-center gap-4 text-xs font-medium text-[#A3ACBF]">
              <Link href="/terms-of-services" className="transition hover:text-white">
                Terms
              </Link>
              <Link href="/privacy-policy" className="transition hover:text-white">
                Privacy
              </Link>
              <Link href="/contact" className="transition hover:text-white">
                Contact
              </Link>
              <Link href="/terms-of-services" className="transition hover:text-white">
                DMCA
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
