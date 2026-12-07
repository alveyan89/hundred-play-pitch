import { mkdirSync, writeFileSync } from "node:fs";

const pitch = [
  "Name: The Fine Print",
  "Hook: You're the genie's lawyer: every mortal wish lands on your desk as a contract to draft, and every sloppy clause becomes a monkey's-paw disaster you have to watch.",
  "Core loop: In the first thirty seconds a farmer wishes his hens would \"just lay already,\" you drag clauses across the desk — speed, capacity, ambition — sign, and watch the feathers fly.",
  "Why replay: Every wish hides different loopholes, your clause library grows and stacks (flight, insurance, dignity), and the daily seed deals the same ten wishes to every law office on Earth.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch + "\n", "utf8");
