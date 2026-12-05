export const STARTER_BEAST_IDS = Object.freeze(["brasal", "musgon", "planta-02"]);
export const XP_TO_NEXT_LEVEL = 30;
export const MAX_BEAST_LEVEL = 20;
export const TRAINER_WINS_TO_REVEAL_LEGENDS = 3;
export const CAPTURES_TO_REVEAL_LEGENDS = 6;

export function createOwnedBeast(creature) {
  return { ...creature, xp: 0 };
}

export function trainBeast(creature, gainedXp) {
  if (!Number.isInteger(gainedXp) || gainedXp < 0) {
    throw new RangeError("La experiencia debe ser un entero no negativo.");
  }

  let level = creature.level;
  let xp = creature.xp ?? 0;
  let maxHp = creature.maxHp;
  let attack = creature.attack;
  let defense = creature.defense;
  if (level < MAX_BEAST_LEVEL) xp += gainedXp;

  while (xp >= XP_TO_NEXT_LEVEL && level < MAX_BEAST_LEVEL) {
    xp -= XP_TO_NEXT_LEVEL;
    level += 1;
    maxHp += 4;
    attack += 1;
    if (level % 2 === 0) defense += 1;
  }
  if (level === MAX_BEAST_LEVEL) xp = 0;

  return { ...creature, level, xp, maxHp, attack, defense };
}
