// audio.js — one job: tiny generated sounds, no audio files.
// WebAudio bleeps only; created lazily on the first user gesture.
"use strict";

const AudioFX = {
  ctx: null,

  ensure() {
    try {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === "suspended") void this.ctx.resume();
    } catch (e) {
      this.ctx = null;
    }
    return this.ctx;
  },

  blip(freq, dur, type, vol) {
    const ctx = this.ensure();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(vol || 0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + dur);
    } catch (e) {
      /* sound is decoration; never break the game */
    }
  },

  click() { this.blip(660, 0.08, "sine", 0.05); },
  select() { this.blip(520, 0.07, "triangle", 0.05); },
  deny() { this.blip(180, 0.15, "sawtooth", 0.04); },
  success() {
    const self = this;
    [523, 659, 784].forEach(function (f, i) {
      setTimeout(function () { self.blip(f, 0.18, "triangle", 0.06); }, i * 110);
    });
  },
  win() {
    const self = this;
    [523, 659, 784, 1047].forEach(function (f, i) {
      setTimeout(function () { self.blip(f, 0.3, "triangle", 0.07); }, i * 140);
    });
  },
};
