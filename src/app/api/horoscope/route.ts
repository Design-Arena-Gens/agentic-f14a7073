import { NextResponse } from "next/server";
import { buildHoroscopePayload } from "@/lib/astrology";

interface HoroscopeRequest {
  name?: string;
  birthDate?: string;
  birthTime?: string;
  timezone?: string;
  birthPlace?: string;
}

function parseInputDate({
  birthDate,
  birthTime,
  timezone,
}: Pick<HoroscopeRequest, "birthDate" | "birthTime" | "timezone">) {
  if (!birthDate) return null;

  const normalizedTime = birthTime && birthTime.trim() !== "" ? birthTime : "12:00";
  const base = new Date(`${birthDate}T${normalizedTime}:00Z`);
  if (Number.isNaN(base.getTime())) return null;

  if (!timezone) {
    return base;
  }

  try {
    const offsetMinutes = getTimezoneOffset(base, timezone);
    return new Date(base.getTime() - offsetMinutes * 60_000);
  } catch (error) {
    console.error("Failed to resolve timezone", error);
    return base;
  }
}

function getTimezoneOffset(date: Date, timeZone: string) {
  const f = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const parts = f.formatToParts(date);
  const partValues: Record<string, string> = {};
  for (const part of parts) {
    if (part.type !== "literal") {
      partValues[part.type] = part.value;
    }
  }
  const targetUtc = Date.UTC(
    Number(partValues.year),
    Number(partValues.month) - 1,
    Number(partValues.day),
    Number(partValues.hour),
    Number(partValues.minute),
    Number(partValues.second),
  );
  const offset = (targetUtc - date.getTime()) / 60_000;
  return offset;
}

export async function POST(request: Request) {
  const payload: HoroscopeRequest = await request.json().catch(() => ({}));

  const resolvedBirthDate = parseInputDate(payload);
  if (!resolvedBirthDate) {
    return NextResponse.json(
      { error: "A valid birth date is required to generate your chart." },
      { status: 400 },
    );
  }

  const horoscope = buildHoroscopePayload(
    payload.name,
    resolvedBirthDate,
    payload.birthTime,
    payload.timezone,
    payload.birthPlace,
  );

  return NextResponse.json(horoscope);
}

export function GET() {
  const sampleDate = parseInputDate({
    birthDate: "1995-07-21",
    birthTime: "08:15",
    timezone: "UTC",
  });
  const horoscope = buildHoroscopePayload("Celestial Guest", sampleDate ?? new Date());
  return NextResponse.json(horoscope);
}
