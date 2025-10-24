"use client";

import { useMemo, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { HoroscopeResponse } from "@/lib/astrology";

const FEATURED_TIMEZONES = [
  "UTC",
  "America/New_York",
  "America/Los_Angeles",
  "Europe/London",
  "Europe/Berlin",
  "Asia/Dubai",
  "Asia/Kolkata",
  "Asia/Tokyo",
  "Australia/Sydney",
  "America/Sao_Paulo",
];

type FormState = {
  name: string;
  birthDate: string;
  birthTime: string;
  timezone: string;
  birthPlace: string;
};

const initialState = (userTimezone: string): FormState => ({
  name: "",
  birthDate: "",
  birthTime: "",
  timezone: userTimezone,
  birthPlace: "",
});

const accentBorder =
  "border border-[color:var(--color-card-border)] shadow-[0_0_40px_rgba(255,27,71,0.12)]";

type IntlWithSupportedValues = typeof Intl & {
  supportedValuesOf?: (key: "calendar" | "currency" | "numberingSystem" | "timeZone" | string) => string[];
};

export default function HoroscopeForm() {
  const [form, setForm] = useState<FormState>(() =>
    initialState(
      typeof Intl !== "undefined"
        ? Intl.DateTimeFormat().resolvedOptions().timeZone ?? "UTC"
        : "UTC",
    ),
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<HoroscopeResponse | null>(null);

  const timezones = useMemo(() => {
    if (typeof Intl === "undefined") {
      return FEATURED_TIMEZONES;
    }
    const intlApi = Intl as IntlWithSupportedValues;
    if (typeof intlApi.supportedValuesOf !== "function") {
      return FEATURED_TIMEZONES;
    }
    try {
      const supported = intlApi.supportedValuesOf("timeZone") ?? [];
      return Array.from(
        new Set([...FEATURED_TIMEZONES, ...supported.filter((zone) => zone.includes("/"))]),
      ).slice(0, 200);
    } catch {
      return FEATURED_TIMEZONES;
    }
  }, []);

  const handleChange = (field: keyof FormState) => (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({
      ...prev,
      [field]: event.target.value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/horoscope", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });
      if (!response.ok) {
        const problem = await response.json().catch(() => ({}));
        throw new Error(problem?.error ?? "Unable to generate horoscope right now.");
      }
      const data = (await response.json()) as HoroscopeResponse;
      setResult(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unexpected error occurred.";
      setError(message);
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex flex-col gap-6">
      <form
        onSubmit={handleSubmit}
        className={`relative overflow-hidden rounded-3xl bg-[color:var(--color-card)] p-8 backdrop-blur-xl transition-all ${accentBorder}`}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,var(--color-glow),transparent_58%)]" />
        <div className="relative z-10 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <p className="text-sm uppercase tracking-[0.55em] text-[color:var(--color-accent-soft)]">
              Birth signature
            </p>
            <h2 className="text-3xl font-semibold text-white lg:text-4xl">
              Calibrate your astral imprint
            </h2>
            <p className="text-sm text-red-200/70">
              Drop in your cosmic coordinates and receive a cinematic, red-and-black reading tuned to
              today&apos;s transits.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm">
              <span className="text-xs uppercase tracking-[0.3em] text-red-200/60">Name</span>
              <input
                value={form.name}
                onChange={handleChange("name")}
                placeholder="Aurora, Eternal Voyager..."
                className="rounded-xl border border-transparent bg-black/40 px-4 py-3 text-base text-red-100 outline-none transition focus:border-[color:var(--color-accent)] focus:bg-black/35"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm">
              <span className="text-xs uppercase tracking-[0.3em] text-red-200/60">Birth date</span>
              <input
                type="date"
                required
                value={form.birthDate}
                onChange={handleChange("birthDate")}
                className="rounded-xl border border-transparent bg-black/40 px-4 py-3 text-base text-red-100 outline-none transition focus:border-[color:var(--color-accent)] focus:bg-black/35"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm">
              <span className="text-xs uppercase tracking-[0.3em] text-red-200/60">Birth time</span>
              <input
                type="time"
                value={form.birthTime}
                onChange={handleChange("birthTime")}
                className="rounded-xl border border-transparent bg-black/40 px-4 py-3 text-base text-red-100 outline-none transition focus:border-[color:var(--color-accent)] focus:bg-black/35"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm">
              <span className="text-xs uppercase tracking-[0.3em] text-red-200/60">Timezone</span>
              <select
                value={form.timezone}
                onChange={handleChange("timezone")}
                className="rounded-xl border border-transparent bg-black/40 px-4 py-3 text-base text-red-100 outline-none transition focus:border-[color:var(--color-accent)] focus:bg-black/35"
              >
                {timezones.map((zone) => (
                  <option key={zone} value={zone}>
                    {zone}
                  </option>
                ))}
              </select>
            </label>

            <label className="md:col-span-2 flex flex-col gap-2 text-sm">
              <span className="text-xs uppercase tracking-[0.3em] text-red-200/60">Birthplace</span>
              <input
                value={form.birthPlace}
                onChange={handleChange("birthPlace")}
                placeholder="City, Country"
                className="rounded-xl border border-transparent bg-black/40 px-4 py-3 text-base text-red-100 outline-none transition focus:border-[color:var(--color-accent)] focus:bg-black/35"
              />
            </label>
          </div>

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <p className="text-xs uppercase tracking-[0.32em] text-red-200/70">
              Cosmic intelligence generated on demand
            </p>
            <button
              type="submit"
              disabled={loading}
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-[color:var(--color-accent)] px-7 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-black transition hover:bg-[color:var(--color-accent-soft)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <span className="flex items-center gap-3">
                  <span className="h-2 w-12 animate-pulse rounded-full bg-black/60" />
                  Casting...
                </span>
              ) : (
                <>
                  Decode
                  <span className="h-1 w-10 rounded-full bg-black/50 transition group-hover:w-12" />
                </>
              )}
            </button>
          </div>

          {error && (
            <div className="rounded-2xl border border-red-400/30 bg-black/40 px-4 py-3 text-sm text-red-100">
              {error}
            </div>
          )}
        </div>
      </form>
      {result && <HoroscopeResult result={result} />}
    </section>
  );
}

function HoroscopeResult({ result }: { result: HoroscopeResponse }) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl bg-[color:var(--color-card)] p-8 backdrop-blur-xl transition-all ${accentBorder}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom,var(--color-glow),transparent_60%)]" />
      <div className="relative z-10 flex flex-col gap-8">
        <header className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.32em] text-[color:var(--color-accent-soft)]">
            <span>{result.zodiac.name}</span>
            <span className="h-px w-8 bg-[color:var(--color-accent-soft)]/40" />
            <span>{result.zodiac.element}</span>
            <span className="h-px w-8 bg-[color:var(--color-accent-soft)]/40" />
            <span>{result.zodiac.modality}</span>
          </div>
          <h3 className="text-3xl font-semibold text-white">
            {result.name}&apos;s astral download
          </h3>
          <p className="text-sm text-red-200/70">
            Generated {new Date(result.generatedAt).toLocaleString(undefined, { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "short" })} ·
            Focus: {result.focusIntent}
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-4">
            <Card title="Cinematic Overview">
              <p className="text-sm leading-relaxed text-red-100/90">{result.horoscope.overview}</p>
            </Card>
            <div className="grid gap-4 sm:grid-cols-3">
              <Card title="Love Orbit">
                <p className="text-sm text-red-100/90">{result.horoscope.love}</p>
              </Card>
              <Card title="Career Trajectory">
                <p className="text-sm text-red-100/90">{result.horoscope.career}</p>
              </Card>
              <Card title="Wellness Pulse">
                <p className="text-sm text-red-100/90">{result.horoscope.wellness}</p>
              </Card>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <Card title="Signature Codes">
              <dl className="grid gap-3 text-sm">
                <Item label="Mood">{result.mood}</Item>
                <Item label="Lucky Color">
                  <span className="inline-flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full border border-red-100/20"
                      style={{ background: result.luckyColor }}
                    />
                    {result.luckyColor}
                  </span>
                </Item>
                <Item label="Lucky Number">№ {result.luckyNumber}</Item>
                <Item label="Chinese Zodiac">{result.chineseZodiac}</Item>
                <Item label="Mantra">{result.zodiac.mantra}</Item>
              </dl>
            </Card>

            <Card title="Trait Spectrum">
              <div className="grid gap-4 text-sm">
                <div>
                  <p className="mb-2 text-xs uppercase tracking-[0.3em] text-red-200/60">Strengths</p>
                  <ul className="space-y-1">
                    {result.traits.strengths.map((trait) => (
                      <li key={trait} className="flex items-center gap-3 text-red-100/90">
                        <span className="h-1 w-6 rounded-full bg-[color:var(--color-accent)]" />
                        {trait}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="mb-2 text-xs uppercase tracking-[0.3em] text-red-200/60">
                    Evolution edges
                  </p>
                  <ul className="space-y-1">
                    {result.traits.growth.map((trait) => (
                      <li key={trait} className="flex items-center gap-3 text-red-100/90">
                        <span className="h-1 w-6 rounded-full bg-[color:var(--color-accent-soft)]" />
                        {trait}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <Card title="Compatibility Radar">
          <ul className="space-y-4">
            {result.compatibility.map((entry) => (
              <li key={entry.sign} className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-red-100/90">
                  <span className="flex items-center gap-3 text-base font-semibold text-white">
                    {entry.sign}
                    <span className="rounded-full border border-red-100/15 px-2 py-0.5 text-xs uppercase tracking-[0.3em] text-red-200/70">
                      {entry.vibe}
                    </span>
                  </span>
                  <span className="text-sm text-red-200/70">{entry.score}% resonance</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/40">
                  <div
                    className="h-full rounded-full bg-[color:var(--color-accent)]"
                    style={{ width: `${entry.score}%` }}
                  />
                </div>
                <p className="text-sm text-red-100/80">{entry.synopsis}</p>
              </li>
            ))}
          </ul>
        </Card>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card title="Cosmic Timeline">
            <ul className="space-y-3 text-sm">
              {result.timeline.map((event) => (
                <li key={event.title} className="flex items-start gap-3 text-red-100/90">
                  <span className="mt-0.5 inline-flex min-w-[80px] justify-center rounded-full border border-red-100/10 px-3 py-1 text-xs uppercase tracking-[0.25em] text-red-200/70">
                    {event.time}
                  </span>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-white">{event.title}</p>
                    <p>{event.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
          <Card title="Tonight&apos;s Ritual Stack">
            <ul className="space-y-3 text-sm">
              {result.recommendations.map((item) => (
                <li key={item.title} className="rounded-2xl border border-red-100/10 bg-black/35 p-4 text-red-100/90">
                  <p className="text-xs uppercase tracking-[0.25em] text-red-200/60">{item.title}</p>
                  <p className="mt-2 text-sm text-red-100/90">{item.description}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="rounded-2xl border border-red-100/10 bg-black/25 p-5 shadow-[0_0_25px_rgba(255,27,71,0.07)]">
      <h4 className="mb-3 text-xs uppercase tracking-[0.32em] text-[color:var(--color-accent-soft)]">
        {title}
      </h4>
      <div className="space-y-2">{children}</div>
    </article>
  );
}

function Item({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs uppercase tracking-[0.3em] text-red-200/60">{label}</span>
      <span className="text-sm text-red-100/90">{children}</span>
    </div>
  );
}
