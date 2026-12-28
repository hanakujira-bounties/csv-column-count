// CSV column count: one field count per LF-separated line.
// Byte scan implementing the brief's scanner exactly: a double-quote toggles
// the quoted flag wherever it stands, a doubled double-quote inside quotes
// is one literal quote leaving the flag on, and only commas outside quotes
// start a new field. The flag resets at each LF; an empty line has 1 field.
const fs = require("fs");
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const file = fs.readdirSync(inputDir).filter((name) => name.endsWith(".in"))[0];
const data = fs.readFileSync(inputDir + "/" + file);
const out = [];
let fields = 1;
let inQuotes = false;
let started = false;
for (let i = 0; i < data.length; i++) {
  const c = data[i];
  started = true;
  if (c === 10) {
    out.push(fields + "\n");
    fields = 1;
    inQuotes = false;
    started = false;
  } else if (c === 34) {
    if (inQuotes && i + 1 < data.length && data[i + 1] === 34) {
      i++;
    } else {
      inQuotes = !inQuotes;
    }
  } else if (c === 44 && !inQuotes) {
    fields++;
  }
}
if (started) out.push(fields + "\n");
fs.writeFileSync(outputDir + "/" + file.replace(/\.in$/, "") + ".out", out.join(""));
