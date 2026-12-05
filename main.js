import { createInitialState, playTurn } from "./battle.js";
import { BESTIARY, CREATURES_BY_ID, ELEMENTS } from "./bestiary.js";
import { createCreatureArtwork } from "./creature-art.js";
import { LEGENDARY_BEASTS, WORLD_LORE } from "./chronicle.js";
import {
  CAPTURES_TO_REVEAL_LEGENDS,
  STARTER_BEAST_IDS,
  TRAINER_WINS_TO_REVEAL_LEGENDS,
  XP_TO_NEXT_LEVEL,
  createOwnedBeast,
  trainBeast,
} from "./progression.js";
import { FIELD_SCENARIOS } from "./scenarios.js";

const CHARACTERS = Object.freeze({
  nico: Object.freeze({ id: "nico", name: "Nico", description: "Deportista · ropa deportiva" }),
  vera: Object.freeze({ id: "vera", name: "Vera", description: "Velocista · ropa deportiva" }),
});

const CITIES = Object.freeze({
  villa: Object.freeze({
    name: "Villa Farol",
    eyebrow: "VILLA FAROL · CIUDAD ABIERTA",
    title: "Explora Villa Farol.",
    mapClass: "city-map",
    landmark: "PLAZA CENTRAL",
    start: Object.freeze({ x: 0.49, y: 0.78 }),
  }),
  prisma: Object.freeze({
    name: "Ciudad Prisma",
    eyebrow: "CIUDAD PRISMA · DISTRITO MODERNO",
    title: "Descubre Ciudad Prisma.",
    mapClass: "modern-city-map",
    landmark: "DISTRITO MODERNO",
    start: Object.freeze({ x: 0.49, y: 0.84 }),
  }),
});

const NPCS = Object.freeze({
  nara: Object.freeze({
    name: "Nara",
    role: "guía del barrio",
    lines: [
      "La historia habla de Ardalia, Vulkán y Náyume: las Tres Primeras, origen de todas las bestias.",
      "No se las encuentra por la fuerza. Captura bestias con respeto, entrena a tu equipo y sigue los rastros.",
    ],
  }),
  tavi: Object.freeze({
    name: "Tavi",
    role: "vecino",
    lines: [
      "En la hierba alta viven bestias salvajes. Una cápsula de vínculo funciona mejor cuando están cansadas.",
      "Los entrenadores de las rutas quieren probar tu equipo. Cada duelo puede revelar una pista antigua.",
    ],
  }),
  coach: Object.freeze({
    name: "Ivo",
    role: "entrenador",
    challenge: true,
    creatureId: "musgon",
    lines: ["Si buscas a las Tres Primeras, demuestra que tu equipo sabe luchar unido. ¡Musgón y yo te retamos!"],
  }),
  "prisma-luna": Object.freeze({
    name: "Luna",
    role: "guía de la estación",
    lines: ["La línea celeste conecta Ciudad Prisma con los caminos de Villa Farol. ¡No olvides validar tu pase!"],
  }),
  "prisma-teo": Object.freeze({
    name: "Teo",
    role: "mensajero urbano",
    lines: ["Llevo noticias por toda la ciudad. Dicen que las bestias eléctricas se sienten atraídas por las luces de las torres."],
  }),
  "prisma-yara": Object.freeze({
    name: "Yara",
    role: "entrenadora de la ciudad",
    challenge: true,
    creatureId: "electrico-02",
    lines: ["¡El ritmo de Prisma no espera! Muéstrame qué tan rápido puede reaccionar tu equipo."],
  }),
  "prisma-ines": Object.freeze({
    name: "Inés",
    role: "artista urbana",
    lines: ["Pinto murales para que la ciudad no olvide a sus bestias. Cada color guarda una historia distinta."],
  }),
  ...Object.fromEntries(FIELD_SCENARIOS.flatMap((scenario) => scenario.rivals.map((rival) => [
    rival.id,
    Object.freeze({
      name: rival.name,
      role: rival.role,
      challenge: true,
      creatureId: rival.creatureId,
      lines: [rival.line],
    }),
  ]))),
});

const selectionScreen = document.querySelector("#selection-screen");
const worldScreen = document.querySelector("#world-screen");
const scenarioScreen = document.querySelector("#scenario-screen");
const scenarioEntryScreen = document.querySelector("#scenario-entry-screen");
const bestiaryScreen = document.querySelector("#bestiary-screen");
const worldMap = document.querySelector("#world-map");
const cityScene = document.querySelector("#city-scene");
const modernCityScene = document.querySelector("#modern-city-scene");
const fieldScene = document.querySelector("#field-scene");
const worldPlayer = document.querySelector("#world-player");
const worldPlayerArt = document.querySelector("#world-player-art");
const worldMessage = document.querySelector("#world-message");
const interactButton = document.querySelector("#interact-button");
const heroNameInput = document.querySelector("#hero-name");
const battleScreen = document.querySelector(".battle");
const playerHp = document.querySelector("#player-hp");
const opponentHp = document.querySelector("#opponent-hp");
const playerBar = document.querySelector("#player-healthbar");
const opponentBar = document.querySelector("#opponent-healthbar");
const roundNumber = document.querySelector("#round-number");
const message = document.querySelector("#battle-message");
const attackButton = document.querySelector("#attack-button");
const defendButton = document.querySelector("#defend-button");
const playerArt = document.querySelector(".player-art");
const opponentArt = document.querySelector(".opponent-art");
const playerAvatarIcon = document.querySelector("#world-avatar-icon");
const bestiaryGrid = document.querySelector("#bestiary-grid");
const bestiaryFilters = document.querySelector("#bestiary-filters");
const bestiarySearch = document.querySelector("#bestiary-search");
const bestiaryResultCount = document.querySelector("#bestiary-result-count");
const bestiaryEmpty = document.querySelector("#bestiary-empty");
const teamSlots = document.querySelector("#team-slots");
const ownedLegendChoices = document.querySelector("#owned-legend-choices");
const teamBuilderCount = document.querySelector("#team-builder-count");
const teamBuilderStatus = document.querySelector("#team-builder-status");
const battleTeam = document.querySelector("#battle-team");
const captureButton = document.querySelector("#capture-button");
const searchBeastButton = document.querySelector("#search-beast");
const chronicleScreen = document.querySelector("#chronicle-screen");
const legendCards = document.querySelector("#legend-cards");
const worldTitle = document.querySelector("#world-title");
const worldEyebrow = document.querySelector(".world-heading .eyebrow");
const returnToCityButton = document.querySelector("#return-to-city");
const travelCityButton = document.querySelector("#travel-city");
const scenarioEntryArt = document.querySelector("#scenario-entry-art");
const locationName = document.querySelector("#location-name");
const locationDistrict = document.querySelector("#location-district");
let pendingScenario;
let scenarioTransitionTimer = 0;
const heroArtCatalog = {
  nico: document.querySelector("#nico-portrait svg"),
  vera: document.querySelector("#vera-portrait svg"),
};
const creatureArtCatalog = {
  brasal: playerArt.querySelector("svg").cloneNode(true),
  musgon: opponentArt.querySelector("svg").cloneNode(true),
};
const TEAM_SIZE = 3;
const WILD_ENCOUNTER_CHANCE_PER_SECOND = 0.42;
const WILD_ENCOUNTER_COOLDOWN_SECONDS = 2.5;
const ownedBeasts = new Map(STARTER_BEAST_IDS.map((id) => {
  const creature = CREATURES_BY_ID[id];
  if (!creature) throw new Error(`Bestia inicial desconocida: ${id}`);
  return [id, createOwnedBeast(creature)];
}));
const defeatedTrainers = new Set();
let playerTeam = STARTER_BEAST_IDS.map((id) => ownedBeasts.get(id));
const heldKeys = new Set();
const movementKeys = new Set(["w", "a", "s", "d", "arrowup", "arrowleft", "arrowdown", "arrowright"]);
const dialogueIndexes = Object.create(null);
let bestiaryRendered = false;

let currentState;
let playerCharacter;
let activeScenario;
let activeCity = "villa";
let scenarioHomeCity = "villa";
let nearbyNpc;
let currentBattleTrainerId;
let playerX = 0;
let playerY = 0;
let lastFrame = 0;
let animationFrame = 0;
let wildEncounterCooldown = 0;
const cityPositions = Object.create(null);

function updateHealth(element, bar, hp, maximum) {
  const percentage = (hp / maximum) * 100;
  element.textContent = String(hp);
  bar.setAttribute("aria-valuenow", String(hp));
  bar.setAttribute("aria-valuemax", String(maximum));
  bar.firstElementChild.style.width = `${percentage}%`;
  bar.classList.toggle("is-low", percentage <= 25);
}

function updateCreatureCard(side, creature) {
  const card = document.querySelector(`#${side}-card`);
  card.setAttribute(
    "aria-label",
    `${side === "player" ? "Tu compañero" : "Rival"}: ${creature.name}, ${creature.kind}`,
  );
  document.querySelector(`#${side}-name`).textContent = creature.name;
  document.querySelector(`#${side}-kind`).textContent = creature.kind;
  document.querySelector(`#${side}-max-hp`).textContent = String(creature.maxHp);
  const typeChip = document.querySelector(`#${side}-type`);
  typeChip.textContent = creature.type;
  typeChip.classList.remove("fire-chip", "leaf-chip");
  typeChip.dataset.element = creature.element;
  typeChip.style.setProperty("--type-color", creature.ink);
  typeChip.style.setProperty("--type-accent", creature.accent);
  document.querySelector(`#${side}-power`).textContent = String(creature.attack);
  document.querySelector(`#${side}-defense`).textContent = String(creature.defense);
  card.querySelector(".level-tag").textContent = `Nv. ${String(creature.level).padStart(2, "0")}`;
}

function addSvgElement(svg, name, attributes) {
  const element = document.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [attribute, value] of Object.entries(attributes)) {
    element.setAttribute(attribute, value);
  }
  svg.append(element);
  return element;
}

function createCreatureIcon(creature) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.setAttribute("aria-hidden", "true");
  svg.classList.add("bestiary-creature-art");
  svg.innerHTML = createCreatureArtwork(creature);

  return svg;
}

function renderBestiary() {
  if (bestiaryRendered) return;

  document.querySelector("#bestiary-total").textContent = String(BESTIARY.length);
  bestiaryGrid.replaceChildren();
  for (const creature of BESTIARY) {
    const card = document.createElement("article");
    card.className = "bestiary-card";
    card.setAttribute("role", "listitem");
    card.dataset.element = creature.element;
    card.dataset.creatureId = creature.id;
    card.dataset.search = `${creature.name} ${creature.kind} ${creature.type}`.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    card.style.setProperty("--beast-color", creature.color);
    card.style.setProperty("--beast-accent", creature.accent);
    card.style.setProperty("--beast-ink", creature.ink);

    const art = document.createElement("div");
    art.className = "bestiary-art";
    art.append(createCreatureIcon(creature));

    const element = document.createElement("span");
    element.className = "bestiary-element";
    element.textContent = creature.type;

    const name = document.createElement("h2");
    name.textContent = creature.name;
    const kind = document.createElement("p");
    kind.className = "bestiary-kind";
    kind.textContent = creature.kind;

    const stats = document.createElement("p");
    stats.className = "bestiary-stats";
    stats.textContent = `Nv. ${String(creature.level).padStart(2, "0")} · VIT ${creature.maxHp} · POD ${creature.attack} · DEF ${creature.defense}`;

    const details = document.createElement("div");
    details.className = "bestiary-details";
    details.append(element, name, kind, stats);
    const teamButton = document.createElement("button");
    teamButton.className = "team-toggle";
    teamButton.type = "button";
    teamButton.dataset.teamCreature = creature.id;
    card.append(art, details, teamButton);
    bestiaryGrid.append(card);
  }

  const allFilter = bestiaryFilters.querySelector('[data-element-filter="all"]');
  allFilter.querySelector("b").textContent = String(BESTIARY.length);
  for (const element of ELEMENTS) {
    const button = document.createElement("button");
    button.className = "bestiary-filter";
    button.type = "button";
    button.dataset.elementFilter = element.id;
    button.setAttribute("aria-pressed", "false");
    button.innerHTML = `${element.name} <b>20</b>`;
    bestiaryFilters.append(button);
  }

  bestiaryRendered = true;
  updateTeamBuilder();
  filterBestiary();
}

function getCreatureIcon(creature) {
  return creatureArtCatalog[creature.id]?.cloneNode(true) ?? createCreatureIcon(creature);
}

function updateTeamBuilder() {
  const selectedIds = new Set(playerTeam.map((creature) => creature.id));
  document.querySelector("#team-count").textContent = `${playerTeam.length}/${TEAM_SIZE}`;
  teamBuilderCount.textContent = `${playerTeam.length} / ${TEAM_SIZE}`;
  teamBuilderStatus.textContent = playerTeam.length === TEAM_SIZE
    ? "Equipo listo para explorar y combatir."
    : `Elige ${TEAM_SIZE - playerTeam.length} bestia${TEAM_SIZE - playerTeam.length === 1 ? "" : "s"} más para completar el equipo.`;

  for (const button of bestiaryGrid.querySelectorAll("[data-team-creature]")) {
    const creature = CREATURES_BY_ID[button.dataset.teamCreature];
    const owned = ownedBeasts.get(creature.id);
    const selected = selectedIds.has(creature.id);
    const stats = button.closest(".bestiary-card").querySelector(".bestiary-stats");
    if (owned) {
      button.textContent = selected ? "Quitar" : "＋ Añadir";
      button.setAttribute("aria-label", `${selected ? "Quitar" : "Añadir"} a ${creature.name} ${selected ? "del" : "al"} equipo`);
      stats.textContent = `Nv. ${String(owned.level).padStart(2, "0")} · VIT ${owned.maxHp} · POD ${owned.attack} · DEF ${owned.defense} · EXP ${owned.xp}/${XP_TO_NEXT_LEVEL}`;
    } else {
      button.textContent = "No capturada";
      button.setAttribute("aria-label", `${creature.name} aún no está capturada`);
      stats.textContent = `Nv. ${String(creature.level).padStart(2, "0")} · VIT ${creature.maxHp} · POD ${creature.attack} · DEF ${creature.defense}`;
    }
    button.classList.toggle("is-selected", selected);
    button.classList.toggle("is-locked", !owned);
    button.disabled = !owned || (!selected && playerTeam.length === TEAM_SIZE);
  }

  document.querySelector("#collection-count").textContent = `${ownedBeasts.size} registradas · ${BESTIARY.length} bestias y ${LEGENDARY_BEASTS.length} leyendas`;

  teamSlots.replaceChildren();
  for (let index = 0; index < TEAM_SIZE; index += 1) {
    const creature = playerTeam[index];
    const slot = document.createElement("article");
    slot.className = `team-slot${creature ? "" : " is-empty"}`;
    if (!creature) {
      slot.textContent = `Posición ${index + 1} · Añade una bestia`;
      teamSlots.append(slot);
      continue;
    }

    const art = document.createElement("span");
    art.className = "team-slot-art";
    art.append(getCreatureIcon(creature));
    const details = document.createElement("span");
    details.className = "team-slot-details";
    const name = document.createElement("strong");
    name.textContent = creature.name;
    const type = document.createElement("small");
    type.textContent = `${creature.type} · Nv. ${String(creature.level).padStart(2, "0")} · EXP ${creature.xp ?? 0}/${XP_TO_NEXT_LEVEL}`;
    details.append(name, type);
    const remove = document.createElement("button");
    remove.className = "team-slot-remove";
    remove.type = "button";
    remove.dataset.removeTeamCreature = creature.id;
    remove.setAttribute("aria-label", `Quitar a ${creature.name} del equipo`);
    remove.textContent = "×";
    slot.append(art, details, remove);
    teamSlots.append(slot);
  }

  const legends = [...ownedBeasts.values()].filter((creature) => creature.legendary);
  ownedLegendChoices.hidden = legends.length === 0;
  ownedLegendChoices.replaceChildren();
  for (const legend of legends) {
    const selected = selectedIds.has(legend.id);
    const button = document.createElement("button");
    button.className = "owned-legend-choice";
    button.type = "button";
    button.dataset.teamCreature = legend.id;
    button.disabled = !selected && playerTeam.length === TEAM_SIZE;
    button.textContent = `${selected ? "Quitar" : "Añadir al equipo"} · ${legend.name} · Nv. ${legend.level}`;
    ownedLegendChoices.append(button);
  }
}

function getChronicleProgress() {
  const capturedCount = [...ownedBeasts.values()].filter((creature) => (
    !creature.legendary && !STARTER_BEAST_IDS.includes(creature.id)
  )).length;
  const trainedCount = playerTeam.filter((creature) => creature.level >= 5).length;
  const revealed = capturedCount >= CAPTURES_TO_REVEAL_LEGENDS
    && defeatedTrainers.size >= TRAINER_WINS_TO_REVEAL_LEGENDS
    && trainedCount === TEAM_SIZE;
  return { capturedCount, trainerWins: defeatedTrainers.size, trainedCount, revealed };
}

function updateChronicleScreen() {
  const progress = getChronicleProgress();
  document.querySelector("#chronicle-introduction").textContent = WORLD_LORE.introduction;
  document.querySelector("#chronicle-purpose").textContent = WORLD_LORE.purpose;
  document.querySelector("#chronicle-guidance").textContent = WORLD_LORE.guidance;
  document.querySelector("#chronicle-captures").textContent = `${Math.min(progress.capturedCount, CAPTURES_TO_REVEAL_LEGENDS)} / ${CAPTURES_TO_REVEAL_LEGENDS}`;
  document.querySelector("#chronicle-duels").textContent = `${Math.min(progress.trainerWins, TRAINER_WINS_TO_REVEAL_LEGENDS)} / ${TRAINER_WINS_TO_REVEAL_LEGENDS}`;
  document.querySelector("#chronicle-training").textContent = `${progress.trainedCount} / ${TEAM_SIZE}`;
  document.querySelector("#chronicle-unlock").textContent = progress.revealed
    ? "¡Las tres señales se han revelado! Busca una bestia primordial en la hierba alta de cada región."
    : "Completa los tres hitos para revelar las regiones donde aguardan las Tres Primeras.";

  legendCards.replaceChildren();
  for (const legend of LEGENDARY_BEASTS) {
    const found = ownedBeasts.has(legend.id);
    const card = document.createElement("article");
    card.className = `legend-card${found ? " is-found" : ""}`;
    card.style.setProperty("--legend-color", legend.color);
    const emblem = document.createElement("span");
    emblem.className = "legend-card-emblem";
    emblem.textContent = legend.name.slice(0, 1);
    const details = document.createElement("div");
    details.className = "legend-card-details";
    const title = document.createElement("small");
    title.textContent = legend.title;
    const name = document.createElement("h2");
    name.textContent = legend.name;
    const affinity = document.createElement("span");
    affinity.className = "legend-affinity";
    affinity.textContent = legend.affinity;
    const region = document.createElement("span");
    region.className = "legend-region";
    region.textContent = FIELD_SCENARIOS.find((scenario) => scenario.id === legend.region)?.name ?? "Región desconocida";
    const story = document.createElement("p");
    story.textContent = legend.story;
    const status = document.createElement("strong");
    status.className = "legend-found-status";
    status.textContent = found ? "ENCONTRADA" : "RASTRO OCULTO";
    details.append(title, name, affinity, region, story, status);
    card.append(emblem, details);
    legendCards.append(card);
  }
  updateSearchBeastButton();
}

function openChronicle() {
  stopWorldLoop();
  worldScreen.hidden = true;
  chronicleScreen.hidden = false;
  updateChronicleScreen();
  window.scrollTo(0, 0);
  document.querySelector("#chronicle-title").focus();
}

function closeChronicle() {
  chronicleScreen.hidden = true;
  worldScreen.hidden = false;
  window.scrollTo(0, 0);
  worldMap.focus();
  updateProximity();
  startWorldLoop();
}

function isPlayerInTallGrass() {
  if (!activeScenario || !worldMap.clientWidth || !worldMap.clientHeight) return false;
  const x = playerX / worldMap.clientWidth * 100;
  const y = playerY / worldMap.clientHeight * 100;
  return activeScenario.grass.some((patch) => (
    Math.abs(x - patch.x) <= patch.width / 2 && Math.abs(y - patch.y) <= patch.height / 2
  ));
}

function updateSearchBeastButton() {
  searchBeastButton.hidden = !activeScenario;
  if (!activeScenario) return;
  const progress = getChronicleProgress();
  const availableLegend = progress.revealed
    ? LEGENDARY_BEASTS.find((legend) => legend.id === activeScenario.legendaryId && !ownedBeasts.has(legend.id))
    : undefined;
  const inGrass = isPlayerInTallGrass();
  searchBeastButton.textContent = availableLegend ? `Seguir rastro: ${availableLegend.name}` : "Buscar bestia";
  searchBeastButton.disabled = !inGrass || playerTeam.length !== TEAM_SIZE;
  searchBeastButton.setAttribute(
    "aria-label",
    availableLegend ? `Seguir el rastro de ${availableLegend.name}` : "Buscar una bestia salvaje en la hierba alta",
  );
}

function findAvailableWildBeasts() {
  if (!activeScenario) return [];
  return BESTIARY.filter((creature) => (
    activeScenario.wildElements.includes(creature.element) && !ownedBeasts.has(creature.id)
  ));
}

function hasAvailableWildEncounter() {
  if (!activeScenario) return false;
  const progress = getChronicleProgress();
  const legendaryAvailable = progress.revealed
    && LEGENDARY_BEASTS.some((creature) => (
      creature.id === activeScenario.legendaryId && !ownedBeasts.has(creature.id)
    ));
  return legendaryAvailable || findAvailableWildBeasts().length > 0;
}

function filterBestiary() {
  const selectedFilter = bestiaryFilters.querySelector(".bestiary-filter.is-active")?.dataset.elementFilter ?? "all";
  const search = bestiarySearch.value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
  let visibleCount = 0;

  for (const card of bestiaryGrid.children) {
    const matchesElement = selectedFilter === "all" || card.dataset.element === selectedFilter;
    const matchesSearch = search === "" || card.dataset.search.includes(search);
    card.hidden = !matchesElement || !matchesSearch;
    if (!card.hidden) visibleCount += 1;
  }

  bestiaryResultCount.textContent = `${visibleCount} ${visibleCount === 1 ? "bestia" : "bestias"}`;
  bestiaryEmpty.hidden = visibleCount !== 0;
}

function openBestiary() {
  stopWorldLoop();
  worldScreen.hidden = true;
  bestiaryScreen.hidden = false;
  renderBestiary();
  filterBestiary();
  window.scrollTo(0, 0);
  bestiarySearch.focus();
}

function openTeamBuilder() {
  openBestiary();
  document.querySelector("#team-builder-title").focus();
}

function closeBestiary() {
  bestiaryScreen.hidden = true;
  worldScreen.hidden = false;
  window.scrollTo(0, 0);
  worldMap.focus();
  updateProximity();
  startWorldLoop();
}

function addPositionedNode(parent, className, x, y, width, height) {
  const node = document.createElement("div");
  node.className = className;
  node.style.left = `${x}%`;
  node.style.top = `${y}%`;
  if (width !== undefined) node.style.width = `${width}%`;
  if (height !== undefined) node.style.height = `${height}%`;
  parent.append(node);
  return node;
}

function createFieldNpc(rival) {
  const npc = addPositionedNode(fieldScene, `city-npc field-npc ${rival.sprite}`, rival.x, rival.y);
  npc.dataset.npc = rival.id;
  npc.setAttribute("role", "img");
  npc.setAttribute("aria-label", `${rival.name}, ${rival.role}; pulsa E para retarle`);

  const alert = document.createElement("span");
  alert.className = "npc-alert battle-alert";
  alert.setAttribute("aria-hidden", "true");
  alert.textContent = "!";

  const name = document.createElement("span");
  name.className = "world-name-tag";
  name.textContent = rival.name;

  const sprite = document.createElement("span");
  sprite.className = `npc-sprite ${rival.sprite}`;
  sprite.setAttribute("aria-hidden", "true");
  sprite.innerHTML = "<i></i><b></b><em></em><small></small>";
  npc.append(alert, name, sprite);
}

function buildFieldScene(scenario) {
  fieldScene.replaceChildren();
  fieldScene.dataset.scenario = scenario.id;

  const trails = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  trails.classList.add("field-trails");
  trails.setAttribute("viewBox", "0 0 1000 520");
  trails.setAttribute("preserveAspectRatio", "none");
  trails.setAttribute("aria-hidden", "true");

  for (const [pathData, variant] of [[scenario.path, "main"], [scenario.branch, "branch"]]) {
    addSvgElement(trails, "path", { d: pathData, class: `trail-shadow trail-${variant}` });
    addSvgElement(trails, "path", { d: pathData, class: `trail-dirt trail-${variant}` });
    addSvgElement(trails, "path", { d: pathData, class: `trail-center trail-${variant}` });
  }
  fieldScene.append(trails);

  scenario.lakes.forEach((lake, index) => {
    const water = addPositionedNode(fieldScene, `field-lake lake-${index + 1}`, lake.x, lake.y, lake.width, lake.height);
    water.dataset.solid = "";
    water.setAttribute("aria-hidden", "true");
    const label = document.createElement("span");
    label.className = "lake-label";
    label.textContent = lake.name;
    water.append(label);
  });

  scenario.grass.forEach((patch, index) => {
    const grass = addPositionedNode(fieldScene, `tall-grass grass-patch grass-patch-${index + 1}`, patch.x, patch.y, patch.width, patch.height);
    grass.setAttribute("aria-hidden", "true");
  });

  scenario.trees.forEach((tree) => {
    const sapling = addPositionedNode(fieldScene, `field-tree ${tree.size}`, tree.x, tree.y);
    sapling.dataset.solid = "";
    sapling.setAttribute("aria-hidden", "true");
  });

  scenario.features.forEach((feature) => {
    const decoration = addPositionedNode(
      fieldScene,
      `field-feature field-feature-${feature.type}`,
      feature.x,
      feature.y,
      feature.width,
      feature.height,
    );
    if (feature.angle !== undefined) decoration.style.setProperty("--feature-angle", `${feature.angle}deg`);
    if (feature.type === "rocks") decoration.dataset.solid = "";
    decoration.setAttribute("aria-hidden", "true");
  });

  scenario.rivals.forEach(createFieldNpc);
}

function showScenarioPicker() {
  stopWorldLoop();
  worldScreen.hidden = true;
  scenarioScreen.hidden = false;
  window.scrollTo(0, 0);
  document.querySelector("#scenario-title").focus();
}

function closeScenarioPicker() {
  scenarioScreen.hidden = true;
  worldScreen.hidden = false;
  window.scrollTo(0, 0);
  worldMap.focus();
  updateProximity();
  startWorldLoop();
}

function showScenarioEntry(scenarioId) {
  const scenario = FIELD_SCENARIOS.find((entry) => entry.id === scenarioId);
  if (!scenario) throw new Error(`Escenario desconocido: ${scenarioId}`);

  pendingScenario = scenario;
  const preview = document.querySelector(`[data-scenario="${scenario.id}"] .scenario-preview`).cloneNode(true);
  preview.classList.add("scenario-entry-landscape");
  scenarioEntryArt.replaceChildren(preview);
  scenarioEntryArt.dataset.scenario = scenario.id;
  document.querySelector("#scenario-entry-region").textContent = `${scenario.region} · PREPARA TU EXPEDICIÓN`;
  document.querySelector("#scenario-entry-title").textContent = scenario.name;
  document.querySelector("#scenario-entry-story").textContent = scenario.arrival;
  document.querySelector("#scenario-entry-hint").textContent = scenario.arrivalHint;
  scenarioScreen.hidden = true;
  scenarioEntryScreen.hidden = false;
  window.scrollTo(0, 0);
  document.querySelector("#scenario-entry-title").focus();
  scenarioTransitionTimer = window.setTimeout(beginScenarioExpedition, 2100);
}

function enterScenario(scenarioId) {
  const scenario = FIELD_SCENARIOS.find((entry) => entry.id === scenarioId);
  if (!scenario) throw new Error(`Escenario desconocido: ${scenarioId}`);

  storeCityPosition();
  scenarioHomeCity = activeCity;
  activeScenario = scenario;
  cityScene.hidden = true;
  modernCityScene.hidden = true;
  buildFieldScene(scenario);
  fieldScene.hidden = false;
  worldMap.classList.remove("city-map", "modern-city-map");
  worldMap.classList.add("field-map");
  worldMap.dataset.scenario = scenario.id;
  worldMap.setAttribute(
    "aria-label",
    `${scenario.name}. Muévete con W, A, S, D; pulsa E cerca de un retador para combatir.`,
  );
  worldEyebrow.textContent = `${scenario.region} · ESCENARIO SILVESTRE`;
  worldTitle.textContent = scenario.name;
  locationName.textContent = scenario.name.toLocaleUpperCase("es");
  locationDistrict.textContent = scenario.region;
  returnToCityButton.hidden = false;
  returnToCityButton.textContent = `← Volver a ${CITIES[scenarioHomeCity].name}`;
  travelCityButton.hidden = true;
  scenarioEntryScreen.hidden = true;
  scenarioScreen.hidden = true;
  worldScreen.hidden = false;
  playerX = worldMap.clientWidth * scenario.start.x / 100;
  playerY = worldMap.clientHeight * scenario.start.y / 100;
  positionCharacter(worldPlayer, playerX, playerY);
  updateProximity();
  window.scrollTo(0, 0);
  worldMap.focus();
  startWorldLoop();
}

function beginScenarioExpedition() {
  if (!pendingScenario) throw new Error("Primero elige un escenario.");
  if (scenarioTransitionTimer) window.clearTimeout(scenarioTransitionTimer);
  scenarioTransitionTimer = 0;
  const { id } = pendingScenario;
  pendingScenario = undefined;
  enterScenario(id);
}

function showCity(cityId) {
  const city = CITIES[cityId];
  if (!city) throw new Error(`Ciudad desconocida: ${cityId}`);

  activeCity = cityId;
  activeScenario = undefined;
  fieldScene.hidden = true;
  cityScene.hidden = cityId !== "villa";
  modernCityScene.hidden = cityId !== "prisma";
  worldMap.classList.remove("field-map", "city-map", "modern-city-map");
  worldMap.classList.add(city.mapClass);
  delete worldMap.dataset.scenario;
  worldMap.setAttribute(
    "aria-label",
    `${city.name}. Usa W, A, S, D para mover a ${playerCharacter.name} e interactuar con sus habitantes.`,
  );
  worldEyebrow.textContent = city.eyebrow;
  worldTitle.textContent = city.title;
  locationName.textContent = city.name.toLocaleUpperCase("es");
  locationDistrict.textContent = city.landmark;
  travelCityButton.hidden = false;
  travelCityButton.textContent = cityId === "villa"
    ? "Visitar Ciudad Prisma →"
    : "← Volver a Villa Farol";
  returnToCityButton.hidden = true;
  selectionScreen.hidden = true;
  worldScreen.hidden = false;
  const savedPosition = cityPositions[cityId] ?? city.start;
  playerX = worldMap.clientWidth * savedPosition.x;
  playerY = worldMap.clientHeight * savedPosition.y;
  positionCharacter(worldPlayer, playerX, playerY);
  updateProximity();
  window.scrollTo(0, 0);
  worldMap.focus();
  startWorldLoop();
}

function returnToCity() {
  showCity(scenarioHomeCity);
}

function travelToOtherCity() {
  storeCityPosition();
  showCity(activeCity === "villa" ? "prisma" : "villa");
}

function renderBattle() {
  const playerIllustration = getCreatureIcon(currentState.player);
  playerIllustration.classList.remove("bestiary-creature-art");
  playerArt.replaceChildren(playerIllustration);
  updateCreatureCard("player", currentState.player);
  updateHealth(playerHp, playerBar, currentState.playerHp, currentState.player.maxHp);
  updateHealth(opponentHp, opponentBar, currentState.opponentHp, currentState.opponent.maxHp);
  roundNumber.textContent = String(currentState.round).padStart(2, "0");
  document.querySelector("#turn-creature-name").textContent = currentState.player.name;

  const [headline, detail] = currentState.message.split("|");
  message.replaceChildren(document.createTextNode(headline));
  const detailLine = document.createElement("span");
  detailLine.textContent = detail;
  message.append(detailLine);

  const finished = currentState.status !== "playing";
  attackButton.disabled = finished;
  defendButton.disabled = finished;
  captureButton.hidden = currentState.opponentCapturable !== true;
  captureButton.disabled = finished;
  attackButton.querySelector("strong").textContent = currentState.status === "won"
    ? "¡Victoria!"
    : currentState.status === "captured"
      ? "¡Capturada!"
      : "Arremeter";
  defendButton.querySelector("strong").textContent = ["lost", "captured"].includes(currentState.status)
    ? "Fin del encuentro"
    : "Resguardarse";
  renderBattleTeam();
}

function awardTeamExperience(xpReward) {
  const previousLevels = new Map(playerTeam.map((creature) => [creature.id, creature.level]));
  const updatedById = new Map();
  playerTeam = playerTeam.map((creature) => {
    const updated = trainBeast(creature, xpReward);
    updatedById.set(updated.id, updated);
    ownedBeasts.set(updated.id, updated);
    return updated;
  });
  if (currentState.team) {
    currentState.team = currentState.team.map((creature, index) => {
      const updated = updatedById.get(creature.id) ?? creature;
      currentState.teamHp[index] = Math.min(
        updated.maxHp,
        currentState.teamHp[index] + updated.maxHp - creature.maxHp,
      );
      return updated;
    });
    currentState.player = currentState.team[currentState.activeIndex];
    currentState.playerHp = currentState.teamHp[currentState.activeIndex];
  }
  const levelUps = playerTeam.filter((creature) => creature.level > previousLevels.get(creature.id));
  return levelUps;
}

function processBattleResult() {
  if (currentState.status === "captured") {
    if (!ownedBeasts.has(currentState.opponent.id)) {
      ownedBeasts.set(currentState.opponent.id, createOwnedBeast(currentState.opponent));
    }
    const levelUps = awardTeamExperience(10);
    const levelText = levelUps.length ? ` ${levelUps.map((creature) => `${creature.name} alcanza el nivel ${creature.level}`).join(". ")}.` : "";
    currentState.message = `¡${currentState.opponent.name} se une a tu colección!|Tu equipo gana 10 EXP. Abre Equipo para cambiar una de tus bestias por la nueva captura.${levelText}`;
    updateTeamBuilder();
    updateChronicleScreen();
    return;
  }
  if (currentState.status !== "won") return;

  const isFirstTrainerVictory = currentBattleTrainerId && !defeatedTrainers.has(currentBattleTrainerId);
  if (currentBattleTrainerId) defeatedTrainers.add(currentBattleTrainerId);
  const xpReward = currentBattleTrainerId ? 15 : 10;
  const levelUps = awardTeamExperience(xpReward);
  const levelText = levelUps.length ? ` ${levelUps.map((creature) => `${creature.name} alcanza el nivel ${creature.level}`).join(". ")}.` : "";
  const trainerText = isFirstTrainerVictory ? " El duelo queda registrado en la crónica." : "";
  currentState.message = `¡Victoria!|Tu equipo gana ${xpReward} EXP.${trainerText}${levelText}`;
  updateTeamBuilder();
  updateChronicleScreen();
}

function takeBattleAction(action) {
  currentState = playTurn(currentState, action);
  if (currentState.status === "captured" || currentState.status === "won") processBattleResult();
  renderBattle();
  if (currentState.status !== "playing") returnToWorld(currentState.message);
}

function returnToWorld(resultMessage = "") {
  battleScreen.hidden = true;
  worldScreen.hidden = false;
  window.scrollTo(0, 0);
  worldMap.focus();
  updateProximity();
  if (resultMessage) worldMessage.textContent = resultMessage.replace("|", " ");
  startWorldLoop();
}

function renderBattleTeam() {
  battleTeam.replaceChildren();
  if (!currentState.team) return;

  currentState.team.forEach((creature, index) => {
    const hp = currentState.teamHp[index];
    const active = index === currentState.activeIndex;
    const member = document.createElement("button");
    member.className = `battle-team-member${active ? " is-active" : ""}${hp <= 0 ? " is-fainted" : ""}`;
    member.type = "button";
    member.dataset.teamIndex = String(index);
    member.disabled = active || hp <= 0 || currentState.status !== "playing";
    member.setAttribute("aria-pressed", String(active));
    member.setAttribute("aria-label", `${creature.name}, ${hp} de ${creature.maxHp} de vitalidad${active ? ", en combate" : hp <= 0 ? ", fuera de combate" : ", pulsa para cambiar"}`);

    const icon = document.createElement("span");
    icon.className = "battle-team-art";
    const illustration = getCreatureIcon(creature);
    illustration.classList.remove("bestiary-creature-art");
    icon.append(illustration);

    const details = document.createElement("span");
    details.className = "battle-team-details";
    const name = document.createElement("strong");
    name.textContent = creature.name;
    const type = document.createElement("small");
    type.textContent = `${creature.type} · VIT ${hp}/${creature.maxHp}`;
    const track = document.createElement("span");
    track.className = "battle-team-health";
    const fill = document.createElement("span");
    fill.style.width = `${(hp / creature.maxHp) * 100}%`;
    track.append(fill);
    details.append(name, type, track);
    member.append(icon, details);
    battleTeam.append(member);
  });
}

function positionCharacter(element, x, y) {
  element.style.left = `${x}px`;
  element.style.top = `${y}px`;
}

function getActiveScene() {
  if (activeScenario) return fieldScene;
  return activeCity === "prisma" ? modernCityScene : cityScene;
}

function storeCityPosition() {
  if (!activeScenario && worldMap.clientWidth && worldMap.clientHeight) {
    cityPositions[activeCity] = {
      x: playerX / worldMap.clientWidth,
      y: playerY / worldMap.clientHeight,
    };
  }
}

function isBlocked(x, y) {
  const mapBounds = worldMap.getBoundingClientRect();
  const radius = 23;
  const originX = mapBounds.left + worldMap.clientLeft;
  const originY = mapBounds.top + worldMap.clientTop;

  const activeScene = getActiveScene();
  return [...activeScene.querySelectorAll("[data-solid]")].some((obstacle) => {
    const bounds = obstacle.getBoundingClientRect();
    const nearestX = Math.max(bounds.left - originX, Math.min(x, bounds.right - originX));
    const nearestY = Math.max(bounds.top - originY, Math.min(y, bounds.bottom - originY));
    return Math.hypot(x - nearestX, y - nearestY) < radius;
  });
}

function findNearbyNpc() {
  const mapBounds = worldMap.getBoundingClientRect();
  const originX = mapBounds.left + worldMap.clientLeft;
  const originY = mapBounds.top + worldMap.clientTop;

  const activeScene = getActiveScene();
  return [...activeScene.querySelectorAll("[data-npc]")]
    .map((element) => {
      const bounds = element.getBoundingClientRect();
      return {
        element,
        npc: NPCS[element.dataset.npc],
        x: bounds.left + bounds.width / 2 - originX,
        y: bounds.top + bounds.height / 2 - originY,
      };
    })
    .map((person) => ({ ...person, distance: Math.hypot(playerX - person.x, playerY - person.y) }))
    .filter((person) => person.distance < 82)
    .sort((first, second) => first.distance - second.distance)[0];
}

function updateProximity() {
  nearbyNpc = findNearbyNpc();
  interactButton.disabled = !nearbyNpc;
  updateSearchBeastButton();

  if (!nearbyNpc) {
    interactButton.textContent = "Acércate a alguien";
    worldMessage.textContent = activeScenario
      ? isPlayerInTallGrass()
        ? "La hierba se agita. Camina por aquí para atraer bestias o pulsa «Buscar bestia» para buscar ahora."
        : `${activeScenario.intro} Acércate a la hierba alta para rastrear bestias.`
      : `Pasea por ${CITIES[activeCity].name}. Acércate a un vecino y pulsa E para hablar.`;
    return;
  }

  const { npc } = nearbyNpc;
  if (npc.challenge && playerTeam.length !== TEAM_SIZE) {
    interactButton.disabled = true;
    interactButton.textContent = `Completa el equipo (${playerTeam.length}/${TEAM_SIZE})`;
    worldMessage.textContent = `Elige tres bestias desde el botón Equipo antes de retar a ${npc.name}.`;
    return;
  }
  interactButton.disabled = false;
  interactButton.textContent = npc.challenge ? `Retar a ${npc.name}` : `Hablar con ${npc.name}`;
  worldMessage.textContent = npc.challenge
    ? `${npc.name}, ${npc.role}, te espera para un duelo. Pulsa E para aceptar.`
    : `${npc.name}, ${npc.role}. Pulsa E para hablar.`;
}

function interactWithNpc() {
  if (!nearbyNpc) return;
  if (nearbyNpc.npc.challenge) {
    startBattle(nearbyNpc.npc, nearbyNpc.element.dataset.npc);
    return;
  }

  const { npc } = nearbyNpc;
  const index = dialogueIndexes[nearbyNpc.element.dataset.npc] || 0;
  worldMessage.textContent = `${npc.name}: «${npc.lines[index]}»`;
  dialogueIndexes[nearbyNpc.element.dataset.npc] = (index + 1) % npc.lines.length;
}

function updateWorld(timestamp) {
  if (worldScreen.hidden) {
    animationFrame = 0;
    return;
  }

  const delta = lastFrame === 0 ? 0 : Math.min((timestamp - lastFrame) / 1000, 0.05);
  lastFrame = timestamp;
  wildEncounterCooldown = Math.max(0, wildEncounterCooldown - delta);

  let dx = Number(heldKeys.has("d") || heldKeys.has("arrowright")) - Number(heldKeys.has("a") || heldKeys.has("arrowleft"));
  let dy = Number(heldKeys.has("s") || heldKeys.has("arrowdown")) - Number(heldKeys.has("w") || heldKeys.has("arrowup"));
  if (dx !== 0 || dy !== 0) {
    const length = Math.hypot(dx, dy);
    dx /= length;
    dy /= length;
    const distance = 185 * delta;
    const previousX = playerX;
    const previousY = playerY;
    const nextX = Math.max(25, Math.min(worldMap.clientWidth - 25, playerX + dx * distance));
    const nextY = Math.max(33, Math.min(worldMap.clientHeight - 33, playerY + dy * distance));

    if (!isBlocked(nextX, playerY)) playerX = nextX;
    if (!isBlocked(playerX, nextY)) playerY = nextY;
    worldPlayer.classList.toggle("facing-left", dx < 0);
    worldPlayer.classList.toggle("facing-right", dx > 0);
    positionCharacter(worldPlayer, playerX, playerY);
    updateProximity();

    const moved = playerX !== previousX || playerY !== previousY;
    if (
      moved
      && activeScenario
      && isPlayerInTallGrass()
      && playerTeam.length === TEAM_SIZE
      && wildEncounterCooldown === 0
      && hasAvailableWildEncounter()
    ) {
      const encounterChance = 1 - Math.pow(1 - WILD_ENCOUNTER_CHANCE_PER_SECOND, delta);
      if (Math.random() < encounterChance) {
        wildEncounterCooldown = WILD_ENCOUNTER_COOLDOWN_SECONDS;
        searchForBeast();
        return;
      }
    }
  }

  animationFrame = window.requestAnimationFrame(updateWorld);
}

function startWorldLoop() {
  if (animationFrame) window.cancelAnimationFrame(animationFrame);
  lastFrame = 0;
  animationFrame = window.requestAnimationFrame(updateWorld);
}

function stopWorldLoop() {
  if (animationFrame) window.cancelAnimationFrame(animationFrame);
  animationFrame = 0;
  heldKeys.clear();
}

function beginAdventure(characterId) {
  const selectedCharacter = CHARACTERS[characterId];
  const enteredName = heroNameInput.value.trim();
  heroNameInput.value = enteredName;
  heroNameInput.setCustomValidity(enteredName.length >= 2 ? "" : "Escribe un nombre de al menos dos caracteres.");
  if (!heroNameInput.reportValidity()) return;

  playerCharacter = { ...selectedCharacter, name: enteredName };
  const heroSvg = heroArtCatalog[playerCharacter.id].cloneNode(true);
  worldPlayerArt.replaceChildren(heroSvg.cloneNode(true));
  playerAvatarIcon.replaceChildren(heroSvg);

  document.querySelector("#world-player-name").textContent = playerCharacter.name;
  document.querySelector("#world-player-tag").textContent = playerCharacter.name;
  worldPlayer.setAttribute("aria-label", `Tu personaje: ${playerCharacter.name}`);
  selectionScreen.hidden = true;
  showCity("villa");
}

function animateImpact(attacker, target) {
  attacker.classList.remove("is-attacking");
  target.classList.remove("is-hit");
  void attacker.offsetWidth;
  attacker.classList.add("is-attacking");
  target.classList.add("is-hit");
  window.setTimeout(() => {
    attacker.classList.remove("is-attacking");
    target.classList.remove("is-hit");
  }, 360);
}

function startBattle(npc, trainerId) {
  if (playerTeam.length !== TEAM_SIZE) {
    worldMessage.textContent = `Completa tu equipo con ${TEAM_SIZE} bestias desde el botón Equipo antes de combatir.`;
    return;
  }
  const challengerCreature = CREATURES_BY_ID[npc.creatureId];
  if (!challengerCreature) throw new Error(`Criatura retadora desconocida: ${npc.creatureId}`);
  launchBattle(
    challengerCreature,
    `¡${npc.name} te reta a combatir!|${playerCharacter.name}, ${playerTeam[0].name} se enfrenta a ${challengerCreature.name}.`,
    { trainerId },
  );
}

function launchBattle(opponent, openingMessage, { capturable = false, trainerId } = {}) {
  if (capturable) wildEncounterCooldown = WILD_ENCOUNTER_COOLDOWN_SECONDS;
  stopWorldLoop();
  currentBattleTrainerId = trainerId;
  currentState = createInitialState(playerTeam, opponent, { capturable });
  currentState.message = openingMessage;

  const opponentIllustration = getCreatureIcon(opponent);
  opponentIllustration.classList.remove("bestiary-creature-art");
  opponentArt.replaceChildren(opponentIllustration);
  updateCreatureCard("player", currentState.player);
  updateCreatureCard("opponent", opponent);

  worldScreen.hidden = true;
  battleScreen.hidden = false;
  renderBattle();
  document.querySelector("#battle-title").focus();
}

function searchForBeast() {
  if (!activeScenario || !isPlayerInTallGrass() || playerTeam.length !== TEAM_SIZE) return;
  const progress = getChronicleProgress();
  const legendary = progress.revealed
    ? LEGENDARY_BEASTS.find((creature) => creature.id === activeScenario.legendaryId && !ownedBeasts.has(creature.id))
    : undefined;
  let opponent = legendary;
  if (!opponent) {
    const candidates = findAvailableWildBeasts();
    if (candidates.length === 0) {
      worldMessage.textContent = "Ya has registrado todas las bestias de esta región. Sigue explorando las otras rutas.";
      return;
    }
    opponent = candidates[Math.floor(Math.random() * candidates.length)];
  }
  launchBattle(
    opponent,
    legendary
      ? `¡El rastro primordial te ha encontrado!|${opponent.name}, una de las Tres Primeras, aparece ante ${playerCharacter.name}.`
      : `¡Una bestia salvaje aparece!|${playerCharacter.name}, ${playerTeam[0].name} se enfrenta a ${opponent.name}.`,
    { capturable: true },
  );
}

document.querySelectorAll("[data-select-character]").forEach((button) => {
  button.addEventListener("click", () => beginAdventure(button.dataset.selectCharacter));
});

window.addEventListener("keydown", (event) => {
  if (!chronicleScreen.hidden && event.key === "Escape") {
    closeChronicle();
    return;
  }
  if (!bestiaryScreen.hidden && event.key === "Escape") {
    closeBestiary();
    return;
  }
  if (!scenarioScreen.hidden && event.key === "Escape") {
    closeScenarioPicker();
    return;
  }
  if (!scenarioEntryScreen.hidden && event.key === "Escape") {
    beginScenarioExpedition();
    return;
  }
  if (worldScreen.hidden || document.activeElement === heroNameInput) return;
  const key = event.key.toLowerCase();
  if (movementKeys.has(key)) {
    event.preventDefault();
    heldKeys.add(key);
  } else if (key === "e" && nearbyNpc) {
    event.preventDefault();
    interactWithNpc();
  }
});

window.addEventListener("keyup", (event) => heldKeys.delete(event.key.toLowerCase()));
window.addEventListener("blur", () => heldKeys.clear());
window.addEventListener("resize", () => {
  if (worldScreen.hidden || !playerCharacter) return;
  playerX = Math.min(playerX, worldMap.clientWidth - 25);
  playerY = Math.min(playerY, worldMap.clientHeight - 33);
  positionCharacter(worldPlayer, playerX, playerY);
  storeCityPosition();
  updateProximity();
});

interactButton.addEventListener("click", interactWithNpc);
searchBeastButton.addEventListener("click", searchForBeast);
document.querySelector("#open-chronicle").addEventListener("click", openChronicle);
document.querySelector("#close-chronicle").addEventListener("click", closeChronicle);
document.querySelector("#open-scenarios").addEventListener("click", showScenarioPicker);
document.querySelector("#close-scenarios").addEventListener("click", closeScenarioPicker);
document.querySelectorAll("[data-scenario]").forEach((button) => {
  button.addEventListener("click", () => showScenarioEntry(button.dataset.scenario));
});
returnToCityButton.addEventListener("click", returnToCity);
travelCityButton.addEventListener("click", travelToOtherCity);
document.querySelector("#open-team").addEventListener("click", openTeamBuilder);
document.querySelector("#open-bestiary").addEventListener("click", openBestiary);
document.querySelector("#close-bestiary").addEventListener("click", closeBestiary);
bestiarySearch.addEventListener("input", filterBestiary);
bestiaryGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-team-creature]");
  if (!button || button.disabled) return;
  const index = playerTeam.findIndex((creature) => creature.id === button.dataset.teamCreature);
  if (index >= 0) {
    playerTeam.splice(index, 1);
  } else if (playerTeam.length < TEAM_SIZE) {
    const creature = CREATURES_BY_ID[button.dataset.teamCreature];
    if (!creature) throw new Error(`Bestia desconocida: ${button.dataset.teamCreature}`);
    playerTeam.push(creature);
  }
  updateTeamBuilder();
});
teamSlots.addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-team-creature]");
  if (!button) return;
  const index = playerTeam.findIndex((creature) => creature.id === button.dataset.removeTeamCreature);
  if (index >= 0) {
    playerTeam.splice(index, 1);
    updateTeamBuilder();
  }
});
ownedLegendChoices.addEventListener("click", (event) => {
  const button = event.target.closest("[data-team-creature]");
  if (!button || button.disabled) return;
  const index = playerTeam.findIndex((creature) => creature.id === button.dataset.teamCreature);
  if (index >= 0) {
    playerTeam.splice(index, 1);
  } else if (playerTeam.length < TEAM_SIZE) {
    const creature = ownedBeasts.get(button.dataset.teamCreature);
    if (!creature) throw new Error(`Leyenda no capturada: ${button.dataset.teamCreature}`);
    playerTeam.push(creature);
  }
  updateTeamBuilder();
});
bestiaryFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-element-filter]");
  if (!button) return;
  const activeFilter = bestiaryFilters.querySelector(".bestiary-filter.is-active");
  activeFilter?.classList.remove("is-active");
  activeFilter?.setAttribute("aria-pressed", "false");
  button.classList.add("is-active");
  button.setAttribute("aria-pressed", "true");
  filterBestiary();
});

document.querySelector("#return-world").addEventListener("click", () => {
  returnToWorld();
});

attackButton.addEventListener("click", () => {
  animateImpact(playerArt, opponentArt);
  takeBattleAction("attack");
});

defendButton.addEventListener("click", () => {
  takeBattleAction("defend");
  animateImpact(opponentArt, playerArt);
});

captureButton.addEventListener("click", () => takeBattleAction("capture"));

document.querySelector("#reset-button").addEventListener("click", () => {
  currentState = createInitialState(
    currentState.team ?? currentState.player,
    currentState.opponent,
    { capturable: currentState.opponentCapturable === true },
  );
  renderBattle();
});

battleTeam.addEventListener("click", (event) => {
  const button = event.target.closest("[data-team-index]");
  if (!button || button.disabled) return;
  currentState = playTurn(currentState, { type: "switch", index: Number(button.dataset.teamIndex) });
  animateImpact(opponentArt, playerArt);
  renderBattle();
});

worldMap.addEventListener("pointerdown", () => worldMap.focus());
