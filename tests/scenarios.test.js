import test from "node:test";
import assert from "node:assert/strict";

import { CREATURES_BY_ID } from "../bestiary.js";
import { FIELD_SCENARIOS } from "../scenarios.js";

test("three distinct field scenarios contain tall grass, trees, lakes, and winding trails", () => {
  assert.equal(FIELD_SCENARIOS.length, 3);
  assert.equal(new Set(FIELD_SCENARIOS.map((scenario) => scenario.id)).size, 3);

  for (const scenario of FIELD_SCENARIOS) {
    assert.ok(scenario.path.length > 0, `${scenario.name} has a main trail`);
    assert.ok(scenario.branch.length > 0, `${scenario.name} has a side trail`);
    assert.ok(scenario.grass.length >= 3, `${scenario.name} has tall grass`);
    assert.ok(scenario.trees.length >= 3, `${scenario.name} has small trees`);
    assert.ok(scenario.lakes.length > 0, `${scenario.name} has a lake`);
  }
});

test("each wilderness has a different landscape identity and exclusive scenery", () => {
  const featureSets = FIELD_SCENARIOS.map((scenario) => new Set(scenario.features.map((feature) => feature.type)));
  assert.ok(featureSets[0].has("mist") && featureSets[0].has("flowers"));
  assert.ok(featureSets[1].has("bridge") && featureSets[1].has("reeds") && featureSets[1].has("lily") && featureSets[1].has("firefly"));
  assert.ok(featureSets[2].has("ridge") && featureSets[2].has("rocks") && featureSets[2].has("windmill") && featureSets[2].has("gust"));
  assert.equal(new Set(FIELD_SCENARIOS.map((scenario) => scenario.path)).size, FIELD_SCENARIOS.length);
  assert.notDeepEqual(FIELD_SCENARIOS.map((scenario) => scenario.lakes.length), [1, 1, 1]);
});

test("each field has two reachable challengers with creatures from the bestiary", () => {
  const challengerIds = [];

  for (const scenario of FIELD_SCENARIOS) {
    assert.equal(scenario.rivals.length, 2, scenario.name);
    for (const rival of scenario.rivals) {
      challengerIds.push(rival.id);
      assert.ok(rival.name.length > 0);
      assert.ok(rival.line.length > 0);
      assert.ok(CREATURES_BY_ID[rival.creatureId], `${rival.name} has a valid battle creature`);
      assert.ok(rival.x > 0 && rival.x < 100);
      assert.ok(rival.y > 0 && rival.y < 100);
    }
  }

  assert.equal(new Set(challengerIds).size, 6);
});

test("each scenario has its own arrival narrative and exploration cue", () => {
  assert.equal(new Set(FIELD_SCENARIOS.map((scenario) => scenario.arrival)).size, 3);
  assert.equal(new Set(FIELD_SCENARIOS.map((scenario) => scenario.arrivalHint)).size, 3);

  for (const scenario of FIELD_SCENARIOS) {
    assert.ok(scenario.arrival.length > 50, `${scenario.name} has an arrival scene`);
    assert.ok(scenario.arrivalHint.length > 20, `${scenario.name} has a themed trail cue`);
  }
});
