import test from "node:test"; import assert from "node:assert"; import { add } from "./math.js"; test("add works", () => { assert.strictEqual(add(2, 3), 5); });
