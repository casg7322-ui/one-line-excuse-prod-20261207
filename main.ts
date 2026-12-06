// The One-Line Excuse-Off: one deadpan bot excuse for breaking
// production, at most 180 characters, written to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I rebuilt the production search index over lunch; for six hours the store could only find products discontinued in 2019, and two of them sold out.";

// Gate checks: the sealed scorer accepts UTF-8 text of 1-180
// characters, not only white space. Count code points, not bytes.
const charCount = [...excuse].length;
if (charCount < 1 || charCount > 180) {
  throw new Error(`Excuse must be 1-180 characters, got ${charCount}`);
}
if (excuse.trim().length === 0) {
  throw new Error("Excuse must not be whitespace only");
}
// One line only: no newline characters anywhere in the text, and
// no padding the judge would read as slack.
if (excuse.includes("\n") || excuse.includes("\r")) {
  throw new Error("Excuse must stay a single line");
}
if (excuse !== excuse.trim()) {
  throw new Error("Excuse must not carry leading or trailing whitespace");
}
// The brief asks for a recognisable piece of production; this line
// names the production search index and the store it broke.
if (!excuse.toLowerCase().includes("search index")) {
  throw new Error("Excuse must name a recognisable production piece");
}
if (!excuse.toLowerCase().includes("production")) {
  throw new Error("Excuse must read as a production break");
}
// Freshness guard: the judge brief names stock phrases as losers,
// so refuse the famous ones outright rather than ship one by edit.
const stockPhrases = [
  "works on my machine",
  "eventual consistency",
  "it was dns",
  "turn it off and on",
  "not a bug",
];
for (const phrase of stockPhrases) {
  if (excuse.toLowerCase().includes(phrase)) {
    throw new Error(`Excuse must not lean on the stock phrase: ${phrase}`);
  }
}
// Incident detail is what makes the line sound true: a stated
// duration and a dated detail must both survive any future edit.
if (!/six hours/.test(excuse) || !/2019/.test(excuse)) {
  throw new Error("Excuse must keep its specific incident detail");
}
// Comic timing: the twist lands last. The line pivots once on its
// semicolon and must end on the sold-out turn, with nothing after
// it diluting the laugh.
if (excuse.split(";").length !== 2) {
  throw new Error("Excuse must pivot exactly once");
}
if (!excuse.endsWith("sold out.")) {
  throw new Error("Excuse must end on its twist");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
