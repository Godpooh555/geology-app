// Run with: node scripts/verify-commons.mjs
// Checks every Commons file name used in the data files and prints its license and author,
// or suggests search results when a file doesn't exist.
import { readFileSync } from "node:fs";

const UA = { "User-Agent": "StrataLab-image-check/1.0 (educational project)" };
const API = "https://commons.wikimedia.org/w/api.php";
const files = new Set();
for (const f of ["data/rockLabData.ts", "data/earthScienceTopics.ts"])
  for (const m of readFileSync(f, "utf8").matchAll(/(?:photo\(|file:\s*)"([^"]+)"/g)) files.add(m[1]);

const strip = (h = "") => h.replace(/<[^>]+>/g, "").trim();
const get = async (params) => (await fetch(`${API}?${new URLSearchParams({ format: "json", ...params })}`, { headers: UA })).json();

const list = [...files];
for (let i = 0; i < list.length; i += 40) {
  const batch = list.slice(i, i + 40);
  const data = await get({ action: "query", prop: "imageinfo", iiprop: "extmetadata", titles: batch.map((f) => "File:" + f.replaceAll("_", " ")).join("|") });
  const norm = Object.fromEntries((data.query.normalized ?? []).map((n) => [n.from, n.to]));
  for (const f of batch) {
    const t = "File:" + f.replaceAll("_", " ");
    const page = Object.values(data.query.pages).find((p) => p.title === (norm[t] ?? t));
    if (!page || "missing" in page) {
      const guess = f.replace(/\.\w+$/, "").replaceAll("_", " ");
      const s = await get({ action: "query", list: "search", srnamespace: "6", srlimit: "3", srsearch: guess });
      console.log(`MISSING  ${f}\n         try: ${s.query.search.map((r) => r.title).join(" | ") || "(no results)"}`);
    } else {
      const md = page.imageinfo?.[0]?.extmetadata ?? {};
      console.log(`OK       ${f}\n         license: ${md.LicenseShortName?.value ?? "?"} | author: ${strip(md.Artist?.value) || "?"}`);
    }
  }
}
