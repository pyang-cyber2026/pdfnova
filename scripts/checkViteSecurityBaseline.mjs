import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
const pkg=JSON.parse(readFileSync("package.json","utf8"));
const lock=JSON.parse(readFileSync("package-lock.json","utf8"));
const secure="8.3.3";
assert.equal(pkg.devDependencies?.vite,secure,
  "Vite must remain exactly pinned to security-patched 8.3.3.");
assert.equal(lock.packages?.[""]?.devDependencies?.vite,secure,
  "Root lockfile Vite pin differs from manifest.");
const resolved=lock.packages?.["node_modules/vite"];
assert.equal(resolved?.version,secure,"Installed Vite version is not patched.");
assert.equal(resolved?.resolved,"https://registry.npmjs.org/vite/-/vite-8.3.3.tgz");
assert.equal(resolved?.integrity,
  "sha512-cTAldKPImjg6c+gk48U19POPn3GCBzZwpdsN8ZMEEcbpes+6/wvfqUd0C2y3qYY4wsj8PwgFwrZ/1jBPVttMSg==",
  "Vite npm registry integrity is not the reviewed patched artifact.");
console.log("Vite security baseline: patched, exact-pinned 8.3.3; complete toolchain audit is required.");
