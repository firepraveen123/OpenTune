import Link from "next/link";
import Footer from "@/components/Footer";

export default function PrivacyPolicyPage() {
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

          <div className="space-y-6 text-sm leading-relaxed text-[#A3ACBF]">
            <section>
              <h2 className="text-base font-bold text-white">1. Local-First Storage &amp; Offline Library</h2>
              <p className="mt-1">
                OpenTune is built with a local-first architecture. All songs you save for offline
                playback, along with imported MP3/audio files, are stored exclusively inside your
                browser&apos;s IndexedDB on your own device. We never upload, sync, or sell your
                personal library.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-white">2. Information We Do Not Collect</h2>
              <p className="mt-1">
                You can browse, search, stream, and save Tamil music on OpenTune without creating
                an account. We do not collect names, email addresses, phone numbers, or passwords.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-white">3. Session &amp; Browser Storage</h2>
              <p className="mt-1">
                OpenTune uses <code className="rounded bg-white/10 px-1.5 py-0.5 text-white">sessionStorage</code>{" "}
                solely to remember whether the 5-second splash screen has been shown in your current
                browser window. This data is automatically cleared when you close the tab or window.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-white">4. Third-Party APIs &amp; Sponsored Links</h2>
              <p className="mt-1">
                Search queries and audio streams are proxied through our Next.js API routes to
                third-party music metadata providers. Sponsored partner cards may link to external
                websites (such as{" "}
                <a
                  href="https://praveenkumarselvan.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-white underline"
                >
                  Praveen&apos;s portfolio
                </a>
                ), which operate under their own privacy policies.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-white">5. Your Control &amp; Data Removal</h2>
              <p className="mt-1">
                You have full control over your local data. You can clear your browser&apos;s site
                storage / IndexedDB at any time to permanently remove all cached offline audio.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-white">6. Changes to This Privacy Policy</h2>
              <p className="mt-1">
                We may update this Privacy Policy from time to time. We will notify you of any
                changes by posting the new Privacy Policy on this page and updating the
                &quot;Last updated&quot; date at the top of this Privacy Policy. You are advised to
                review this Privacy Policy periodically for any changes.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-white">7. Contact Us</h2>
              <p className="mt-1">
                If you have any questions about this Privacy Policy or our privacy practices,
                please contact us:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>
                  Email:{" "}
                  <a
                    href="mailto:support@opentune.com"
                    className="font-semibold text-white underline"
                  >
                    support@opentune.com
                  </a>
                </li>
                <li>
                  Website:{" "}
                  <a
                    href="https://praveenkumarselvan.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-white underline"
                  >
                    https://praveenkumarselvan.vercel.app/
                  </a>
                </li>
              </ul>
            </section>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}
