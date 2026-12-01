export default function Home() {
  return (
    <>
      <div className="hero-surface relative isolate flex flex-1 flex-col bg-hero text-text-light">
        <header>
          <div className="site-container flex items-center border-b border-white/15 py-6 sm:py-7">
            <p className="flex items-center gap-3 font-heading text-xl font-extrabold tracking-tight sm:text-2xl">
              <span className="wordmark-symbol" aria-hidden="true" />
              <span>Aid360 <span className="text-accent">AI</span></span>
            </p>
          </div>
        </header>

        <main className="site-container flex flex-1 flex-col justify-center py-20 sm:py-28 lg:py-32">
          <p className="mb-7 flex items-center gap-2.5 text-sm font-semibold text-accent sm:mb-9">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
            Round 1 · Static prototype
          </p>

          <h1 className="hero-title font-heading font-extrabold">
            <span className="block">Deliver Aid Smarter.</span>{" "}
            <span className="block text-accent">Sustain Impact Longer.</span>
          </h1>

          <p className="mt-7 max-w-[35rem] text-base leading-relaxed text-text-light/80 sm:mt-9 sm:text-lg sm:leading-relaxed">
            An intelligent platform for NGOs to allocate resources equitably,
            manage essential assets throughout their lifecycle, and support
            long-term, cost-effective community impact.
          </p>
        </main>
      </div>

      <footer>
        <div className="site-container flex flex-col gap-2 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:py-8">
          <p className="font-semibold">Every resource. Every community. Lasting impact.</p>
          <p className="text-text-dark/75">Aethermind 2026</p>
        </div>
      </footer>
    </>
  );
}
