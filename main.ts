import { mkdirSync, writeFileSync } from "node:fs";

// The funniest deadline excuse: one line, at most 120 characters,
// written to /output/entry.txt for the judge to read.
const line =
  "Sorry \u2014 I got stuck in the lift with a plumber and his trombone, and by the time we got out it was already Tuesday.";

// The gate only accepts 1-120 characters: fail loudly instead of
// silently shipping an entry the judge can never see.
if (line.length < 1 || line.length > 120) {
  throw new Error(`entry is ${line.length} characters, must be 1-120`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
