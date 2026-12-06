import { mkdirSync, writeFileSync } from 'node:fs';

const entry = 'Bitcoin is $39,535 at 00:00 UTC on 8 December 2026, 9% below $43,445 spot: Sunday weekly close below $49,000, so Monday ETF selling extends 3 December $716 million outflow (IBIT $420 million) after November $6 billion exit, breaks $41,949 and $41,500, trips stops below $40,000.';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry, 'utf8');
