// state.js — one job: the game's mutable state and its reset.
// The NPC (Mira) remembers what the player did: flags gate every line.
"use strict";

const GameState = {
  started: false,
  won: false,
  selected: null, // "key" | "chart" | null — the inventory object in hand
  sawOrrery: false,
  chartAligned: false,
  drawerOpen: false,
  hover: null, // hotspot id under the cursor, or null
  mouse: { x: 0, y: 0, inside: false },
  dialogue: CONFIG.dialogue.start,
  orreryAngle: 0,
  time: 0,

  reset() {
    this.started = false;
    this.won = false;
    this.selected = null;
    this.sawOrrery = false;
    this.chartAligned = false;
    this.drawerOpen = false;
    this.hover = null;
    this.dialogue = CONFIG.dialogue.start;
    this.orreryAngle = 0;
  },

  hint() {
    if (this.won) return CONFIG.dialogue.win;
    if (this.drawerOpen) return CONFIG.dialogue.hintOrrery;
    if (this.chartAligned) return CONFIG.dialogue.hintKey;
    if (this.sawOrrery) return CONFIG.dialogue.hintChart;
    return CONFIG.dialogue.hintStart;
  },
};
