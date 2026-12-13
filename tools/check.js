const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const pages = fs.readdirSync(root).filter((f) => f.endsWith(".html"));
let bad = 0;

for (const p of pages) {
  const html = fs.readFileSync(path.join(root, p), "utf8");

  const refs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
  for (const r of refs) {
    if (/^(https?:|mailto:|tel:|#)/.test(r)) continue;
    const target = path.join(root, r.split("#")[0]);
    if (!fs.existsSync(target)) {
      console.log(`MISSING  ${p}  ->  ${r}`);
      bad++;
    }
  }

  const pages2 = [...html.matchAll(/href="([^"#]+\.html)/g)].map((m) => m[1]);
  for (const r of pages2) {
    if (!pages.includes(r)) {
      console.log(`BAD PAGE ${p}  ->  ${r}`);
      bad++;
    }
  }
}

console.log(
  bad === 0
    ? `OK: all local references resolve across ${pages.length} pages`
    : `${bad} problem(s) found`
);

/* sanity: every page has the shared shell */
const required = ["site-header", "site-footer", "main.js", "styles.css", "nav__link", "back-top"];
for (const p of pages) {
  const html = fs.readFileSync(path.join(root, p), "utf8");
  required.forEach((token) => {
    if (!html.includes(token)) console.log(`MISSING TOKEN "${token}" in ${p}`);
  });
}
