import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

function readRequiredFile(path) {
  assert.ok(existsSync(path), `${path} must exist`);
  return readFileSync(path, "utf8");
}

function readRequiredJson(path) {
  return JSON.parse(readRequiredFile(path));
}

test("root package manifest pins the toolchain and exposes quality commands", () => {
  const manifest = readRequiredJson("package.json");

  assert.equal(manifest.name, "jobless-jetpack");
  assert.equal(manifest.private, true);
  assert.equal(manifest.packageManager, "pnpm@11.7.0");
  assert.equal(manifest.engines.node, ">=24.14.0 <25");
  assert.equal(manifest.engines.pnpm, "11.7.0");
  assert.equal(manifest.devDependencies.prettier, "3.9.4");
  assert.equal(manifest.devDependencies.turbo, "2.10.2");

  for (const script of [
    "build",
    "dev",
    "format",
    "format:check",
    "lint",
    "test",
    "test:workspace",
    "typecheck",
  ]) {
    assert.equal(
      typeof manifest.scripts[script],
      "string",
      `scripts.${script} must be defined`,
    );
  }
});

test("pnpm workspace discovers app and package directories with safety settings", () => {
  const workspace = readRequiredFile("pnpm-workspace.yaml");

  for (const expected of [
    "- apps/*",
    "- packages/*",
    "nodeVersion: 24.14.1",
    "engineStrict: true",
    "sharedWorkspaceLockfile: true",
    "minimumReleaseAge: 1440",
    "minimumReleaseAgeStrict: true",
    '"@scarf/scarf": false',
    "multer: 2.2.0",
  ]) {
    assert.match(workspace, new RegExp(expected.replaceAll("*", "\\*")));
  }
});

test("Turborepo defines the shared task contract", () => {
  const turbo = readRequiredJson("turbo.json");

  assert.equal(turbo.$schema, "https://turbo.build/schema.json");
  assert.deepEqual(turbo.tasks.build.dependsOn, ["^build"]);
  assert.ok(turbo.tasks.build.outputs.includes("dist/**"));
  assert.equal(turbo.tasks.dev.cache, false);
  assert.equal(turbo.tasks.dev.persistent, true);

  for (const task of ["lint", "typecheck", "test"]) {
    assert.deepEqual(turbo.tasks[task].dependsOn, [`^${task}`]);
  }
});

test("generated workspace outputs are ignored", () => {
  const gitignore = readRequiredFile(".gitignore");

  for (const entry of [
    "node_modules/",
    ".pnpm-store/",
    ".turbo/",
    "dist/",
    "coverage/",
  ]) {
    assert.match(gitignore, new RegExp(`^${entry.replace(".", "\\.")}$`, "m"));
  }
});
