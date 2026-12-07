// config.js — one job: every constant the observatory game shares.
// Canvas size, layout bands, hotspot geometry, palette and dialogue.
"use strict";

const CONFIG = {
  width: 1280,
  height: 800,
  sceneHeight: 640,
  dialogueY: 640,
  dialogueHeight: 80,
  inventoryY: 720,
  inventoryHeight: 80,
  title: "MIRA AND THE BROKEN ORRERY",
  subtitle: "a point and click mystery in a clockwork observatory",
  palette: {
    nightTop: "#0d1230",
    nightBottom: "#2a2350",
    floor: "#4a3220",
    floorDark: "#332212",
    brass: "#c9a227",
    brassLight: "#f2d06b",
    brassDark: "#7a5c10",
    teal: "#2e7f7a",
    tealDark: "#17514d",
    parchment: "#efe3c2",
    ink: "#241a10",
  },
  // Three hotspots that look usable: the orrery, the telescope, the drawer.
  hotspots: [
    { id: "orrery", label: "Brass Orrery", x: 640, y: 400, r: 150 },
    { id: "telescope", label: "Brass Telescope", x: 1065, y: 390, r: 120 },
    { id: "drawer", label: "Locked Drawer", x: 215, y: 470, r: 95 },
  ],
  inventory: [
    { id: "key", label: "Brass Key", key: "1", x: 520, y: 728, w: 110, h: 64 },
    { id: "chart", label: "Star Chart", key: "2", x: 650, y: 728, w: 110, h: 64 },
  ],
  dialogue: {
    start: "Mira: The comet returns tonight — but my orrery is stuck. Something is missing.",
    orreryFirst: "Mira: The orrery is stuck — one brass cog is missing from its heart.",
    orreryAgain: "Mira: Still stuck. The empty cog slot stares back at me.",
    telescopeFogged: "Mira: The lens is fogged. I can barely see the stars — I need the Star Chart to make sense of them.",
    telescopeChart: "Mira: You line the Star Chart up with the sky — and there it is: the missing cog, tucked in the desk drawer below.",
    telescopeAfter: "Mira: The chart already told us: the drawer. Open it with the Brass Key.",
    drawerLocked: "Mira: Locked. The keyhole is shaped like a tiny star.",
    drawerNoClue: "Mira: The key turns, but nothing clicks. The telescope must know something first.",
    drawerOpen: "Mira: The Brass Key turns — inside, wrapped in velvet: the missing cog! Now, the orrery.",
    win: "Mira: The orrery hums back to life — the comet's return, charted at last!",
    hintStart: "Hint: click the orrery, the telescope and the drawer — then try the Brass Key and the Star Chart on them.",
    hintChart: "Hint: select the Star Chart (click it, or press 2), then click the telescope.",
    hintKey: "Hint: select the Brass Key (click it, or press 1), then click the drawer.",
    hintOrrery: "Hint: the cog is yours — click the orrery to wake it.",
  },
};
