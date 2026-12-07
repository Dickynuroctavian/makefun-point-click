// shots.js — one job: preset game states for screenshots.
// ?scene=title | play | drawer | win — each shot shows the game at a
// different moment, so the dossier's screenshots prove it is complete.
"use strict";

const Shots = {
  apply() {
    const params = new URLSearchParams(window.location.search);
    const scene = params.get("scene") || "title";
    if (scene === "title") {
      GameState.started = false;
    } else if (scene === "play") {
      GameState.started = true;
      GameState.sawOrrery = true;
      GameState.selected = "chart";
      GameState.hover = "telescope";
      GameState.mouse = { x: 1065, y: 300, inside: true };
      GameState.dialogue = CONFIG.dialogue.telescopeFogged;
    } else if (scene === "drawer") {
      GameState.started = true;
      GameState.chartAligned = true;
      GameState.drawerOpen = true;
      GameState.selected = "key";
      GameState.dialogue = CONFIG.dialogue.drawerOpen;
    } else if (scene === "win") {
      GameState.started = true;
      GameState.sawOrrery = true;
      GameState.chartAligned = true;
      GameState.drawerOpen = true;
      GameState.won = true;
      GameState.dialogue = CONFIG.dialogue.win;
    }
  },
};
