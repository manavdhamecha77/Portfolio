import { PUBLICATIONS } from "@/constants";

export default function Publications() {
  return (
    <section
      id="publications"
      aria-labelledby="publications-heading"
      className="scroll-mt-20 px-6 py-14 sm:px-10"
    >
      <h2
        id="publications-heading"
        className="text-center text-[clamp(2rem,11vw,3rem)] font-black font-mono uppercase tracking-tighter text-white sm:text-6xl md:text-7xl"
      >
        Publications
      </h2>

      <ul className="mx-auto mt-12 flex max-w-4xl flex-col gap-6">
        {PUBLICATIONS.map(({ title, authors, venue, year, url }) => (
          <li
            key={url}
            className="rounded-xl border border-[#00bfff]/20 bg-black/40 p-6 backdrop-blur-sm transition-colors hover:border-[#00bfff]/40"
          >
            <h3 className="font-mono text-lg font-bold tracking-tight text-white sm:text-xl md:text-2xl">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm underline decoration-[#00bfff]/50 underline-offset-4 transition-colors hover:text-[#00bfff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00bfff]"
              >
                {title}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </h3>
            <p className="mt-2 flex flex-wrap gap-x-2 gap-y-1 font-mono text-xs tracking-wide text-white/60 sm:text-sm">
              <span className="text-[#00bfff]">{year}</span>
              <span>{venue}</span>
            </p>
            <p className="mt-3 font-mono text-sm text-white/80 sm:text-base">
              {authors}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
