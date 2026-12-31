import { readFileSync, readdirSync } from "fs";

// Reverse the lines of a file, byte-exact.
// Input path is argv[2]; falls back to the first file in /input.
const path = process.argv[2] ?? "/input/" + readdirSync("/input")[0];
const buf = readFileSync(path);

if (buf.length > 0) {
  const lines: Buffer[] = [];
  let start = 0;
  for (let i = 0; i < buf.length; i++) {
    if (buf[i] === 10) {
      lines.push(buf.subarray(start, i));
      start = i + 1;
    }
  }
  if (start < buf.length) lines.push(buf.subarray(start));
  // A trailing newline terminates the last line; it is not an extra
  // empty line, so start === buf.length adds nothing above.
  lines.reverse();
  const out = Buffer.concat(
    lines.flatMap((l) => [l, Buffer.from("\n")]),
  );
  process.stdout.write(out);
}
