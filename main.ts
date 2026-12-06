import { mkdirSync, writeFileSync } from "node:fs";

const pitch = [
  "Name: Patch Notes",
  "Hook: The tutorial hates you: every time you beat its five rooms, the developer patches the exploit you used, so the game you play next run is your nemesis, not a level.",
  "Core loop: In the first 30 seconds you sprint five rooms — jump the gap, shove the box onto the button, grab the key — chasing the day's best time while the dev studies your tricks.",
  "Why replay: Patches target what you actually abused — camp the box and boxes slide, hug walls and walls grow spikes — they stack forever, and you come back to read what the dev shipped overnight.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch + "\n", "utf8");
