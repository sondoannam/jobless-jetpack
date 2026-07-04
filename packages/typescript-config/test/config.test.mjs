import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));

test("base TypeScript configuration enables strict safety", () => {
  const config = readJson(new URL("../base.json", import.meta.url));
  const options = config.compilerOptions;

  assert.equal(options.strict, true);
  assert.equal(options.noUncheckedIndexedAccess, true);
  assert.equal(options.exactOptionalPropertyTypes, true);
  assert.equal(options.noImplicitOverride, true);
});

test("specialized TypeScript configurations extend the base", () => {
  const node = readJson(new URL("../node.json", import.meta.url));
  const library = readJson(new URL("../library.json", import.meta.url));
  const react = readJson(new URL("../react.json", import.meta.url));

  assert.equal(node.extends, "./base.json");
  assert.equal(node.compilerOptions.module, "NodeNext");
  assert.equal(library.compilerOptions.declaration, true);
  assert.equal(react.compilerOptions.jsx, "react-jsx");
});
