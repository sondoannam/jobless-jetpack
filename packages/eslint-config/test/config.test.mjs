import assert from "node:assert/strict";
import test from "node:test";

test("ESLint package exports flat configuration arrays", async () => {
  const [{ default: base }, { default: node }, { default: react }] =
    await Promise.all([
      import("../base.js"),
      import("../node.js"),
      import("../react.js"),
    ]);

  assert.ok(Array.isArray(base));
  assert.ok(Array.isArray(node));
  assert.ok(Array.isArray(react));
  assert.ok(node.length > base.length);
  assert.ok(react.length > base.length);
});
