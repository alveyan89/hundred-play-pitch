import { mkdirSync, writeFileSync } from "node:fs";

const pitch = [
  "Name: Not A Drill",
  "Hook: You get one drill a day to teach an office building how not to die, and the real disaster never looks like the drill.",
  "Core loop: In the first thirty seconds you fire the starter pistol, watch Gladys march for the elevator, and sprint to drag exit signs and shove vending machines so the whole office flows out before the smoke does.",
  "Why replay: Runs reshuffle the floor plan and the disaster — flood, swarm, swarm on fire — while your alumni walk in already fluent in your old drills, so each morning you invent madder escapes, and the daily tower collapses identically for every instructor on Earth.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch + "\n", "utf8");
