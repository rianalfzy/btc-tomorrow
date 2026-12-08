// Deterministic BTC call for tomorrow, fixed at build time.
// No network, randomness, clock, or input is used; the call never changes.
// Creates /output, then writes entry.txt there as UTF-8 text.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "BTC will reclaim $48,800 and squeeze to $50,400 tomorrow if the Fed sounds dovish; a 4-hour close below $46,800 invalidates the call.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
