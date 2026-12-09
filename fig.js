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
    lunge: { anchor: 'f1', at: [128, 130], dur: 700, hold: 200, keys: [
      P({ a1: 125, f1: 30, a2: 125, f2: 30 }),
      P({ t: -89, a1: 125, f1: 30, a2: 125, f2: 30, l1: 70, s1: 92, l2: 112, s2: 125 }),
      P({ t: -87, a1: 125, f1: 30, a2: 125, f2: 30, l1: 5, s1: 90, l2: 120, s2: 170 }),
      P({ t: -89, a1: 125, f1: 30, a2: 125, f2: 30, l1: 70, s1: 92, l2: 112, s2: 125 })] },
    bridge: { mat: true, anchor: 'f1', at: [150, 128], dur: 900, hold: 450, keys: [
      P({ t: 180, h: 180, ...all(4, 0, -40, 62) }),
      P({ t: 160, h: 168, ...all(3, 0, -10, 74) })] },
    bridge1: { mat: true, anchor: 'f1', at: [150, 128], dur: 900, hold: 450, keys: [
      P({ t: 180, h: 180, ...all(4, 0, -40, 62), l2: -30, s2: -30 }),
      P({ t: 160, h: 168, ...all(3, 0, -10, 74), l2: -20, s2: -20 })] },
    pushup: { mat: true, anchor: 'f1', at: [40, 128], dur: 800, hold: 150, keys: [
      P({ t: -25, h: -15, ...all(92, 92, 155, 155) }),
      P({ t: -8, h: 2, ...all(176, 41, 172, 172) })] },
    pushupk: { mat: true, anchor: 'k1', at: [62, 128], dur: 800, hold: 150, keys: [
      P({ t: -37, h: -27, ...all(92, 92, 143, 205) }),
      P({ t: -12, h: -2, ...all(187, 61, 168, 205) })] },
    pike: { mat: true, anchor: 'f1', at: [55, 128], dur: 900, hold: 200, keys: [
      P({ t: 37, h: 77, ...all(37, 37, 115, 115) }),
      P({ t: 30, h: 80, ...all(10, 81, 124, 124) })] },
    superman: { mat: true, anchor: 'hip', at: [82, 124], dur: 900, hold: 550, keys: [
      P({ t: 0, h: 0, ...all(0, 0, 180, 180) }),
      P({ t: -12, h: -18, ...all(-16, -16, 190, 192) })] },
    plank: { mat: true, anchor: 'f1', at: [38, 128], dur: 1600, hold: 400, keys: [
      P({ t: -13.5, h: -6, ...all(90, 0, 166.5, 166.5) }),
      P({ t: -12.5, h: -4, ...all(90, 0, 167.5, 167.5) })] },
    wallpush: { anchor: 'f1', at: [62, 130], wall: 146, dur: 1100, hold: 250, keys: [
      P({ t: -62, h: -55, ...all(6, 6, 118, 118) }),
      P({ t: -50, h: -45, ...all(35, -65, 130, 130) })] },
    birddog: { mat: true, anchor: 'hip', at: [92, 105], dur: 1100, hold: 700, keys: [
      P({ t: -22, h: -18, ...all(92, 92, 90, 180) }),
      P({ t: -22, h: -22, a1: -12, f1: -12, a2: 92, f2: 92, l1: 90, s1: 180, l2: 185, s2: 185 }),
      P({ t: -22, h: -18, ...all(92, 92, 90, 180) }),
      P({ t: -22, h: -22, a2: -12, f2: -12, a1: 92, f1: 92, l2: 90, s2: 180, l1: 185, s1: 185 })] },
    deadbug: { mat: true, anchor: 'hip', at: [108, 122], dur: 900, hold: 250, keys: [
      DB,
      { ...DB, a1: -175, f1: -178, l2: -8, s2: -8 },
      DB,
      { ...DB, a2: -175, f2: -178, l1: -8, s1: -8 }] },
    climber: { mat: true, anchor: 'h1', at: [140, 130], dur: 300, hold: 60, keys: [
      P({ t: -25, h: -15, a1: 92, f1: 92, a2: 92, f2: 92, l1: 40, s1: 160, l2: 155, s2: 155 }),
      P({ t: -25, h: -15, a1: 92, f1: 92, a2: 92, f2: 92, l2: 40, s2: 160, l1: 155, s1: 155 })] },
    legraise: { mat: true, anchor: 'hip', at: [108, 122], dur: 1100, hold: 250, keys: [
      P({ t: 180, h: 180, a1: 0, f1: 0, a2: 0, f2: 0, l1: -90, s1: -90, l2: -90, s2: -90 }),
      P({ t: 180, h: 180, a1: 0, f1: 0, a2: 0, f2: 0, l1: -18, s1: -18, l2: -18, s2: -18 })] },
    bicycle: { mat: true, anchor: 'hip', at: [108, 122], dur: 650, hold: 60, keys: [
      P({ t: 192, h: 200, a1: -60, f1: 148, a2: -60, f2: 148, l1: -105, s1: -5, l2: -20, s2: -20 }),
      P({ t: 192, h: 200, a1: -60, f1: 148, a2: -60, f2: 148, l2: -105, s2: -5, l1: -20, s1: -20 })] },
    sideplank: { mat: true, anchor: 'f1', at: [150, 129], dur: 1600, hold: 400, keys: [
      P({ t: -153, h: -153, a1: 90, f1: 90, a2: -90, f2: -90, l1: 27, s1: 27, l2: 27, s2: 27 }),
      P({ t: -151, h: -151, a1: 90, f1: 90, a2: -95, f2: -95, l1: 28, s1: 28, l2: 28, s2: 28 })] },
    pushdec: { pin: true, mat: true, prop: 'bench', anchor: 'h1', at: [135, 129], dur: 800, hold: 150, keys: [
      P({ t: -7, h: -3, a1: 92, f1: 92, a2: 92, f2: 92, l1: 173, s1: 173, l2: 173, s2: 173 }),
      P({ t: 10, h: 15, a1: 176, f1: 41, a2: 176, f2: 41, l1: 190, s1: 190, l2: 190, s2: 190 })] },
    chairsit: { prop: 'chair', anchor: 'f1', at: [108, 130], dur: 1100, hold: 300, keys: [
      P({ a1: 80, f1: 80, a2: 80, f2: 80 }),
      P({ t: -62, h: -48, a1: -5, f1: -5, a2: -5, f2: -5, l1: 0, s1: 100, l2: 0, s2: 100 })] },
    squathold: { anchor: 'f1', at: [108, 130], dur: 900, hold: 900, keys: [
      P({ a1: 80, f1: 80, a2: 80, f2: 80 }),
      P({ t: -55, h: -40, ...all(-5, -5, 10, 110) })] },
    curl: { prop: 'bag', anchor: 'f1', at: [100, 130], dur: 1100, hold: 250, keys: [
      P({ a1: 88, f1: 90, a2: 88, f2: 90 }),
      P({ a1: 84, f1: -72, a2: 84, f2: -72 })] },
    dips: { pin: true, prop: 'chairH', anchor: 'h1', at: [96, 92], dur: 900, hold: 250, keys: [
      P({ t: -90, h: -90, a1: 100, f1: 80, a2: 100, f2: 80, l1: 45, s1: 90, l2: 45, s2: 90 }),
      P({ t: -85, h: -80, a1: 170, f1: 80, a2: 170, f2: 80, l1: 15, s1: 70, l2: 15, s2: 70 })] },
    catcow: { mat: true, anchor: 'hip', at: [92, 105], dur: 1500, hold: 500, keys: [
      P({ t: -20, h: -48, ...all(92, 92, 90, 180) }),
      P({ t: -26, h: 22, ...all(92, 92, 90, 180) })] },
    chestopen: { anchor: 'f1', at: [100, 130], dur: 1500, hold: 900, keys: [
      P({ t: -88, h: -88 }),
      P({ t: -95, h: -100, ...all(158, 165, 90, 90) })] },
    wallangel: { anchor: 'f1', at: [104, 130], wallL: 95, dur: 1600, hold: 400, keys: [
      P({ a1: 96, f1: 104, a2: 96, f2: 104 }),
      P({ a1: -98, f1: -84, a2: -98, f2: -84 })] },
    childpose: { mat: true, anchor: 'hip', at: [86, 126], dur: 2200, hold: 900, keys: [
      P({ t: -12, h: 8, ...all(10, 12, 10, 180) }),
      P({ t: -4, h: 20, ...all(4, 6, 10, 180) })] },
    yraise: { mat: true, anchor: 'hip', at: [82, 124], dur: 900, hold: 550, keys: [
      P({ t: 0, h: 0, ...all(0, 0, 180, 180) }),
      P({ t: -4, h: -14, ...all(-26, -30, 180, 180) })] },
    bagrow: { prop: 'bag', anchor: 'f1', at: [98, 130], dur: 1100, hold: 300, keys: [
      P({ t: -22, h: -35, a1: 92, f1: 92, a2: 92, f2: 92, l1: 80, s1: 95, l2: 80, s2: 95 }),
      P({ t: -22, h: -35, a1: 205, f1: 95, a2: 205, f2: 95, l1: 80, s1: 95, l2: 80, s2: 95 })] },
    hipflex: { mat: true, anchor: 'hip', at: [88, 106], dur: 1600, hold: 1000, keys: [
      P({ t: -90, h: -90, a1: 90, f1: 90, a2: 90, f2: 90, l1: 0, s1: 90, l2: 90, s2: 180 }),
      P({ at: [98, 106], t: -92, h: -94, a1: -100, f1: -96, a2: -100, f2: -96, l1: 0, s1: 90, l2: 90, s2: 180 })] },
    pelvtilt: { mat: true, anchor: 'f1', at: [150, 128], dur: 1200, hold: 700, keys: [
      P({ t: 180, h: 180, ...all(4, 0, -40, 62) }),
      P({ t: 174, h: 176, ...all(4, 0, -42, 60) })] },
    fold: { anchor: 'f1', at: [95, 130], dur: 1600, hold: 1200, keys: [
      P({ a1: -92, f1: -90, a2: -92, f2: -90 }),
      P({ t: 30, h: 75, ...all(120, 140, 80, 80) })] },
    breath: { anchor: 'f1', at: [100, 130], dur: 2000, hold: 800, keys: [
      P({}),
      P({ a1: -90, f1: -90, a2: -90, f2: -90 })] }
  };

  // v5.4 ara pozlar: 3-4 duraklı hareketler (orta poz = iki ucun ortalaması, ezici farklar elle)
  const avgPose = (a, b, over) => { const o = {}; new Set([...Object.keys(a), ...Object.keys(b)]).forEach(k => { if (typeof a[k] === 'number' && typeof b[k] === 'number') o[k] = (a[k] + b[k]) / 2; else o[k] = b[k] ?? a[k]; }); return Object.assign(o, over || {}); };
  const withMid = (n, over, durF) => { const A = ANIMS[n]; if (!A || A.keys.length !== 2) return; const m = avgPose(A.keys[0], A.keys[1], over); A.keys = [A.keys[0], m, A.keys[1], m]; A.dur = Math.round(A.dur * (durF || 0.62)); };
  // kedi-deve: sırt yuvarlak (kedi) / çukur (deve), arada nötr
  ANIMS.catcow.keys = [P({ t: -16, h: -58, ...all(92, 92, 90, 180) }), P({ t: -22, h: -8, ...all(92, 92, 90, 180) }), P({ t: -30, h: 48, ...all(92, 92, 90, 180) }), P({ t: -22, h: -8, ...all(92, 92, 90, 180) })];
  ANIMS.catcow.dur = 1000;
  // öne eğilme: dizler dik, gövde öne
  ANIMS.fold.keys = [ANIMS.fold.keys[0], P({ t: 62, h: 85, ...all(96, 92, 98, 92) })];
  withMid('fold');
  withMid('climber', { l1: 100, s1: 158, l2: 100, s2: 158 }, 0.9);
  ['squat', 'squathold', 'chairsit', 'pushup', 'pushupk', 'pushdec', 'bridge', 'bridge1', 'pelvtilt', 'dips', 'curl', 'wallpush', 'pike', 'bagrow', 'jacks'].forEach(n => withMid(n));
  withMid('wallangel', { a1: -30, f1: -96, a2: -30, f2: -96 });

  // v5.5 Beata: ayakta hafif / Kundalini esinli hareketler
  ANIMS.armcirc = { anchor: 'f1', at: [100, 130], dur: 700, hold: 0, keys: [
    P({ ...all(-90, -90, 90, 90) }), P({ ...all(0, 0, 90, 90) }), P({ ...all(90, 90, 90, 90) }), P({ ...all(180, 180, 90, 90) })] };
  ANIMS.sidebend = { front: true, anchor: 'hip', at: [100, 80], dur: 1100, hold: 500, keys: [
    P({ t: -72, h: -72, ...all(-72, -72, 93, 93) }), P({ t: -90, h: -90, ...all(-90, -90, 93, 93) }),
    P({ t: -108, h: -108, ...all(-108, -108, 87, 87) }), P({ t: -90, h: -90, ...all(-90, -90, 93, 93) })] };
  ANIMS.sqlight = { anchor: 'f1', at: [108, 130], dur: 1100, hold: 400, keys: [
    P({ a1: 80, f1: 80, a2: 80, f2: 80 }),
    P({ t: -72, h: -64, ...all(15, 15, 40, 112) })] };
  ANIMS.hipsway = { front: true, pin: true, anchor: 'hip', at: [100, 80], dur: 1100, hold: 250, keys: [
    P({ at: [100, 80], t: -90, a1: 120, f1: 55, a2: 60, f2: 125, l1: 93, s1: 93, l2: 87, s2: 87 }),
    P({ at: [112, 80], t: -97, a1: 120, f1: 55, a2: 60, f2: 125, l1: 93, s1: 93, l2: 87, s2: 87 }),
    P({ at: [100, 80], t: -90, a1: 120, f1: 55, a2: 60, f2: 125, l1: 93, s1: 93, l2: 87, s2: 87 }),
    P({ at: [88, 80], t: -83, a1: 120, f1: 55, a2: 60, f2: 125, l1: 93, s1: 93, l2: 87, s2: 87 })] };
  ANIMS.tree = { front: true, anchor: 'hip', at: [100, 80], dur: 1300, hold: 900, keys: [
    P({ a1: 120, f1: 70, a2: 60, f2: 110, l1: 85, s1: 85, l2: 87, s2: 87 }),
    P({ a1: 60, f1: -60, a2: 120, f2: -120, l1: 82, s1: 82, l2: 30, s2: 178 }),
    P({ a1: -62, f1: -82, a2: -118, f2: -98, l1: 82, s1: 82, l2: 30, s2: 178 }),
    P({ a1: 60, f1: -60, a2: 120, f2: -120, l1: 82, s1: 82, l2: 30, s2: 178 })] };
  ANIMS.sway = { front: true, anchor: 'hip', at: [100, 80], dur: 900, hold: 150, keys: [
    P({ t: -88, h: -88, a1: 28, f1: 12, a2: 28, f2: 12, l1: 93, s1: 93, l2: 87, s2: 87 }),
    P({ t: -90, h: -90, a1: 90, f1: 90, a2: 90, f2: 90, l1: 93, s1: 93, l2: 87, s2: 87 }),
    P({ t: -92, h: -92, a1: 152, f1: 168, a2: 152, f2: 168, l1: 93, s1: 93, l2: 87, s2: 87 }),
    P({ t: -90, h: -90, a1: 90, f1: 90, a2: 90, f2: 90, l1: 93, s1: 93, l2: 87, s2: 87 })] };
  ANIMS.standcc = { anchor: 'f1', at: [100, 130], dur: 1100, hold: 500, keys: [
    P({ t: -34, h: -62, a1: 113, f1: 113, a2: 113, f2: 113, l1: 40, s1: 110, l2: 40, s2: 110 }),
    P({ t: -30, h: -20, a1: 113, f1: 113, a2: 113, f2: 113, l1: 40, s1: 110, l2: 40, s2: 110 }),
    P({ t: -26, h: 18, a1: 113, f1: 113, a2: 113, f2: 113, l1: 40, s1: 110, l2: 40, s2: 110 }),
    P({ t: -30, h: -20, a1: 113, f1: 113, a2: 113, f2: 113, l1: 40, s1: 110, l2: 40, s2: 110 })] };
  ANIMS.stork = { anchor: 'hip', at: [100, 80], dur: 1000, hold: 1100, keys: [
    P({ a1: 60, f1: -60, a2: 60, f2: -60 }),
    P({ a1: 60, f1: -60, a2: 60, f2: -60, l2: 10, s2: 100 }),
    P({ a1: 60, f1: -60, a2: 60, f2: -60 }),
    P({ a1: 60, f1: -60, a2: 60, f2: -60, l1: 10, s1: 100 })] };
  ANIMS.armopen = { front: true, anchor: 'hip', at: [100, 80], dur: 1500, hold: 600, keys: [
    P({ a1: 100, f1: 100, a2: 80, f2: 80, l1: 93, s1: 93, l2: 87, s2: 87 }),
    P({ a1: 180, f1: 180, a2: 0, f2: 0, l1: 93, s1: 93, l2: 87, s2: 87 }),
    P({ a1: 250, f1: 262, a2: -70, f2: -82, l1: 93, s1: 93, l2: 87, s2: 87 }),
    P({ a1: 180, f1: 180, a2: 0, f2: 0, l1: 93, s1: 93, l2: 87, s2: 87 })] };
  ANIMS.legside = { front: true, anchor: 'hip', at: [100, 80], dur: 900, hold: 500, keys: [
    P({ a1: 120, f1: 55, a2: 60, f2: 125, l1: 93, s1: 93, l2: 87, s2: 87 }),
    P({ a1: 120, f1: 55, a2: 60, f2: 125, l1: 93, s1: 93, l2: 58, s2: 58 }),
    P({ a1: 120, f1: 55, a2: 60, f2: 125, l1: 93, s1: 93, l2: 87, s2: 87 }),
    P({ a1: 120, f1: 55, a2: 60, f2: 125, l1: 122, s1: 122, l2: 87, s2: 87 })] };

  withMid('sqlight');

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

  // world-space joints of a pose
  function world(A, ms) { const { J, T } = placed(A, ms, 1); const W = {}; Object.keys(J).forEach(k => W[k] = T(J[k])); return W; }

  const PINS = {};
  function pins(name) { return PINS[name] || (PINS[name] = world(ANIMS[name], 0)); }
  const MUS = { chest: ['chest'], shoulders: ['sh1', 'sh2'], arms: ['ua1', 'ua2'], back: ['back'], core: ['abs'], glutes: ['glute'], legs: ['th1', 'th2'], calves: ['cf1', 'cf2'], hips: ['hf1', 'hf2'] };

  // static props (chair, bench, mat) computed once per animation
  const PROPS = {};
  function props(name) {
    if (PROPS[name]) return PROPS[name];
    const A = ANIMS[name], cyc = (A.dur + A.hold) * A.keys.length, r = { items: [] };
    const W0 = world(A, 0);
    if (A.prop === 'chair') {
      let hy = -1e9, hx = 0;
      for (let i = 0; i < 48; i++) { const W = world(A, cyc * i / 48); if (W.hip[1] > hy) { hy = W.hip[1]; hx = W.hip[0]; } }
      r.items.push({ t: 'chair', x: hx - 22, y: hy + 7, w: 30 });
    }
    if (A.prop === 'chairH') r.items.push({ t: 'chair', x: W0.h1[0] - 30, y: W0.h1[1] + 3, w: 32, flip: true });
    if (A.prop === 'bench') { const f = W0.f1; r.items.push({ t: 'bench', x: f[0] - 14, y: f[1] + 4, w: 30 }); }
    return (PROPS[name] = r);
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
        const r = k === 'head' ? 12 : 8, w = T(q);
        x0 = Math.min(x0, w[0] - r); x1 = Math.max(x1, w[0] + r); y0 = Math.min(y0, w[1] - r); y1 = Math.max(y1, w[1] + r);
        if (A.prop === 'bag' && (k === 'h1')) y1 = Math.max(y1, w[1] + 22);
      });
    }
    props(name).items.forEach(p => { x0 = Math.min(x0, p.x - 4); x1 = Math.max(x1, p.x + p.w + 4); y0 = Math.min(y0, p.y - (p.t === 'chair' ? 34 : 4)); });
    if (A.wall) { x1 = Math.max(x1, A.wall + 6); y0 = Math.min(y0, 40); }
    if (A.wallL) { x0 = Math.min(x0, A.wallL - 6); y0 = Math.min(y0, 40); }
    let w = x1 - x0 + 12, h = y1 - y0 + 10;
    const R = 200 / 140;
    if (w / h < R) w = h * R; else h = w / R;
    w = Math.max(w, 120); h = Math.max(h, 120 / R);
    const cx = (x0 + x1) / 2, by = Math.max(y1, 134) + 5;
    return (BOX[name] = { x: cx - w / 2, y: by - h, w, h });
  }

  const f1x = n => n.toFixed(1);
  const setL = (el, a, b) => { el.setAttribute('x1', f1x(a[0])); el.setAttribute('y1', f1x(a[1])); el.setAttribute('x2', f1x(b[0])); el.setAttribute('y2', f1x(b[1])); };
  const pol = (c, r, a) => ad(c, v(a, r));

  function draw(f, ms) {
    const A = ANIMS[f.anim];
    const { p: p0, at } = poseAt(A, ms, f.sp), p = Object.assign({}, p0);
    const J = joints(p, A.front), off = sb(at, J[A.anchor]), T = q => ad(q, off);
    const W = {}; Object.keys(J).forEach(k => W[k] = T(J[k]));
    if (A.pin) {
      const PN = pins(f.anim);
      [1, 2].forEach(n => {
        const hp = W['p' + n], ft = PN['f' + n], d = sb(ft, hp), L = Math.min(Math.hypot(d[0], d[1]), SEG.TH + SEG.SH - 0.1);
        const base = Math.atan2(d[1], d[0]) / D2R, al = Math.acos(L / (SEG.TH + SEG.SH)) / D2R;
        W['k' + n] = ad(hp, v(base - al, SEG.TH)); W['f' + n] = ft;
        const kf = sb(ft, W['k' + n]); p['s' + n] = Math.atan2(kf[1], kf[0]) / D2R;
      });
    }
    const g = f.g;
    // limbs
    const foot = (sh, k, fa) => A.front ? ad(fa, [0, 0.1]) : ad(fa, v(Math.abs(Math.sin(sh * D2R)) < 0.45 ? sh : sh - 90, 7));
    [[2, 'b'], [1, 'f']].forEach(([n]) => {
      setL(g['th' + n], W['p' + n], W['k' + n]); setL(g['sh' + n], W['k' + n], W['f' + n]);
      setL(g['ft' + n], W['f' + n], foot(p['s' + n], W['k' + n], W['f' + n]));
      setL(g['ua' + n], W['s' + n], W['e' + n]); setL(g['fa' + n], W['e' + n], W['h' + n]);
      g['hn' + n].setAttribute('cx', f1x(W['h' + n][0])); g['hn' + n].setAttribute('cy', f1x(W['h' + n][1]));
    });
    setL(g.tr, W.hip, W.neck);
    const hc = W.head; setL(g.nk, W.neck, hc);
    g.hd.setAttribute('cx', f1x(hc[0])); g.hd.setAttribute('cy', f1x(hc[1]));
    const hd = p.h ?? p.t;
    const a1 = A.front ? hd - 85 : hd - 115, a2 = A.front ? hd + 85 : hd + 20, h1 = pol(hc, 8.2, a1), h2 = pol(hc, 8.2, a2);
    g.hr.setAttribute('d', `M${f1x(h1[0])},${f1x(h1[1])} A8.2,8.2 0 0 1 ${f1x(h2[0])},${f1x(h2[1])}`);
    if (!A.front) { const e = pol(hc, 5, hd + 55); g.ey.setAttribute('cx', f1x(e[0])); g.ey.setAttribute('cy', f1x(e[1])); }
    g.sd.setAttribute('cx', f1x(W.hip[0]));
    if (f.mus) {
      const mid = [(W.hip[0] + W.neck[0]) / 2, (W.hip[1] + W.neck[1]) / 2], lp = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
      const SEGS = { chest: [mid, W.neck], abs: [W.hip, mid], back: [W.hip, W.neck], glute: [W.hip, lp(W.hip, lp(W.k1, W.k2, 0.5), 0.3)],
        ua1: [W.s1, W.e1], ua2: [W.s2, W.e2], sh1: [W.s1, lp(W.s1, W.e1, 0.4)], sh2: [W.s2, lp(W.s2, W.e2, 0.4)], th1: [W.p1, W.k1], th2: [W.p2, W.k2], cf1: [W.k1, W.f1], cf2: [W.k2, W.f2], hf1: [W.p1, lp(W.p1, W.k1, 0.45)], hf2: [W.p2, lp(W.p2, W.k2, 0.45)] };
      f.mus.forEach(([k, el]) => setL(el, SEGS[k][0], SEGS[k][1]));
    }
    if (g.bag) { const m = [(W.h1[0] + W.h2[0]) / 2, (W.h1[1] + W.h2[1]) / 2]; g.bag.setAttribute('transform', `translate(${f1x(m[0])},${f1x(m[1])})`); }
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

  function propSvg(p) {
    if (p.t === 'bench') return `<rect class="pbench" x="${f1x(p.x)}" y="${f1x(p.y)}" width="${p.w}" height="${f1x(133 - p.y)}" rx="3"/>`;
    // chair: seat at y, legs to floor, backrest on the far side
    const x = p.x, y = p.y, w = p.w, bx = p.flip ? x : x + 3;
    return `<g class="pchair"><line x1="${f1x(x)}" y1="${f1x(y)}" x2="${f1x(x + w)}" y2="${f1x(y)}" class="seat"/>` +
      `<line x1="${f1x(x + 3)}" y1="${f1x(y)}" x2="${f1x(x + 3)}" y2="133"/><line x1="${f1x(x + w - 3)}" y1="${f1x(y)}" x2="${f1x(x + w - 3)}" y2="133"/>` +
      `<line x1="${f1x(bx)}" y1="${f1x(y)}" x2="${f1x(bx - (p.flip ? 0 : 2))}" y2="${f1x(y - 30)}"/></g>`;
  }

  function mount(el, anim, sp = 1, clock = null, mus = null) {
    FIGS.forEach(x => { if (x.el === el) FIGS.delete(x); });
    const A = ANIMS[anim];
    if (!A) return;
    const B = box(anim), P = props(anim);
    const L = c => `<line class="${c}"/>`;
    el.innerHTML = `<svg viewBox="${f1x(B.x)} ${f1x(B.y)} ${f1x(B.w)} ${f1x(B.h)}" aria-hidden="true">` +
      (A.mat ? `<rect class="mat" x="${f1x(B.x + 8)}" y="131" width="${f1x(B.w - 16)}" height="4" rx="2"/>` : '') +
      `<line class="gr" x1="${f1x(B.x + 6)}" y1="134" x2="${f1x(B.x + B.w - 6)}" y2="134"/><ellipse class="sd" cy="134" rx="24" ry="2.6"/>` +
      (A.wall ? `<line class="wall" x1="${A.wall + 2}" y1="${f1x(B.y + 6)}" x2="${A.wall + 2}" y2="134"/>` : '') +
      (A.wallL ? `<line class="wall" x1="${A.wallL}" y1="${f1x(B.y + 6)}" x2="${A.wallL}" y2="134"/>` : '') +
      P.items.map(propSvg).join('') +
      L('pa b th2') + L('pa b sh2') + L('shoe b ft2') + L('sk b ua2') + L('sk b fa2') + `<circle class="hand b hn2" r="3.6"/>` +
      L('torso tr') + L('sk nk') + `<circle class="hd" r="9.6"/><path class="hair hr"/>` + (A.front ? '' : `<circle class="eye ey" r="1.3"/>`) +
      L('pa th1') + L('pa sh1') + L('shoe ft1') + L('sk ua1') + L('sk fa1') + `<circle class="hand hn1" r="3.6"/>` +
      (mus && mus.length ? [...new Set(mus.flatMap(m => MUS[m] || []))].map(k => `<line class="mg mg-${k}"/>`).join('') : '') +
      (A.prop === 'bag' ? `<g class="bag"><path class="strap" d="M-5,0 Q0,-5 5,0"/><rect x="-9" y="1" width="18" height="16" rx="4"/><line x1="-5" y1="8" x2="5" y2="8"/></g>` : '') +
      `</svg>`;
    const s = el.firstChild, q = c => s.querySelector('.' + c);
    const g = {};
    ['th1', 'sh1', 'ft1', 'ua1', 'fa1', 'hn1', 'th2', 'sh2', 'ft2', 'ua2', 'fa2', 'hn2', 'tr', 'nk', 'hd', 'hr', 'ey', 'sd', 'bag'].forEach(k => g[k] = q(k));
    const f = { el, anim, sp, clock, t0: performance.now() - Math.random() * 300, g };
    if (mus && mus.length) f.mus = [...new Set(mus.flatMap(m => MUS[m] || []))].map(k => [k, s.querySelector('.mg-' + k)]);
    draw(f, clock ? clock() : 0);
    FIGS.add(f);
    if (!running) { running = true; requestAnimationFrame(loop); }
    return f;
  }

  window.BSFig = { unmount: el => FIGS.forEach(x => { if (x.el === el) FIGS.delete(x); }), mount, ANIMS, drawAt: (el, anim, ms) => { const f = mount(el, anim, 1, () => ms); return f; } };
})();
