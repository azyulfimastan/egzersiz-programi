// Be Stronger — animated human figures (SVG, side/front view, forward kinematics)
(() => {
  const SEG = { T: 40, HN: 13, UA: 21, FA: 20, TH: 25, SH: 25 };
  const D2R = Math.PI / 180;
  const v = (a, l) => [Math.cos(a * D2R) * l, Math.sin(a * D2R) * l];
  const ad = (p, q) => [p[0] + q[0], p[1] + q[1]];
  const sb = (p, q) => [p[0] - q[0], p[1] - q[1]];

  // standing, side view, facing right. Angles: 0 = right, 90 = down, -90 = up, 180 = left
  const ST = { t: -90, a1: 90, f1: 90, a2: 90, f2: 90, l1: 90, s1: 90, l2: 90, s2: 90 };
  const P = o => Object.assign({}, ST, o);
  const all = (a, f, l, s) => ({ a1: a, f1: f, a2: a, f2: f, l1: l, s1: s, l2: l, s2: s });

  const DB = P({ t: 180, h: 180, a1: -90, f1: -90, a2: -90, f2: -90, l1: -90, s1: 0, l2: -90, s2: 0 });

  const ANIMS = {
    march: { anchor: 'hip', at: [100, 80], dur: 420, hold: 60, keys: [
      P({ l1: -5, s1: 85, a1: 125, f1: 80, a2: 50, f2: -20 }),
      P({ l2: -5, s2: 85, a2: 125, f2: 80, a1: 50, f1: -20 })] },
    jacks: { front: true, anchor: 'hip', at: [100, 80], dur: 330, hold: 90, keys: [
      P({ at: [100, 80], a1: 100, f1: 95, a2: 80, f2: 85, l1: 93, s1: 92, l2: 87, s2: 88 }),
      P({ at: [100, 84], a1: 220, f1: 255, a2: -40, f2: -75, l1: 112, s1: 112, l2: 68, s2: 68 })] },
    squat: { anchor: 'f1', at: [108, 130], dur: 900, hold: 250, keys: [
      P({ a1: 80, f1: 80, a2: 80, f2: 80 }),
      P({ t: -55, h: -40, ...all(-5, -5, 10, 110) })] },
    lunge: { anchor: 'f1', at: [128, 130], dur: 900, hold: 250, keys: [
      P({ a1: 125, f1: 30, a2: 125, f2: 30 }),
      P({ t: -87, a1: 125, f1: 30, a2: 125, f2: 30, l1: 5, s1: 90, l2: 120, s2: 170 })] },
    bridge: { anchor: 'f1', at: [150, 128], dur: 900, hold: 450, keys: [
      P({ t: 180, h: 180, ...all(4, 0, -40, 62) }),
      P({ t: 160, h: 168, ...all(3, 0, -10, 74) })] },
    bridge1: { anchor: 'f1', at: [150, 128], dur: 900, hold: 450, keys: [
      P({ t: 180, h: 180, ...all(4, 0, -40, 62), l2: -30, s2: -30 }),
      P({ t: 160, h: 168, ...all(3, 0, -10, 74), l2: -20, s2: -20 })] },
    pushup: { anchor: 'f1', at: [40, 128], dur: 800, hold: 150, keys: [
      P({ t: -25, h: -15, ...all(92, 92, 155, 155) }),
      P({ t: -8, h: 2, ...all(176, 41, 172, 172) })] },
    pushupk: { anchor: 'k1', at: [62, 128], dur: 800, hold: 150, keys: [
      P({ t: -37, h: -27, ...all(92, 92, 143, 205) }),
      P({ t: -12, h: -2, ...all(187, 61, 168, 205) })] },
    pike: { anchor: 'f1', at: [55, 128], dur: 900, hold: 200, keys: [
      P({ t: 37, h: 77, ...all(37, 37, 115, 115) }),
      P({ t: 30, h: 80, ...all(10, 81, 124, 124) })] },
    superman: { anchor: 'hip', at: [82, 124], dur: 900, hold: 550, keys: [
      P({ t: 0, h: 0, ...all(0, 0, 180, 180) }),
      P({ t: -12, h: -18, ...all(-16, -16, 190, 192) })] },
    plank: { anchor: 'f1', at: [38, 128], dur: 1600, hold: 400, keys: [
      P({ t: -13.5, h: -6, ...all(90, 0, 166.5, 166.5) }),
      P({ t: -12.5, h: -4, ...all(90, 0, 167.5, 167.5) })] },
    wallpush: { anchor: 'f1', at: [62, 130], wall: 146, dur: 1100, hold: 250, keys: [
      P({ t: -62, h: -55, ...all(6, 6, 118, 118) }),
      P({ t: -50, h: -45, ...all(35, -65, 130, 130) })] },
    birddog: { anchor: 'hip', at: [92, 105], dur: 1100, hold: 700, keys: [
      P({ t: -22, h: -18, ...all(92, 92, 90, 180) }),
      P({ t: -22, h: -22, a1: -12, f1: -12, a2: 92, f2: 92, l1: 90, s1: 180, l2: 185, s2: 185 }),
      P({ t: -22, h: -18, ...all(92, 92, 90, 180) }),
      P({ t: -22, h: -22, a2: -12, f2: -12, a1: 92, f1: 92, l2: 90, s2: 180, l1: 185, s1: 185 })] },
    deadbug: { anchor: 'hip', at: [108, 122], dur: 900, hold: 250, keys: [
      DB,
      { ...DB, a1: -175, f1: -178, l2: -8, s2: -8 },
      DB,
      { ...DB, a2: -175, f2: -178, l1: -8, s1: -8 }] },
    climber: { anchor: 'h1', at: [140, 130], dur: 300, hold: 60, keys: [
      P({ t: -25, h: -15, a1: 92, f1: 92, a2: 92, f2: 92, l1: 40, s1: 160, l2: 155, s2: 155 }),
      P({ t: -25, h: -15, a1: 92, f1: 92, a2: 92, f2: 92, l2: 40, s2: 160, l1: 155, s1: 155 })] },
    legraise: { anchor: 'hip', at: [108, 122], dur: 1100, hold: 250, keys: [
      P({ t: 180, h: 180, a1: 0, f1: 0, a2: 0, f2: 0, l1: -90, s1: -90, l2: -90, s2: -90 }),
      P({ t: 180, h: 180, a1: 0, f1: 0, a2: 0, f2: 0, l1: -18, s1: -18, l2: -18, s2: -18 })] },
    bicycle: { anchor: 'hip', at: [108, 122], dur: 650, hold: 60, keys: [
      P({ t: 192, h: 200, a1: -60, f1: 148, a2: -60, f2: 148, l1: -105, s1: -5, l2: -20, s2: -20 }),
      P({ t: 192, h: 200, a1: -60, f1: 148, a2: -60, f2: 148, l2: -105, s2: -5, l1: -20, s1: -20 })] },
    sideplank: { anchor: 'f1', at: [150, 129], dur: 1600, hold: 400, keys: [
      P({ t: -153, h: -153, a1: 90, f1: 90, a2: -90, f2: -90, l1: 27, s1: 27, l2: 27, s2: 27 }),
      P({ t: -151, h: -151, a1: 90, f1: 90, a2: -95, f2: -95, l1: 28, s1: 28, l2: 28, s2: 28 })] },
    pushdec: { anchor: 'h1', at: [135, 129], dur: 800, hold: 150, keys: [
      P({ t: -7, h: -3, a1: 92, f1: 92, a2: 92, f2: 92, l1: 173, s1: 173, l2: 173, s2: 173 }),
      P({ t: 10, h: 15, a1: 176, f1: 41, a2: 176, f2: 41, l1: 190, s1: 190, l2: 190, s2: 190 })] },
    squathold: { anchor: 'f1', at: [108, 130], dur: 900, hold: 900, keys: [
      P({ a1: 80, f1: 80, a2: 80, f2: 80 }),
      P({ t: -55, h: -40, ...all(-5, -5, 10, 110) })] },
    curl: { anchor: 'f1', at: [100, 130], dur: 1100, hold: 250, keys: [
      P({ a1: 88, f1: 90, a2: 88, f2: 90 }),
      P({ a1: 84, f1: -72, a2: 84, f2: -72 })] },
    dips: { anchor: 'f1', at: [118, 129], dur: 900, hold: 250, keys: [
      P({ t: -90, h: -90, a1: 100, f1: 80, a2: 100, f2: 80, l1: 45, s1: 90, l2: 45, s2: 90 }),
      P({ t: -85, h: -80, a1: 170, f1: 80, a2: 170, f2: 80, l1: 15, s1: 70, l2: 15, s2: 70 })] },
    catcow: { anchor: 'hip', at: [92, 105], dur: 1500, hold: 500, keys: [
      P({ t: -20, h: -48, ...all(92, 92, 90, 180) }),
      P({ t: -26, h: 22, ...all(92, 92, 90, 180) })] },
    chestopen: { anchor: 'f1', at: [100, 130], dur: 1500, hold: 900, keys: [
      P({ t: -88, h: -88 }),
      P({ t: -95, h: -100, ...all(158, 165, 90, 90) })] },
    wallangel: { anchor: 'f1', at: [104, 130], wallL: 95, dur: 1600, hold: 400, keys: [
      P({ a1: 96, f1: 104, a2: 96, f2: 104 }),
      P({ a1: -98, f1: -84, a2: -98, f2: -84 })] },
    childpose: { anchor: 'hip', at: [86, 126], dur: 2200, hold: 900, keys: [
      P({ t: -12, h: 8, ...all(10, 12, 10, 180) }),
      P({ t: -4, h: 20, ...all(4, 6, 10, 180) })] },
    yraise: { anchor: 'hip', at: [82, 124], dur: 900, hold: 550, keys: [
      P({ t: 0, h: 0, ...all(0, 0, 180, 180) }),
      P({ t: -4, h: -14, ...all(-26, -30, 180, 180) })] },
    bagrow: { anchor: 'f1', at: [98, 130], dur: 1100, hold: 300, keys: [
      P({ t: -22, h: -35, a1: 92, f1: 92, a2: 92, f2: 92, l1: 80, s1: 95, l2: 80, s2: 95 }),
      P({ t: -22, h: -35, a1: 205, f1: 95, a2: 205, f2: 95, l1: 80, s1: 95, l2: 80, s2: 95 })] },
    hipflex: { anchor: 'hip', at: [88, 106], dur: 1600, hold: 1000, keys: [
      P({ t: -90, h: -90, a1: 90, f1: 90, a2: 90, f2: 90, l1: 0, s1: 90, l2: 90, s2: 180 }),
      P({ at: [98, 106], t: -92, h: -94, a1: -100, f1: -96, a2: -100, f2: -96, l1: 0, s1: 90, l2: 90, s2: 180 })] },
    pelvtilt: { anchor: 'f1', at: [150, 128], dur: 1200, hold: 700, keys: [
      P({ t: 180, h: 180, ...all(4, 0, -40, 62) }),
      P({ t: 174, h: 176, ...all(4, 0, -42, 60) })] },
    fold: { anchor: 'f1', at: [95, 130], dur: 1600, hold: 1200, keys: [
      P({ a1: -92, f1: -90, a2: -92, f2: -90 }),
      P({ t: 30, h: 75, ...all(120, 140, 80, 80) })] },
    breath: { anchor: 'f1', at: [100, 130], dur: 2000, hold: 800, keys: [
      P({}),
      P({ a1: -90, f1: -90, a2: -90, f2: -90 })] }
  };

  const KEYS = ['t', 'h', 'a1', 'f1', 'a2', 'f2', 'l1', 's1', 'l2', 's2'];
  const val = (K, k) => (k === 'h' ? (K.h ?? K.t) : K[k]);

  function joints(Pz, front) {
    const hip = [0, 0], neck = ad(hip, v(Pz.t, SEG.T)), head = ad(neck, v(Pz.h ?? Pz.t, SEG.HN));
    let s1 = neck, s2 = neck, p1 = hip, p2 = hip;
    if (front) {
      const o = v(Pz.t + 90, 10), q = v(Pz.t + 90, 6);
      s1 = sb(neck, o); s2 = ad(neck, o); p1 = sb(hip, q); p2 = ad(hip, q);
    }
    const e1 = ad(s1, v(Pz.a1, SEG.UA)), h1 = ad(e1, v(Pz.f1, SEG.FA));
    const e2 = ad(s2, v(Pz.a2, SEG.UA)), h2 = ad(e2, v(Pz.f2, SEG.FA));
    const k1 = ad(p1, v(Pz.l1, SEG.TH)), f1 = ad(k1, v(Pz.s1, SEG.SH));
    const k2 = ad(p2, v(Pz.l2, SEG.TH)), f2 = ad(k2, v(Pz.s2, SEG.SH));
    return { hip, neck, head, s1, s2, p1, p2, e1, h1, e2, h2, k1, f1, k2, f2 };
  }

  const ease = u => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);

  function poseAt(A, ms, sp) {
    const dur = A.dur * sp, hold = A.hold * sp, seg = dur + hold, n = A.keys.length;
    const m = ((ms % (seg * n)) + seg * n) % (seg * n);
    const i = Math.floor(m / seg), u = m - i * seg;
    const K0 = A.keys[i], K1 = A.keys[(i + 1) % n];
    const at0 = K0.at || A.at, at1 = K1.at || A.at;
    if (u < hold) return { p: K0, at: at0 };
    const e = ease((u - hold) / dur), p = {};
    KEYS.forEach(k => { const a = val(K0, k), b = val(K1, k); p[k] = a + (b - a) * e; });
    return { p, at: [at0[0] + (at1[0] - at0[0]) * e, at0[1] + (at1[1] - at0[1]) * e] };
  }

  const pts = (...a) => a.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ');

  function placed(A, ms, sp) {
    const { p, at } = poseAt(A, ms, sp);
    const J = joints(p, A.front);
    const off = sb(at, J[A.anchor]);
    return { J, T: q => ad(q, off) };
  }

  // fit the camera around the whole movement (cached per animation)
  const BOX = {};
  function box(name) {
    if (BOX[name]) return BOX[name];
    const A = ANIMS[name], cyc = (A.dur + A.hold) * A.keys.length;
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = 131.5;
    for (let i = 0; i < 48; i++) {
      const { J, T } = placed(A, cyc * i / 48, 1);
      Object.entries(J).forEach(([k, q]) => {
        const r = k === 'head' ? 10.5 : 7, w = T(q);
        x0 = Math.min(x0, w[0] - r); x1 = Math.max(x1, w[0] + r); y0 = Math.min(y0, w[1] - r); y1 = Math.max(y1, w[1] + r);
      });
    }
    if (A.wall) { x1 = Math.max(x1, A.wall + 6); y0 = Math.min(y0, 40); }
    if (A.wallL) { x0 = Math.min(x0, A.wallL - 6); y0 = Math.min(y0, 40); }
    let w = x1 - x0 + 20, h = y1 - y0 + 14;
    const R = 200 / 140;
    if (w / h < R) w = h * R; else h = w / R;
    w = Math.max(w, 120); h = Math.max(h, 120 / R);
    const cx = (x0 + x1) / 2, by = Math.max(y1, 134) + 5;
    return (BOX[name] = { x: cx - w / 2, y: by - h, w, h });
  }

  function draw(f, ms) {
    const A = ANIMS[f.anim];
    const { J, T } = placed(A, ms, f.sp);
    const g = f.g;
    g.a2.setAttribute('points', pts(T(J.s2), T(J.e2), T(J.h2)));
    g.l2.setAttribute('points', pts(T(J.p2), T(J.k2), T(J.f2)));
    g.a1.setAttribute('points', pts(T(J.s1), T(J.e1), T(J.h1)));
    g.l1.setAttribute('points', pts(T(J.p1), T(J.k1), T(J.f1)));
    const hp = T(J.hip), nk = T(J.neck), hd = T(J.head);
    g.tr.setAttribute('x1', hp[0].toFixed(1)); g.tr.setAttribute('y1', hp[1].toFixed(1));
    g.tr.setAttribute('x2', nk[0].toFixed(1)); g.tr.setAttribute('y2', nk[1].toFixed(1));
    g.hd.setAttribute('cx', hd[0].toFixed(1)); g.hd.setAttribute('cy', hd[1].toFixed(1));
  }

  const FIGS = new Set();
  let running = false;
  function loop() {
    const now = performance.now();
    FIGS.forEach(f => {
      if (!f.el.isConnected) { FIGS.delete(f); return; }
      draw(f, f.clock ? f.clock() : now - f.t0);
    });
    if (FIGS.size) requestAnimationFrame(loop); else running = false;
  }

  function mount(el, anim, sp = 1, clock = null) {
    const A = ANIMS[anim];
    if (!A) return;
    const back = A.front ? 'lf' : 'lb';
    const B = box(anim);
    el.innerHTML = `<svg viewBox="${B.x.toFixed(1)} ${B.y.toFixed(1)} ${B.w.toFixed(1)} ${B.h.toFixed(1)}" aria-hidden="true"><line class="gr" x1="${(B.x + 6).toFixed(1)}" y1="133" x2="${(B.x + B.w - 6).toFixed(1)}" y2="133"/>` +
      (A.wall ? `<line class="gr" x1="${A.wall + 2}" y1="${(B.y + 6).toFixed(1)}" x2="${A.wall + 2}" y2="133"/>` : '') +
      (A.wallL ? `<line class="gr" x1="${A.wallL}" y1="${(B.y + 6).toFixed(1)}" x2="${A.wallL}" y2="133"/>` : '') +
      `<polyline class="${back} a2"/><polyline class="${back} l2"/><line class="tr"/><circle class="hd" r="9.5"/>` +
      `<polyline class="lf l1"/><polyline class="lf a1"/></svg>`;
    const s = el.firstChild;
    const f = { el, anim, sp, clock, t0: performance.now() - Math.random() * 300,
      g: { a1: s.querySelector('.a1'), a2: s.querySelector('.a2'), l1: s.querySelector('.l1'), l2: s.querySelector('.l2'), tr: s.querySelector('.tr'), hd: s.querySelector('.hd') } };
    draw(f, clock ? clock() : 0);
    FIGS.add(f);
    if (!running) { running = true; requestAnimationFrame(loop); }
    return f;
  }

  window.BSFig = { mount, ANIMS, drawAt: (el, anim, ms) => { const f = mount(el, anim, 1, () => ms); return f; } };
})();
