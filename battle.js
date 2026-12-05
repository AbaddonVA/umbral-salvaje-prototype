import { CREATURES_BY_ID } from "./bestiary.js";

export const CREATURES = Object.freeze({
  brasal: CREATURES_BY_ID.brasal,
  musgon: CREATURES_BY_ID.musgon,
});

export function createInitialState(player = CREATURES.brasal, opponent = CREATURES.musgon, options = {}) {
  const team = Array.isArray(player) ? [...player] : null;
  if (team && (team.length === 0 || team.length > 3)) {
    throw new RangeError("El equipo debe tener entre una y tres bestias.");
  }
  const activePlayer = team ? team[0] : player;
  const state = {
    player: activePlayer,
    opponent,
    playerHp: activePlayer.maxHp,
    opponentHp: opponent.maxHp,
    round: 1,
    status: "playing",
    message: `¡${activePlayer.name} y ${opponent.name} se encuentran en el claro!|Elige tu siguiente movimiento.`,
  };
  if (team) {
    state.team = team;
    state.teamHp = team.map((creature) => creature.maxHp);
    state.activeIndex = 0;
  }
  if (options.capturable === true) state.opponentCapturable = true;
  return state;
}

function damageFor(attacker, defender, random, guarding = false) {
  const variance = Math.floor(random() * 4);
  const reducedBy = Math.floor(defender.defense / 2);
  const guard = guarding ? Math.ceil(defender.defense / 2) : 0;
  return Math.max(1, attacker.attack + variance - reducedBy - guard);
}

export function playTurn(state, action, random = Math.random) {
  if (state.status !== "playing") {
    throw new Error("El combate ya ha terminado.");
  }
  const actionType = typeof action === "string" ? action : action?.type;
  if (actionType !== "attack" && actionType !== "defend" && actionType !== "switch" && actionType !== "capture") {
    throw new Error(`Acción no válida: ${actionType ?? action}`);
  }
  if (typeof random !== "function") {
    throw new TypeError("El generador aleatorio debe ser una función.");
  }
  const team = state.team;
  const teamHp = team ? [...state.teamHp] : null;
  let activeIndex = state.activeIndex ?? 0;
  let player = team ? team[activeIndex] : state.player;
  let playerHp = team ? teamHp[activeIndex] : state.playerHp;
  let opponentHp = state.opponentHp;
  if (actionType === "switch") {
    if (!team) throw new Error("No hay un equipo disponible para cambiar de bestia.");
    if (!Number.isInteger(action.index) || action.index < 0 || action.index >= team.length) {
      throw new RangeError("La posición de equipo no es válida.");
    }
    if (action.index === activeIndex) throw new Error("Esa bestia ya está en combate.");
    if (teamHp[action.index] <= 0) throw new Error("Esa bestia no puede continuar el combate.");
  }
  if (actionType === "capture" && state.opponentCapturable !== true) {
    throw new Error("No puedes capturar a una bestia durante un desafío.");
  }

  const events = [];
  let status = "playing";

  if (actionType === "switch") {
    const previousPlayer = player;
    activeIndex = action.index;
    player = team[activeIndex];
    playerHp = teamHp[activeIndex];
    events.push(`${previousPlayer.name} vuelve al equipo. ¡${player.name} entra en combate!`);
  } else if (actionType === "attack") {
    const damage = damageFor(player, state.opponent, random);
    opponentHp = Math.max(0, opponentHp - damage);
    events.push(`${player.name} arremete y causa ${damage} de daño.`);
    if (opponentHp === 0) {
      status = "won";
      events.push(`¡${state.opponent.name} ya no puede continuar. Has ganado el duelo!`);
    }
  } else if (actionType === "defend") {
    events.push(`${player.name} se resguarda, listo para soportar el golpe.`);
  } else {
    const remainingVitality = opponentHp / state.opponent.maxHp;
    const chance = Math.min(0.9, 0.18 + (1 - remainingVitality) * 0.72);
    if (random() < chance) {
      status = "captured";
      events.push(`¡${state.opponent.name} acepta tu vínculo y se une a la colección!`);
    } else {
      events.push(`${state.opponent.name} esquiva la cápsula de vínculo.`);
    }
  }

  if (status === "playing") {
    const damage = damageFor(state.opponent, player, random, actionType === "defend");
    playerHp = Math.max(0, playerHp - damage);
    if (team) teamHp[activeIndex] = playerHp;
    events.push(`${state.opponent.name} responde con ${damage} de daño.`);
    if (playerHp === 0) {
      const nextIndex = team
        ? team.findIndex((creature, index) => index !== activeIndex && teamHp[index] > 0)
        : -1;
      if (nextIndex >= 0) {
        events.push(`${player.name} ya no puede continuar. ¡${team[nextIndex].name} toma su lugar!`);
        activeIndex = nextIndex;
        player = team[activeIndex];
        playerHp = teamHp[activeIndex];
      } else {
        status = "lost";
        events.push(`${player.name} ya no puede continuar. El duelo ha terminado.`);
      }
    }
  }

  const nextState = {
    player,
    opponent: state.opponent,
    playerHp,
    opponentHp,
    round: state.round + 1,
    status,
    message: `${events.join(" ")}|${status === "playing" ? `¿Qué hará ${player.name} ahora?` : status === "captured" ? "La bestia ya está registrada en tu colección." : "Puedes reiniciar el combate para volver a intentarlo."}`,
  };
  if (team) {
    nextState.team = team;
    nextState.teamHp = teamHp;
    nextState.activeIndex = activeIndex;
  }
  if (state.opponentCapturable) nextState.opponentCapturable = true;
  return nextState;
}
