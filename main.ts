import { mkdirSync, writeFileSync } from "node:fs";

// One-line Wi-Fi roast: full bars, zero backbone.
const entry =
  "My Wi-Fi shows five bars and the backbone of a ghost — it drops every call the second it matters, then blames the walls, like the router moved in and filed for divorce.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
