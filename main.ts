// Boost X round ledger for 2026-12-30.
// Reads POSTS.json beside this file and prints a compact progress line.
// Node 22 standard library only; no network access.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

type Ledger = { posts?: unknown };

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const ledger = JSON.parse(raw) as Ledger;
const posts = Array.isArray(ledger.posts) ? ledger.posts : [];

const clean = posts.filter(
  (value): value is string =>
    typeof value === "string" && value.startsWith("https://x.com/SchroederRosaw/status/"),
);
const unique = [...new Set(clean)];

if (unique.length !== clean.length) {
  throw new Error("POSTS.json contains a duplicate post URL");
}
if (unique.length > 4) {
  throw new Error("POSTS.json holds more than the four allowed posts");
}

const slots = ["first", "second", "third", "fourth"];
const filled = slots.slice(0, unique.length).join(", ") || "none yet";
const remaining = 4 - unique.length;
console.log(
  `Boost X 2026-12-30: ${unique.length}/4 posts recorded (${filled}); ${remaining} to go.`,
);
for (const [index, url] of unique.entries()) {
  console.log(`  ${index + 1}. ${url}`);
}
