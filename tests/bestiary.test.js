import test from "node:test";
import assert from "node:assert/strict";

import { BESTIARY, CREATURES_BY_ID, ELEMENTS } from "../bestiary.js";
import { createCreatureArtwork } from "../creature-art.js";

test("the bestiary contains exactly 20 original creatures for each requested element", () => {
  assert.equal(BESTIARY.length, 200);
  assert.equal(ELEMENTS.length, 10);

  for (const element of ELEMENTS) {
    const species = BESTIARY.filter((creature) => creature.element === element.id);
    assert.equal(species.length, 20, element.name);
    assert.equal(new Set(species.map((creature) => creature.variant)).size, 20, `${element.name} tiene diseños distintos`);
  }
});

test("every bestiary creature has a unique identity and usable battle stats", () => {
  assert.equal(new Set(BESTIARY.map((creature) => creature.id)).size, 200);
  assert.equal(new Set(BESTIARY.map((creature) => creature.name)).size, 200);

  for (const creature of BESTIARY) {
    assert.ok(creature.name.length > 0);
    assert.ok(creature.kind.length > 0);
    assert.ok(creature.maxHp > 0);
    assert.ok(creature.attack > 0);
    assert.ok(creature.defense >= 0);
  }
});

test("every bestiary creature has its own element-themed artwork", () => {
  const artwork = BESTIARY.map(createCreatureArtwork);
  assert.equal(new Set(artwork).size, BESTIARY.length);

  for (const creature of BESTIARY) {
    const design = createCreatureArtwork(creature);
    assert.match(design, new RegExp(`data-element="${creature.element}"`));
    assert.match(design, /class="(?:plant|fire|water|earth|wind|fairy|psychic|shadow|ghost|electric)-glyph"/);
    assert.match(design, /<path|<circle/);
  }
});

test("Brasal and Musgón remain the original playable starters", () => {
  assert.deepEqual(
    [CREATURES_BY_ID.brasal.name, CREATURES_BY_ID.brasal.element, CREATURES_BY_ID.brasal.maxHp, CREATURES_BY_ID.brasal.attack, CREATURES_BY_ID.brasal.defense],
    ["Brasal", "fuego", 48, 12, 4],
  );
  assert.deepEqual(
    [CREATURES_BY_ID.musgon.name, CREATURES_BY_ID.musgon.element, CREATURES_BY_ID.musgon.maxHp, CREATURES_BY_ID.musgon.attack, CREATURES_BY_ID.musgon.defense],
    ["Musgón", "planta", 52, 10, 6],
  );
});
