// Pad each digit run in field two to 99 digits; string order on that
// key is numeric-aware order, and the stable sort keeps ties in place.
import { readdirSync as R, readFileSync as F, writeFileSync as W } from "node:fs";
let e = process.env, i = e.MAKEFUN_INPUT_DIR || "/input",
  o = e.MAKEFUN_OUTPUT_DIR || "/output", f = R(i)[0],
  k = r => r.split("\t")[1].replace(/\d+/g, d => d.padStart(99, 0));
W(o + "/" + f.replace(/\.in$/, ".out"),
  F(i + "/" + f, "utf8").slice(0, -1).split("\n")
    .sort((a, b) => k(a) < k(b) ? -1 : k(a) > k(b) ? 1 : 0)
    .join("\n") + "\n");
