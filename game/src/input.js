// input.js — one job: mouse and keyboard input.
// Hover shows a label and a pointer cursor; a click acts at once;
// keys 1/2 pick inventory, H hints, Esc puts an object away.
"use strict";

const Input = {
  canvas: null,

  toGame(e) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * CONFIG.width,
      y: ((e.clientY - rect.top) / rect.height) * CONFIG.height,
    };
  },

  attach(canvas) {
    this.canvas = canvas;

    canvas.addEventListener("mousemove", (e) => {
      const p = this.toGame(e);
      GameState.mouse.x = p.x;
      GameState.mouse.y = p.y;
      GameState.mouse.inside = true;
      const h = World.hotspotAt(p.x, p.y);
      GameState.hover = h ? h.id : null;
      const item = World.inventoryAt(p.x, p.y);
      canvas.style.cursor = h || item ? "pointer" : "default";
    });

    canvas.addEventListener("mouseleave", () => {
      GameState.mouse.inside = false;
      GameState.hover = null;
    });

    canvas.addEventListener("click", (e) => {
      AudioFX.ensure();
      if (!GameState.started) {
        GameState.started = true;
        AudioFX.success();
        return;
      }
      if (GameState.won) {
        GameState.reset();
        GameState.started = true;
        return;
      }
      const p = this.toGame(e);
      const item = World.inventoryAt(p.x, p.y);
      if (item) {
        World.select(item.id);
        return;
      }
      const h = World.hotspotAt(p.x, p.y);
      if (h) World.clickHotspot(h.id);
    });

    window.addEventListener("keydown", (e) => {
      if (!GameState.started) {
        if (e.key === "Enter" || e.key === " ") GameState.started = true;
        return;
      }
      if (e.key === "1") World.select("key");
      else if (e.key === "2") World.select("chart");
      else if (e.key === "Escape") GameState.selected = null;
      else if (e.key === "h" || e.key === "H") GameState.dialogue = GameState.hint();
    });
  },
};
