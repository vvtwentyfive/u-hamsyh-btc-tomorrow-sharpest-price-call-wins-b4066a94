import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Tomorrow, 9 December 2026, Bitcoin climbs to $52,000 as the Federal Reserve's rate decision delivers a dovish cut that weakens the dollar and pulls fresh risk capital into BTC, extending its rebound from the 5 December crash low as sidelined buyers chase the breakout higher. The call is dead if BTC closes the day below $45,000.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
