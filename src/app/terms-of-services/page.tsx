import Link from "next/link";
import Footer from "@/components/Footer";

export default function TermsOfServicesPage() {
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
            Terms of Service
          </h1>
          <p className="text-xs text-[#6B7488]">Effective date: December 22, 2026</p>

          <div className="space-y-6 text-sm leading-relaxed text-[#A3ACBF]">
            <p>
              Welcome to OpenTune. These Terms of Service (&quot;Terms&quot;) constitute a legally
              binding agreement between you and OpenTune regarding your use of our Services. By
              accessing or using OpenTune, you agree to be bound by these Terms and our{" "}
              <Link href="/privacy-policy" className="font-semibold text-[#6366F1] underline">
                Privacy Policy
              </Link>
              .
            </p>

            <section>
              <h2 className="text-base font-bold text-white">What These Terms Cover</h2>
              <p className="mt-1">
                These Terms apply to your access to and use of OpenTune&apos;s website,
                applications, and services (collectively, our &quot;Services&quot;), including
                limitations of liability, warranty disclaimers, and dispute resolution.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-white">Description of Service</h2>
              <p className="mt-1">
                OpenTune is a Tamil music discovery and streaming platform that aggregates music
                content from third-party sources and APIs. Our Services allow you to:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>Search and discover Tamil music content</li>
                <li>Stream music and audio content</li>
                <li>Save songs for offline listening in your browser&apos;s IndexedDB</li>
                <li>Import local MP3/audio files for offline playback</li>
              </ul>
              <p className="mt-2">
                <strong className="text-white">Important Notice:</strong> We do not host, store, or
                own the music content accessible through our Services. We act solely as a search
                and discovery interface.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-white">Third-Party APIs and Services</h2>
              <p className="mt-1">
                Our Services rely on third-party music APIs for search, metadata, album
                information, and artist details. All music, audio, and artwork remains the property
                of its respective copyright holders.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-white">Acceptable Use</h2>
              <p className="mt-1">You agree not to:</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>Use our Services to infringe upon any intellectual property rights</li>
                <li>Reproduce, distribute, or publicly perform copyrighted content without authorization</li>
                <li>Use automated bots or scrapers to overload our Services</li>
                <li>Attempt to reverse engineer or transmit malicious code</li>
              </ul>
            </section>

            <section>
              <h2 className="text-base font-bold text-white">Copyright, DMCA &amp; Compliance</h2>
              <p className="mt-1">
                OpenTune respects intellectual property rights. If you believe content accessible
                through our Services infringes your copyright, please send a DMCA takedown notice
                with identification of the copyrighted work and your contact information. We commit
                to disabling or removing affected content promptly upon valid notice.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-white">Governing Law &amp; Contact Us</h2>
              <p className="mt-1">
                Any disputes shall be resolved through good-faith negotiations. If you have questions
                about these Terms of Service, please contact us:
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
