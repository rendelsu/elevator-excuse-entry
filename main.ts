import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, first person, the elevator explaining itself: a specific
// passenger, a specific petty grudge, and the punchline saved for the end.
const line =
  "The man on 6 jiggles his keys at my doors every morning like I'm a dog, so I stopped between 5 and 6 where he can hear me not coming.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be exactly one line");
}
if (line.length < 1 || line.length > 160) {
  throw new Error("entry must be 1 to 160 characters, got " + line.length);
}
if (line.trim() !== line || line.trim().length === 0) {
  throw new Error("entry must not be blank or padded with whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
process.umask(0o022);
mkdirSync(outDir, { recursive: true, mode: 0o755 });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");

// Read back and verify what landed on disk is exactly the one line.
const written = readFileSync(outPath, "utf8");
if (written !== line + "\n") {
  throw new Error("read-back mismatch: output file does not hold the line");
}

console.log(line);
console.log("characters: " + line.length);
