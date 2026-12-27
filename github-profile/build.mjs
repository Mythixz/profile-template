/* Renders the README pictures with an installed Chrome, Edge or Chromium. */
import { execFile } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";
import { banner, certifications, competitions, techStack, workedWith } from "./content.mjs";

const run = promisify(execFile);
const here = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(here, "..", "public");
const outDir = path.join(here, "assets");

const browser = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].find((p) => p && existsSync(p));
if (!browser) {
  console.error("Chrome not found. Install it, or set CHROME_PATH to the browser's program file.");
  process.exit(1);
}

const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const file = (rel) => {
  const full = path.join(publicDir, rel);
  if (!existsSync(full)) throw new Error(`Missing image: public/${rel}`);
  return pathToFileURL(full).href;
};
const img = (rel, h) => `<img src="${file(rel)}" style="height:${h}px">`;
const text = (i) => `<div><b>${esc(i.title)}</b><i>${esc(i.note)}</i></div>`;

const base = `*{margin:0;box-sizing:border-box}body{font-family:"DM Sans",system-ui,sans-serif;color:#f3f5f8;-webkit-font-smoothing:antialiased}
.box{border-radius:14px;overflow:hidden;background:#101318;border:1px solid #232833}img{max-width:88%;object-fit:contain}
b{display:block;font-weight:600;font-size:18px;line-height:1.25}i{display:block;font-style:normal;font-size:15px;color:#c9d0da;margin-top:4px}
.grid{display:grid}.cell{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:12px 8px;border-left:1px solid #353c4b;border-top:1px solid #353c4b;margin:-1px 0 0 -1px}
.logos{height:52px;display:flex;align-items:center;justify-content:center;gap:40px;font-size:21px;font-weight:600;color:#7ab3ef}`;

const [first, ...rest] = competitions;
const pictures = {
  banner: {
    height: 260,
    css: `.box{background:linear-gradient(to top,#0b0d10,rgb(11 13 16/0) 22%),linear-gradient(to right,rgb(8 10 13/.62),rgb(8 10 13/.4) 65%,rgb(8 10 13/0)),#08090c url("${file(banner.background)}") center 100%/cover;display:flex;flex-direction:column;justify-content:center;padding:0 44px}
p{font-size:24px;font-weight:600;color:#7ab3ef}h1{font-size:58px;font-weight:600;letter-spacing:-.03em;line-height:1.1;margin:6px 0 14px}span{font-size:19px;color:#c9d0da}`,
    html: `<p>${esc(banner.headline)}</p><h1>${esc(banner.name)}</h1><span>${esc(banner.location)}</span>`,
  },
  "worked-with": {
    height: Math.ceil(workedWith.length / 3) * 155,
    css: ".box{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:1fr}",
    html: workedWith
      .map((o) => `<div class="cell"><div class="logos">${o.logo ? img(o.logo, 44) : esc(o.text)}</div>${text(o)}</div>`)
      .join(""),
  },
  "competed-at": {
    height: rest.length ? 340 : 170,
    css: `.box{display:grid;grid-template-columns:repeat(${rest.length || 1},1fr);grid-auto-rows:1fr}.cell:first-child{grid-column:1/-1;gap:8px}.cell:first-child b{font-size:38px;color:#7ab3ef}`,
    html: [first, ...rest]
      .map((c) => `<div class="cell"><div class="logos">${c.logos.map((l) => img(l, 40)).join("")}</div>${text(c)}</div>`)
      .join(""),
  },
  "tech-stack": {
    height: techStack.length * 98,
    css: `.box{display:flex;flex-direction:column}.row{flex:1;display:grid;grid-template-columns:140px repeat(6,1fr);align-items:center;padding-right:8px}.row+.row{border-top:1px solid #353c4b}
.row b{color:#7ab3ef;font-size:17px;padding-left:22px}.row div{display:flex;flex-direction:column;align-items:center;gap:8px;font-size:15px;font-weight:500;white-space:nowrap}.row img{width:34px}`,
    html: techStack
      .map((g) => `<div class="row"><b>${esc(g.group)}</b>${g.items.map(([icon, name]) => `<div>${img(`tech/${icon}.svg`, 34)}<span>${esc(name)}</span></div>`).join("")}</div>`)
      .join(""),
  },
  certifications: {
    height: Math.ceil(certifications.length / 5) * 200,
    css: `.box{display:grid;grid-template-columns:repeat(${Math.min(certifications.length, 5)},1fr);grid-auto-rows:1fr}b{font-size:16px}i{font-size:14px}img{border-radius:5px}`,
    html: certifications.map((c) => `<div class="cell">${img(c.image, 96)}${text(c)}</div>`).join(""),
  },
};

const tmp = mkdtempSync(path.join(tmpdir(), "readme-"));
mkdirSync(outDir, { recursive: true });
try {
  await Promise.all(
    Object.entries(pictures).map(async ([name, p]) => {
      const page = path.join(tmp, `${name}.html`);
      writeFileSync(
        page,
        `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=block"><style>${base}.box{width:880px;height:${p.height}px}${p.css}</style><div class="box">${p.html}</div>`,
      );
      const out = path.join(outDir, `${name}.png`);
      await run(
        browser,
        ["--headless=new", "--hide-scrollbars", "--allow-file-access-from-files", "--default-background-color=00000000", "--force-device-scale-factor=2", "--virtual-time-budget=8000", `--window-size=880,${p.height}`, `--user-data-dir=${path.join(tmp, `profile-${name}`)}`, `--screenshot=${out}`, pathToFileURL(page).href],
        { timeout: 60_000 },
      );
      console.log(`Built github-profile/assets/${name}.png`);
    }),
  );
} finally {
  rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
