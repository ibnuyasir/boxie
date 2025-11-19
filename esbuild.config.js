var fs = require("fs");
var isWatch = process.argv.includes("--watch");

if (!fs.existsSync("dist")) {
  fs.mkdirSync("dist");
}
var buildOptions = {
  entryPoints: ["index.js"],
  bundle: true,
  minify: true,
  sourcemap: true,
  target: ["es2015"],
};
require("esbuild").build({
  ...buildOptions,
  outfile: "dist/boxie.js",
  format: "iife",
  globalName: "Boxie",
}).then(() => {
  console.log("✓ Built dist/boxie.js [ IIFE ]");
}).catch(() => process.exit(1));
require('esbuild').build({
  ...buildOptions,
  outfile: 'dist/boxie.esm.js',
  format: 'esm',
}).then(() => {
  console.log("✓ Built dist/boxie.esm.js [ ESM ]");
}).catch(() => process.exit(1));

if (isWatch) {
  console.log("Watch for changes...");
  require("esbuild").context({
    ...buildOptions,
    outfile: 'dist/boxie.js',
    format: 'iife',
    globalName: 'Boxie',
  }).then(ctx => ctx.watch());
}