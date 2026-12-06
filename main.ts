import { mkdirSync, writeFileSync } from "node:fs";

const pitch = [
  "Name: Home Row",
  "Hook: Your keyboard is your health bar: every key you press is dead for the rest of the run, so casting FIRE kills the goblin and four letters you'll miss.",
  "Core loop: In the first thirty seconds you type FIRE, watch F, I, R, E gray out, meet goblin two, reach for FROST — no F, no R — and improvise with what's left.",
  "Why replay: Every run burns a different alphabet: hoard vowels and you can't fight, splurge on FIRE and you can't flee; a daily shared keyboard pits your letter budget against the world's, and every death replays your waste one dead key at a time.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch + "\n", "utf8");
