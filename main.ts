import { mkdirSync, writeFileSync } from "node:fs";

const entryText: string =
  "Bitcoin will be $40,838 at 00:00 UTC on 8 December 2026 because Monday's ETF session extends 3 December's $716 million outflow after November's $6 billion exit, breaking the $41,949 flush low and $41,500 support and triggering stops that drag price 6% below the $43,445 spot.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryText, "utf8");
