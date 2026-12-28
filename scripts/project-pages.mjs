// Writes a real HTML file for each project page after the build, so direct links and link previews work on GitHub Pages.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const pages = [
  {
    path: "work/arina",
    title: "What makes customers trust a cooperative? | Seam Zaman",
    description: "Survey of 3,612 Osuuskauppa Arina customers: how engagement, identity and dialogue relate to trust.",
  },
  {
    path: "work/thesis",
    title: "Does knowing a brand bring customers back? | Seam Zaman",
    description: "MSc thesis on 3,521 customers: trust and loyalty were linked to shopping far more than brand awareness.",
  },
  {
    path: "work/nurses",
    title: "98% accurate, until the model met someone new | Seam Zaman",
    description: "Predicting nurses' stress from wearable sensors, and why the way a model is tested decides its score.",
  },
  {
    path: "work/reddit-tool",
    title: "From Reddit threads to a research dataset | Seam Zaman",
    description: "A reusable tool that collects Reddit posts and comments through the API and saves them ready for analysis.",
  },
];

const base = readFileSync("dist/index.html", "utf8");
const swap = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`Not found in index.html: ${pattern}`);
  return html.replace(pattern, (_, start, end) => start + value + end);
};

for (const { path, title, description } of pages) {
  const url = `https://seamzaman.com/${path}/`;
  let html = base;
  html = swap(html, /(<title>)[^<]*(<\/title>)/, title);
  html = swap(html, /(<meta name="description" content=")[^"]*(")/, description);
  html = swap(html, /(<meta property="og:title" content=")[^"]*(")/, title);
  html = swap(html, /(<meta property="og:description" content=")[^"]*(")/, description);
  html = swap(html, /(<meta property="og:url" content=")[^"]*(")/, url);
  html = swap(html, /(<link rel="canonical" href=")[^"]*(")/, url);
  mkdirSync(`dist/${path}`, { recursive: true });
  writeFileSync(`dist/${path}/index.html`, html);
}
