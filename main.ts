import { mkdirSync, writeFileSync } from "node:fs";

// The funniest deadline excuse: one line, at most 120 characters,
// written to /output/entry.txt for the judge to read.
const line =
  "Sorry \u2014 I got stuck in the lift with a plumber and his trombone, and by the time we got out it was already Tuesday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
