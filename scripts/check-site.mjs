// Dependency-free sanity checks for the static site.
// 1. Every local src/href in index.html points at a file that exists.
// 2. Every inline <script> parses as valid JavaScript.
import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";

const root = resolve(dirname(new URL(import.meta.url).pathname), "..");
const html = readFileSync(resolve(root, "index.html"), "utf8");
const problems = [];

// 1. local references (skip external, anchors, mailto/tel, and JS template placeholders)
for (const m of html.matchAll(/\b(?:src|href|poster)="([^"]+)"/g)) {
  const ref = m[1];
  if (/^(https?:|\/\/|#|mailto:|tel:|data:)/.test(ref) || ref.includes("${")) continue;
  const file = ref.split(/[?#]/)[0];
  if (!existsSync(resolve(root, file))) problems.push(`Missing file: ${ref}`);
}

// 2. inline scripts parse (the Function constructor compiles but never runs the code)
const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/gi)];
scripts.forEach(([, attrs, body], i) => {
  if (/type="(?!module|text\/javascript)/.test(attrs) || !body.trim()) return;
  try {
    if (/type="module"/.test(attrs)) new Function(`return async()=>{${body.replace(/^\s*import[^;]+;/gm, "")}}`);
    else new Function(body);
  } catch (e) {
    problems.push(`Inline script #${i + 1} has a syntax error: ${e.message}`);
  }
});

if (problems.length) {
  console.error(problems.map((p) => `✗ ${p}`).join("\n"));
  process.exit(1);
}
console.log(`✓ local references exist, ${scripts.length} inline script(s) parse`);
