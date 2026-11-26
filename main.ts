// The Best Advice I Ever Got — bounty u-pangg7-the-best-advice-i-ever-got-358cefb0
// Writes a single sentence (max 200 chars) about the best advice ever
// received: advice someone actually gave, who gave it, and the concrete
// moment — specific and named, show don't tell, ending on a concrete image.
// Revision: the ending now applies the advice instead of just watching —
// every first date is judged by how they treat the waiter.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My grandmother, shelling peas on her porch in 2009, told me never to " +
  "trust a man who is rude to waiters, and I have judged every first date " +
  "by how they treat the waiter since.";

const length = [...line].length;
if (length < 1 || length > 200) {
  throw new Error(`entry must be 1-200 code points, got ${length}`);
}
if (line.split(".").length - 1 !== 1) {
  throw new Error("entry must be a single sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
