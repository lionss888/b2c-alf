import * as esbuild from "esbuild";
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const watch = process.argv.includes("--watch");

mkdirSync(join(__dirname, "dist"), { recursive: true });

async function buildUi() {
  const css = readFileSync(join(__dirname, "src/ui/styles.css"), "utf8");
  const htmlTemplate = readFileSync(
    join(__dirname, "src/ui/index.html"),
    "utf8"
  );

  const scriptResult = await esbuild.build({
    entryPoints: [join(__dirname, "src/ui/main.ts")],
    bundle: true,
    write: false,
    target: "es2017",
    format: "iife",
    logLevel: "info",
  });

  const script = scriptResult.outputFiles[0].text;
  const html = htmlTemplate
    .replace("__STYLES__", css)
    .replace("__SCRIPT__", script);

  writeFileSync(join(__dirname, "dist/ui.html"), html, "utf8");
  // Keep root ui.html in sync for older manifests / docs
  writeFileSync(join(__dirname, "ui.html"), html, "utf8");
  return html;
}

async function buildPlugin(html) {
  const options = {
    entryPoints: [join(__dirname, "src/code.ts")],
    bundle: true,
    outfile: join(__dirname, "dist/code.js"),
    target: "es2017",
    format: "iife",
    logLevel: "info",
    define: {
      __html__: JSON.stringify(html),
    },
  };

  if (watch) {
    const ctx = await esbuild.context(options);
    await ctx.watch();
    console.log("Watching plugin…");
  } else {
    await esbuild.build(options);
    console.log("Built dist/code.js");
  }
}

const html = await buildUi();
console.log("Built dist/ui.html");
await buildPlugin(html);
