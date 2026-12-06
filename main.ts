import { mkdirSync, writeFileSync } from "node:fs";

const spot = 43445;
const dropPct = 6;
const target = Math.round(spot * (1 - dropPct / 100));

function group(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const text =
  `Bitcoin $${group(target)} pada 00:00 UTC 8 Desember 2026 karena weekly close di bawah $49,000 menegaskan breakdown $49,000–$50,000 lalu sesi AS Senin memperpanjang outflow 3 Desember $715,6 juta (IBIT $420,4 juta) menembus $41,949 dan $41,500 memicu stop-loss ke ${dropPct}% di bawah spot $${group(spot)}.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
