const ZODIAC_DATA = [
  {
    name: "Aries",
    start: [3, 21],
    end: [4, 19],
    element: "Fire",
    modality: "Cardinal",
    rulingPlanet: "Mars",
    mantra: "I blaze the trail with courage and heart.",
    strengths: ["Fearless leadership", "Boundless initiative", "Magnetic enthusiasm"],
    growth: [
      "Honor the pause before committing",
      "Invite collaboration over competition",
      "Channel sparks into sustainable fire",
    ],
    luckyColors: ["#ff1b47", "#ff4d6d"],
    luckyNumbers: [1, 9, 27],
    keywords: ["ignition", "momentum", "courage"],
    harmony: ["Leo", "Sagittarius", "Gemini", "Aquarius"],
    tension: ["Cancer", "Capricorn"],
    focus: [
      "launch a fresh intention",
      "step into a new leadership moment",
      "defend a dream that still thrills you",
    ],
  },
  {
    name: "Taurus",
    start: [4, 20],
    end: [5, 20],
    element: "Earth",
    modality: "Fixed",
    rulingPlanet: "Venus",
    mantra: "I create sanctuaries of beauty and resilience.",
    strengths: ["Devotional patience", "Sensual presence", "Steadfast loyalty"],
    growth: [
      "Welcome evolution without resisting",
      "Trust that flexibility invites abundance",
      "Let curiosity inspire new textures",
    ],
    luckyColors: ["#b51c36", "#ff6f8d"],
    luckyNumbers: [6, 15, 33],
    keywords: ["stability", "craft", "devotion"],
    harmony: ["Virgo", "Capricorn", "Cancer", "Pisces"],
    tension: ["Leo", "Aquarius"],
    focus: [
      "ground your ideas in a tangible ritual",
      "curate beauty that nourishes the senses",
      "honor the body with decadent care",
    ],
  },
  {
    name: "Gemini",
    start: [5, 21],
    end: [6, 20],
    element: "Air",
    modality: "Mutable",
    rulingPlanet: "Mercury",
    mantra: "I remix stories into shimmering possibilities.",
    strengths: ["Agile intellect", "Social inventiveness", "Dual vision"],
    growth: [
      "Anchor your attention before scattering",
      "Allow feelings to inform the narrative",
      "Turn curiosity into embodied action",
    ],
    luckyColors: ["#ff1b47", "#ffa6b5"],
    luckyNumbers: [3, 5, 23],
    keywords: ["play", "signal", "spark"],
    harmony: ["Libra", "Aquarius", "Aries", "Leo"],
    tension: ["Virgo", "Pisces"],
    focus: [
      "spin a new conversation into reality",
      "connect intel that others miss",
      "translate intuition into language",
    ],
  },
  {
    name: "Cancer",
    start: [6, 21],
    end: [7, 22],
    element: "Water",
    modality: "Cardinal",
    rulingPlanet: "Moon",
    mantra: "I alchemize emotion into protective magic.",
    strengths: ["Empathic intuition", "Fierce protection", "Nurturing vision"],
    growth: [
      "Share the weight you habitually carry",
      "Let boundaries be love letters to self",
      "Invite playfulness into caretaking",
    ],
    luckyColors: ["#a30a2a", "#ff5978"],
    luckyNumbers: [2, 7, 29],
    keywords: ["tide", "sanctuary", "memory"],
    harmony: ["Scorpio", "Pisces", "Taurus", "Virgo"],
    tension: ["Aries", "Libra"],
    focus: [
      "tend to a corner of your ecosystem",
      "speak the truth a loved one needs",
      "follow the lunar pulse toward safety",
    ],
  },
  {
    name: "Leo",
    start: [7, 23],
    end: [8, 22],
    element: "Fire",
    modality: "Fixed",
    rulingPlanet: "Sun",
    mantra: "I radiate unapologetic warmth and artistry.",
    strengths: ["Creative bravado", "Generous heart", "Stage presence"],
    growth: [
      "Let others hold the spotlight too",
      "Root your glow in humble service",
      "Believe that vulnerability is regal",
    ],
    luckyColors: ["#ff0033", "#ff748f"],
    luckyNumbers: [1, 4, 19],
    keywords: ["radiance", "loyalty", "drama"],
    harmony: ["Sagittarius", "Aries", "Gemini", "Libra"],
    tension: ["Taurus", "Scorpio"],
    focus: [
      "pour passion into a creative stage",
      "light up a community with your generosity",
      "express devotion through bold gestures",
    ],
  },
  {
    name: "Virgo",
    start: [8, 23],
    end: [9, 22],
    element: "Earth",
    modality: "Mutable",
    rulingPlanet: "Mercury",
    mantra: "I organize stardust into living wisdom.",
    strengths: ["Seamless systems", "Healing analysis", "Devoted service"],
    growth: [
      "Accept imperfection as sacred texture",
      "Allow yourself to be held in return",
      "Trust the body as a compass, not a project",
    ],
    luckyColors: ["#ff1b47", "#ff8ea9"],
    luckyNumbers: [5, 14, 32],
    keywords: ["refinement", "ritual", "discernment"],
    harmony: ["Taurus", "Capricorn", "Cancer", "Scorpio"],
    tension: ["Gemini", "Sagittarius"],
    focus: [
      "fine-tune a routine toward delight",
      "decode subtle signals others overlook",
      "offer craftsmanship to a collective",
    ],
  },
  {
    name: "Libra",
    start: [9, 23],
    end: [10, 22],
    element: "Air",
    modality: "Cardinal",
    rulingPlanet: "Venus",
    mantra: "I choreograph balance with poetic grace.",
    strengths: ["Diplomatic genius", "Aesthetic harmony", "Relational mastery"],
    growth: [
      "Choose decisively without over-smoothing",
      "Name your own desires first",
      "Embrace friction as creative tension",
    ],
    luckyColors: ["#ff2053", "#ff90a6"],
    luckyNumbers: [6, 15, 24],
    keywords: ["equilibrium", "artistry", "dialogue"],
    harmony: ["Gemini", "Aquarius", "Leo", "Sagittarius"],
    tension: ["Cancer", "Capricorn"],
    focus: [
      "curate spaces that invite honesty",
      "restore balance to a partnership",
      "draft the manifesto your heart wants",
    ],
  },
  {
    name: "Scorpio",
    start: [10, 23],
    end: [11, 21],
    element: "Water",
    modality: "Fixed",
    rulingPlanet: "Pluto",
    mantra: "I transmute shadow into revolutionary devotion.",
    strengths: ["X-ray intuition", "Transformational power", "Loyal intensity"],
    growth: [
      "Allow softness to be seen",
      "Trust vulnerability as a shared ritual",
      "Release what is already complete",
    ],
    luckyColors: ["#a90327", "#ff5d7a"],
    luckyNumbers: [8, 11, 26],
    keywords: ["alchemy", "mystery", "depth"],
    harmony: ["Cancer", "Pisces", "Virgo", "Capricorn"],
    tension: ["Leo", "Aquarius"],
    focus: [
      "dive into research that fascinates your soul",
      "name the truth that liberates everyone",
      "protect the secret that is still ripening",
    ],
  },
  {
    name: "Sagittarius",
    start: [11, 22],
    end: [12, 21],
    element: "Fire",
    modality: "Mutable",
    rulingPlanet: "Jupiter",
    mantra: "I aim truth-tipped arrows toward wild horizons.",
    strengths: ["Visionary optimism", "Adventurous intellect", "Philosophical wit"],
    growth: [
      "Bring the dream down to earth",
      "Listen as much as you broadcast",
      "Let commitments deepen the quest",
    ],
    luckyColors: ["#ff2b55", "#ff8aa4"],
    luckyNumbers: [3, 12, 27],
    keywords: ["freedom", "adventure", "expansion"],
    harmony: ["Aries", "Leo", "Libra", "Aquarius"],
    tension: ["Virgo", "Pisces"],
    focus: [
      "map a bold pilgrimage for your ideas",
      "teach what you are burning to learn",
      "trust synchronicity to open the path",
    ],
  },
  {
    name: "Capricorn",
    start: [12, 22],
    end: [1, 19],
    element: "Earth",
    modality: "Cardinal",
    rulingPlanet: "Saturn",
    mantra: "I architect legacies with steady devotion.",
    strengths: ["Strategic mastery", "Resilient ambition", "Elegant discipline"],
    growth: [
      "Let softness be a power move",
      "Celebrate the milestones you've earned",
      "Share authority to multiply results",
    ],
    luckyColors: ["#8c0f26", "#ff5f7d"],
    luckyNumbers: [8, 13, 31],
    keywords: ["structure", "legacy", "endurance"],
    harmony: ["Taurus", "Virgo", "Scorpio", "Pisces"],
    tension: ["Aries", "Libra"],
    focus: [
      "engineer a long-range blueprint",
      "invest in responsibilities that thrill you",
      "mentor someone who mirrors your younger self",
    ],
  },
  {
    name: "Aquarius",
    start: [1, 20],
    end: [2, 18],
    element: "Air",
    modality: "Fixed",
    rulingPlanet: "Uranus",
    mantra: "I stream future-sent frequencies into now.",
    strengths: ["Innovative brilliance", "Humanitarian clarity", "Unapologetic individuality"],
    growth: [
      "Let feelings color your logic",
      "Allow intimacy to stay messy",
      "Land the vision in present reality",
    ],
    luckyColors: ["#ff2151", "#ff7c99"],
    luckyNumbers: [4, 11, 22],
    keywords: ["signal", "collective", "innovation"],
    harmony: ["Gemini", "Libra", "Aries", "Sagittarius"],
    tension: ["Taurus", "Scorpio"],
    focus: [
      "hack the status quo with compassion",
      "build community around your wild idea",
      "download signals from the future timeline",
    ],
  },
  {
    name: "Pisces",
    start: [2, 19],
    end: [3, 20],
    element: "Water",
    modality: "Mutable",
    rulingPlanet: "Neptune",
    mantra: "I dream worlds into healing reality.",
    strengths: ["Mystic empathy", "Boundless imagination", "Soulful artistry"],
    growth: [
      "Contain energy before it dissolves",
      "Name your needs without apology",
      "Let discernment anchor your magic",
    ],
    luckyColors: ["#a30827", "#ff6b88"],
    luckyNumbers: [7, 16, 30],
    keywords: ["vision", "merging", "healing"],
    harmony: ["Cancer", "Scorpio", "Taurus", "Capricorn"],
    tension: ["Gemini", "Sagittarius"],
    focus: [
      "channel inspiration into a tangible artform",
      "trust intuition to guide bold decisions",
      "offer compassion without losing your center",
    ],
  },
] as const;

const CHINESE_ZODIAC = [
  "Rat",
  "Ox",
  "Tiger",
  "Rabbit",
  "Dragon",
  "Snake",
  "Horse",
  "Goat",
  "Monkey",
  "Rooster",
  "Dog",
  "Pig",
] as const;

const MOODS = [
  "Incandescent",
  "Magnetic",
  "Focused",
  "Luminous",
  "Resilient",
  "Expansive",
  "Empowered",
  "Enchanted",
];

const WELLNESS_FOCUS = [
  "Somatic grounding",
  "Breath-led embodiment",
  "Creative nourishment",
  "Sound bath meditation",
  "Ancestral anchoring",
  "Restorative movement",
  "Celestial journaling",
  "Ritualized hydration",
];

const CAREER_FOCUS = [
  "Strategic collaboration",
  "Visionary planning",
  "Trailblazing ideas",
  "Refined craftsmanship",
  "Magnetic leadership",
  "Precision problem-solving",
  "Devoted mentorship",
  "Purpose-driven alignment",
];

const LOVE_FOCUS = [
  "Radical honesty",
  "Shared wonder",
  "Tender presence",
  "Electric chemistry",
  "Romantic reinvention",
  "Soulful curiosity",
  "Aligned partnership",
  "Heart-led vulnerability",
];

type ZodiacName = (typeof ZODIAC_DATA)[number]["name"];

export interface HoroscopeResponse {
  name: string;
  birthDate: string;
  birthTime?: string;
  timezone?: string;
  birthPlace?: string;
  zodiac: {
    name: ZodiacName;
    element: string;
    modality: string;
    rulingPlanet: string;
    mantra: string;
    keywords: readonly string[];
  };
  chineseZodiac: string;
  horoscope: {
    overview: string;
    love: string;
    career: string;
    wellness: string;
  };
  mood: string;
  luckyColor: string;
  luckyNumber: number;
  focusIntent: string;
  traits: {
    strengths: readonly string[];
    growth: readonly string[];
  };
  compatibility: {
    sign: ZodiacName;
    score: number;
    synopsis: string;
    vibe: "Soulmate" | "Dynamic Duo" | "Growth Edge" | "Kindred Wave";
  }[];
  timeline: {
    title: string;
    description: string;
    time: string;
  }[];
  recommendations: {
    title: string;
    description: string;
  }[];
  generatedAt: string;
}

export function getZodiacProfile(sign: ZodiacName) {
  return ZODIAC_DATA.find((entry) => entry.name === sign)!;
}

export function getZodiacSign(date: Date) {
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();

  for (const profile of ZODIAC_DATA) {
    const [startMonth, startDay] = profile.start;
    const [endMonth, endDay] = profile.end;

    if (startMonth < endMonth) {
      const afterStart =
        month > startMonth || (month === startMonth && day >= startDay);
      const beforeEnd =
        month < endMonth || (month === endMonth && day <= endDay);
      if (afterStart && beforeEnd) return profile;
    } else {
      const afterStart =
        month > startMonth || (month === startMonth && day >= startDay);
      const beforeEnd =
        month < endMonth || (month === endMonth && day <= endDay);
      if (afterStart || beforeEnd) return profile;
    }
  }

  return ZODIAC_DATA[0];
}

export function getChineseZodiac(year: number) {
  const index = (year - 4) % 12;
  return CHINESE_ZODIAC[(index + 12) % 12];
}

function hashString(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  return hash >>> 0;
}

function seededRandom(seed: string) {
  const hash = hashString(seed);
  return (hash % 1000) / 999;
}

function seededChoice<T>(seed: string, list: readonly T[]) {
  const random = seededRandom(seed);
  const index = Math.floor(random * list.length);
  return list[index % list.length];
}

function generateOverview(sign: ZodiacName, seed: string, focus: string) {
  const profile = getZodiacProfile(sign);
  const templates = [
    `Celestial currents amplify your ${profile.element.toLowerCase()} nature, urging you to ${focus}. Honor the beat of your own drum and let the universe match your rhythm.`,
    `Today the cosmos spotlights your ${profile.modality.toLowerCase()} brilliance. Trust the momentum building around you and ${focus}.`,
    `A pulse of ${profile.rulingPlanet}-charged electricity weaves through your aura. Anchor it by choosing to ${focus} with conscious intention.`,
  ];

  return seededChoice(`${seed}-overview`, templates);
}

function generateLove(sign: ZodiacName, seed: string) {
  const focus = seededChoice(`${seed}-love`, LOVE_FOCUS);
  const flavors = [
    `Let ${focus.toLowerCase()} recalibrate a key connection.`,
    `Your magnetism peaks - channel it into ${focus.toLowerCase()} with someone who sees you.`,
    `${focus} becomes the portal to deeper intimacy tonight.`,
  ];
  return `${getZodiacProfile(sign).mantra.split(".")[0]}. ${seededChoice(
    `${seed}-love-alt`,
    flavors,
  )}`;
}

function generateCareer(sign: ZodiacName, seed: string) {
  const focus = seededChoice(`${seed}-career`, CAREER_FOCUS);
  const sparks = [
    `Give yourself permission to claim leadership over ${focus.toLowerCase()}.`,
    `An opening appears for ${focus.toLowerCase()}; step through with grounded swagger.`,
    `Your instincts around ${focus.toLowerCase()} are flawless - trust their timing.`,
  ];
  return seededChoice(`${seed}-career-alt`, sparks);
}

function generateWellness(seed: string) {
  const focus = seededChoice(`${seed}-wellness`, WELLNESS_FOCUS);
  return `Your body wants ${focus.toLowerCase()} - treat it as a nightly ritual.`;
}

function generateCompatibility(sign: ZodiacName, seed: string) {
  const profile = getZodiacProfile(sign);
  const vibes: HoroscopeResponse["compatibility"][number]["vibe"][] = [
    "Soulmate",
    "Dynamic Duo",
    "Growth Edge",
    "Kindred Wave",
  ];

  return profile.harmony.slice(0, 4).map((mate, index) => {
    const variationSeed = `${seed}-${mate}-${index}`;
    const score = 82 + Math.floor(seededRandom(variationSeed) * 18);
    const synopsisPool = [
      `Shared ${seededChoice(`${variationSeed}-syn`, profile.keywords)} keeps this connection blazing.`,
      `Together you remix ${profile.element.toLowerCase()} magic into actionable dreams.`,
      `Emotional transparency plus humor makes this pairing feel otherworldly.`,
      `You move in sync when the mission is aligned with heart-centered impact.`,
    ];

    return {
      sign: mate,
      score,
      synopsis: seededChoice(`${variationSeed}-synopsis`, synopsisPool),
      vibe: seededChoice(`${variationSeed}-vibe`, vibes),
    };
  });
}

function generateTimeline(sign: ZodiacName, date: Date, seed: string) {
  const profile = getZodiacProfile(sign);
  const base = [
    {
      title: "Dawn Alignment",
      description: `An intuitive ping before sunrise reveals where ${profile.keywords[0]} wants to land in your real life.`,
      offsetHours: 6,
    },
    {
      title: "Midday Surge",
      description: `Your ${profile.element.toLowerCase()} stamina spikes - perfect for decisive moves and daring conversations.`,
      offsetHours: 12,
    },
    {
      title: "Nocturnal Portal",
      description: `Moonlit downloads invite ${profile.keywords[1]} to settle into your nervous system.`,
      offsetHours: 21,
    },
  ];

  return base.map((entry, idx) => {
    const eventDate = new Date(date);
    eventDate.setUTCHours(entry.offsetHours, 0, 0, 0);
    const timeString = `${eventDate.getUTCHours().toString().padStart(2, "0")}:00 UTC`;
    const altDescriptions = [
      entry.description,
      `A cosmic echo whispers about ${profile.focus[idx % profile.focus.length]}. Catch it in a quick note.`,
      `Synchronistic meetings highlight who is ready to co-create ${profile.focus[idx % profile.focus.length]}.`,
    ];
    return {
      title: entry.title,
      description: seededChoice(`${seed}-timeline-${idx}`, altDescriptions),
      time: timeString,
    };
  });
}

function generateRecommendations(sign: ZodiacName, seed: string) {
  const profile = getZodiacProfile(sign);
  const recos = [
    {
      title: "Ritual",
      description: `Light a crimson candle and journal on how ${profile.focus[0]} could feel easier.`,
    },
    {
      title: "Soundtrack",
      description: `Queue a synthwave playlist at 108 BPM to amplify your ${profile.element.toLowerCase()} frequency.`,
    },
    {
      title: "Connection",
      description: `Voice note a trusted confidant about the ${profile.keywords[2]} moment unfolding.`,
    },
    {
      title: "Body Map",
      description: `Stretch the spine while visualizing ${profile.rulingPlanet} tracing protective red sigils.`,
    },
  ];

  return [
    seededChoice(`${seed}-reco-1`, recos),
    seededChoice(`${seed}-reco-2`, recos.slice().reverse()),
    seededChoice(`${seed}-reco-3`, recos.slice(1)),
  ].filter(
    (item, index, arr) =>
      arr.findIndex((i) => i.title === item.title && i.description === item.description) === index,
  );
}

function generateFocusIntent(sign: ZodiacName, seed: string) {
  const profile = getZodiacProfile(sign);
  return seededChoice(`${seed}-intent`, profile.focus);
}

export function buildHoroscopePayload(
  name: string | undefined,
  birthDate: Date,
  birthTime?: string,
  timezone?: string,
  birthPlace?: string,
): HoroscopeResponse {
  const profile = getZodiacSign(birthDate);
  const signName = profile.name;
  const year = birthDate.getUTCFullYear();
  const chinese = getChineseZodiac(year);
  const daySeed = `${signName}-${birthDate.toISOString().slice(0, 10)}`;

  const focusIntent = generateFocusIntent(signName, daySeed);

  return {
    name: name ?? "Star Traveler",
    birthDate: birthDate.toISOString(),
    birthTime,
    timezone,
    birthPlace,
    zodiac: {
      name: signName,
      element: profile.element,
      modality: profile.modality,
      rulingPlanet: profile.rulingPlanet,
      mantra: profile.mantra,
      keywords: profile.keywords,
    },
    chineseZodiac: chinese,
    horoscope: {
      overview: generateOverview(signName, daySeed, focusIntent),
      love: generateLove(signName, daySeed),
      career: generateCareer(signName, daySeed),
      wellness: generateWellness(daySeed),
    },
    mood: seededChoice(`${daySeed}-mood`, MOODS),
    luckyColor: seededChoice(`${daySeed}-color`, profile.luckyColors),
    luckyNumber: seededChoice(`${daySeed}-number`, profile.luckyNumbers).valueOf(),
    focusIntent,
    traits: {
      strengths: profile.strengths,
      growth: profile.growth,
    },
    compatibility: generateCompatibility(signName, daySeed),
    timeline: generateTimeline(signName, birthDate, daySeed),
    recommendations: generateRecommendations(signName, daySeed),
    generatedAt: new Date().toISOString(),
  };
}
