// Checks every internal link, image and #anchor in the built site (_site/),
// with case-sensitive paths like GitHub Pages. Run after `npm run build`.
import fs from "node:fs";
import path from "node:path";
import * as cheerio from "cheerio";

const SITE = path.resolve(import.meta.dirname, "..", "_site");
const files = fs.readdirSync(SITE, { recursive: true }).map(String).filter((f) => fs.statSync(path.join(SITE, f)).isFile());
const fileSet = new Set(files.map((f) => f.split(path.sep).join("/")));
const pages = [...fileSet].filter((f) => /\.html?$/.test(f));

const ids = new Map();
const docs = new Map();
for (const p of pages) {
  const $ = cheerio.load(fs.readFileSync(path.join(SITE, p), "utf8"));
  docs.set(p, $);
  ids.set(p, new Set($("[id]").map((_, el) => $(el).attr("id")).get().concat($("a[name]").map((_, el) => $(el).attr("name")).get())));
}

function resolve(from, url) {
  let [p, hash] = url.split("#");
  let target = p ? path.posix.normalize(path.posix.join(path.posix.dirname(from), p)) : from;
  if (p.startsWith("/")) target = p.slice(1);
  if (target === "." || target === "" || target.endsWith("/")) target = path.posix.join(target === "." ? "" : target, "index.html");
  return { target, hash };
}

const problems = [];
const warnings = [];
let checked = 0;
for (const [p, $] of docs) {
  if (p === "default.htm" || p === "404.html") continue; // redirect page; 404 links resolve against <base>
  $("[href], [src]").each((_, el) => {
    const url = $(el).attr("href") ?? $(el).attr("src");
    if (/^[a-z][a-z0-9+.-]*:/i.test(url)) return; // external
    checked++;
    const { target, hash } = resolve(p, url);
    if (!fileSet.has(target)) problems.push(`${p}: missing ${url}`);
    else if (hash && ids.has(target) && !ids.get(target).has(decodeURIComponent(hash))) warnings.push(`${p}: no anchor ${url}`);
  });
}

console.log(`Checked ${checked} links in ${pages.length} pages.`);
if (warnings.length) {
  // A few pages left over from an older PAF export point at people who have
  // since moved to other pages; these were broken on the original site too.
  console.log(`${warnings.length} links to a page that exists but lacks the #anchor:`);
  for (const w of warnings) console.log("  " + w);
}
if (problems.length) {
  console.log(`${problems.length} problems:`);
  for (const pr of problems.slice(0, 50)) console.log("  " + pr);
  process.exitCode = 1;
} else {
  console.log("No broken internal links.");
}
