import Link from "next/link";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0B0D12] text-[#F4F6FA] lg:flex-row">
      <aside className="flex w-full shrink-0 flex-row items-center justify-center gap-6 border-b border-white/[0.08] bg-[#0B0D12] py-3 lg:sticky lg:top-0 lg:h-screen lg:w-20 lg:flex-col lg:gap-5 lg:border-b-0 lg:border-r lg:py-6">
        <Link href="/" title="Home" className="flex h-10 w-10 items-center justify-center rounded-xl text-zinc-500 transition hover:text-white">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
        <Link href="/search" title="Search" className="flex h-10 w-10 items-center justify-center rounded-xl text-zinc-500 transition hover:text-white">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
          </svg>
        </Link>
        <Link href="/?tab=offline" title="Offline" className="flex h-10 w-10 items-center justify-center rounded-xl text-zinc-500 transition hover:text-white">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </aside>
      <div className="flex-1 px-4 py-10 sm:px-6">
      <div className="w-full space-y-6 rounded-3xl border border-white/10 bg-[#131720] p-6 sm:p-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#A3ACBF] transition hover:text-white"
        >
          <span>←</span>
          <span>Back to OpenTune</span>
        </Link>

        <h1 className="text-3xl font-extrabold tracking-tight text-white">
          Privacy Policy
        </h1>
        <p className="text-xs text-[#6B7488]">Last updated: December 22, 2026</p>

        <div className="space-y-5 text-sm leading-relaxed text-[#A3ACBF]">
          <section>
            <h2 className="text-base font-bold text-white">1. Local-First Storage</h2>
            <p className="mt-1">
              OpenTune is designed with privacy in mind. Your offline songs and playlists are
              stored locally in your browser&apos;s IndexedDB and never uploaded to our servers.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-white">2. Information We Do Not Collect</h2>
            <p className="mt-1">
              We do not require account registration, passwords, or personal contact details to
              browse or play Tamil music on OpenTune.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-white">3. Third-Party Services &amp; Ads</h2>
            <p className="mt-1">
              Search queries and audio streams are proxied through our API routes to third-party
              music providers. Sponsored partner banners may link to external websites with their
              own privacy policies.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-white">4. Contact</h2>
            <p className="mt-1">
              For privacy questions or takedown requests, please reach out via{" "}
              <a
                href="https://praveenkumarselvan.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-white underline"
              >
                Praveen&apos;s portfolio
              </a>
              .
            </p>
          </section>
        </div>
      </div>
      <Footer />
      </div>
    </div>
  );
}
