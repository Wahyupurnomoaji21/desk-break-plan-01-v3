import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entryPath = join(outDir, "entry.txt");

// One new move a day; each day repeats the earlier days in a single quick
// pass, so a beginner never faces seven new moves at once and by Sunday the
// whole routine is known by heart. Every day stays inside five minutes.
const HEADER =
  "7-DAY DESK-BREAK LADDER \u2014 5 min/day, no equipment. Learn one new move a day; " +
  "repeat earlier days in one quick pass \u2014 by Sunday you know it by heart. " +
  "Move slowly, never force a stretch; stop if anything hurts. " +
  "End each day: 3 slow breaths (in 4, out 6).";

type LadderDay = {
  day: string;
  clock: string;
  zone: string;
  repeat: string;
  learn: string[];
  minutes: number;
};

const LADDER: LadderDay[] = [
  {
    day: "Mon",
    clock: "09:30",
    zone: "Neck",
    repeat: "",
    learn: [
      "ear-to-shoulder 15s each side \u00d72",
      "chin tucks \u00d710",
      "neck rolls \u00d75 each way",
    ],
    minutes: 2.5,
  },
  {
    day: "Tue",
    clock: "10:30",
    zone: "Shoulders",
    repeat: "Mon (1 min)",
    learn: [
      "shoulder rolls \u00d710",
      "blade squeeze 5s \u00d78",
      "wrist circles \u00d710 each way",
    ],
    minutes: 3,
  },
  {
    day: "Wed",
    clock: "13:00",
    zone: "Spine",
    repeat: "Mon\u2013Tue (2 min)",
    learn: [
      "seated twist 20s each side \u00d72",
      "chair cat-cow \u00d76",
    ],
    minutes: 4.5,
  },
  {
    day: "Thu",
    clock: "11:00",
    zone: "Eyes & breath",
    repeat: "Mon\u2013Wed (2 min)",
    learn: [
      "20-20-20 \u2014 gaze 20 ft away 20s",
      "slow blinks \u00d710",
      "box breathing 4-4-4-4 \u00d74",
    ],
    minutes: 4.5,
  },
  {
    day: "Fri",
    clock: "15:00",
    zone: "Legs",
    repeat: "Mon\u2013Thu (2 min)",
    learn: [
      "stand, march in place 30s",
      "calf raises \u00d712",
      "ankle circles \u00d710 each foot",
    ],
    minutes: 4.5,
  },
  {
    day: "Sat",
    clock: "10:00",
    zone: "Posture",
    repeat: "Mon\u2013Fri (2 min)",
    learn: [
      "sit tall 30s, feet flat, shoulders down",
      "wall angels \u00d78",
    ],
    minutes: 4,
  },
  {
    day: "Sun",
    clock: "16:00",
    zone: "Full routine",
    repeat: "",
    learn: [
      "best move of each day, 30s each",
      "slow breathing 1 min",
      "note your best move",
    ],
    minutes: 4.5,
  },
];

function renderDay(d: LadderDay): string {
  const recap = d.repeat ? `repeat ${d.repeat}; ` : "";
  return `${d.day} ${d.clock} \u2014 ${d.zone}: ${recap}${d.learn.join("; ")}.`;
}

function fail(message: string): never {
  throw new Error(message);
}

const EXPECTED_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
if (LADDER.length !== 7) {
  fail(`ladder must cover 7 days, found ${LADDER.length}`);
}
LADDER.forEach((d, index) => {
  if (d.day !== EXPECTED_DAYS[index]) {
    fail(`day ${index + 1} should be ${EXPECTED_DAYS[index]}, found ${d.day}`);
  }
  if (!/^\d{2}:\d{2}$/.test(d.clock)) {
    fail(`${d.day} has no workday clock time: ${d.clock}`);
  }
  if (d.minutes > 5) {
    fail(`${d.day} runs ${d.minutes} min — over the 5-minute limit`);
  }
  const counted = d.learn.filter((move) => /\d/.test(move)).length;
  if (counted < 2) {
    fail(`${d.day} has only ${counted} moves with hold/rep counts — too vague`);
  }
});

const dayLines = LADDER.map(renderDay);
for (const line of dayLines) {
  if (line.length > 200) {
    fail(`day line too long (${line.length} chars): ${line}`);
  }
}

const entry = [HEADER, ...dayLines].join("\n");

const requiredCues = [
  "breath",
  "Eyes",
  "Posture",
  "stop if anything hurts",
  "20-20-20",
  "5 min/day",
  "no equipment",
  "repeat",
  "by Sunday",
];
for (const cue of requiredCues) {
  if (!entry.includes(cue)) {
    fail(`missing required element: ${cue}`);
  }
}

if (entry.trim().length === 0) {
  fail("entry is empty");
}
if (entry.length > 1000) {
  fail(`entry too long: ${entry.length} characters (gate limit 1000)`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, entry, "utf8");

console.log(`wrote ${entryPath} (${entry.length} characters, run from ${here})`);
