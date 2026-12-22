import Link from "next/link";
import Footer from "@/components/Footer";

export default function ContactPage() {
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
        <div className="w-full space-y-8 rounded-3xl border border-white/10 bg-[#131720] p-6 sm:p-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#A3ACBF] transition hover:text-white"
          >
            <span>←</span>
            <span>Back to OpenTune</span>
          </Link>

          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white">Contact Us</h1>
            <p className="mt-2 max-w-2xl text-sm text-[#A3ACBF]">
              We value every message. Whether you found a bug, want to suggest a feature, explore
              collaboration, or need support—reach out. Our average response time is under 48 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0B0D12] p-5">
              <h2 className="text-base font-bold text-white">General Support</h2>
              <p className="mt-1 text-xs text-white/80">
                Email:{" "}
                <a
                  href="mailto:support@opentune.com"
                  className="underline hover:text-[#6366F1]"
                >
                  support@opentune.com
                </a>
              </p>
              <p className="mt-2 text-xs text-[#A3ACBF]">
                For playback errors, offline IndexedDB questions, or general help.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0B0D12] p-5">
              <h2 className="text-base font-bold text-white">Partnerships</h2>
              <p className="mt-1 text-xs text-white/80">
                Email:{" "}
                <a
                  href="mailto:support@opentune.com"
                  className="underline hover:text-[#6366F1]"
                >
                  support@opentune.com
                </a>
              </p>
              <p className="mt-2 text-xs text-[#A3ACBF]">
                Distribution, integrations, cross-promotion, or sponsorship inquiries.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0B0D12] p-5">
              <h2 className="text-base font-bold text-white">Legal &amp; DMCA</h2>
              <p className="mt-1 text-xs text-white/80">
                Email:{" "}
                <a
                  href="mailto:support@opentune.com"
                  className="underline hover:text-[#6366F1]"
                >
                  support@opentune.com
                </a>
              </p>
              <p className="mt-2 text-xs text-[#A3ACBF]">
                Copyright claims, trademark concerns, and policy clarifications.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0B0D12] p-5">
              <h2 className="text-base font-bold text-white">Feature Requests</h2>
              <p className="mt-1 text-xs text-white/80">
                Email:{" "}
                <a
                  href="mailto:support@opentune.com"
                  className="underline hover:text-[#6366F1]"
                >
                  support@opentune.com
                </a>
              </p>
              <p className="mt-2 text-xs text-[#A3ACBF]">
                Describe your idea + use case. We prioritize clarity &amp; impact.
              </p>
            </div>
          </div>

          <div className="space-y-4 text-sm text-[#A3ACBF]">
            <section>
              <h2 className="text-base font-bold text-white">Quick Feedback Form (Coming Soon)</h2>
              <p className="mt-1 text-xs">
                An embedded form will appear here letting you submit feedback without leaving the
                app.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-white">Social Channels</h2>
              <p className="mt-1 text-xs">
                Follow updates, roadmap polls, and Tamil music drops:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
                <li>Announcements &amp; roadmap snapshots</li>
                <li>Early feature beta access signups</li>
                <li>User curated playlist showcases</li>
              </ul>
            </section>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}

