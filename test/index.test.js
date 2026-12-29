const { test } = require("node:test");
const assert = require("node:assert/strict");
const { greet } = require("../src/index");

test("greet returns a greeting", () => {
  assert.equal(greet("CI"), "hello, CI");
});
