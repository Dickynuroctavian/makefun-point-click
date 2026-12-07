// render.js — one job: paint every frame on the canvas.
// A painted observatory scene: night dome, brass orrery, telescope,
// desk drawer, Mira the astronomer, dialogue bar, inventory strip.
// All art is drawn in code; no image files, no network.
"use strict";

const Render = {
  ctx: null,

  init(canvas) {
    this.ctx = canvas.getContext("2d");
  },

  circle(x, y, r, fill) {
    const c = this.ctx;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fillStyle = fill;
    c.fill();
  },

  // Deterministic twinkle: stars shimmer with game time, no randomness.
  stars(t) {
    const c = this.ctx;
    for (let i = 0; i < 46; i++) {
      const x = (i * 173 + 60) % 1280;
      const y = 30 + ((i * 97) % 300);
      const a = 0.45 + 0.4 * Math.sin(t / 700 + i * 1.7);
      c.globalAlpha = Math.max(0.1, a);
      this.circle(x, y, i % 5 === 0 ? 2.4 : 1.4, "#fff8d6");
    }
    c.globalAlpha = 1;
  },

  drawScene(t) {
    const c = this.ctx;
    const P = CONFIG.palette;
    // Night sky through the dome.
    const sky = c.createLinearGradient(0, 0, 0, CONFIG.sceneHeight);
    sky.addColorStop(0, P.nightTop);
    sky.addColorStop(1, P.nightBottom);
    c.fillStyle = sky;
    c.fillRect(0, 0, CONFIG.width, CONFIG.sceneHeight);
    // Dome window arc.
    c.beginPath();
    c.arc(640, 640, 560, Math.PI, 0);
    c.fillStyle = "#0a0e24";
    c.fill();
    c.lineWidth = 10;
    c.strokeStyle = P.brassDark;
    c.stroke();
    this.stars(t);
    // Moon.
    this.circle(1020, 120, 44, "#f5ecd0");
    this.circle(1005, 108, 10, "#e2d5ae");
    this.circle(1035, 132, 7, "#e2d5ae");
    // Wooden floor.
    c.fillStyle = P.floor;
    c.fillRect(0, 520, CONFIG.width, 120);
    c.fillStyle = P.floorDark;
    for (let x = 0; x < 1280; x += 128) c.fillRect(x, 520, 3, 120);
    c.fillRect(0, 560, 1280, 3);
    // Round rug under the orrery.
    c.beginPath();
    c.ellipse(640, 590, 230, 34, 0, 0, Math.PI * 2);
    c.fillStyle = "#5a2e3a";
    c.fill();
    c.beginPath();
    c.ellipse(640, 590, 180, 24, 0, 0, Math.PI * 2);
    c.fillStyle = "#7a3a48";
    c.fill();
    this.drawDesk();
    this.drawTelescope();
    this.drawOrrery(t);
    this.drawMira(t);
    // Candle glow on the desk.
    const flick = 0.75 + 0.2 * Math.sin(t / 130);
    const glow = c.createRadialGradient(150, 420, 4, 150, 420, 90);
    glow.addColorStop(0, "rgba(255, 210, 120, " + flick * 0.55 + ")");
    glow.addColorStop(1, "rgba(255, 210, 120, 0)");
    c.fillStyle = glow;
    c.fillRect(40, 320, 220, 200);
  },

  drawDesk() {
    const c = this.ctx;
    const P = CONFIG.palette;
    // Desk body, left side.
    c.fillStyle = "#5d3f22";
    c.fillRect(90, 440, 250, 110);
    c.fillStyle = "#6e4c2a";
    c.fillRect(90, 440, 250, 14);
    // Drawer front with star keyhole.
    c.fillStyle = GameState.drawerOpen ? "#8a5f33" : "#7a5230";
    c.fillRect(120, 470, 190, 60);
    c.strokeStyle = P.brassDark;
    c.lineWidth = 3;
    c.strokeRect(120, 470, 190, 60);
    this.drawStar(215, 500, 9, "#2c1e0e");
    if (GameState.drawerOpen) {
      // Open drawer: velvet lining and the rescued cog.
      c.fillStyle = "#3d1f2e";
      c.fillRect(120, 530, 190, 26);
      this.drawCog(215, 543, 12, P.brassLight);
    }
    // Candle.
    c.fillStyle = "#efe3c2";
    c.fillRect(144, 398, 12, 34);
    this.circle(150, 392, 7, "#ffd878");
    // Stack of books.
    c.fillStyle = "#274b63";
    c.fillRect(280, 408, 46, 12);
    c.fillStyle = "#63302a";
    c.fillRect(284, 394, 40, 12);
  },

  drawStar(x, y, r, fill) {
    const c = this.ctx;
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = (i * Math.PI) / 5 - Math.PI / 2;
      const rad = i % 2 === 0 ? r : r * 0.45;
      const px = x + Math.cos(ang) * rad;
      const py = y + Math.sin(ang) * rad;
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.closePath();
    c.fillStyle = fill;
    c.fill();
  },

  drawCog(x, y, r, fill) {
    const c = this.ctx;
    c.fillStyle = fill;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      c.save();
      c.translate(x, y);
      c.rotate(a);
      c.fillRect(-3, -r - 5, 6, 8);
      c.restore();
    }
    this.circle(x, y, r, fill);
    this.circle(x, y, r * 0.4, "#4a3220");
  },

  drawTelescope() {
    const c = this.ctx;
    const P = CONFIG.palette;
    // Tripod legs.
    c.strokeStyle = P.brassDark;
    c.lineWidth = 7;
    c.beginPath();
    c.moveTo(1065, 470); c.lineTo(1010, 580);
    c.moveTo(1065, 470); c.lineTo(1120, 580);
    c.moveTo(1065, 470); c.lineTo(1065, 585);
    c.stroke();
    // Tube, tilted up at the dome.
    c.save();
    c.translate(1065, 430);
    c.rotate(-0.5);
    c.fillStyle = P.brass;
    c.fillRect(-14, -110, 28, 190);
    c.fillStyle = P.brassLight;
    c.fillRect(-14, -110, 28, 18);
    c.fillStyle = P.brassDark;
    c.fillRect(-18, 70, 36, 22);
    c.restore();
    // Fogged lens glint.
    this.circle(1108, 340, 12, GameState.chartAligned ? "#cfe8ff" : "#9aa7b5");
  },

  drawOrrery(t) {
    const c = this.ctx;
    const P = CONFIG.palette;
    const cx = 640;
    const cy = 400;
    // Pedestal.
    c.fillStyle = P.brassDark;
    c.fillRect(cx - 70, 500, 140, 22);
    c.fillStyle = P.brass;
    c.fillRect(cx - 46, 470, 92, 32);
    // Rings (tilted ellipses) with planets; they turn when the game is won.
    const spin = GameState.won ? t / 900 : GameState.orreryAngle;
    const rings = [
      { rx: 62, ry: 20, planet: 7, color: "#d97b4f", speed: 1 },
      { rx: 102, ry: 32, planet: 9, color: "#7fb3d5", speed: -0.7 },
      { rx: 142, ry: 46, planet: 6, color: "#e8d27a", speed: 0.5 },
    ];
    for (const ring of rings) {
      c.beginPath();
      c.ellipse(cx, cy, ring.rx, ring.ry, 0, 0, Math.PI * 2);
      c.strokeStyle = P.brassLight;
      c.lineWidth = 3;
      c.stroke();
      const a = spin * ring.speed;
      this.circle(cx + Math.cos(a) * ring.rx, cy + Math.sin(a) * ring.ry, ring.planet, ring.color);
    }
    // Sun at the centre; the missing cog slot gapes until the drawer opens.
    this.circle(cx, cy, 30, "#f2b705");
    this.circle(cx, cy, 30, "rgba(255,255,255,0.12)");
    if (!GameState.drawerOpen) {
      c.beginPath();
      c.arc(cx, cy + 52, 14, 0, Math.PI * 2);
      c.strokeStyle = "#ff6b5e";
      c.lineWidth = 3;
      c.setLineDash([5, 4]);
      c.stroke();
      c.setLineDash([]);
    } else if (!GameState.won) {
      this.drawCog(cx, cy + 52, 11, P.brassLight);
    }
    // Hover glow for the hotspot.
    if (GameState.hover === "orrery") this.hotspotGlow(cx, cy, 165);
  },

  hotspotGlow(x, y, r) {
    const c = this.ctx;
    const g = c.createRadialGradient(x, y, r * 0.4, x, y, r);
    g.addColorStop(0, "rgba(242, 208, 107, 0.28)");
    g.addColorStop(1, "rgba(242, 208, 107, 0)");
    c.fillStyle = g;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  },

  drawMira(t) {
    const c = this.ctx;
    const P = CONFIG.palette;
    const x = 470;
    const y = 470;
    const bob = Math.sin(t / 600) * 2;
    // Shadow.
    c.beginPath();
    c.ellipse(x, 592, 46, 10, 0, 0, Math.PI * 2);
    c.fillStyle = "rgba(0,0,0,0.35)";
    c.fill();
    // Teal coat.
    c.fillStyle = P.teal;
    c.beginPath();
    c.moveTo(x - 26, 592);
    c.quadraticCurveTo(x - 30, 500, x - 12, 492);
    c.lineTo(x + 12, 492);
    c.quadraticCurveTo(x + 30, 500, x + 26, 592);
    c.closePath();
    c.fill();
    // Belt + buttons.
    c.fillStyle = P.brass;
    c.fillRect(x - 24, 540, 48, 6);
    this.circle(x, 512, 3, P.brassLight);
    this.circle(x, 528, 3, P.brassLight);
    // Head and hair bun.
    this.circle(x, 462 + bob, 20, "#e8b98a");
    c.fillStyle = "#2e1d12";
    c.beginPath();
    c.arc(x, 456 + bob, 21, Math.PI, 0);
    c.fill();
    this.circle(x + 2, 438 + bob, 9, "#2e1d12");
    // Arm pointing at the orrery.
    c.strokeStyle = P.tealDark;
    c.lineWidth = 11;
    c.beginPath();
    c.moveTo(x + 10, 510 + bob);
    c.lineTo(x + 62, 478 + bob);
    c.stroke();
    // Lantern in the other hand.
    c.strokeStyle = P.brassDark;
    c.lineWidth = 4;
    c.strokeRect(x - 52, 520 + bob, 18, 24);
    c.fillStyle = "rgba(255, 210, 120, 0.9)";
    c.fillRect(x - 49, 524 + bob, 12, 16);
    // Name tag.
    c.fillStyle = "rgba(11, 14, 26, 0.75)";
    c.fillRect(x - 30, 606, 60, 20);
    c.fillStyle = "#efe3c2";
    c.font = "13px Georgia, serif";
    c.textAlign = "center";
    c.fillText("MIRA", x, 620);
  },

  drawDialogue() {
    const c = this.ctx;
    const P = CONFIG.palette;
    c.fillStyle = "#141830";
    c.fillRect(0, CONFIG.dialogueY, CONFIG.width, CONFIG.dialogueHeight);
    c.fillStyle = P.brass;
    c.fillRect(0, CONFIG.dialogueY, CONFIG.width, 3);
    // Mira's portrait.
    this.circle(52, 680, 24, "#e8b98a");
    c.fillStyle = "#2e1d12";
    c.beginPath();
    c.arc(52, 672, 25, Math.PI, 0);
    c.fill();
    // Wrapped dialogue text.
    c.fillStyle = "#f4efe2";
    c.font = "21px Georgia, serif";
    c.textAlign = "left";
    this.wrapText(GameState.dialogue, 96, 672, 1080, 26);
    c.fillStyle = "#9aa7b5";
    c.font = "13px Georgia, serif";
    c.fillText("H — hint    1 / 2 — pick an inventory object    Esc — put it away", 96, 706);
  },

  wrapText(text, x, y, maxWidth, lineHeight) {
    const c = this.ctx;
    const words = text.split(" ");
    let line = "";
    let yy = y;
    for (const word of words) {
      const test = line ? line + " " + word : word;
      if (c.measureText(test).width > maxWidth && line) {
        c.fillText(line, x, yy);
        line = word;
        yy += lineHeight;
      } else {
        line = test;
      }
    }
    c.fillText(line, x, yy);
  },

  drawInventory() {
    const c = this.ctx;
    const P = CONFIG.palette;
    c.fillStyle = "#0d1020";
    c.fillRect(0, CONFIG.inventoryY, CONFIG.width, CONFIG.inventoryHeight);
    c.fillStyle = P.brass;
    c.fillRect(0, CONFIG.inventoryY, CONFIG.width, 3);
    c.fillStyle = "#9aa7b5";
    c.font = "15px Georgia, serif";
    c.textAlign = "left";
    c.fillText("INVENTORY", 60, 762);
    for (const item of CONFIG.inventory) {
      const selected = GameState.selected === item.id;
      c.fillStyle = selected ? "#3a2f10" : "#1b2036";
      c.fillRect(item.x, item.y, item.w, item.h);
      c.strokeStyle = selected ? P.brassLight : "#4a5578";
      c.lineWidth = selected ? 3 : 2;
      c.strokeRect(item.x, item.y, item.w, item.h);
      if (item.id === "key") this.drawKeyIcon(item.x + 30, item.y + 32);
      else this.drawChartIcon(item.x + 30, item.y + 32);
      c.fillStyle = selected ? "#ffe9a8" : "#d8d3c0";
      c.font = "14px Georgia, serif";
      c.fillText(item.label, item.x + 58, item.y + 30);
      c.fillStyle = "#9aa7b5";
      c.font = "12px Georgia, serif";
      c.fillText("[" + item.key + "]", item.x + 58, item.y + 50);
    }
    c.fillStyle = "#9aa7b5";
    c.font = "14px Georgia, serif";
    c.textAlign = "right";
    c.fillText("Click an object, then click where to use it.", 1220, 762);
    c.textAlign = "left";
  },

  drawKeyIcon(x, y) {
    const c = this.ctx;
    c.strokeStyle = "#f2d06b";
    c.lineWidth = 5;
    c.beginPath();
    c.arc(x - 8, y - 6, 8, 0, Math.PI * 2);
    c.stroke();
    c.beginPath();
    c.moveTo(x, y - 6);
    c.lineTo(x + 16, y - 6);
    c.moveTo(x + 10, y - 6);
    c.lineTo(x + 10, y + 2);
    c.moveTo(x + 16, y - 6);
    c.lineTo(x + 16, y + 2);
    c.stroke();
  },

  drawChartIcon(x, y) {
    const c = this.ctx;
    c.fillStyle = "#efe3c2";
    c.fillRect(x - 12, y - 14, 26, 30);
    c.strokeStyle = "#8a7a52";
    c.lineWidth = 1.5;
    c.strokeRect(x - 12, y - 14, 26, 30);
    this.drawStar(x + 1, y - 4, 5, "#2e7f7a");
    this.drawStar(x - 5, y + 8, 3, "#2e7f7a");
    this.drawStar(x + 7, y + 7, 3, "#c9a227");
  },

  drawTooltip() {
    if (!GameState.hover || !GameState.mouse.inside) return;
    const c = this.ctx;
    const h = CONFIG.hotspots.find(function (s) { return s.id === GameState.hover; });
    if (!h) return;
    const label = h.label;
    c.font = "15px Georgia, serif";
    const w = c.measureText(label).width + 20;
    const x = Math.min(GameState.mouse.x + 16, CONFIG.width - w - 8);
    const y = Math.max(GameState.mouse.y - 34, 8);
    c.fillStyle = "rgba(11, 14, 26, 0.9)";
    c.fillRect(x, y, w, 26);
    c.strokeStyle = "#c9a227";
    c.lineWidth = 1.5;
    c.strokeRect(x, y, w, 26);
    c.fillStyle = "#ffe9a8";
    c.textAlign = "left";
    c.fillText(label, x + 10, y + 18);
  },

  drawTitle() {
    const c = this.ctx;
    c.fillStyle = "rgba(7, 9, 20, 0.72)";
    c.fillRect(0, 0, CONFIG.width, CONFIG.height);
    c.fillStyle = "#f2d06b";
    c.font = "54px Georgia, serif";
    c.textAlign = "center";
    c.fillText(CONFIG.title, 640, 320);
    c.fillStyle = "#d8d3c0";
    c.font = "22px Georgia, serif";
    c.fillText(CONFIG.subtitle, 640, 360);
    c.fillStyle = "#9aa7b5";
    c.font = "18px Georgia, serif";
    c.fillText("Point and click to explore. Use the Brass Key and the Star Chart.", 640, 420);
    c.fillStyle = "#f2d06b";
    c.font = "26px Georgia, serif";
    c.fillText("— click anywhere to begin —", 640, 490);
    c.textAlign = "left";
  },

  drawWin() {
    const c = this.ctx;
    c.fillStyle = "rgba(7, 9, 20, 0.55)";
    c.fillRect(0, 120, CONFIG.width, 190);
    c.fillStyle = "#ffe9a8";
    c.font = "44px Georgia, serif";
    c.textAlign = "center";
    c.fillText("THE ORRERY TURNS AGAIN", 640, 200);
    c.fillStyle = "#f4efe2";
    c.font = "22px Georgia, serif";
    c.fillText("The comet's return is charted. Mira's night is saved.", 640, 244);
    c.font = "18px Georgia, serif";
    c.fillStyle = "#9aa7b5";
    c.fillText("Click anywhere to play again.", 640, 282);
    c.textAlign = "left";
  },

  draw(t) {
    const c = this.ctx;
    c.clearRect(0, 0, CONFIG.width, CONFIG.height);
    this.drawScene(t);
    // Hotspot glows for telescope and drawer (orrery glows inside drawOrrery).
    if (GameState.hover === "telescope") this.hotspotGlow(1065, 390, 140);
    if (GameState.hover === "drawer") this.hotspotGlow(215, 470, 110);
    this.drawDialogue();
    this.drawInventory();
    this.drawTooltip();
    if (GameState.won) this.drawWin();
    if (!GameState.started) this.drawTitle();
  },
};
