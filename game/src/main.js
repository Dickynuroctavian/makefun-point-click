// main.js — one job: boot the game and run its frame loop.
// The loop advances game time (twinkle, candle flicker, the orrery's
// spin when won) and repaints the observatory every frame.
"use strict";

const Main = {
  canvas: null,
  last: 0,

  boot() {
    this.canvas = document.getElementById("game");
    Render.init(this.canvas);
    Input.attach(this.canvas);
    Shots.apply();
    const status = document.getElementById("status");
    if (status) status.textContent = CONFIG.title + ": " + CONFIG.subtitle;
    // Paint one frame synchronously so an early screenshot still shows
    // the scene; the loop below keeps it animated afterwards.
    Render.draw(0);
    window.requestAnimationFrame((t) => this.loop(t));
  },

  loop(t) {
    GameState.time = t;
    Render.draw(t);
    window.requestAnimationFrame((nt) => this.loop(nt));
  },
};

document.addEventListener("DOMContentLoaded", function () {
  Main.boot();
});

// Surface any runtime error in the status line (and the title) so a
// headless run can report it instead of failing silently.
window.addEventListener("error", function (e) {
  const status = document.getElementById("status");
  if (status) status.textContent = "ERR: " + e.message;
  document.title = "ERR: " + e.message;
});
