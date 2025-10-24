const transits = [
  {
    title: "Mars sextile Venus",
    window: "Jan 12 - Jan 15",
    description:
      "Turn sparks into undeniable chemistry. Lead with charm while staying anchored in your truth.",
  },
  {
    title: "Moon trine Neptune",
    window: "Tonight 21:44 UTC",
    description:
      "Dreams deliver encrypted downloads. Keep a journal nearby for poetic decoding.",
  },
  {
    title: "Sun conjunct Pluto",
    window: "All week",
    description:
      "Shadow work becomes power reclamation. Spotlight what is ready to transform.",
  },
];

const membershipTiers = [
  {
    name: "Signal",
    price: "Free",
    perks: [
      "Daily cinematic horoscope",
      "Red & black ritual digest",
      "Compatibility radar mini-pack",
    ],
  },
  {
    name: "Orbit",
    price: "$9 / mo",
    perks: [
      "Weekly video briefings",
      "Lunar portal meditation vault",
      "Early access to cosmic drops",
    ],
  },
];

const artifacts = [
  {
    name: "Crimson Ritual Playlist",
    duration: "45 min",
    description: "Dark synths, ceremonial drums, and heartbeat basslines for transmutation.",
  },
  {
    name: "Shadow Work Prompts",
    duration: "7 cards",
    description: "A spread curated for this week's Pluto activation - penned by our resident mystic.",
  },
  {
    name: "Astral Body Flow",
    duration: "12 min",
    description: "Somatic reset guided by infrared visualizers and breath-led cues.",
  },
];

export default function HighlightsPanel() {
  return (
    <aside className="flex flex-col gap-6">
      <Panel title="Live Transits" badge="Now Streaming">
        <ul className="space-y-4 text-sm text-red-100/85">
          {transits.map((transit) => (
            <li key={transit.title} className="rounded-2xl border border-red-100/10 bg-black/25 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-red-200/60">{transit.window}</p>
              <p className="mt-2 text-base font-semibold text-white">{transit.title}</p>
              <p className="mt-2 text-sm text-red-100/80">{transit.description}</p>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel title="Membership Signals" badge="Drop In">
        <div className="grid gap-4 text-sm sm:grid-cols-2">
          {membershipTiers.map((tier) => (
            <div
              key={tier.name}
              className="rounded-2xl border border-red-100/10 bg-black/25 p-4 shadow-[0_0_25px_rgba(255,27,71,0.06)]"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-red-200/60">{tier.name}</p>
              <p className="mt-2 text-2xl font-semibold text-white">{tier.price}</p>
              <ul className="mt-3 space-y-2 text-red-100/80">
                {tier.perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-2">
                    <span className="h-1.5 w-4 rounded-full bg-[color:var(--color-accent)]" />
                    {perk}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="Tonight's Arsenal" badge="Curated Kits">
        <ul className="space-y-3 text-sm text-red-100/85">
          {artifacts.map((item) => (
            <li
              key={item.name}
              className="flex flex-col gap-2 rounded-2xl border border-red-100/10 bg-black/25 p-4"
            >
              <div className="flex items-baseline justify-between">
                <p className="text-base font-semibold text-white">{item.name}</p>
                <span className="text-xs uppercase tracking-[0.25em] text-red-200/60">
                  {item.duration}
                </span>
              </div>
              <p>{item.description}</p>
            </li>
          ))}
        </ul>
      </Panel>
    </aside>
  );
}

function Panel({
  title,
  badge,
  children,
}: {
  title: string;
  badge: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-[color:var(--color-card-border)] bg-[color:var(--color-card)] p-6 shadow-[0_0_35px_rgba(255,27,71,0.1)] backdrop-blur-xl">
      <header className="mb-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.5em] text-[color:var(--color-accent-soft)]">
            {badge}
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-white">{title}</h3>
        </div>
        <span className="hidden rounded-full border border-red-100/10 px-3 py-1 text-xs uppercase tracking-[0.4em] text-red-200/60 lg:inline-flex">
          Live
        </span>
      </header>
      {children}
    </section>
  );
}
