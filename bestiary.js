export const ELEMENTS = Object.freeze([
  Object.freeze({ id: "planta", name: "Planta", color: "#77aa61", coats: ["#77aa61", "#9aaf58", "#4a9b76", "#7c9a49"], accent: "#d0e58c", ink: "#3f5b32", lore: "raíces, hojas y flores" }),
  Object.freeze({ id: "fuego", name: "Fuego", color: "#e8794e", coats: ["#e8794e", "#d4563e", "#ec974b", "#aa4b35"], accent: "#ffd078", ink: "#73391f", lore: "brasas, lava y llamaradas" }),
  Object.freeze({ id: "agua", name: "Agua", color: "#55a9cc", coats: ["#55a9cc", "#4789ba", "#55b8a5", "#3d75a3"], accent: "#b2eafa", ink: "#1e526b", lore: "ríos, mareas y espuma" }),
  Object.freeze({ id: "tierra", name: "Tierra", color: "#ad8757", coats: ["#ad8757", "#917048", "#bf9958", "#80624f"], accent: "#e7c982", ink: "#5a452b", lore: "piedra, arena y minerales" }),
  Object.freeze({ id: "viento", name: "Viento", color: "#66b6ad", coats: ["#66b6ad", "#77bdce", "#64a999", "#87b8a2"], accent: "#c3f1df", ink: "#305b55", lore: "nubes, ráfagas y cielos" }),
  Object.freeze({ id: "hada", name: "Hada", color: "#d276b2", coats: ["#d276b2", "#c45b9a", "#dd8cbc", "#b677d1"], accent: "#ffe0f4", ink: "#693756", lore: "luz, sueños y maravillas" }),
  Object.freeze({ id: "psiquico", name: "Psíquico", color: "#8f82cf", coats: ["#8f82cf", "#777fc4", "#a278cf", "#6f66ae"], accent: "#ded3ff", ink: "#4b427c", lore: "ideas, recuerdos y visiones" }),
  Object.freeze({ id: "siniestro", name: "Siniestro", color: "#68647e", coats: ["#68647e", "#4f526b", "#81708d", "#555266"], accent: "#c1a8da", ink: "#393345", lore: "sombras, sigilo y secretos" }),
  Object.freeze({ id: "fantasma", name: "Fantasma", color: "#7d89b6", coats: ["#7d89b6", "#879ac6", "#777fa9", "#998fbf"], accent: "#d8d9ff", ink: "#3c4568", lore: "ecos, brumas y espíritus" }),
  Object.freeze({ id: "electrico", name: "Eléctrico", color: "#c9a83b", coats: ["#c9a83b", "#d8aa39", "#b68d34", "#e5c751"], accent: "#fff1a1", ink: "#5c4b08", lore: "rayos, chispas y energía" }),
]);

const SPECIES = Object.freeze({
  planta: ["Musgón", "Lianubí", "Trébol", "Brumaria", "Raízor", "Pétalia", "Esporín", "Zarzaluz", "Helecho", "Nectárbol", "Virdalia", "Brotalto", "Ojaluna", "Gusanhoja", "Hiedral", "Bellotín", "Lotoazul", "Floresta", "Musgarel", "Silvaflor"],
  fuego: ["Brasal", "Candrón", "Chispar", "Brasalia", "Volcaniro", "Ascual", "Fulgorín", "Carbunia", "Flamígero", "Tiznardo", "Rojaflama", "Solbrasa", "Magmora", "Pirozorro", "Lumbrecio", "Fogonel", "Cenizal", "Tizafén", "Hornalia", "Candela"],
  agua: ["Abisalma", "Ondín", "Mareluz", "Salmuera", "Coralón", "Nubagua", "Branquia", "Burbujal", "Alguamar", "Pelágora", "Riachuelo", "Espumiel", "Caracoluna", "Nautilio", "Lluviana", "Cobalto", "Sirenval", "Goterón", "Marisma", "Auralga"],
  tierra: ["Terrón", "Pedrún", "Granitón", "Cuarzalia", "Barrol", "Canterón", "Geodín", "Raigambre", "Lajardo", "Tufaluz", "Montés", "Pizarrín", "Cavernaut", "Dunalto", "Ferroto", "Arcillón", "Lodazal", "Mineralia", "Topazur", "Pedregal"],
  viento: ["Brisón", "Vendavalín", "Aeralba", "Nublino", "Tornaluz", "Silbavela", "Aleteo", "Céfiron", "Plumalba", "Altivol", "Cumulín", "Giraviento", "Velígero", "Remolina", "Aireluz", "Soplavén", "Cirralia", "Turbal", "Nimbalia", "Vuelalba"],
  hada: ["Chispifae", "Luminaria", "Duendalia", "Ambariel", "Rosafae", "Titiluna", "Amapolín", "Nacariel", "Caramelia", "Lucernín", "Maravela", "Abrazaluz", "Prismita", "Florisueño", "Mieluna", "Sonafae", "Brillalba", "Minifae", "Estelín", "Risalinda"],
  psiquico: ["Mentar", "Oraculia", "Esferón", "Sinaptal", "Cronosueño", "Pensalia", "Vistaluz", "Nébula", "Recuerdín", "Onirón", "Cifralma", "Telestia", "Cognitor", "Sintonel", "Mentalia", "Futurín", "Ecosoma", "Alucinor", "Clariván", "Lúcido"],
  siniestro: ["Sombrizo", "Umbrión", "Noctaria", "Zarpanoche", "Penumbrón", "Malsombra", "Tiznejo", "Cuervarca", "Sombrafiel", "Umbracón", "Tenebral", "Ocultor", "Vesperal", "Grimorio", "Furtivox", "Saetina", "Esquivo", "Nocheja", "Pavoral", "Sierpombra"],
  fantasma: ["Lúgubrin", "Espectrón", "Velaria", "Candilejo", "Murmurio", "Fantasmín", "Errabundo", "Lamento", "Sepulcral", "Velián", "Calaverna", "Ecosombra", "Flotador", "Farolín", "Brumadán", "Lúgubre", "Aulluna", "Sutilia", "Polterín", "Huesario"],
  electrico: ["Voltín", "Rayocho", "Chispario", "Centella", "Cobaltón", "Zumbelia", "Estáticor", "Fulminia", "Electroluz", "Ampérida", "Bobinón", "Truenalia", "Pulsarín", "Corrientón", "Tormentia", "Destellín", "Relámpago", "Baterión", "Rayuela", "Chispaia"],
});

const ARCHETYPES = Object.freeze({
  planta: ["guardián de musgo", "felino de enredadera", "polilla de pétalos", "ciervo de corteza", "sapo de esporas"],
  fuego: ["felino de brasa", "salamandra volcánica", "ave de llamarada", "lagarto de carbón", "zorro de magma"],
  agua: ["nutria de marea", "medusa de río", "tortuga coralina", "pez de nube", "serpiente abisal"],
  tierra: ["armadillo de granito", "topo de cuarzo", "gólem de arcilla", "escarabajo mineral", "cabra de montaña"],
  viento: ["zorro de ráfaga", "ave de nube", "liebre planeadora", "polilla de vendaval", "serpiente celeste"],
  hada: ["duende de luciérnaga", "liebre de ensueño", "mariposa de cristal", "cervatillo encantado", "ratón de estrellas"],
  psiquico: ["búho de los recuerdos", "gato de los sueños", "pulpo mental", "ciervo premonitorio", "esfinge de cristal"],
  siniestro: ["cuervo de penumbra", "lobo furtivo", "murciélago de hollín", "gato de medianoche", "serpiente de sombra"],
  fantasma: ["polilla espectral", "perro errante", "búho de bruma", "conejo traslúcido", "farol viviente"],
  electrico: ["liebre de centella", "zorro de voltaje", "escarabajo de bobina", "ave de tormenta", "gato de chispa"],
});

const ELEMENT_INDEX = new Map(ELEMENTS.map((element, index) => [element.id, index]));

export const BESTIARY = Object.freeze(ELEMENTS.flatMap((element) => (
  SPECIES[element.id].map((name, speciesIndex) => {
    const elementIndex = ELEMENT_INDEX.get(element.id);
    const id = element.id === "planta" && speciesIndex === 0
      ? "musgon"
      : element.id === "fuego" && speciesIndex === 0
        ? "brasal"
        : `${element.id}-${String(speciesIndex + 1).padStart(2, "0")}`;
    const originalStats = id === "brasal"
      ? { level: 4, maxHp: 48, attack: 12, defense: 4 }
      : id === "musgon"
        ? { level: 4, maxHp: 52, attack: 10, defense: 6 }
        : {
            level: 2 + ((speciesIndex * 3 + elementIndex * 2) % 7),
            maxHp: 38 + ((speciesIndex * 7 + elementIndex * 11) % 25),
            attack: 7 + ((speciesIndex * 3 + elementIndex) % 9),
            defense: 3 + ((speciesIndex * 5 + elementIndex * 3) % 8),
          };

    return Object.freeze({
      id,
      name,
      kind: id === "brasal"
        ? "Felino de brasa"
        : id === "musgon"
          ? "Guardián de musgo"
          : ARCHETYPES[element.id][speciesIndex % ARCHETYPES[element.id].length],
      type: element.name,
      element: element.id,
      lore: element.lore,
      color: element.coats[Math.floor(speciesIndex / 5)],
      accent: element.accent,
      ink: element.ink,
      variant: speciesIndex,
      ...originalStats,
    });
  })
)));

export const CREATURES_BY_ID = Object.freeze(
  Object.fromEntries(BESTIARY.map((creature) => [creature.id, creature])),
);
