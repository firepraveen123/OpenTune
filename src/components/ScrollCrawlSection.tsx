"use client";

const CRAWL_LINES = [
  { prefix: "", highlight: "opentune", suffix: " just plays music" },
  { prefix: "no clutter, only ", highlight: "opentune", suffix: "" },
  { prefix: "search on ", highlight: "opentune", suffix: " is instant" },
  { prefix: "my tamil hits live on ", highlight: "opentune", suffix: "" },
  { prefix: "4k videos & gaana on ", highlight: "opentune", suffix: "" },
  { prefix: "", highlight: "opentune", suffix: " works when wifi quits" },
  { prefix: "every tamil beat, one ", highlight: "opentune", suffix: "" },
  { prefix: "", highlight: "opentune", suffix: " — bookmarked forever" },
];

export default function ScrollCrawlSection() {
  return (
    <section className="relative overflow-hidden bg-[#09090b] py-16">
      <div className="pointer-events-none mx-auto max-w-5xl px-4 text-center [perspective:700px]">
        <div
          className="space-y-2 font-black italic tracking-tight"
          style={{
            transform: "rotateX(26deg)",
            transformOrigin: "bottom center",
          }}
        >
          {CRAWL_LINES.map((line, idx) => (
            <p
              key={idx}
              className="text-2xl leading-tight text-white sm:text-4xl md:text-5xl"
              style={{
                opacity: 0.4 + (idx / CRAWL_LINES.length) * 0.6,
              }}
            >
              <span className="text-zinc-200">{line.prefix}</span>
              <span className="text-[#FF4D00]">{line.highlight}</span>
              <span className="text-zinc-200">{line.suffix}</span>
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

