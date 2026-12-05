import test from "node:test";
import assert from "node:assert/strict";

import { CREATURES } from "../battle.js";
import { createOwnedBeast, trainBeast, XP_TO_NEXT_LEVEL } from "../progression.js";

test("captured creatures become owned records with their own training experience", () => {
  const owned = createOwnedBeast(CREATURES.brasal);
  const trained = trainBeast(owned, XP_TO_NEXT_LEVEL);

  assert.equal(owned.xp, 0);
  assert.equal(trained.level, CREATURES.brasal.level + 1);
  assert.equal(trained.xp, 0);
  assert.equal(trained.maxHp, CREATURES.brasal.maxHp + 4);
  assert.equal(trained.attack, CREATURES.brasal.attack + 1);
});

test("training keeps progress and rejects invalid experience", () => {
  const owned = createOwnedBeast(CREATURES.musgon);
  const halfway = trainBeast(owned, XP_TO_NEXT_LEVEL - 1);
  const levelled = trainBeast(halfway, 1);

  assert.equal(halfway.level, CREATURES.musgon.level);
  assert.equal(halfway.xp, XP_TO_NEXT_LEVEL - 1);
  assert.equal(levelled.level, CREATURES.musgon.level + 1);
  assert.throws(() => trainBeast(owned, -1), /no negativo/);
});
