// world.js — one job: what happens when the player clicks a hotspot.
// Puzzles solve from the story, not by combining everything with
// everything: the chart explains the telescope, the key opens the
// drawer, the cog wakes the orrery. Mira remembers each step.
"use strict";

const World = {
  hotspotAt(x, y) {
    for (const h of CONFIG.hotspots) {
      const dx = x - h.x;
      const dy = y - h.y;
      if (dx * dx + dy * dy <= h.r * h.r) return h;
    }
    return null;
  },

  inventoryAt(x, y) {
    for (const item of CONFIG.inventory) {
      if (x >= item.x && x <= item.x + item.w && y >= item.y && y <= item.y + item.h) {
        return item;
      }
    }
    return null;
  },

  select(itemId) {
    GameState.selected = GameState.selected === itemId ? null : itemId;
    AudioFX.select();
  },

  clickOrrery() {
    if (GameState.won) {
      GameState.dialogue = CONFIG.dialogue.win;
      return;
    }
    if (GameState.drawerOpen) {
      GameState.won = true;
      GameState.dialogue = CONFIG.dialogue.win;
      AudioFX.win();
      return;
    }
    if (!GameState.sawOrrery) {
      GameState.sawOrrery = true;
      GameState.dialogue = CONFIG.dialogue.orreryFirst;
    } else {
      GameState.dialogue = CONFIG.dialogue.orreryAgain;
    }
    AudioFX.click();
  },

  clickTelescope() {
    if (GameState.selected === "chart") {
      if (!GameState.chartAligned) {
        GameState.chartAligned = true;
        GameState.dialogue = CONFIG.dialogue.telescopeChart;
        AudioFX.success();
      } else {
        GameState.dialogue = CONFIG.dialogue.telescopeAfter;
        AudioFX.click();
      }
      return;
    }
    if (GameState.chartAligned) {
      GameState.dialogue = CONFIG.dialogue.telescopeAfter;
    } else {
      GameState.dialogue = CONFIG.dialogue.telescopeFogged;
    }
    AudioFX.click();
  },

  clickDrawer() {
    if (GameState.drawerOpen) {
      GameState.dialogue = CONFIG.dialogue.drawerOpen;
      AudioFX.click();
      return;
    }
    if (GameState.selected === "key") {
      if (GameState.chartAligned) {
        GameState.drawerOpen = true;
        GameState.dialogue = CONFIG.dialogue.drawerOpen;
        AudioFX.success();
      } else {
        GameState.dialogue = CONFIG.dialogue.drawerNoClue;
        AudioFX.deny();
      }
      return;
    }
    GameState.dialogue = CONFIG.dialogue.drawerLocked;
    AudioFX.deny();
  },

  clickHotspot(id) {
    if (id === "orrery") this.clickOrrery();
    else if (id === "telescope") this.clickTelescope();
    else if (id === "drawer") this.clickDrawer();
  },
};
