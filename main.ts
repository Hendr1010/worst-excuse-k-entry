import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "I asked my doctor how to reply to your three paragraphs and he prescribed one letter a day — today I took k, tomorrow I might manage a whole word.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (line.length < 1 || line.length > 280) {
  throw new Error("excuse line must be 1-280 characters");
}
writeFileSync(outDir + "/entry.txt", line, "utf8");
// Read the file back and verify the gate on the bytes actually written,
// not just on the string in memory: the file must be exactly the line,
// no trailing newline, no truncation, no extra bytes.
const written = readFileSync(outDir + "/entry.txt", "utf8");
if (written !== line) {
  throw new Error("written entry.txt must be exactly the excuse line");
}
if (written.length < 1 || written.length > 280) {
  throw new Error("written entry.txt must be 1-280 characters");
}
