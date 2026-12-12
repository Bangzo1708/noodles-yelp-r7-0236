import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "★★☆☆☆ Third packet this week, boiled at 2:04 in the same unwashed mug, alarm set for 6:30 — he calls it dinner; I call it a deadline with seasoning.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
