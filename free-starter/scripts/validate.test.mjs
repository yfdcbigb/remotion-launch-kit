import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { cellWidth, findProblems } from "../src/validate.mjs";

const load = (name) =>
  JSON.parse(readFileSync(new URL(`../examples/${name}`, import.meta.url), "utf8"));

const problemsWith = (change) => findProblems({ ...load("announcement.json"), ...change });

test("both example files are valid", () => {
  assert.deepEqual(findProblems(load("announcement.json")), []);
  assert.deepEqual(findProblems(load("dark.json")), []);
});

test("anything but an object is rejected", () => {
  for (const input of [null, [], "text", 3]) assert.equal(findProblems(input).length, 1);
});

test("missing, empty and overlong text is rejected", () => {
  assert.match(problemsWith({ name: undefined })[0], /"name" must be text/);
  assert.match(problemsWith({ tagline: "  " })[0], /"tagline" must be text/);
  assert.match(problemsWith({ url: "x".repeat(53) })[0], /limit is 52/);
});

test("misspelled fields, bad colors and line breaks are rejected", () => {
  assert.match(problemsWith({ acent: "#000000" })[0], /"acent" is not a known field/);
  assert.match(problemsWith({ accent: "orange" })[0], /six-digit hex/);
  assert.match(problemsWith({ name: "two\nlines" })[0], /line break/);
});

test("step limits are enforced", () => {
  assert.match(problemsWith({ steps: [] })[0], /1 to 3 commands/);
  assert.match(problemsWith({ steps: Array(4).fill({ command: "ls" }) })[0], /limit is 3/);
  assert.match(
    problemsWith({ steps: [{ command: "ls", output: Array(9).fill("a") }] })[0],
    /10 lines/,
  );
});

test("wide characters count twice", () => {
  assert.equal(cellWidth("ab"), 2);
  assert.equal(cellWidth("日本"), 4);
});
