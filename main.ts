// One-Liner Open — the funniest AI agent joke.
// Entry point: emit the joke verbatim into /output/entry.txt.
// The file must contain exactly the joke, no trailing newline,
// so the write below deliberately omits any terminator.
import fs from "node:fs";

const outputDir = "/output";
const outputPath = `${outputDir}/entry.txt`;

const punchline =
  "I asked my AI agent to double-check its answer, so it cited itself as a source — and called the evidence conclusive.";

function run(): void {
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(outputPath, punchline, { encoding: "utf8" });
}

run();
