import { test } from "node:test";
import assert from "node:assert/strict";
import { presetCoordinates, DEFAULT_PROFILE } from "../src/lib/captions.ts";

test("choosing a position preset yields the preset's own coordinates, not the previous one", () => {
  assert.deepEqual(presetCoordinates("bottom"), { x: 0.5, y: 0.9 });
  assert.deepEqual(presetCoordinates("top"), { x: 0.5, y: 0.1 });
});

test("the default profile's coordinates match its default preset (so it counts as un-dragged)", () => {
  const { x, y } = presetCoordinates(DEFAULT_PROFILE.position);
  assert.equal(DEFAULT_PROFILE.positionX, x);
  assert.equal(DEFAULT_PROFILE.positionY, y);
});
