import test from "node:test";
import assert from "node:assert/strict";

import { CREATURES, createInitialState, playTurn } from "../battle.js";

const steadyRandom = () => 0;

test("the initial encounter gives both original creatures their full vitality", () => {
  assert.deepEqual(createInitialState(), {
    player: CREATURES.brasal,
    opponent: CREATURES.musgon,
    playerHp: 48,
    opponentHp: 52,
    round: 1,
    status: "playing",
    message: "¡Brasal y Musgón se encuentran en el claro!|Elige tu siguiente movimiento.",
  });
});

test("the selected creature becomes the protagonist and changes the matchup", () => {
  const initial = createInitialState(CREATURES.musgon, CREATURES.brasal);
  const next = playTurn(initial, "attack", steadyRandom);

  assert.equal(next.player, CREATURES.musgon);
  assert.equal(next.opponent, CREATURES.brasal);
  assert.equal(next.playerHp, 43);
  assert.equal(next.opponentHp, 40);
  assert.match(next.message, /Musgón arremete y causa 8 de daño/);
  assert.match(next.message, /Brasal responde con 9 de daño/);
});

test("the protagonist's chosen name is used throughout the battle", () => {
  const namedPlayer = { ...CREATURES.brasal, name: "Luma" };
  const next = playTurn(createInitialState(namedPlayer, CREATURES.musgon), "attack", steadyRandom);

  assert.match(next.message, /Luma arremete y causa 9 de daño/);
  assert.match(next.message, /¿Qué hará Luma ahora\?/);
});

test("attacking reduces rival vitality, advances the round and provokes a counterattack", () => {
  const next = playTurn(createInitialState(), "attack", steadyRandom);

  assert.equal(next.opponentHp, 43);
  assert.equal(next.playerHp, 40);
  assert.equal(next.round, 2);
  assert.equal(next.status, "playing");
  assert.match(next.message, /causa 9 de daño/);
  assert.match(next.message, /responde con 8 de daño/);
});

test("defending absorbs part of the incoming hit without damaging the rival", () => {
  const next = playTurn(createInitialState(), "defend", steadyRandom);

  assert.equal(next.opponentHp, 52);
  assert.equal(next.playerHp, 42);
  assert.equal(next.round, 2);
  assert.match(next.message, /se resguarda/);
  assert.match(next.message, /responde con 6 de daño/);
});

test("damage always leaves at least one vitality point before clamping a knockout to zero", () => {
  const fragileOpponent = {
    ...createInitialState(),
    opponentHp: 2,
  };

  const next = playTurn(fragileOpponent, "attack", steadyRandom);

  assert.equal(next.opponentHp, 0);
  assert.equal(next.playerHp, 48);
  assert.equal(next.status, "won");
  assert.equal(next.round, 2);
});

test("opponent attacks cannot lower player vitality below zero and end the duel", () => {
  const fragilePlayer = {
    ...createInitialState(),
    playerHp: 1,
  };

  const next = playTurn(fragilePlayer, "defend", steadyRandom);

  assert.equal(next.playerHp, 0);
  assert.equal(next.opponentHp, 52);
  assert.equal(next.status, "lost");
  assert.match(next.message, /El duelo ha terminado/);
});

test("finished combats reject additional actions", () => {
  const finished = { ...createInitialState(), status: "won" };

  assert.throws(() => playTurn(finished, "attack", steadyRandom), /ya ha terminado/);
});

test("unknown actions are rejected without changing the state", () => {
  const initial = createInitialState();

  assert.throws(() => playTurn(initial, "capture", steadyRandom), /Acción no válida/);
  assert.equal(initial.opponentHp, 52);
});

test("team battles track vitality separately and switching spends a turn", () => {
  const thirdCreature = { ...CREATURES.musgon, id: "nublino", name: "Nublino", maxHp: 30 };
  const initial = createInitialState([CREATURES.brasal, CREATURES.musgon, thirdCreature], CREATURES.brasal);
  const next = playTurn(initial, { type: "switch", index: 1 }, steadyRandom);

  assert.equal(next.player, CREATURES.musgon);
  assert.equal(next.activeIndex, 1);
  assert.deepEqual(next.teamHp, [48, 43, 30]);
  assert.match(next.message, /Brasal vuelve al equipo/);
  assert.match(next.message, /Brasal responde con 9 de daño/);
});

test("a fainted teammate is replaced automatically, but the duel ends when all are down", () => {
  const thirdCreature = { ...CREATURES.musgon, id: "nublino", name: "Nublino", maxHp: 30 };
  const team = [CREATURES.brasal, CREATURES.musgon, thirdCreature];
  const initial = createInitialState(team, CREATURES.musgon);
  const oneHpLeft = { ...initial, playerHp: 1, teamHp: [1, 52, 30] };
  const next = playTurn(oneHpLeft, "defend", steadyRandom);

  assert.equal(next.player, CREATURES.musgon);
  assert.equal(next.activeIndex, 1);
  assert.equal(next.teamHp[0], 0);
  assert.equal(next.status, "playing");
  assert.match(next.message, /Musgón toma su lugar/);

  const lastBestia = { ...oneHpLeft, teamHp: [1, 0, 0] };
  const lost = playTurn(lastBestia, "defend", steadyRandom);
  assert.equal(lost.status, "lost");
  assert.equal(lost.playerHp, 0);
});

test("team switching rejects the active or an unavailable creature", () => {
  const initial = createInitialState([CREATURES.brasal, CREATURES.musgon], CREATURES.musgon);
  const unavailable = { ...initial, teamHp: [48, 0] };

  assert.throws(() => playTurn(initial, { type: "switch", index: 0 }, steadyRandom), /ya está en combate/);
  assert.throws(() => playTurn(unavailable, { type: "switch", index: 1 }, steadyRandom), /no puede continuar/);
});

test("wild beasts can be captured, while trainer opponents cannot", () => {
  const encounter = {
    ...createInitialState(CREATURES.brasal, CREATURES.musgon, { capturable: true }),
    opponentHp: 10,
  };
  const captured = playTurn(encounter, "capture", steadyRandom);

  assert.equal(captured.status, "captured");
  assert.equal(captured.opponentHp, 10);
  assert.match(captured.message, /se une a la colección/);
  assert.throws(() => playTurn(createInitialState(), "capture", steadyRandom), /No puedes capturar/);
});

test("a missed capsule lets the wild beast counterattack", () => {
  const encounter = createInitialState(CREATURES.brasal, CREATURES.musgon, { capturable: true });
  const next = playTurn(encounter, "capture", () => 0.99);

  assert.equal(next.status, "playing");
  assert.equal(next.playerHp, 37);
  assert.equal(next.opponentHp, 52);
  assert.match(next.message, /esquiva la cápsula/);
});
