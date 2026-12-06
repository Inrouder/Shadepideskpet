// Maus: Klick-Durchlass steuern, Figuren/Gegner/Gegenstände packen, werfen,
// anstupsen; Rechtsklick öffnet das Menü.
'use strict';

class Input {
  constructor(world, ui, bridge) {
    this.world = world; this.ui = ui; this.bridge = bridge;
    this.drag = null; this.pending = null;
    this.hist = [];
    this.lastV = { x: 0, y: 0 };
    this.mouseTarget = null;
    window.addEventListener('mousemove', (e) => this.onMove(e));
    window.addEventListener('mousedown', (e) => this.down(e));
    window.addEventListener('mouseup', (e) => this.up(e));
    window.addEventListener('contextmenu', (e) => { e.preventDefault(); });
    window.addEventListener('mouseleave', () => { this.world.mouse.active = false; });
    window.addEventListener('blur', () => { if (this.drag) this.finishDrag(); });
  }

  entityAt(x, y) {
    const W = this.world;
    for (const h of [...W.heroes].reverse()) if (!h.absent && h.alpha > 0.3 && h.hitTest(x, y)) return h;
    for (const e of [...W.enemies].reverse()) if (!e.dead && !e.noClamp && e.hitTest(x, y)) return e;
    for (const i of [...W.items].reverse()) if (!i.dead && i.state !== 'broken' && i.hitTest(x, y)) return i;
    return null;
  }

  onMove(e) { this.move(e.clientX, e.clientY); }

  setMouseTarget(key) {
    if (this.mouseTarget === key) return;
    this.mouseTarget = key;
    if (this.bridge) this.bridge.setMouseTarget(key);
  }

  refreshHover(x, y) {
    const W = this.world, T = W.terrain;
    if (W.gaming) return;
    // Dojo: Overlay fängt die Maus komplett (Klicks = Angriffe)
    if (W.duel) { this.setMouseTarget('home'); document.body.style.cursor = W.duel.player && !W.duel.inMenu ? 'crosshair' : ''; return; }
    const sc = T.screenContaining(x, y);
    const key = sc && !T.blocked.has(sc.id) ? sc.id : null;
    W.mouse.active = key !== null;
    const overUi = key === 'home' && (this.ui.isOver(x, y) || !!this.ui.dragging);
    const ent = key && !overUi && !W.hidden ? this.entityAt(x, y) : null;
    if (this.drag) this.setMouseTarget('all'); // Ziehen über Monitorgrenzen hinweg
    else if (this.ui.dragging) this.setMouseTarget('home');
    else if (this.pending) this.setMouseTarget(this.pending.key);
    else this.setMouseTarget(overUi || ent ? key : null);
    const cur = this.drag ? 'grabbing' : ent ? 'grab' : '';
    document.body.style.cursor = cur;
    for (const v of (W.views ? W.views.list : [])) { try { v.doc.body.style.cursor = cur; } catch (_) {} }
  }

  move(x, y) {
    const W = this.world;
    if (W.gaming) return;
    W.mouse.x = x; W.mouse.y = y;
    const now = performance.now();
    this.hist.push({ x, y, t: now });
    while (this.hist.length && now - this.hist[0].t > 120) this.hist.shift();
    if (this.pending && !this.drag && Math.hypot(x - this.pending.x, y - this.pending.y) > 6) this.startDrag();
    if (this.drag) this.placeDragged(x, y);
    this.refreshHover(x, y);
  }

  down(e) {
    if (this.world.gaming) return;
    const x = e.clientX, y = e.clientY;
    if (this.world.duel) { if (!this.ui.isOver(x, y)) { e.preventDefault(); this.world.duel.mouse(e.button, true); } return; }
    if (!e.view && this.ui.isOver(x, y)) return;
    const ent = this.entityAt(x, y);
    if (e.button === 2) {
      this.ui.open(x, y, ent);
      return;
    }
    if (e.button !== 0 || !ent) return;
    const key = e.view ? e.view.id : 'home';
    this.pending = { ent, key, x, y, ox: ent.x - x, oy: ent.y - y };
    this.setMouseTarget(key);
  }

  startDrag() {
    const p = this.pending;
    const ent = p.ent;
    if (ent.dead) { this.pending = null; return; }
    this.drag = p;
    if (ent instanceof Hero) ent.grab();
    else {
      ent.dragged = true;
      if (ent.leaveGround) ent.leaveGround();
      ent.vx = ent.vy = 0;
      if (ent instanceof Enemy && chance(0.5)) ent.talk(pick(['Hey! Lass los!', 'Was zum…?!', 'Wer ist das?!']), true);
    }
  }

  placeDragged(x, y) {
    const d = this.drag, ent = d.ent, u = this.world.u;
    if (ent instanceof Hero) { ent.x = x; ent.y = y + 80 * u; }
    else { ent.x = x + d.ox; ent.y = y + d.oy; }
  }

  velocity() {
    const h = this.hist;
    if (h.length < 2) return { x: 0, y: 0 };
    const a = h[0], b = h[h.length - 1];
    const dt = Math.max(16, b.t - a.t) / 1000;
    return { x: (b.x - a.x) / dt, y: (b.y - a.y) / dt };
  }

  up(e) {
    if (this.world.duel) { this.world.duel.mouse(e.button, false); return; }
    if (e.button !== 0) return;
    if (this.drag) { this.finishDrag(); this.refreshHover(e.clientX, e.clientY); return; }
    if (this.pending) {
      const ent = this.pending.ent;
      this.pending = null;
      this.click(ent, e.clientX, e.clientY);
    }
    this.refreshHover(e.clientX, e.clientY);
  }

  finishDrag(v = this.velocity()) {
    const ent = this.drag.ent;
    this.drag = null; this.pending = null;
    this.setMouseTarget(null);
    if (ent instanceof Hero) ent.onRelease(v.x * 0.9, v.y * 0.9);
    else ent.release(v.x * 0.9, v.y * 0.9);
  }

  click(ent, x, y) {
    const W = this.world;
    if (ent instanceof Hero) { ent.poke(); return; }
    if (ent instanceof Enemy) {
      damage(W, ent, 1, null, { dir: sign(ent.x - x), knock: 140, color: COLORS.white });
      W.fx.ring(x, y, COLORS.white, 24, 0.2, 2);
      Sound.play('hit', 0.5, 1.3);
      return;
    }
    if (ent instanceof Item) {
      if (ent.pickup) { const h = W.presentHeroes().filter((h) => !h.ko).sort((a, b) => Math.abs(a.x - ent.x) - Math.abs(b.x - ent.x))[0]; if (h && !h.task) h.setTask('pickup', h.fetch(ent), 1.2); return; }
      ent.kick(sign(ent.x - x || 1) * 420 * W.u, -420 * W.u, null);
    }
  }

  // Das Ausblenden kann eine laufende Geste ohne mouseup unterbrechen.
  reset() {
    if (this.drag) this.finishDrag({ x: 0, y: 0 });
    this.pending = null;
    this.hist = [];
    this.lastV = { x: 0, y: 0 };
    this.mouseTarget = null;
    this.world.mouse.active = false;
    if (this.ui.endDrag) this.ui.endDrag();
  }

  sampleCursor({ x, y }) {
    if (this.world.gaming) return;
    const mouse = this.world.mouse;
    if (x !== mouse.x || y !== mouse.y) this.move(x, y);
    else this.refreshHover(x, y);
  }

  update(dt) {
    if (!this.drag) return;
    const ent = this.drag.ent;
    if (ent.dead) { this.drag = null; this.pending = null; return; }
    const v = this.velocity();
    const ax = (v.x - this.lastV.x) / Math.max(dt, 0.001);
    const ay = (v.y - this.lastV.y) / Math.max(dt, 0.001);
    this.lastV = v;
    if (ent instanceof Hero) ent.onDrag(dt, v.x, v.y, Math.hypot(ax, ay));
  }
}
