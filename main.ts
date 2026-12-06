import { mkdirSync, writeFileSync } from "node:fs";

const pitch = [
  "Name: Remains",
  "Hook: The mine never repairs — every tunnel, fire, and collapse you've ever caused is permanent, so your hundredth run fights through a dungeon only you ever made.",
  "Core loop: In the first 30 seconds you drop in with a pickaxe and a 60-second torch, dig toward the marked treasure while bashing whatever's guarding it, and sprint out before the light dies.",
  "Why replay: Monsters and loot respawn but the rock never does — your tunnels become shortcuts, your fires keep spreading between runs, your cave-ins seal off treasure you'll want back, and the deep vaults open only through shafts you dug and bridges you kept standing.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch + "\n", "utf8");
