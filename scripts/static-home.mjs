// The homepage is a static document. Keep Next's rendered HTML, styles,
// next-themes bootstrap and structured data. Other routes still hydrate.
import { readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { parse, serialize } from "parse5";
import { build } from "esbuild";

const html = await readFile("out/index.html", "utf8");
const doc = parse(html);
function stripRuntime(parent) {
  parent.childNodes = parent.childNodes.filter(node => {
    const attr = name => node.attrs?.find(a => a.name === name)?.value;
    if (node.tagName === "link" && attr("as") === "script" && attr("href")?.startsWith("/_next/")) return false;
    if (node.tagName === "script") {
      const code = node.childNodes[0]?.value ?? "";
      if (attr("src")?.startsWith("/_next/") || /^\(?self\.__next_f/.test(code)) return false;
    }
    if (node.childNodes) stripRuntime(node);
    return true;
  });
}
stripRuntime(doc);
const page = serialize(doc);
if (page.includes("__next_f") || page.includes('as="script"') ||
    !page.includes('class="nav-mobile-menu"') || !page.includes('id="world0"') ||
    !page.includes('application/ld+json') || !page.includes("localStorage")) {
  throw new Error("Homepage export changed. Review the static entry before deploying.");
}
const { outputFiles } = await build({
  entryPoints: ["scripts/home.ts"], bundle: true, minify: true,
  target: "es2020", write: false, platform: "browser",
});
const code = outputFiles[0].contents;
const hash = createHash("sha256").update(code).digest("hex").slice(0, 16);
const url = `/home-${hash}.js`;
await writeFile("out" + url, code);
await writeFile("out/index.html", page.replace("</head>", `<script defer src="${url}"></script></head>`));
console.log("Homepage HTML bytes", Buffer.byteLength(page), "JS bytes", code.length);
