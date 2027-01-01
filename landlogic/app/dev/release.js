/* Stamps a new version number so browsers fetch the new files instead of old saved copies.
   Run from landlogic/app before each push:  node dev/release.js */
const fs = require("fs"), path = require("path"), crypto = require("crypto"), root = path.join(__dirname, ".."), at = f => path.join(root, f), read = f => fs.readFileSync(at(f), "utf8");
let html = read("index.html").replace(/\?v=[\w-]+/g, ""); const files = [...html.matchAll(/(?:src|href)="((?:js\/|vendor\/|app\.css)[^"]*)"/g)].map(m => m[1]), ver = read("js/version.js").replace(/build: "[^"]*"/, 'build: "0"'), h = crypto.createHash("sha256").update(html);
for (const f of files) h.update(f === "js/version.js" ? ver : read(f)); const build = h.digest("hex").slice(0, 10);
for (const f of files) html = html.replace(`"${f}"`, `"${f}?v=${build}"`); fs.writeFileSync(at("index.html"), html); fs.writeFileSync(at("js/version.js"), ver.replace('build: "0"', `build: "${build}"`)); fs.writeFileSync(at("version.json"), JSON.stringify({ build }) + "\n"); console.log(build, files.length + " files");
