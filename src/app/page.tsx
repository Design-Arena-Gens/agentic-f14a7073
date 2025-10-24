import HoroscopeForm from "@/components/HoroscopeForm";
import HighlightsPanel from "@/components/HighlightsPanel";

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,27,71,0.2),transparent_65%)]" />
      <main className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col gap-16 px-6 pb-24 pt-16 lg:px-12">
        <header className="flex flex-col gap-10">
          <nav className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-red-200/60">
            <div className="flex items-center gap-4">
              <span className="rounded-full border border-red-100/10 px-3 py-1 text-[10px] tracking-[0.5em] text-[color:var(--color-accent)]">
                Astral Nexus
              </span>
              <span>Redroom Astrology Studio</span>
            </div>
            <div className="hidden items-center gap-4 md:flex">
              <span>Transits</span>
              <span>Compatibility</span>
              <span>Rituals</span>
              <span>Orbit Club</span>
            </div>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div className="flex flex-col gap-6">
              <p className="text-sm uppercase tracking-[0.6em] text-[color:var(--color-accent-soft)]">
                Immersive astrology interface
              </p>
              <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                Sync with your cosmic signal inside a red-and-black astral lounge.
              </h1>
              <p className="max-w-xl text-base text-red-200/70">
                Astral Nexus is your cinematic command center for daily horoscopes, compatibility
                radar, ritual stacks, and trend reports - crafted for seekers who prefer their
                stargazing with neon edges and velvet darkness.
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.3em] text-red-200/60">
                <span className="rounded-full border border-red-100/10 px-4 py-1">Daily pulse</span>
                <span className="rounded-full border border-red-100/10 px-4 py-1">
                  Ritual generator
                </span>
                <span className="rounded-full border border-red-100/10 px-4 py-1">
                  Compatibility radar
                </span>
              </div>
            </div>
            <div className="rounded-3xl border border-[color:var(--color-card-border)] bg-[color:var(--color-card)] p-6 text-sm text-red-100/80 shadow-[0_0_45px_rgba(255,27,71,0.12)] backdrop-blur-xl">
              <p className="text-xs uppercase tracking-[0.45em] text-[color:var(--color-accent-soft)]">
                Broadcast
              </p>
              <p className="mt-4 text-base leading-relaxed">
                We built Astral Nexus to feel like sliding into a members-only observatory - rich
                blacks, pulsing reds, and cosmic intelligence streaming in live. Your birth data
                becomes a command prompt that renders a bespoke experience in seconds.
              </p>
              <p className="mt-4 text-xs uppercase tracking-[0.35em] text-red-200/60">- The Nexus Crew</p>
            </div>
          </div>
        </header>

        <section className="grid gap-10 lg:grid-cols-[1.2fr_0.9fr]">
          <HoroscopeForm />
          <HighlightsPanel />
        </section>

        <footer className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-red-100/10 bg-black/40 px-6 py-8 text-center text-sm text-red-200/70 md:flex-row md:text-left">
          <div className="flex flex-col gap-2">
            <p className="text-xs uppercase tracking-[0.45em] text-[color:var(--color-accent-soft)]">
              Deploy your ritual
            </p>
            <p className="text-base text-red-100/85">
              Keep this tab open when night falls. Astral Nexus refreshes every hour with micro
              adjustments to your timeline.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs uppercase tracking-[0.3em] text-red-200/60">
            <span className="rounded-full border border-red-100/10 px-4 py-1">Save to dock</span>
            <span className="rounded-full border border-red-100/10 px-4 py-1">Sync calendar</span>
            <span className="rounded-full border border-red-100/10 px-4 py-1">Invite circle</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
