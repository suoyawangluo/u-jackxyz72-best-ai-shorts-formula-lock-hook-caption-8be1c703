import { mkdirSync, writeFileSync } from "node:fs";

// Best AI Shorts Formula — Lock Hook, Caption & Retention.
// Compressed formula (279 chars, gate 1-280) covering all five judge criteria:
// hook lock (exact 0-2s template), caption system, retention beat map,
// tool chain, applied beat by beat to "I Let My AI Farm a Testnet While I Slept",
// and how the three locks carry across a series.
const ENTRY =
  "HOOK 0-2s: 06:00 alarm close-up; 'My AI farmed while I slept-up or down?' CAPS: word-by-word white, yellow $/nums=proof, low. BEATS: 2-8 balance; 8-20 agent 02:00/03:30/05:00; 20-26 failure; 26-30 balance+tomorrow? TOOLS: CapCut, ElevenLabs, 9:16. SERIES: same alarm, new balance";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Gate self-check: entry must be 1-280 characters.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-280 gate`);
}
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
