// Cat's Out-of-Office — one line, written by the cat left in charge.
// The program is deliberately boring: the joke does all the work.
// It clears whatever sits in /output (never the folder itself),
// then drops the auto-reply in as entry.txt with plain permissions.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after a first draft ("...fired the vacuum. Do not test me."):
// the auto-reply framing now opens the line so it reads as an OOO at a
// glance, and the joke escalates in three cat beats — vacuum fired,
// good chair claimed — before landing on the email itself, sat on.
const reply =
  "Out of office: my human is on vacation and left me in charge. " +
  "I have fired the vacuum, claimed the good chair, " +
  "and will read your email by sitting on it.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, reply + "\n", { mode: 0o644 });
chmodSync(entryPath, 0o644); // umask can narrow the mode; pin it exactly
console.log(reply);
console.log(`chars: ${reply.length}`);
