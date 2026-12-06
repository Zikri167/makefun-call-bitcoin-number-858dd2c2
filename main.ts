const fs = require("node:fs");

const entry =
  "Bitcoin trades at $38,540 at 00:00 UTC on 8 December 2026 as a weekly close under $49,000 lets Monday ETF outflows repeat the $716 million 3 December pace, breaking $41,500, tripping stops under $40,000, projecting Friday rebound height, $45,358 minus $41,949, below that low.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, "utf8");
