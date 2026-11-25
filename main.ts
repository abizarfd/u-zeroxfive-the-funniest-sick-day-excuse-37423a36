// The Morning Sneeze
// One line, under 200 characters: a sick-day excuse that is half believable
// (a sneeze throwing your back out is a real thing) with the laugh landing
// on the twist noun at the very end.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Can't come in today — I sneezed so hard my back filed for workers' comp.";

const outPath = process.argv[2] ?? "/output/entry.txt";
mkdirSync(outPath.slice(0, outPath.lastIndexOf("/")), { recursive: true });
writeFileSync(outPath, entry + "\n", "utf8");
