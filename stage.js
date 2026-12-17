// Sân đấu pixelfx cho QuizMaster Pro — dùng đúng API: createFrame, clearFrame, createAct, createFx, composite, backdrop("ground").
// Giao diện công khai khớp với app.js: configure / start / stop / resetAnimations / triggerAttack / render,
// left.shield, right.shield, floatTexts, running.
import {
  createFrame, clearFrame, createAct, createFx, composite, backdrop, painterFor,
  PAL, READY, SKINS, posed, hex, mix, luma, INK,
} from "../src/core/index.js";
import * as dashStrike from "../src/fx/moves/dash-strike.js";
import * as swordSlash from "../src/fx/melee/sword-slash.js";
import * as doubleSlash from "../src/fx/melee/double-slash.js";
import * as fireballThrow from "../src/fx/moves/fireball-throw.js";
import * as frostNova from "../src/fx/ice/frost-nova.js";
import * as holySmite from "../src/fx/moves/holy-smite.js";
import * as lightningCall from "../src/fx/moves/lightning-call.js";
import * as groundPound from "../src/fx/moves/ground-pound.js";
import * as divineShield from "../src/fx/holy/divine-shield.js";
import * as forceField from "../src/fx/scifi/force-field.js";
import * as shieldBlock from "../src/fx/impacts/shield-block.js";
import * as damageNumber from "../src/fx/ui/damage-number.js";
import * as critNumber from "../src/fx/ui/crit-number.js";

export const MODULE_COUNT = 13;

const W = 320, H = 180, GY = 148, HOME_L = 70, HOME_R = 250;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, u) => a + (b - a) * u;
const easeOut = (u) => 1 - (1 - u) * (1 - u);

// Bộ kỹ năng theo từng skin (bảng gợi ý của tài liệu mục 4.2 + yêu cầu của bạn)
const SKILLS = {
  lofi_boy:     { atk: dashStrike,    ult: lightningCall, pal: PAL.electric, shield: divineShield, body: ["#60a5fa", "#1d4ed8"] },
  sakura_mage:  { atk: fireballThrow, ult: frostNova,     pal: PAL.neon,     shield: divineShield, body: ["#f472b6", "#be185d"] },
  cyber_knight: { atk: doubleSlash,   ult: groundPound,   pal: PAL.cyber,    shield: forceField,   body: ["#64748b", "#0f172a"] },
  frost_blade:  { atk: swordSlash,    ult: frostNova,     pal: PAL.ice,      shield: forceField,   body: ["#38bdf8", "#0369a1"] },
  star_scholar: { atk: fireballThrow, ult: holySmite,     pal: PAL.holy,     shield: divineShield, body: ["#8b5cf6", "#4c1d95"] },
};
const BOSSES = {
  owl:    { atk: fireballThrow, pal: PAL.arcane, main: "#7c3aed", sub: "#c4b5fd", eye: "#fef08a" },
  dragon: { atk: fireballThrow, pal: PAL.fire,   main: "#e11d48", sub: "#fbbf24", eye: "#fef08a" },
};

// ---- sắc màu skin lên bộ xương xám của pixelfx (chỉ nhuộm điểm ảnh xám trung tính, giữ viền mực và màu hiệu ứng)
const tintCache = new Map();
function tintFor(id) {
  const spec = SKILLS[id];
  if (!spec) return (c) => c;
  if (tintCache.has(id)) return tintCache.get(id);
  const body = hex(spec.body[0]), dark = hex(spec.body[1]), light = mix(body, hex("#ffffff"), 0.55);
  const fn = (c) => {
    if (c >>> 24 !== 255) return c;
    const r = c & 255, g = (c >>> 8) & 255, b = (c >>> 16) & 255;
    if (Math.max(r, g, b) - Math.min(r, g, b) > 34) return c; // đã có màu (hiệu ứng) -> giữ nguyên
    const l = luma(c);
    if (l < 0.1) return c; // viền mực
    return l < 0.5 ? mix(dark, body, l / 0.5) : mix(body, light, (l - 0.5) / 0.5);
  };
  tintCache.set(id, fn);
  return fn;
}

// ---- sprite boss (khối pixel có viền mực), dựng một lần
const bossSprites = new Map();
function bossSprite(id) {
  if (bossSprites.has(id)) return bossSprites.get(id);
  const spec = BOSSES[id] || BOSSES.owl, SW = 64, SH = 64, OX = 32, OY = 60;
  const buf = new Uint32Array(SW * SH);
  const R = (x, y, w, h, c) => { c = hex(c); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const px = OX + x + i, py = OY + y + j; if (px >= 0 && py >= 0 && px < SW && py < SH) buf[py * SW + px] = c; } };
  R(-16, -40, 32, 36, spec.main); R(-10, -30, 20, 22, spec.sub);
  R(-24, -36, 8, 18, spec.main); R(16, -36, 8, 18, spec.main);
  R(-12, -48, 6, 8, "#fbbf24"); R(6, -48, 6, 8, "#fbbf24");
  R(-9, -32, 5, 5, spec.eye); R(4, -32, 5, 5, spec.eye); R(-8, -31, 2, 3, "#0f172a"); R(5, -31, 2, 3, "#0f172a");
  R(-8, -6, 6, 6, "#fbbf24"); R(2, -6, 6, 6, "#fbbf24");
  if (id === "dragon") { R(-20, -52, 4, 8, "#fef08a"); R(16, -52, 4, 8, "#fef08a"); R(16, -12, 14, 6, spec.main); R(28, -14, 4, 4, spec.sub); }
  const ink = hex("#0b0a1a"), out = new Uint32Array(buf);
  for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) {
    if (buf[y * SW + x]) continue;
    if ((x > 0 && buf[y * SW + x - 1]) || (x < SW - 1 && buf[y * SW + x + 1]) || (y > 0 && buf[(y - 1) * SW + x]) || (y < SH - 1 && buf[(y + 1) * SW + x])) out[y * SW + x] = ink;
  }
  const s = { buf: out, SW, SH, OX, OY };
  bossSprites.set(id, s);
  return s;
}
function drawBoss(frame, id, x, y, flash) {
  const s = bossSprite(id), white = hex("#ffffff");
  for (let j = 0; j < s.SH; j++) for (let i = 0; i < s.SW; i++) {
    const c = s.buf[j * s.SW + i];
    if (!c) continue;
    const px = x - s.OX + i, py = y - s.OY + j;
    if (px < 0 || py < 0 || px >= frame.w || py >= frame.h) continue;
    frame.color[py * frame.w + px] = flash ? white : c;
  }
}

// ---- vẽ bộ xương 3D của pixelfx (nhân vật người chơi)
function drawRig(frame, x, y, flip, pose, tint, hit) {
  const r = posed(pose), w = frame.w, h = frame.h;
  for (let i = 0; i < r.n; i++) {
    const px = flip ? x - r.xs[i] - 1 : x + r.xs[i], py = y + r.ys[i];
    if (px < 0 || py < 0 || px >= w || py >= h) continue;
    let c = tint(r.color[i]);
    if (hit) c = mix(c, hit[0], hit[1]);
    frame.color[py * w + px] = c;
  }
}
function drawShadow(frame, cx) {
  for (let dy = 0; dy < 2; dy++) for (let x = -10 + dy * 2; x <= 10 - dy * 2; x++) {
    const px = cx + x, py = GY + dy;
    if (px >= 0 && px < frame.w && py < frame.h && !frame.color[py * frame.w + px]) frame.color[py * frame.w + px] = 110 << 24;
  }
}
const idlePose = (t, extra) => {
  const up = Math.floor(t * 3) & 1;
  return { ...READY, crouch: READY.crouch + up, ...extra };
};

class Side {
  constructor(stage, id, isBoss, home, dir) {
    Object.assign(this, { stage, id, isBoss, home, dir, flip: dir < 0, x: home, recoil: 0, recoilV: 0, hurtT: 0, flashT: 0, hitSkin: null, atk: null, aura: null, _shield: false, shieldAct: null });
  }
  get shield() { return this._shield; }
  set shield(v) {
    v = !!v;
    if (v === this._shield) return;
    this._shield = v;
    if (v && !this.isBoss) {
      const spec = SKILLS[this.id] || SKILLS.lofi_boy;
      this.shieldAct = createAct(spec.shield, { x: this.home, y: GY, flip: this.flip, seed: 8 });
    } else this.shieldAct = null;
  }
  get skinName() { return this.id; }
}

export class Stage {
  constructor(canvasOrId) {
    this.canvas = typeof canvasOrId === "string" ? document.getElementById(canvasOrId) : canvasOrId;
    this.ctx = this.canvas ? this.canvas.getContext("2d") : null;
    if (this.ctx) this.ctx.imageSmoothingEnabled = false;
    this.off = typeof document !== "undefined" ? document.createElement("canvas") : null;
    if (this.off) { this.off.width = W; this.off.height = H; this.offCtx = this.off.getContext("2d"); }
    this.frame = createFrame(W, H, 0, 0);
    this.sc = { a: createFrame(W, H, 0, 0), b: createFrame(W, H, 0, 0) };
    this.img = typeof ImageData !== "undefined" ? new ImageData(W, H) : { data: new Uint8ClampedArray(W * H * 4) };
    this.bg = backdrop("ground", W, H, GY);
    this.time = 0; this.freeze = 0; this.shakeT = 0; this.shakeAmp = 0;
    this.fxs = []; this.floatTexts = [];
    this.running = false; this.wantRun = false; this.rafId = null; this.lastTs = 0; this.seed = 1;
    this._onVis = () => {
      if (!this.wantRun) return;
      if (document.hidden) this._cancel(); else this._resume();
    };
    this.left = new Side(this, "lofi_boy", false, HOME_L, 1);
    this.right = new Side(this, "owl", true, HOME_R, -1);
  }

  configure(leftSkin, rightId, rightIsBoss = false, leftAura = null) {
    this.resetAnimations();
    this.left = new Side(this, leftSkin, false, HOME_L, 1);
    this.left.aura = leftAura;
    this.right = new Side(this, rightId, !!rightIsBoss, HOME_R, -1);
    this.render();
  }

  resetAnimations() {
    this.fxs = []; this.floatTexts = []; this.freeze = 0; this.shakeT = 0;
    [this.left, this.right].forEach((s) => {
      s.atk = null; s.x = s.home; s.recoil = s.recoilV = 0; s.hurtT = s.flashT = 0; s.hitSkin = null; s.shield = false;
    });
  }

  // ---- vòng đời requestAnimationFrame (tự Pause/Resume theo visibilitychange)
  start() {
    this.wantRun = true;
    if (typeof document !== "undefined") document.addEventListener("visibilitychange", this._onVis);
    if (typeof document === "undefined" || !document.hidden) this._resume();
  }
  stop() {
    this.wantRun = false;
    if (typeof document !== "undefined") document.removeEventListener("visibilitychange", this._onVis);
    this._cancel();
  }
  _resume() {
    if (this.running || !this.ctx) return;
    this.running = true;
    this.lastTs = performance.now();
    const loop = (now) => {
      if (!this.running) return;
      const dt = clamp((now - this.lastTs) / 1000, 0.001, 0.05);
      this.lastTs = now;
      this.update(dt);
      this.render();
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }
  _cancel() {
    this.running = false;
    if (this.rafId !== null) { cancelAnimationFrame(this.rafId); this.rafId = null; }
  }

  // ---- ra đòn
  triggerAttack(side, opts = {}) {
    const att = side === "left" ? this.left : this.right, def = side === "left" ? this.right : this.left;
    const isUlti = !!opts.isUlti, blocked = !!opts.blocked, dmg = opts.dmg || 100;
    if (att.atk) { att.atk = null; att.x = att.home; }
    const spec = att.isBoss ? (BOSSES[att.id] || BOSSES.owl) : (SKILLS[att.id] || SKILLS.lofi_boy);
    const mod = isUlti && spec.ult ? spec.ult : spec.atk;
    const tx = (mod.act?.targets?.[0]?.x ?? mod.act?.target?.x ?? 100);
    const x0 = clamp(def.home - att.dir * tx, 24, W - 24);
    att.atk = { phase: "in", t: 0, from: att.x, x0, mod, spec, act: null, isUlti, blocked, dmg, def, dmgDone: false, blockDone: false, ultiStopped: false };
  }

  _startAct(att) {
    const A = att.atk;
    A.act = createAct(A.mod, { x: A.x0, y: GY, flip: att.flip, palette: A.spec.pal, seed: (this.seed = (this.seed % 97) + 1) });
    A.act.onHit = (h) => this._onHit(att, A.def, h);
    A.phase = "act"; A.t = 0;
  }

  _onHit(att, def, h) {
    const A = att.atk;
    if (!A) return;
    if (A.isUlti && !h.stop && h.target !== false && !A.ultiStopped) { // đảm bảo Super Art luôn có hit-stop + rung
      A.ultiStopped = true; this.freeze = 0.1; this.shakeT = 0.25; this.shakeAmp = 3;
    }
    if (h.target === false) return;
    const push = h.push ?? 1.2;
    if (A.blocked) {
      def.hitSkin = null;
      if (!A.blockDone && push !== 0) {
        A.blockDone = true;
        this.fxs.push(createFx(shieldBlock, { x: def.x, y: GY, flip: def.flip }));
        this.floatTexts.push({ x: def.x, y: GY - 62, text: "BLOCKED!", color: "#7dd3fc", t: 0 });
      }
      return;
    }
    if (h.skin !== undefined) def.hitSkin = h.skin;
    if (push !== 0) {
      def.recoilV += push * att.dir * 26;
      def.hurtT = 0.35;
      def.flashT = Math.max(def.flashT, 0.07);
    }
    if (!A.dmgDone && push > 0) {
      A.dmgDone = true;
      const mod = A.isUlti ? critNumber : damageNumber;
      this.fxs.push(createFx(mod, { x: def.x, y: GY - 34, flip: def.flip, text: A.isUlti ? `${A.dmg}!` : `-${A.dmg}` }));
    }
  }

  update(dt) {
    this.time += dt;
    if (this.shakeT > 0) this.shakeT -= dt;
    if (this.freeze > 0) { this.freeze -= dt; return; } // hit-stop toàn sân
    for (const s of [this.left, this.right]) {
      const A = s.atk;
      if (A) {
        A.t += dt;
        if (A.phase === "in") {
          s.x = lerp(A.from, A.x0, easeOut(clamp(A.t / 0.14, 0, 1)));
          if (A.t >= 0.14) this._startAct(s);
        } else if (A.phase === "act") {
          A.act.update(dt);
          if (A.act.done()) { A.phase = "out"; A.t = 0; A.from = A.x0; A.act = null; }
        } else {
          s.x = lerp(A.from, s.home, easeOut(clamp(A.t / 0.14, 0, 1)));
          if (A.t >= 0.14) { s.x = s.home; s.atk = null; }
        }
        if (A.phase === "act") s.x = A.x0;
      }
      if (s.shieldAct) s.shieldAct.update(dt);
      if (s.hurtT > 0) s.hurtT -= dt;
      if (s.flashT > 0) s.flashT -= dt;
      s.recoil = clamp(s.recoil + s.recoilV * dt, -16, 16);
      s.recoilV += (-s.recoil * 60 - s.recoilV * 9) * dt;
    }
    for (const f of this.fxs) f.update(dt);
    this.fxs = this.fxs.filter((f) => !f.done());
    for (const ft of this.floatTexts) { ft.y -= 28 * dt; ft.t += dt; }
    this.floatTexts = this.floatTexts.filter((ft) => ft.t < 0.95);
  }

  // ---- vẽ
  _hitColor(s) {
    if (s.flashT > 0) return SKINS.flash;
    return s.hitSkin ? SKINS[s.hitSkin] || null : null;
  }

  _drawIdle(frame, s) {
    const x = Math.round(s.x + s.recoil);
    drawShadow(frame, x);
    if (s.aura) {
      const p = painterFor(frame);
      p.glowRing(x, GY, 17 + (Math.floor(this.time * 6) % 3), 2, hex(s.aura), 0.45);
    }
    if (s.isBoss) {
      drawBoss(frame, s.id, x, GY + ((Math.floor(this.time * 3) & 1) ? 0 : -1), s.flashT > 0);
      return;
    }
    const pose = s.hurtT > 0 ? { ...READY, lean: -4, crouch: 4, hx: -2 } : idlePose(this.time, {});
    drawRig(frame, x, GY, s.flip, pose, tintFor(s.id), this._hitColor(s));
    if (s.shieldAct) s.shieldAct.draw(frame, { body: false, target: false });
  }

  _drawActing(frame, s) {
    const A = s.atk, act = A.act, tint = tintFor(s.id);
    if (s.isBoss) {
      const t = act.t, lunge = t < 0 ? -4 : (t < 0.5 ? 5 : 0);
      drawShadow(frame, A.x0);
      drawBoss(frame, s.id, Math.round(s.home + s.dir * lunge), GY - ((Math.floor(this.time * 3) & 1) ? 0 : 1), false);
      act.draw(frame, { body: false, target: false });
      return;
    }
    // vẽ 2 lần (không thân / có thân) để tách đúng điểm ảnh của nhân vật rồi nhuộm màu skin
    const { a: F1, b: F2 } = this.sc;
    clearFrame(F1); clearFrame(F2);
    act.draw(F1, { body: false, target: false });
    act.draw(F2, { body: true, target: false });
    const n = W * H, C1 = F1.color, C2 = F2.color;
    for (let i = 0; i < n; i++) {
      const c = C2[i];
      if (c && c !== C1[i]) C2[i] = tint(c);
    }
    for (let i = 0; i < n; i++) {
      const c = C2[i];
      if (c) frame.color[i] = c;
      const l = F2.light[i];
      if (l & 0xffffff) {
        const d = frame.light[i];
        frame.light[i] = (255 << 24) | (Math.min(255, ((d >>> 16) & 255) + ((l >>> 16) & 255)) << 16) | (Math.min(255, ((d >>> 8) & 255) + ((l >>> 8) & 255)) << 8) | Math.min(255, (d & 255) + (l & 255));
      }
    }
  }

  _paint() {
    const frame = this.frame;
    clearFrame(frame);
    for (const s of [this.left, this.right]) {
      if (s.atk && s.atk.phase === "act" && s.atk.act) this._drawActing(frame, s);
      else {
        this._drawIdle(frame, s);
        if (s.atk && s.atk.phase !== "act") { // vệt mờ khi lao vào / lui về
          const p = painterFor(frame), sp = SKILLS[s.id] || SKILLS.lofi_boy;
          for (let k = 1; k <= 3; k++) p.glow(Math.round(s.x - s.dir * k * 9), GY - 22, 9, hex(sp.pal ? sp.pal[Math.min(sp.pal.length - 1, 4)] : "#8fb4ff"), 0.35 / k);
        }
      }
    }
    for (const f of this.fxs) f.draw(frame, "back");
    for (const f of this.fxs) f.draw(frame, "front");
    if (this.floatTexts.length) {
      const p = painterFor(frame);
      for (const ft of this.floatTexts) p.text(String(ft.text).toUpperCase(), Math.round(ft.x), Math.round(ft.y), hex(ft.color), { align: "center", outline: INK, a: clamp(1 - (ft.t - 0.6) / 0.35, 0, 1) });
    }
    composite(frame, this.img.data, this.bg);
  }

  get shake() {
    let sx = 0, sy = 0;
    for (const s of [this.left, this.right]) {
      const a = s.atk && s.atk.act ? s.atk.act.shake : null;
      if (a) { sx += a[0]; sy += a[1]; }
    }
    if (this.shakeT > 0) { const k = this.shakeAmp * Math.min(1, this.shakeT / 0.25); sx += Math.round(Math.sin(this.time * 90) * k); sy += Math.round(Math.cos(this.time * 70) * k * 0.7); }
    return [sx, sy];
  }

  render() {
    if (!this.ctx || !this.offCtx) return;
    this._paint();
    this.offCtx.putImageData(this.img, 0, 0);
    const [sx, sy] = this.shake;
    this.ctx.imageSmoothingEnabled = false;
    this.ctx.clearRect(0, 0, W, H);
    this.ctx.drawImage(this.off, sx, sy);
  }
}

export function createStage(canvasOrId) { return new Stage(canvasOrId); }

// Ảnh xem trước nhân vật (Kho Đồ / Sảnh chờ) bằng bộ xương pixelfx, canvas 96x96
export function renderPreview(canvasEl, skinId, aura = null) {
  if (!canvasEl) return;
  const w = 96, h = 96, gy = 82, frame = createFrame(w, h), img = new ImageData(w, h);
  const bg = backdrop("ground", w, h, gy);
  for (let dy = 0; dy < 2; dy++) for (let x = -10 + dy * 2; x <= 10 - dy * 2; x++) frame.color[(gy + dy) * w + 48 + x] = 110 << 24;
  if (aura) painterFor(frame).glowRing(48, gy, 18, 2, hex(aura), 0.45);
  drawRig(frame, 48, gy, false, { ...READY }, tintFor(skinId), null);
  composite(frame, img.data, bg);
  const ctx = canvasEl.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  ctx.putImageData(img, 0, 0);
}
