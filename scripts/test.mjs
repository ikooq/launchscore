#!/usr/bin/env node
// Smoke test: the bundled example must keep scoring 21 (before) and 96
// (after), as the README promises. Zero dependencies, Node >= 18.
//
//   node scripts/test.mjs
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const audit = join(root, "skills", "launchscore", "scripts", "audit.mjs");

const cases = [
  { label: "before", dir: join(root, "examples", "before", "jsonpeek"), score: 21 },
  { label: "after", dir: join(root, "examples", "after", "jsonpeek"), score: 96 },
];

let failed = false;
for (const { label, dir, score } of cases) {
  const out = execFileSync(process.execPath, [audit, dir, "--json", "--no-write"], {
    encoding: "utf8",
  });
  const result = JSON.parse(out);
  const problems = [];
  if (result.score !== score) problems.push(`score ${result.score}, expected ${score}`);
  // The examples live inside this repo, so the GitHub checks cannot run
  // and the score must be reported as partial.
  if (result.partial !== true) problems.push(`partial ${result.partial}, expected true`);
  if (problems.length > 0) {
    failed = true;
    console.error(`FAIL ${label}: ${problems.join("; ")}`);
  } else {
    console.log(`ok ${label}: score ${result.score}, partial ${result.partial}`);
  }
}

// reStructuredText: the pitch, the install command and the demo are found, a badge is not a demo.
const rst = (image) => `|badge|

jsonpeek
========

.. |badge| image:: https://travis-ci.org/you/jsonpeek.svg
   :target: https://example.com

See the shape of any JSON file.

.. image:: ${image}
   :alt: demo

.. code-block:: bash

    pip install jsonpeek
`;
const tmp = mkdtempSync(join(tmpdir(), "launchscore-"));
try {
  for (const [image, visual] of [["https://example.com/demo.gif", "pass"], ["https://coveralls.io/x.svg", "fail"]]) {
    writeFileSync(join(tmp, "README.rst"), rst(image));
    const { checks } = JSON.parse(execFileSync(process.execPath, [audit, tmp, "--json", "--no-write"], { encoding: "utf8" }));
    const get = (id) => checks.find((c) => c.id === id);
    const got = [get("visual").status, get("quickstart").status, get("one_liner").note].join(" | ");
    const want = `${visual} | pass | "See the shape of any JSON file."`;
    if (got === want) console.log(`ok rst: ${got}`);
    else { failed = true; console.error(`FAIL rst: ${got}, expected ${want}`); }
  }
} finally { rmSync(tmp, { recursive: true, force: true }); }

// A real RST section heading counts; its bare title does not.
const rstHeadingDir = mkdtempSync(join(root, ".launchscore-rst-heading-"));
try {
  for (const [title, expected] of [["Usage\n-----", "pass"], ["Usage", "fail"]]) {
    writeFileSync(join(rstHeadingDir, "README.rst"),
      "Small fixture\n\n" + title + "\n\nRun the tool with a local input.\n");
    const { checks } = JSON.parse(execFileSync(process.execPath,
      [audit, rstHeadingDir, "--json", "--no-write"], { encoding: "utf8" }));
    const actual = checks.find((check) => check.id === "examples").status;
    if (actual !== expected) {
      failed = true;
      console.error(`FAIL rst heading: ${actual}, expected ${expected}`);
    } else console.log(`ok rst heading: ${actual}`);
  }
} finally {
  if (dirname(rstHeadingDir) !== root) throw new Error("Unexpected fixture directory");
  rmSync(rstHeadingDir, { recursive: true, force: true });
}

if (failed) process.exit(1);
console.log("smoke test passed");
