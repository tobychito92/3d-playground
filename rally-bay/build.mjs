import { buildSync } from "esbuild";
import fs from "node:fs";
let js = buildSync({
  entryPoints: ["game.js"],
  bundle: true,
  banner: { js: "/*!\n" + fs.readFileSync("THREE-LICENSE.txt", "utf8") + "*/" },
  minify: true,
  write: false,
}).outputFiles[0].text;
fs.writeFileSync(
  "index.html",
  fs.readFileSync("shell.html", "utf8").replace("/*GAME*/", () => js),
);
