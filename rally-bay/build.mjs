import { buildSync } from "esbuild";
import fs from "node:fs";
const read = (file) => fs.readFileSync(file, "utf8");
const shell = read("shell.html");
const ids = new Set();
for (const [, id] of shell.matchAll(/\sid="([^"]+)"/g)) {
  if (ids.has(id)) throw Error("Duplicate element id in shell.html: " + id);
  ids.add(id);
}
const font = "node_modules/@fontsource/racing-sans-one";
const css = read("style.css").replace(
  "__FONT__",
  fs
    .readFileSync(font + "/files/racing-sans-one-latin-400-normal.woff2")
    .toString("base64"),
);
const js = buildSync({
  entryPoints: ["game.js"],
  bundle: true,
  loader: { ".webp": "dataurl" },
  banner: {
    js:
      "/*!\n" +
      read("THREE-LICENSE.txt") +
      "\n" +
      read(font + "/LICENSE") +
      "*/",
  },
  minify: true,
  write: false,
}).outputFiles[0].text;
fs.writeFileSync(
  "index.html",
  shell.replace("/*STYLE*/", () => css).replace("/*GAME*/", () => js),
);
