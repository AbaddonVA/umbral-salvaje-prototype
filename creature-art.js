const BODY_FORMS = [
  "M50 22 C64 20 76 31 73 44 C84 54 77 73 65 79 C54 85 38 82 29 75 C18 66 22 50 28 42 C25 30 37 22 50 22Z",
  "M50 17 C63 21 70 31 69 43 C80 51 77 70 65 79 C56 85 42 82 34 76 C20 67 24 51 31 42 C28 31 38 21 50 17Z",
  "M50 20 L67 25 L77 43 L72 66 L60 80 L40 80 L26 68 L23 47 L34 28Z",
  "M50 25 C62 19 77 28 75 43 C86 48 84 66 72 73 C60 82 36 83 25 72 C15 62 20 49 29 42 C27 31 38 24 50 25Z",
  "M50 26 C62 20 72 29 72 40 C84 43 86 58 76 66 C74 77 62 82 51 77 C39 84 26 77 26 67 C14 59 20 44 30 41 C31 31 40 26 50 26Z",
];

const ANATOMY_PROFILES = {
  quadruped: {
    body: "M31 43 C32 32 44 29 55 33 C66 31 75 40 72 51 C80 57 74 72 64 76 L37 75 C25 70 22 57 31 51Z",
    back: '<path d="M37 68 L34 80 M63 68 L66 80" fill="none" stroke="INK" stroke-width="5" stroke-linecap="round"/><path d="M35 43 L26 32 L42 39 M61 39 L76 32 L68 46" fill="ACCENT" stroke="INK" stroke-width="2.5" stroke-linejoin="round"/>',
    front: '<ellipse cx="50" cy="58" rx="8" ry="6" fill="ACCENT" stroke="INK" stroke-width="2"/><path d="M31 52 L26 55 M69 52 L74 55" stroke="INK" stroke-width="2" stroke-linecap="round"/>',
  },
  winged: {
    body: "M50 28 C64 31 71 43 68 57 C66 71 58 79 50 78 C40 78 33 68 32 56 C29 42 37 31 50 28Z",
    back: '<path d="M35 52 C18 35 13 44 24 61 C14 53 12 64 31 71 M65 52 C82 35 87 44 76 61 C86 53 88 64 69 71" fill="ACCENT" fill-opacity=".72" stroke="INK" stroke-width="2.5" stroke-linejoin="round"/><path d="M42 75 L39 83 M58 75 L61 83" stroke="INK" stroke-width="3" stroke-linecap="round"/>',
    front: '<path d="M47 57 L55 57 L51 64Z" fill="ACCENT" stroke="INK" stroke-width="1.5" stroke-linejoin="round"/>',
  },
  insect: {
    body: "M50 27 C63 32 66 44 62 53 C68 66 60 79 50 80 C39 79 32 66 38 53 C33 42 38 31 50 27Z",
    back: '<path d="M39 48 C18 31 15 43 31 57 C16 49 15 62 37 66 M61 48 C82 31 85 43 69 57 C84 49 85 62 63 66" fill="ACCENT" fill-opacity=".7" stroke="INK" stroke-width="2.2"/><path d="M42 70 L30 77 M44 74 L36 84 M58 70 L70 77 M56 74 L64 84" stroke="INK" stroke-width="2" stroke-linecap="round"/>',
    front: '<path d="M44 34 Q39 22 34 25 M56 34 Q61 22 66 25" fill="none" stroke="INK" stroke-width="2.5" stroke-linecap="round"/>',
  },
  aquatic: {
    body: "M50 23 C63 34 72 44 69 57 C67 72 58 80 50 80 C40 80 32 71 30 57 C28 44 38 34 50 23Z",
    back: '<path d="M31 50 L18 40 L20 61 L33 59 M69 50 L82 40 L80 61 L67 59 M43 73 L39 82 M57 73 L61 82" fill="ACCENT" stroke="INK" stroke-width="2.5" stroke-linejoin="round"/>',
    front: '<path d="M35 56 Q39 52 43 56 M57 56 Q61 52 65 56 M35 62 Q39 58 43 62 M57 62 Q61 58 65 62" fill="none" stroke="INK" stroke-width="2" stroke-linecap="round"/>',
  },
  serpentine: {
    body: "M34 38 C24 27 16 36 23 45 C29 53 45 45 54 42 C67 38 77 46 72 56 C68 65 54 61 48 59 C35 55 26 64 33 72 C39 79 52 74 59 70",
    back: '<path d="M34 38 C24 27 16 36 23 45 C29 53 45 45 54 42 C67 38 77 46 72 56 C68 65 54 61 48 59 C35 55 26 64 33 72 C39 79 52 74 59 70" fill="none" stroke="COLOR" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><path d="M34 38 C24 27 16 36 23 45 C29 53 45 45 54 42 C67 38 77 46 72 56 C68 65 54 61 48 59 C35 55 26 64 33 72 C39 79 52 74 59 70" fill="none" stroke="INK" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>',
    front: '<path d="M32 38 Q38 34 44 39" fill="none" stroke="ACCENT" stroke-width="3" stroke-linecap="round"/>',
  },
  armored: {
    body: "M28 52 C28 39 38 32 50 32 C62 32 72 39 72 52 C78 58 72 72 63 74 L37 74 C27 71 22 60 28 52Z",
    back: '<path d="M31 55 C31 36 40 29 50 29 C61 29 70 37 69 55 C61 61 39 61 31 55Z" fill="ACCENT" stroke="INK" stroke-width="3"/><path d="M50 32 L50 57 M37 39 L42 56 M63 39 L58 56 M36 70 L34 80 M64 70 L66 80" fill="none" stroke="INK" stroke-width="2.5" stroke-linecap="round"/>',
    front: '<path d="M30 59 L24 55 M70 59 L76 55" stroke="INK" stroke-width="3" stroke-linecap="round"/>',
  },
  spectral: {
    body: "M50 22 C65 22 72 35 70 49 L72 76 L60 70 L50 79 L40 70 L28 76 L30 49 C28 35 35 22 50 22Z",
    back: '<path d="M30 49 C14 42 19 31 31 37 M70 49 C86 42 81 31 69 37 M40 71 C34 80 42 85 47 77 M60 71 C66 80 58 85 53 77" fill="none" stroke="ACCENT" stroke-width="4" stroke-linecap="round"/>',
    front: '<path d="M38 66 Q50 72 62 66" fill="none" stroke="ACCENT" stroke-width="3" stroke-linecap="round"/>',
  },
  biped: {
    body: "M50 24 C64 24 72 35 70 49 L67 69 L60 77 L40 77 L33 69 L30 49 C28 35 36 24 50 24Z",
    back: '<path d="M36 48 L24 64 M64 48 L76 64 M43 72 L40 82 M57 72 L60 82" fill="none" stroke="INK" stroke-width="5" stroke-linecap="round"/>',
    front: '<path d="M35 48 L25 64 M65 48 L75 64" fill="none" stroke="COLOR" stroke-width="6" stroke-linecap="round"/>',
  },
};

const CRESTS = {
  planta: [
    "M38 34 C24 20 28 10 43 29 M49 31 C45 12 57 9 56 29 M61 34 C72 17 81 21 65 37",
    "M37 34 C28 24 32 15 42 28 M43 31 C40 12 49 10 51 28 M51 29 C56 10 65 13 59 31 M60 34 C70 20 78 25 64 38",
    "M39 34 Q31 17 41 20 Q48 20 46 34 M54 33 Q53 17 63 19 Q70 23 62 36 M47 27 L50 17 L53 28",
    "M40 36 C26 29 27 19 43 29 L50 33 L57 25 C72 14 77 23 61 36",
    "M37 35 L31 19 L42 29 L44 14 L51 28 L59 13 L60 30 L72 20 L64 37",
  ],
  fuego: [
    "M39 36 C25 23 42 20 39 9 C53 20 47 26 49 34 M57 34 C60 21 72 22 67 8 C83 24 68 29 64 38",
    "M38 36 C25 27 42 21 38 13 C51 22 47 29 48 35 M62 36 C57 25 76 21 69 12 C86 25 69 32 67 38",
    "M38 35 L33 19 L44 29 L49 12 L55 29 L67 17 L63 36",
    "M39 36 C30 22 45 21 43 11 C56 22 49 28 50 35 M59 36 C68 22 56 20 61 10 C75 25 63 30 65 37",
    "M37 36 C27 30 34 20 41 24 C44 12 55 15 52 33 M61 36 C70 27 76 31 74 20 C86 29 74 36 66 39",
  ],
  agua: [
    "M38 36 C27 25 31 17 43 29 M62 35 C75 25 70 17 59 29 M50 30 C43 20 50 14 50 14 C59 24 55 28 50 32",
    "M37 35 L29 23 L43 29 M62 35 L72 22 L58 29 M50 30 C43 20 50 14 50 14 C58 23 55 28 50 32",
    "M39 35 C28 25 37 18 46 31 M57 31 C66 17 77 23 62 37 M49 30 C42 21 49 16 49 16 C59 25 54 29 50 32",
    "M37 35 C31 20 44 18 48 31 M62 36 C68 22 58 18 54 31 M50 29 C44 19 50 13 50 13 C58 22 54 28 50 32",
    "M37 35 L31 20 L44 30 L50 17 L56 30 L70 19 L63 36",
  ],
  tierra: [
    "M36 36 L30 22 L44 28 L50 16 L57 29 L70 20 L64 38",
    "M36 37 L30 25 L43 28 L39 17 L51 26 L58 14 L61 30 L72 24 L64 39",
    "M37 36 L33 18 L46 28 L50 12 L56 29 L68 19 L63 38",
    "M37 37 L29 24 L44 29 L48 15 L56 29 L71 21 L64 38",
    "M37 37 L33 22 L45 29 L51 14 L56 29 L67 20 L63 38",
  ],
  viento: [
    "M38 36 C24 28 32 18 43 29 M62 36 C76 28 69 18 58 29 M43 27 C43 15 56 14 56 27",
    "M35 36 C19 22 33 16 44 30 M65 36 C81 22 67 16 56 30 M46 28 C48 12 59 13 56 29",
    "M37 36 C27 24 38 17 46 29 M63 36 C73 24 62 17 54 29 M50 29 C41 20 47 13 52 12 C60 21 55 27 50 31",
    "M36 37 C23 31 26 20 43 30 M64 37 C77 31 74 20 57 30 M49 28 C50 16 64 15 59 27",
    "M36 35 C27 19 41 17 47 29 M63 35 C73 19 59 17 53 29 M45 27 C41 15 54 10 57 25",
  ],
  hada: [
    "M38 36 C22 18 34 13 46 30 M62 36 C78 18 66 13 54 30 M50 29 L53 19 L58 28 L68 30 L59 36 L61 45 L52 40 L44 45 L45 36 L37 31Z",
    "M36 36 C23 21 34 14 46 30 M64 36 C77 21 66 14 54 30 M50 29 C40 21 45 14 50 11 C56 16 59 23 50 30",
    "M37 36 C23 25 33 15 46 30 M63 36 C77 25 67 15 54 30 M50 30 L50 13 L56 25 L69 27 L58 35 L61 48 L50 40 L39 48 L42 35 L31 27 L44 25Z",
    "M37 36 C25 17 38 15 47 30 M63 36 C75 17 62 15 53 30 M50 29 C39 25 39 13 50 12 C62 14 61 25 50 31",
    "M36 36 C21 24 33 13 46 30 M64 36 C79 24 67 13 54 30 M50 29 Q39 21 50 12 Q61 21 50 31",
  ],
  psiquico: [
    "M38 36 C25 24 33 15 46 29 M62 36 C75 24 67 15 54 29 M50 29 C40 21 43 11 50 10 C58 14 59 23 50 31",
    "M37 35 C26 18 43 16 48 30 M63 35 C74 18 57 16 52 30 M50 29 L50 12 M44 18 L50 13 L56 18",
    "M38 36 C23 27 34 16 47 30 M62 36 C77 27 66 16 53 30 M50 29 C43 18 50 11 50 11 C61 22 54 29 50 31",
    "M36 36 C25 25 37 17 47 30 M64 36 C75 25 63 17 53 30 M50 29 Q39 14 50 10 Q62 15 50 31",
    "M37 36 C26 18 40 16 47 29 M63 36 C74 18 60 16 53 29 M50 28 C44 19 46 11 51 9 C59 17 55 25 50 31",
  ],
  siniestro: [
    "M37 36 L29 15 L46 28 M63 36 L72 15 L55 28",
    "M36 36 L32 13 L48 29 M64 36 L68 13 L52 29 M45 29 L50 20 L55 29",
    "M38 36 C24 20 33 15 47 30 M62 36 C76 20 67 15 53 30 M50 29 L56 15 L59 29",
    "M36 36 L29 20 L46 29 M64 36 L71 20 L54 29 M47 28 L50 18 L53 28",
    "M36 36 L32 17 L47 29 M64 36 L68 17 L53 29 M45 30 L50 22 L55 30",
  ],
  fantasma: [
    "M39 36 C27 22 43 20 42 10 C56 20 47 27 48 35 M60 36 C72 22 57 20 61 10 C75 22 65 29 64 37",
    "M39 36 C27 24 37 18 45 29 M61 36 C73 24 63 18 55 29 M50 28 C43 17 49 12 52 10 C60 19 55 25 50 31",
    "M37 36 C29 20 43 16 47 30 M63 36 C71 20 57 16 53 30 M50 29 C42 24 44 13 50 11 C58 17 57 25 50 31",
    "M38 36 C25 26 34 17 45 30 M62 36 C75 26 66 17 55 30 M48 28 C44 16 54 12 58 19",
    "M37 36 C25 23 38 18 45 30 M63 36 C75 23 62 18 55 30 M50 29 C39 21 46 12 51 10 C60 18 56 25 50 31",
  ],
  electrico: [
    "M38 36 L31 18 L45 29 L51 12 L56 29 L70 18 L63 37",
    "M37 36 L31 21 L45 29 L42 14 L53 27 L61 12 L61 30 L72 22 L64 38",
    "M37 36 L33 18 L46 29 L51 13 L57 30 L68 19 L63 37",
    "M37 36 L29 21 L44 28 L48 14 L55 28 L72 17 L64 38",
    "M37 36 L34 20 L46 28 L52 12 L57 29 L68 21 L63 37",
  ],
};

const ELEMENT_DETAILS = {
  planta: {
    className: "plant-glyph",
    tail: "M70 66 C91 70 84 47 73 48 C91 51 88 71 74 72",
    back: '<path d="M30 57 C11 39 15 32 35 46 M70 57 C89 39 85 32 65 46" fill="none" stroke="ACCENT" stroke-width="5" stroke-linecap="round"/>',
    glyph: "M50 56 C39 48 41 40 50 44 C59 40 61 48 50 56 M50 56 L50 63",
  },
  fuego: {
    className: "fire-glyph",
    tail: "M71 68 C88 65 79 53 87 45 C96 59 90 75 73 75Z",
    back: '<path d="M31 61 C18 51 26 42 31 37 C31 48 39 47 37 57 M69 61 C82 51 74 42 69 37 C69 48 61 47 63 57" fill="ACCENT" stroke="INK" stroke-width="2.5" stroke-linejoin="round"/>',
    glyph: "M50 42 C44 50 48 52 44 57 C51 56 55 53 53 48 C60 54 58 60 50 62 C41 60 40 53 50 42Z",
  },
  agua: {
    className: "water-glyph",
    tail: "M71 66 L88 55 L86 75 L72 72 M83 57 L91 53 L88 63",
    back: '<path d="M30 59 C15 52 21 44 32 48 M70 59 C85 52 79 44 68 48" fill="none" stroke="ACCENT" stroke-width="5" stroke-linecap="round"/>',
    glyph: "M50 43 C44 51 42 54 42 57 C42 67 58 67 58 57 C58 54 56 51 50 43Z",
  },
  tierra: {
    className: "earth-glyph",
    tail: "M71 66 L85 59 L91 69 L82 77 L72 73Z",
    back: '<path d="M32 58 L22 45 L37 48 M68 58 L78 45 L63 48" fill="ACCENT" stroke="INK" stroke-width="3" stroke-linejoin="round"/>',
    glyph: "M50 43 L58 52 L53 52 L57 61 L43 53 L48 53Z",
  },
  viento: {
    className: "wind-glyph",
    tail: "M71 66 C92 57 90 75 77 74 C90 69 82 64 72 72",
    back: '<path d="M31 58 C11 39 21 32 36 47 C26 34 38 31 43 46 M69 58 C89 39 79 32 64 47 C74 34 62 31 57 46" fill="none" stroke="ACCENT" stroke-width="4" stroke-linecap="round"/>',
    glyph: "M42 54 C48 46 59 50 55 56 C53 59 47 57 49 54 M57 62 C49 68 39 61 45 56",
  },
  hada: {
    className: "fairy-glyph",
    tail: "M70 67 C84 62 91 70 84 76 C78 81 71 75 78 72",
    back: '<path d="M32 60 C10 43 20 32 38 49 C31 32 45 33 47 50 M68 60 C90 43 80 32 62 49 C69 32 55 33 53 50" fill="ACCENT" fill-opacity=".72" stroke="INK" stroke-width="2"/>',
    glyph: "M50 43 L53 51 L61 52 L55 57 L57 64 L50 60 L43 64 L45 57 L39 52 L47 51Z",
  },
  psiquico: {
    className: "psychic-glyph",
    tail: "M70 68 C90 63 84 48 75 48 C91 52 90 69 73 74",
    back: '<ellipse cx="50" cy="52" rx="39" ry="31" fill="none" stroke="ACCENT" stroke-width="2.5" stroke-dasharray="3 5"/>',
    glyph: "M38 54 Q50 42 62 54 Q50 66 38 54Z M50 48 A5 5 0 1 0 50 58 A5 5 0 1 0 50 48Z",
  },
  siniestro: {
    className: "shadow-glyph",
    tail: "M71 68 C92 58 90 78 76 75 C88 72 83 66 72 73",
    back: '<path d="M31 61 C13 52 18 40 35 48 L42 57 M69 61 C87 52 82 40 65 48 L58 57" fill="none" stroke="INK" stroke-width="6" stroke-linecap="round"/>',
    glyph: "M56 44 A12 12 0 1 0 57 62 A9 9 0 1 1 56 44Z",
  },
  fantasma: {
    className: "ghost-glyph",
    tail: "M71 68 C90 64 88 48 79 47 C93 57 86 73 72 75",
    back: '<path d="M29 61 C14 49 24 39 37 48 C22 42 28 33 40 44 M71 61 C86 49 76 39 63 48 C78 42 72 33 60 44" fill="none" stroke="ACCENT" stroke-width="4" stroke-linecap="round"/>',
    glyph: "M50 42 C44 50 56 51 48 57 C42 62 51 66 56 60",
  },
  electrico: {
    className: "electric-glyph",
    tail: "M72 66 L82 60 L79 69 L91 66 L77 80 L80 71 L70 74Z",
    back: '<path d="M30 58 L20 50 L30 48 L23 38 L39 48 M70 58 L80 50 L70 48 L77 38 L61 48" fill="none" stroke="ACCENT" stroke-width="4" stroke-linejoin="round"/>',
    glyph: "M52 42 L43 55 L50 54 L47 64 L59 50 L52 51Z",
  },
};

const BODY_MARKS = [
  '<path d="M34 66 L42 69 M58 69 L66 66" fill="none" stroke="ACCENT" stroke-width="3" stroke-linecap="round"/>',
  '<circle cx="34" cy="60" r="3" fill="ACCENT"/><circle cx="66" cy="60" r="3" fill="ACCENT"/><circle cx="50" cy="70" r="2.5" fill="ACCENT"/>',
  '<path d="M38 70 L43 65 L48 70 L53 65 L58 70 L63 65" fill="none" stroke="ACCENT" stroke-width="2.5" stroke-linejoin="round"/>',
  '<circle cx="39" cy="68" r="2" fill="ACCENT"/><circle cx="50" cy="72" r="2" fill="ACCENT"/><circle cx="61" cy="68" r="2" fill="ACCENT"/><path d="M42 43 Q50 47 58 43" fill="none" stroke="ACCENT" stroke-width="2"/>',
];

const EYE_STYLES = [
  '<circle cx="41" cy="51" r="5" fill="#fff8e9"/><circle cx="59" cy="51" r="5" fill="#fff8e9"/><circle cx="42" cy="52" r="2.2" fill="#26383d"/><circle cx="60" cy="52" r="2.2" fill="#26383d"/>',
  '<path d="M36 51 Q41 45 46 51 Q41 57 36 51 M54 51 Q59 45 64 51 Q59 57 54 51Z" fill="#fff8e9"/><circle cx="41" cy="51" r="2" fill="#26383d"/><circle cx="59" cy="51" r="2" fill="#26383d"/>',
  '<circle cx="50" cy="51" r="7" fill="#fff8e9"/><circle cx="50" cy="51" r="3" fill="#26383d"/>',
  '<path d="M36 53 Q41 48 46 53 M54 53 Q59 48 64 53" fill="none" stroke="#26383d" stroke-width="3" stroke-linecap="round"/><circle cx="41" cy="50" r="2" fill="#fff8e9"/><circle cx="59" cy="50" r="2" fill="#fff8e9"/>',
  '<path d="M36 51 Q41 46 46 51 M54 51 Q59 46 64 51" fill="none" stroke="#fff8e9" stroke-width="4" stroke-linecap="round"/><circle cx="41" cy="51" r="1.8" fill="#26383d"/><circle cx="59" cy="51" r="1.8" fill="#26383d"/>',
];

function getAnatomy(kind) {
  const normalizedKind = kind.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  if (/armadillo|escarabajo|tortuga|golem|topo|caracol/.test(normalizedKind)) return "armored";
  if (/polilla|mariposa/.test(normalizedKind)) return "insect";
  if (/ave|buho|cuervo/.test(normalizedKind)) return "winged";
  if (/serpiente/.test(normalizedKind)) return "serpentine";
  if (/medusa|pulpo|pez|nutria|sapo|rana|cangrejo|siren/.test(normalizedKind)) return "aquatic";
  if (/fantasma|espectro|farol|espiritu|errante/.test(normalizedKind)) return "spectral";
  if (/felino|zorro|lobo|gato|liebre|ciervo|cervatillo|cabra|perro|raton|conejo/.test(normalizedKind)) return "quadruped";
  return "biped";
}

export function createCreatureArtwork(creature) {
  const design = ELEMENT_DETAILS[creature.element];
  if (!design) throw new RangeError(`Unknown creature element: ${creature.element}`);

  const form = creature.variant % BODY_FORMS.length;
  const anatomy = ANATOMY_PROFILES[getAnatomy(creature.kind)];
  const markings = Math.floor(creature.variant / BODY_FORMS.length) % BODY_MARKS.length;
  const eyeStyle = (creature.variant + 1) % EYE_STYLES.length;
  const crest = CRESTS[creature.element][form];
  const back = design.back.replaceAll("ACCENT", creature.accent).replaceAll("INK", "#35434a");
  const anatomyBack = anatomy.back
    .replaceAll("ACCENT", creature.accent)
    .replaceAll("COLOR", creature.color)
    .replaceAll("INK", "#35434a");
  const anatomyFront = anatomy.front
    .replaceAll("ACCENT", creature.accent)
    .replaceAll("COLOR", creature.color)
    .replaceAll("INK", "#35434a");
  const tail = `<path d="${design.tail}" fill="none" stroke="${creature.color}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="${design.tail}" fill="none" stroke="#35434a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const glyph = `<path d="${design.glyph}" class="${design.className}" fill="${creature.accent}" stroke="#35434a" stroke-width="1.7" stroke-linejoin="round"/>`;
  const scale = 0.94 + ((creature.variant * 3) % 5) * 0.025;
  const shift = ((creature.variant % 3) - 1) * 1.4;

  return [
    `<g data-element="${creature.element}" transform="translate(${shift} 0) scale(${scale})">`,
    '<ellipse cx="50" cy="86" rx="28" ry="5" fill="#263c43" opacity=".16"/>',
    tail,
    `<path d="${anatomy.body}" fill="${creature.color}" stroke="#35434a" stroke-width="3" stroke-linejoin="round"/>`,
    anatomyBack,
    back,
    `<path d="${BODY_FORMS[form]}" fill="${creature.color}" fill-opacity=".68" stroke="#35434a" stroke-width="2.5" stroke-linejoin="round"/>`,
    anatomyFront,
    `<path d="${crest}" fill="${creature.accent}" stroke="#35434a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
    '<ellipse cx="50" cy="64" rx="15" ry="10" fill="ACCENT" opacity=".9"/>'.replace("ACCENT", creature.accent),
    BODY_MARKS[markings].replaceAll("ACCENT", creature.accent),
    glyph,
    EYE_STYLES[eyeStyle],
    '<path d="M46 59 Q50 63 54 59" fill="none" stroke="#35434a" stroke-width="2" stroke-linecap="round"/>',
    '</g>',
  ].join("");
}
