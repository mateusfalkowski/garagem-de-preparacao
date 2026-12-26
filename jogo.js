{
  const $ = (i) => document.getElementById(i),
    cl = (x, a, b) => Math.min(b, Math.max(a, x)),
    ss = (a, b, x) => {
      x = cl((x - a) / (b - a), 0, 1);
      return x * x * (3 - 2 * x);
    };
  // cv,rpm | kgfm,rpm | corte | peso | tração | marchas | dif | pressão original | limite estimado dos internos
  const C = [
    [
      "Gol GTI 16V",
      "2.0 16V, 4 cil.",
      4,
      82.5,
      92.8,
      141,
      6250,
      17.8,
      4500,
      7000,
      1119,
      "F",
      [3.5, 2.12, 1.43, 1.03, 0.84],
      3.889,
      0,
      240,
      "Gol",
      230,
      38000,
      "gol",
    ],
    [
      "Opala SS",
      "250-S, 6 cil. 4.1",
      6,
      98.4,
      89.7,
      171,
      4800,
      32.5,
      2600,
      5200,
      1172,
      "R",
      [3.07, 2.02, 1.39, 1],
      3.08,
      0,
      300,
      "Opala",
      0,
      110000,
      "opala",
    ],
    [
      "Maverick GT",
      "302 V8, 5.0",
      8,
      101.6,
      76.2,
      197,
      4600,
      39.5,
      2400,
      5400,
      1400,
      "R",
      [2.78, 1.93, 1.36, 1],
      3.07,
      0,
      420,
      "Maverick",
      0,
      292666,
      "",
    ],
    [
      "Uno Turbo i.e.",
      "1.4 turbo, 4 cil.",
      4,
      80.5,
      67.4,
      118,
      5750,
      17.5,
      3500,
      6300,
      1020,
      "F",
      [3.909, 2.267, 1.44, 1.029, 0.875],
      3.352,
      0.8,
      185,
      "Uno Turbo",
      220,
      60000,
      "",
    ],
    [
      "Marea Turbo",
      "2.0 20V turbo, 5 cil.",
      5,
      82,
      75.6,
      182,
      6000,
      27,
      2750,
      6800,
      1310,
      "F",
      [3.8, 2.24, 1.36, 0.97, 0.77],
      3.35,
      0.7,
      310,
      "Marea Turbo",
      327,
      45000,
      "",
    ],
    [
      "Golf GTI Mk4",
      "1.8T 20V, 4 cil.",
      4,
      81,
      86.4,
      180,
      5500,
      24,
      1950,
      6300,
      1320,
      "F",
      [3.3, 1.94, 1.36, 1.03, 0.82],
      3.94,
      0.7,
      290,
      "Golf 1.8T",
      0,
      65000,
      "",
    ],
    [
      "Civic Si",
      "K20, 4 cil. 2.0",
      4,
      86,
      86,
      192,
      7800,
      19.2,
      6100,
      8400,
      1322,
      "F",
      [3.267, 2.13, 1.517, 1.147, 0.921, 0.659],
      4.764,
      0,
      330,
      "Civic Si",
      0,
      80082,
      "",
    ],
    [
      "Supra Mk4",
      "2JZ-GTE, 6 cil. 3.0 biturbo",
      6,
      86,
      86,
      324,
      5600,
      43.6,
      4000,
      6800,
      1510,
      "R",
      [3.827, 2.36, 1.685, 1.312, 1, 0.793],
      3.13,
      0.7,
      600,
      "Supra Mk4",
      0,
      650000,
      "",
    ],
    [
      "Skyline GT-R R34",
      "RB26DETT, 6 cil. 2.6 biturbo",
      6,
      86,
      73.7,
      280,
      6800,
      40,
      4400,
      8000,
      1560,
      "A",
      [3.827, 2.36, 1.685, 1.312, 1, 0.793],
      3.545,
      0.8,
      520,
      "Skyline R34",
      444,
      900000,
      "skyline",
    ],
  ].map((a) => ({
    n: a[0],
    m: a[1],
    cyl: a[2],
    bore: a[3],
    str: a[4],
    cv: a[5],
    rp: a[6],
    kg: a[7],
    rt: a[8],
    cut: a[9],
    w: a[10],
    tr: a[11],
    g: a[12],
    fd: a[13],
    b0: a[14],
    lim: a[15],
    k: a[16],
    in0: a[17],
    pr: a[18],
    md: a[19],
  }));
  const FIRE = {
    4: [0, 540, 180, 360],
    5: [0, 144, 576, 288, 432],
    6: [0, 480, 240, 600, 120, 360],
    8: [0, 270, 450, 180, 90, 360, 540, 630],
  };
  C.forEach((c, i) => (c.i = i));
  const RP = [1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000],
    MP = [-0.6, -0.2, 0, 0.5, 1, 1.5, 2, 2.5];
  const FU = [
    { n: "Gasolina comum", st: 13.2, d: 0.745, o: 0 },
    { n: "Gasolina premium", st: 13.2, d: 0.745, o: 3.5 },
    { n: "Etanol", st: 8.7, d: 0.81, o: 10 },
  ];
  const cut = (c, s) => c.cut + Math.round(s.cam * 7) * 50;
  function base(c, r) {
    const tp = (716.2 * c.cv) / c.rp,
      end = ((tp * c.rp) / c.cut) * 0.93;
    if (r < c.rt) return c.kg * (0.62 + 0.38 * Math.sin((cl((r - 600) / (c.rt - 600), 0, 1) * Math.PI) / 2));
    if (r < c.rp) return c.kg + (tp - c.kg) * ((r - c.rt) / (c.rp - c.rt)) ** 1.3;
    return Math.max(tp * 0.4, tp + ((end - tp) * (r - c.rp)) / (c.cut - c.rp || 1));
  }
  const ve = (c, s, r) =>
    (base(c, r) / (1 + 0.88 * c.b0 * ss(1000, c.rt, r))) *
    (1 + s.ex * 0.045 * ss(1500, c.rp, r)) *
    (1 + s.cam * ((s.tb && s.b > 0 ? -0.035 : -0.07) + (s.tb && s.b > 0 ? 0.155 : 0.17) * ss(c.rt * 0.8, c.rp, r)));
  const load = (m) => (m >= 0 ? 1 + 0.88 * m : Math.max(0.06, 1 + m * 1.05));
  const I = window.PECAS,
    IT = Object.fromEntries(I.map((x) => [x.i, x])),
    tbo = (s) => s.p && IT[s.p.turbina];
  // giro em que a turbina enche, a partir do quanto o motor consegue soprar nela
  function spool(c, s) {
    const k = [c.i, s.p.turbina, s.b, s.cam, s.tb, s.ex].join();
    if (s._k === k) return s._q;
    const t = IT[s.p.turbina],
      lo = t.mx * 0.1,
      hi = t.mx * 0.34;
    let a = 9500,
      b = 9500;
    for (let r = 1000; r <= 9500; r += 50) {
      const P = (ve(c, s, r) * (1 + 0.88 * s.b) * r) / 716.2;
      if (P >= lo && a === 9500) a = r;
      if (P >= hi) {
        b = r;
        break;
      }
    }
    if (t.rl) {
      a *= 0.86;
      b *= 0.86;
    }
    s._k = k;
    return (s._q = [a, Math.max(a + 500, b)]);
  }
  function wot(c, s, r) {
    if (!s.b) return 0;
    if (tbo(s)) {
      const q = spool(c, s);
      return s.b * ss(q[0], q[1], r);
    }
    const d = Math.max(0, s.b - c.b0),
      rs = c.b0 ? c.rt : Math.min(c.rt, 3800);
    return s.b * ss(1000 + d * 900, rs + d * 1000, r);
  }
  const icE = (c, s, P) => {
      const i = s.p && IT[s.p.intercooler];
      return i ? i.ef * (P > i.mx ? 0.5 : 1) : c.b0 ? 0.35 : 0;
    },
    tmax = (c, s) => (tbo(s) ? tbo(s).mx : c.b0 ? c.cv * 1.45 : 1e9);
  function air(c, s, r, m) {
    let A = ve(c, s, r) * load(m);
    if (m > 0.05) {
      let P = (A * r) / 716.2;
      A *= 1 + 0.05 * icE(c, s, P) * m;
      P = (A * r) / 716.2;
      const L = tmax(c, s),
        x = P / L;
      if (x > 0.82) A *= (0.82 + 0.2 * (1 - Math.exp(-(x - 0.82) / 0.2))) / x;
    }
    return A;
  }
  const mbt = (r, m) => 10 + 22 * ss(800, 4500, r) + Math.max(0, r - 4500) / 1000 - (m > 0 ? 7 * m : 12 * m);
  const NEUT = { cam: 0, ex: 0 };
  const msOf = (c, s, A, l) => (A * 9.81 * 12) / c.cyl / (FU[s.fu].st * l) / ((s.inj * FU[s.fu].d) / 60);
  const lt = (e, m) => (m > 0 ? e.la + (e.lb - e.la) * Math.min(1, m * 2) : e.la + (1 - e.la) * cl((-m - 0.2) / 0.4, 0, 1));
  const mkF = (c, s, z) =>
    MP.map((m) =>
      RP.map((r) => +cl(msOf(c, s, z === s ? air(c, s, r, m) : ve(c, z, r) * load(m), lt(s.e, m)), 0.3, 60).toFixed(2)),
    );
  const mkI = () => MP.map((m) => RP.map((r) => Math.round((mbt(r, m) - 1.5) * 2) / 2));
  function mkE(c, s, z) {
    s.e = {
      la: 0.9,
      lb: 0.82,
      cl: 0,
      cut: cut(c, s),
      sh: cut(c, s) - 130,
      two: 3500,
      tb: 0,
      bg: [100, 100, 100, 100, 100, 100],
      st: 280,
      tc: 0,
      pl: 0.98,
      pe: 1010,
      kr: 3,
      F: 0,
      I: mkI(),
    };
    s.e.F = mkF(c, s, z || NEUT);
    return s;
  }
  const injOf = (c) => c.in0 || Math.ceil((msOf(c, { fu: 0, inj: 1 }, c.kg * 0.97, 0.85) * c.rp) / 120000 / 0.72 / 20) * 20;
  const lph = (c, ms, s, r) => (((ms * ((s.inj * FU[s.fu].d) / 60) * c.cyl * r) / 2) * 60) / 1e6 / FU[s.fu].d;
  // junta as peças instaladas nos números que a física usa
  function der(c, s) {
    const g = (k) => IT[s.p[k]] || {};
    s.cam = g("comando").cam || 0;
    s.tb = g("comando").tb || 0;
    {
      const n = IT[s.p.nitro];
      s.n = n || 0;
      s.nb = s.nb || {};
      s.ecu = !!g("injecao").nv;
      if (n) {
        s.nk = s.nb[n.i] === undefined ? n.gk : s.nb[n.i];
        s.nv = Math.min(s.nv || 50, n.nx);
      } else s.nk = 0;
    }
    {
      const b = g("cambio"),
        k = c.g.slice();
      for (const i in b.gv || {}) k[i - 1] = b.gv[i];
      s.g = b.gv ? k : 0;
      s.gs = b.gs || 1;
      s.cx = c.kg * 2.3 * (b.cx || 1);
      s.df = g("blocante").df || 1;
    }
    s.ex = g("escape").ex || 0;
    s.fmx = g("internos").fm ? c.lim * g("internos").fm : 0;
    s.forj = s.fmx ? 1 : 0;
    s.mu = g("pneus").mu || 1.05;
    s.tw = g("suspensao").tw || 1;
    s.clt = g("embreagem").tk || c.kg * (g("embreagem").tq ? g("embreagem").tq * 1.6 : 1.55);
    s.inj = g("bicos").cc || injOf(c);
    s.al = 0;
    for (const k in s.p) if (IT[s.p[k]]) s.al -= IT[s.p[k]].kg || 0;
    s.pump =
      g("bomba").lh ||
      Math.max(95, lph(c, msOf(c, { fu: 0, inj: injOf(c) }, c.kg * 0.97, 0.82), { inj: injOf(c), fu: 0 }, c.rp) * 1.5);
    if (!g("diferencial").rg) s.fd = c.fd;
    if (!tbo(s) && !c.b0) s.b = 0;
    s.b = Math.min(s.b, bmax(c, s));
    return s;
  }
  const bmax = (c, s) => (tbo(s) ? (tbo(s).mx < 200 ? 1.2 : tbo(s).mx < 400 ? 1.8 : 2.5) : c.b0 ? +(c.b0 + 0.3).toFixed(1) : 0);
  const stock = (c) =>
    mkE(
      c,
      der(c, {
        b: c.b0,
        fd: c.fd,
        fu: 0,
        p: {},
        col: ["#c4161c", "#e08a1e", "#2b4fa8", "#c4161c", "#8d9198", "#1d1f24", "#b3161b", "#e9e4da", "#2b4fd6"][c.i],
        alt: 0,
      }),
    );
  // acerto pronto: mistura no alvo e ponto com folga de detonação
  function tune(c, s) {
    const o = s.e;
    mkE(c, s, s);
    if (o) for (const k of ["two", "tb", "bg", "st", "tc", "cl"]) s.e[k] = o[k];
    s.e.I = MP.map((m) => RP.map((r) => Math.floor(2 * Math.min(mbt(r, m) - 1, klim(c, s, r, m, lt(s.e, m)) - 1)) / 2));
    return s;
  }
  const klim = (c, s, r, m, l) =>
    mbt(r, m) +
    6 +
    FU[s.fu].o -
    (5.5 - 3 * icE(c, s, (ve(c, s, r) * load(m) * r) / 716.2)) * Math.max(0, m) -
    Math.max(0, l - 0.86) * 35;
  const STK = C.map(stock);
  function look(T, r, m) {
    let i = 0,
      j = 0;
    while (i < 7 && RP[i + 1] < r) i++;
    while (j < 6 && MP[j + 1] < m) j++;
    const x = cl((r - RP[i]) / 1000, 0, 1),
      y = cl((m - MP[j]) / (MP[j + 1] - MP[j]), 0, 1);
    return (T[j][i] * (1 - x) + T[j][i + 1] * x) * (1 - y) + (T[j + 1][i] * (1 - x) + T[j + 1][i + 1] * x) * y;
  }
  function ev(c, s, r, m, kr = 0) {
    const e = s.e,
      A = air(c, s, r, m),
      cyc = 120000 / r,
      tg = lt(e, m);
    let ms = look(e.F, r, s.ecu || c.b0 ? m : Math.min(m, 0.3)),
      co = 0;
    const l0 = msOf(c, s, A, 1) / Math.min(ms, cyc);
    if (e.cl) {
      co = cl(l0 / tg - 1, -e.cl / 100, e.cl / 100);
      ms *= 1 + co;
    }
    const pl = lph(c, ms, s, r) / (s.pump * (1 - 0.08 * Math.max(0, m)));
    if (pl > 1 && !s.free) ms /= pl;
    const mz = s.free ? ms : Math.min(ms, cyc);
    const lam = msOf(c, s, A, 1) / mz,
      ign = look(e.I, r, m) - kr,
      opt = mbt(r, m),
      kl = klim(c, s, r, m, lam),
      kn = Math.max(0, ign - kl);
    let f = 1 - 6 * (lam - 0.87) ** 2;
    if (lam > 1.2) f -= (lam - 1.2) * 3;
    if (lam < 0.65) f -= (0.65 - lam) * 3;
    f = cl(f, 0.08, 1);
    const fi = cl(1 - 0.0018 * (ign - opt) ** 2, 0.15, 1);
    return {
      T: ((A * f * fi) / 0.982) * (kn > 2 ? 0.96 : 1),
      lam,
      ign,
      kn,
      tg,
      co,
      duty: (ms / cyc) * 100,
      pmp: pl * 100,
      egt: 830 + Math.min(0.25, lam - 0.85) * 480 + Math.max(0, opt - ign) * 8 + Math.max(0, m) * 28,
    };
  }
  function wo(c, s, r) {
    const m = wot(c, s, r),
      a = ev(c, s, r, m);
    return a.kn && s.e.kr ? ev(c, s, r, m, Math.min(a.kn, s.e.kr)) : a;
  }
  const torque = (c, s, r) => wo(c, s, r).T;
  let sel = 0,
    bests = {},
    auto = false,
    logs = [],
    free = false;
  const nova = () => ({ m: 3000, ch: 0, won: [], own: { 0: 1 }, inv: {}, brk: {}, sel: 0, cfg: C.map(stock) });
  let car = nova(),
    liv = { sel: 7, cfg: C.map(stock) },
    cfg = car.cfg;
  try {
    const d = JSON.parse(localStorage.getItem("garagem2"));
    if (d && d.car) {
      car = d.car;
      liv = d.liv;
      bests = d.bests;
      auto = !!d.au2;
      free = d.free;
    } else {
      const o = JSON.parse(localStorage.getItem("garagem1"));
      if (o && o.cfg)
        o.cfg.forEach((a, i) => {
          const c = C[i],
            s = liv.cfg[i],
            by = (k, f) => I.filter((x) => x.c === k).find(f);
          if (a.b > c.b0 + 0.3 || (a.b && !c.b0)) s.p.turbina = by("turbina", (x) => x.mx > c.cv * (1 + a.b) * 0.9).i;
          for (const [k, q, z] of [
            ["comando", "cam", a.cam],
            ["escape", "ex", a.ex],
          ])
            if (z) s.p[k] = by(k, (x) => x[q] === z).i;
          if (a.forj) s.p.internos = by("internos", (x) => x.fm > 2).i;
          if (a.pn) s.p.pneus = by("pneus", (x) => x.mu >= (a.pn > 1 ? 1.6 : 1.25)).i;
          s.b = a.b;
          s.fu = a.fu || 0;
          der(c, s);
          tune(c, s);
        });
    }
    logs = (JSON.parse(localStorage.getItem("garagemLogs")) || []).filter((l) => C[l.car]);
  } catch (e) {}
  const pon = () => {
    const k = free ? liv : car;
    cfg = k.cfg;
    sel = k.sel;
  };
  pon();
  const saveL = () => {
    while (logs.length > 8) logs.pop();
    try {
      localStorage.setItem("garagemLogs", JSON.stringify(logs));
    } catch (e) {}
  };
  const save = () => {
    try {
      (free ? liv : car).sel = sel;
      localStorage.setItem("garagem2", JSON.stringify({ car, liv, bests, au2: auto, free }));
    } catch (e) {}
  };
  function peak(c, s) {
    let p = 0,
      k = 0,
      pr = 0;
    for (let r = 1000; r <= s.e.cut; r += 50) {
      const t = torque(c, s, r),
        v = (t * r) / 716.2;
      if (v > p) {
        p = v;
        pr = r;
      }
      k = Math.max(k, t);
    }
    return { p, k, pr };
  }
  const lim = (c, s) => s.fmx || c.lim,
    mass = (c, s) => c.w - s.al + 75;
  const RW = 0.305;
  const fresh = () => ({
    x: 0,
    v: 0,
    rpm: 1000,
    gear: 0,
    slip: 0,
    a: 0,
    sh: 0,
    hp: 1,
    dead: false,
    t: 0,
    m: {},
    th: 0,
    cutT: 0,
    map: -0.6,
    egt: 450,
    kr: 0,
    lean: 0,
    safe: "",
    no: false,
    nit: 0,
    nu: 0,
    dm: { pot: 0, kn: 0, egt: 0, rev: 0, cx: 0, tb: 0, emb: 0 },
    w0: null,
    morto: "",
    x1: null,
  });
  const pq = (q) => {
      const D = q.dm,
        G = { motor: ["pot", "kn", "rev", "egt"], cambio: ["cx"], embreagem: ["emb"], turbina: ["tb"] }[quem(q)];
      return DEU[G.sort((a, b) => D[b] - D[a])[0]];
    },
    gr = (c, s) => s.g || c.g,
    ratio = (c, s, g) => gr(c, s)[g - 1] * s.fd,
    quem = (q) => q.morto || "motor",
    DEU = {
      pot: ["A biela não aguentou", "Potência acima do que os internos seguram. Coloque forjados ou baixe a pressão."],
      kn: ["Furou o pistão", "Detonação por ponto demais ou mistura pobre. Tire ponto, enriqueça ou use etanol."],
      rev: ["Atropelou válvula", "Giro acima do que as válvulas acompanham. Baixe o corte."],
      egt: ["Trincou o cabeçote", "Escape quente demais. Confira mistura e ponto."],
      tb: ["A turbina foi embora", "Escape quente e pressão demais acabaram com o eixo. Turbina maior ou menos pressão."],
      cx: ["Quebrou o câmbio", "Torque demais para essa caixa. Coloque uma reforçada ou suba a pressão só da 3ª em diante."],
      emb: ["Queimou a embreagem", "Patinou até acabar o disco. Coloque uma que segure o torque."],
    };
  function step(c, s, q, dt, gas, au) {
    const e = s.e;
    q.th += cl(gas - q.th, -dt * 9, dt * 7);
    q.cutT = Math.max(0, q.cutT - dt);
    const red = e.cut;
    if (q.dead) q.rpm = Math.max(0, q.rpm - dt * 5000);
    const lm = q.gear ? red : Math.min(red, e.two);
    if (q.rpm >= lm && !q.dead) q.cutT = 0.05;
    let on = q.cutT || q.dead ? 0 : q.th;
    const pw = q.gear
        ? ((wot(c, s, q.rpm) * e.bg[q.gear - 1]) / 100) * (q.safe ? 0.25 : 1)
        : ((s.b * e.tb) / 100) * ss(1500, 3000, q.rpm),
      mt = -0.7 + q.th * (0.7 + pw);
    q.map += (mt - q.map) * cl(dt / (mt > q.map && mt > 0 ? 0.12 + s.b * 0.07 : q.gear && mt > -0.1 ? 0.45 : 0.05), 0, 1);
    const z = (q.x1 = ev(c, s, Math.max(q.rpm, 1000), q.map, q.kr + (q.safe ? 4 : 0) + (q.gear ? 0 : e.tb * 0.18)));
    if (q.th > 0.5 && !q.dead) {
      q.kr = z.kn > 0 ? Math.min(s.ecu || !s.b || c.b0 ? e.kr : 0, q.kr + dt * 30) : Math.max(0, q.kr - dt * 1.5);
      q.lean = s.ecu && e.pl && q.gear && q.map > 0.25 && z.lam > e.pl ? q.lean + dt : 0;
      if (q.lean > 0.25 && !q.safe) q.safe = "mistura pobre";
      if (s.ecu && e.pe && q.egt > e.pe && !q.safe) q.safe = "temperatura do escape";
    }
    q.egt += ((on ? z.egt : 560) - q.egt) * dt * (on ? 0.9 : 0.5);
    if (!q.gear) {
      q.rpm += ((q.dead ? 0 : 950 + on * (lm + 300 - 950)) - q.rpm) * dt * 6;
      return;
    }
    q.t += dt;
    const M = mass(c, s),
      R = ratio(c, s, q.gear),
      W = M * 9.81,
      sr = q.slip / (q.v + q.slip + 2);
    if (e.tc && sr > e.tc / 100) on *= 0.5;
    const share =
        c.tr === "A"
          ? 1
          : c.tr === "R"
            ? cl(0.52 + (q.a / 9.81) * 0.24 * s.tw, 0.4, 0.9)
            : cl(0.62 - ((q.a / 9.81) * 0.2) / s.tw ** 1.6, 0.35, 0.65),
      max = s.mu * (s.df || 1) * W * share;
    let F = 0,
      P = 0;
    if (q.sh > 0) {
      q.sh -= dt;
      q.slip *= 1 - dt * 6;
    } else {
      let T = z.T * on;
      q.nit = 0;
      if (q.no && s.n && q.th > 0.8 && on && q.rpm > 2500 && !q.safe && !q.dead && q.nu < s.nk) {
        q.nit = 1;
        const g = s.nv * on;
        q.nu += g * 0.00036 * dt;
        T += (g * 716.2) / q.rpm;
        if (s.n.sc && (!s.ecu || z.duty * (1 + (s.nv / c.cv) * 0.8) > 115)) q.dm.kn += 0.22 * dt;
      }
      q.emb = T > s.clt;
      if (q.emb) T = s.clt * 0.92;
      if (!q.dead) {
        q.dm.cx += Math.max(0, T / (s.cx || 1e9) - 1) * 0.45 * dt;
        if (q.emb) q.dm.emb += ((z.T * on) / s.clt - 0.95) * 0.2 * dt;
        if (s.b && tbo(s)) q.dm.tb += Math.max(0, (T * q.rpm) / 716.2 / tmax(c, s) - 0.97) * 0.35 * dt;
      }
      P = (T * q.rpm) / 716.2;
      F = (T * 9.81 * R * 0.87) / RW;
      if (F > max) {
        q.slip = Math.min(q.slip + ((F - max) / M) * 2.2 * dt, 14);
        F = max * (0.96 - 0.012 * Math.min(q.slip, 10));
      } else q.slip = Math.max(0, q.slip - dt * 14);
    }
    if (!on && q.sh <= 0 && q.v > 1) F -= (W * 0.02 * R) / 6;
    F -= 0.39 * q.v * q.v + W * 0.013 * (q.v > 0.1);
    q.a = F / M;
    q.v = Math.max(0, q.v + q.a * dt);
    const x0 = q.x;
    q.x += q.v * dt;
    if (!q.dead) {
      const w = ((q.v + q.slip) / RW) * R * 9.549,
        tg = Math.max(w, on > 0.2 ? Math.min(2600, red) : 900);
      q.rpm += (tg - q.rpm) * cl(dt * (tg > q.rpm ? 20 : q.gear === 1 && w < q.rpm ? 2.2 : 12), 0, 1);
      q.rpm = Math.min(q.rpm, red + 60);
    }
    if (on > 0.4) {
      const D = q.dm;
      D.pot += Math.max(0, P / lim(c, s) - 1) * 0.3 * dt;
      D.kn += Math.min(z.kn, 4) * (s.forj ? 0.035 : 0.06) * dt;
      D[s.b ? "tb" : "egt"] += Math.max(0, q.egt - 1000) * 0.0016 * dt;
      D.rev += Math.max(0, q.rpm - cut(c, s) - 250) * 0.0007 * dt;
      const W0 = q.w0 || { motor: 0, cambio: 0, embreagem: 0, turbina: 0 };
      q.hp = 1 - W0.motor - D.pot - D.kn - D.egt - D.rev;
      if (!q.dead) {
        q.morto =
          q.hp <= 0
            ? "motor"
            : W0.cambio + D.cx >= 1
              ? "cambio"
              : W0.embreagem + D.emb >= 1
                ? "embreagem"
                : W0.turbina + D.tb >= 1
                  ? "turbina"
                  : "";
        q.dead = !!q.morto;
      }
    }
    for (const [d, k] of [
      [18.288, "60"],
      [201.17, "201"],
      [402.34, "402"],
    ])
      if (x0 < d && q.x >= d) {
        q.m[k] = q.t;
        q.m["v" + k] = q.v * 3.6;
      }
    if (!q.m.cem && q.v >= 27.78) q.m.cem = q.t;
    if (au && q.gear < gr(c, s).length && q.rpm > Math.min(e.sh, red - 40) && q.sh <= 0 && q.slip < 5) up(c, q, s);
  }
  const up = (c, q, s) => {
    if (q.gear < gr(c, s).length && q.sh <= 0) {
      q.gear++;
      q.sh = (s.e.st / 1000) * (s.gs || 1);
    }
  };
  const start = () => fresh();
  function sim(c, s, L = 402.4) {
    const q = start(c, s);
    q.rpm = s.e.two;
    q.gear = 1;
    while (q.x < L && q.t < 40) {
      if (s.n) q.no = q.slip < 0.6;
      step(c, s, q, 0.01, 1, true);
    }
    return q;
  }
  window.G = {
    C,
    sim,
    stock,
    peak,
    mkE,
    wo,
    injOf,
    cfg: () => cfg,
    logs: () => logs,
    tune,
    der,
    est: (...a) => est(...a),
    CAP: () => CAP,
    rcfg: (...a) => rcfg(...a),
    car: () => car,
    W: () => W,
  };

  // ---------- garagem
  const f = (x, d = 0) => x.toLocaleString("pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d }),
    rs = (x) => "R$ " + f(Math.round(x)),
    esc = (x) => String(x).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[m]);
  let c,
    s,
    pull = 0,
    cat = "",
    hl = 0,
    W = { ok: false };
  const bufs = {};
  try {
    W = window.World();
  } catch (e) {
    console.warn("sem 3D", e);
  }
  const mdl = (i) => (bufs[i] ? "u" + i : C[i].md);
  // categorias: nome, etiqueta no carro (lado, linha, âncora), texto
  const CT = {
    turbina: [
      "Turbinas",
      "Turbina",
      "l",
      "turbina",
      "Turbina grande dá mais potência, mas enche mais tarde. Lembre dos bicos e da bomba.",
    ],
    intercooler: ["Intercoolers", "Intercooler", "l", "frente", "Esfria o ar e afasta a detonação. Só faz efeito com turbo."],
    bicos: ["Bicos injetores", "Bicos", "l", "motor", "Preço do jogo completo para este motor. Trocou de bico, refaça o mapa."],
    internos: ["Pistões e bielas", "Internos", "l", "motor", "Definem quanta potência o motor aguenta."],
    pneus: ["Pneus", "Pneus", "l", "rodaF", "Quanto da potência chega ao chão."],
    rodas: ["Rodas", "Rodas", "l", "rodaF", "Mudam o peso do carro."],
    injecao: ["Injeção", "Injeção", "r", "painel", "Cada nível libera mais controles na tela de injeção."],
    nitro: [
      "Kits de nitro",
      "Nitro",
      "l",
      "tanque",
      "Potência na hora, enquanto durar a garrafa. O tamanho do disparo você muda em Acerto.",
    ],
    bomba: ["Bombas de combustível", "Bomba", "r", "tanque", "Precisa acompanhar a vazão dos bicos, principalmente no etanol."],
    comando: ["Comandos de válvulas", "Comando", "r", "motor", "Troca força em baixa por giro."],
    escape: ["Escapes", "Escape", "r", "escape", "Ajuda o motor a respirar em alta."],
    embreagem: ["Embreagens", "Embreagem", "r", "cambio", "Patina se o torque passar do limite."],
    suspensao: ["Suspensões", "Suspensão", "r", "rodaT", "Acerta a altura e a transferência de peso na largada."],
    alivio: ["Alívio de peso", "Peso", "r", "cabine", "Menos peso, mais aceleração."],
    diferencial: ["Relação do diferencial", "Relação final", "r", "cambio", "Libera a regulagem da relação final."],
    cambio: ["Câmbios", "Câmbio", "l", "cambio", "Define as marchas, a rapidez da troca e quanto torque a caixa aguenta."],
    blocante: ["Blocantes", "Blocante", "r", "cambio", "Faz as duas rodas tracionarem juntas na largada."],
  };
  // cinco grupos no carro; as categorias de cada grupo aparecem como abas na loja
  CT.acerto = ["Acerto do motor", "Acerto", "r", "painel", ""];
  const GR = [
      ["motor", "Motor", "l", "motor", ["turbina", "intercooler", "internos", "comando", "escape"]],
      ["trans", "Transmissão", "l", "cambio", ["embreagem", "cambio", "blocante", "diferencial"]],
      ["comb", "Combustível", "r", "tanque", ["injecao", "bicos", "bomba", "nitro"]],
      ["chassi", "Chassi", "r", "rodaT", ["pneus", "rodas", "suspensao", "alivio"]],
      ["acerto", "Acerto", "r", "painel", ["acerto"]],
    ],
    ult = {},
    grp = (k) => GR.find((g) => g[4].includes(k));
  $("tags").innerHTML = GR.map(([k, n]) => `<button id="g_${k}" data-g="${k}"><b>${n}</b><small></small></button>`).join("");
  $("ptabs").innerHTML = GR.flatMap((g) => g[4])
    .map((k) => `<button id="t_${k}" data-c="${k}">${CT[k][1]}</button>`)
    .join("");
  const abre = (k) => {
    cat = k;
    $("tags").hidden = !!k;
    hl = 0;
    $("items").scrollTop = 0;
    if (k) ult[grp(k)[0]] = k;
    if (W.ok) W.view(k ? { escape: 2.5, rodaT: 1.9, tanque: 2.2 }[CT[k][3]] || 0.72 : 0.72);
    stw = 0;
    ui();
  };
  $("tags").onclick = (e) => {
    const b = e.target.closest("[data-g]");
    if (b) abre(ult[b.dataset.g] || GR.find((g) => g[0] === b.dataset.g)[4][0]);
  };
  $("ptabs").onclick = (e) => {
    const b = e.target.closest("[data-c]");
    if (b) abre(b.dataset.c);
  };
  $("cls").onclick = () => abre("");
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && cat && !$("garage").hidden) abre("");
  });
  // miniaturas desenhadas a partir das medidas
  function mini(x) {
    const g = (b, k = "") =>
        `<svg viewBox="0 0 84 84" aria-hidden="true"><g fill="none" stroke="#b9b4ad" stroke-width="2" stroke-linejoin="round" ${k}>${b}</g></svg>`,
      A = "#d6d1c9",
      D = "#5a5450",
      R_ = "#c4161c";
    if (x.c === "turbina") {
      const r = 15 + cl(Math.sqrt(x.mx) / 31, 0, 1) * 17,
        n = x.mx > 500 ? 11 : 8;
      return g(
        `<path d="M42 ${76 - r * 0.4}h${r * 0.9}v-12h-${r * 0.5}" fill="#7a4b33"/><path d="M${42 - r} 42V12h15v${30 - r * 0.5}" fill="${A}"/><circle cx="42" cy="44" r="${r}" fill="${A}"/><circle cx="42" cy="44" r="${r * 0.64}" fill="#1b1817"/>${Array.from(
          { length: n },
          (_, i) => {
            const a = (i / n) * 6.283;
            return `<path d="M42 44Q${42 + Math.cos(a) * r * 0.4} ${44 + Math.sin(a) * r * 0.4} ${42 + Math.cos(a + 0.5) * r * 0.58} ${44 + Math.sin(a + 0.5) * r * 0.58}"/>`;
          },
        ).join("")}<circle cx="42" cy="44" r="4" fill="${x.rl ? "#7cc4f2" : R_}" stroke="none"/>`,
      );
    }
    if (x.c === "intercooler") {
      const [a, b, d] = x.d.split("x").map(Number),
        w = (a / 780) * 70,
        h = Math.max(13, (b / 300) * 44),
        y = 42 - h / 2,
        X = 42 - w / 2;
      return g(
        `<rect x="${X + 6}" y="${y}" width="${w - 12}" height="${h}" fill="${D}"/>${Array.from({ length: Math.round(w / 5) }, (_, i) => `<path d="M${X + 9 + i * 5} ${y}v${h}" stroke-width="1"/>`).join("")}<path d="M${X + 6} ${y}l-6 ${h * 0.3}v${h * 0.4}l6 ${h * 0.3}zM${X + w - 6} ${y}l6 ${h * 0.3}v${h * 0.4}l-6 ${h * 0.3}z" fill="${A}"/><path d="M${X + 3} ${y + 2}v-${6 + d / 14}h9M${X + w - 3} ${y + 2}v-${6 + d / 14}h-9" stroke-width="5"/>`,
      );
    }
    if (x.c === "bicos") {
      const w = 8 + (x.cc / 2520) * 9;
      return g(
        `<rect x="${42 - w / 2}" y="12" width="${w}" height="13" fill="${A}"/><rect x="${42 - w}" y="25" width="${w * 2}" height="26" rx="3" fill="${/Fuel/.test(x.m) ? R_ : x.cc > 1500 ? "#2f5fae" : "#2f2b2a"}"/><path d="M${42 + w} 30h9v11h-9" fill="${D}"/><rect x="${42 - w * 0.6}" y="51" width="${w * 1.2}" height="13" fill="${A}"/><path d="M42 66l-7 11M42 66v13M42 66l7 11" stroke="#7cc4f2"/>`,
      );
    }
    if (x.c === "bomba") {
      const w = 17 + (x.lh / 535) * 13;
      return g(
        `<rect x="${42 - w / 2}" y="20" width="${w}" height="46" rx="4" fill="${x.lh > 400 ? "#2f2b2a" : A}"/><path d="M${42 - w / 2} 31h${w}M${42 - w / 2} 56h${w}"/><path d="M42 20V9M37 9h10M36 66v8h12v-8"/><path d="M${42 - w / 2 + 4} 20v-6M${42 + w / 2 - 4} 20v-6" stroke="${R_}"/>`,
      );
    }
    if (x.c === "escape")
      return g(
        x.ex > 1
          ? `<path d="M10 20h12q10 0 12 20M10 32h12q8 0 12 14M10 44h12q7 0 12 6M10 56h24" stroke="${A}" stroke-width="6"/><path d="M34 52h40" stroke="${A}" stroke-width="11"/>`
          : `<path d="M8 50h18M58 50h18" stroke="${A}" stroke-width="7"/><rect x="24" y="34" width="36" height="30" rx="12" fill="${D}"/>`,
      );
    if (x.c === "comando") {
      const n = x.lb || (x.sh ? 5 : 4),
        S = x.sh || 1,
        H = (12 + x.cam * 6) / (S > 1 ? 1.5 : 1),
        q = 60 / n,
        w = Math.min(5, q * 0.36);
      return g(
        Array.from({ length: S }, (_, k) => {
          const y = S > 1 ? 24 + k * 36 : 42;
          return `<path d="M5 ${y}h74" stroke="${A}" stroke-width="${S > 1 ? 4 : 6}"/><path d="M76 ${y - 7}v14" stroke="${R_}" stroke-width="4"/>${Array.from(
            { length: n },
            (_, i) => {
              const a = 13 + i * q;
              return `<path d="M${a - w} ${y}q0-${H} ${w}-${H}t${w} ${H}q0 ${w * 1.5}-${w} ${w * 1.5}t-${w}-${w * 1.5}z" transform="rotate(${((i + k) % 2) * 180} ${a} ${y})" fill="${D}"/>`;
            },
          ).join("")}`;
        }).join(""),
      );
    }
    if (x.c === "internos")
      return g(
        `${x.fm > 2 ? `<path d="M24 10h36v24H24z" fill="${A}"/><path d="M24 16h36M24 21h36"/>` : ""}<path d="M38 28l-3 34h14l-3-34z" fill="${x.fm > 3 ? R_ : D}"/><circle cx="42" cy="27" r="6" fill="#1b1817"/><circle cx="42" cy="66" r="11" fill="${A}"/><circle cx="42" cy="66" r="6" fill="#1b1817"/>`,
      );
    if (x.c === "embreagem") {
      const p = x.tk ? x.ps : x.tq > 2 ? 6 : 0;
      return g(
        `<circle cx="42" cy="42" r="31" fill="${D}"/><circle cx="42" cy="42" r="14" fill="${A}"/>${Array.from({ length: p || 16 }, (_, i, n = p || 16) => `<path d="M42 ${p ? 14 : 12}v${p ? 9 : 12}" transform="rotate(${(i * 360) / n} 42 42)" stroke="${p ? "#b77a3c" : "#8d857d"}" stroke-width="${p ? 13 : 4}"/>`).join("")}${x.tq > 4 ? '<circle cx="42" cy="42" r="35"/>' : ""}`,
      );
    }
    if (x.c === "pneus") {
      const w = 20 + x.mu * 7;
      return g(
        `<rect x="${42 - w / 2}" y="8" width="${w}" height="68" rx="9" fill="#242120"/>${x.mu > 1.6 ? "" : Array.from({ length: 7 }, (_, i) => `<path d="M${42 - w / 2 + 3} ${15 + i * 9}l${w / 2 - 4} ${x.mu > 1.25 ? 1 : 5}M${42 + w / 2 - 3} ${15 + i * 9}l-${w / 2 - 4} ${x.mu > 1.25 ? 1 : 5}" stroke-width="${x.mu > 1.25 ? 1 : 2}"/>`).join("")}<path d="M${42 - w / 2} 20v44M${42 + w / 2} 20v44" stroke="${x.mu > 1.4 ? R_ : "#b9b4ad"}"/>`,
      );
    }
    if (x.c === "rodas") {
      const n = x.kg < -10 ? 10 : x.kg > 0 ? 5 : 7;
      return g(
        `<circle cx="42" cy="42" r="34" fill="#242120"/><circle cx="42" cy="42" r="${x.kg > 0 ? 29 : 24}" fill="${D}"/>${Array.from({ length: n }, (_, i) => `<path d="M42 36V${x.kg > 0 ? 14 : 19}" transform="rotate(${(i * 360) / n} 42 42)" stroke="${A}" stroke-width="${n < 6 ? 8 : 4}"/>`).join("")}<circle cx="42" cy="42" r="6" fill="${A}"/>`,
      );
    }
    if (x.c === "suspensao")
      return g(
        x.ty === "ar"
          ? `<path d="M42 8v12M42 62v14" stroke-width="5"/><path d="M26 22q-7 9 0 13q-7 7 0 13q-7 7 0 13h32q7-6 0-13q7-6 0-13q7-4 0-13z" fill="#2f2b2a"/>`
          : `<path d="M42 6v72" stroke="${A}" stroke-width="7"/><path d="M26 18l32 7-32 7 32 7-32 7 32 7-32 7" stroke="${x.tw > 1.2 ? "#e2a72c" : R_}" stroke-width="5"/><path d="M27 13h30M27 65h30" stroke-width="4"/>`,
      );
    if (x.c === "alivio")
      return g(
        /Bancos|conch/.test(x.n)
          ? `<path d="M26 10q16-7 32 0l5 34-7 24H28l-7-24z" fill="#2f2b2a"/><path d="M34 24h16M30 46h24" stroke="${R_}" stroke-width="4"/>`
          : `<path d="M8 54q8-22 30-24h16q14 2 22 24z" fill="${x.kg < -100 ? "#2f2b2a" : D}"/><path d="M42 60v16M35 70l7 7 7-7" stroke="#7cc4f2" stroke-width="3"/>`,
      );
    if (x.c === "nitro") {
      const b = /NOS/.test(x.m) ? "#2f5fae" : "#8d9198",
        h = x.gk < 1 ? 30 : 50,
        w = x.gk < 1 ? 12 : 19;
      return g(
        `<rect x="${26 - w / 2}" y="${74 - h}" width="${w}" height="${h}" rx="${w / 2.4}" fill="${b}"/><path d="M26 ${74 - h}v-7M20 ${66 - h}h12" stroke-width="4"/>${
          x.pt
            ? `<rect x="44" y="34" width="32" height="26" fill="${A}"/><circle cx="53" cy="47" r="6" fill="#1b1817"/><circle cx="67" cy="47" r="6" fill="#1b1817"/>`
            : Array.from({ length: Math.min(x.nb, 6) }, (_, i) => {
                const X = 46 + (i % 3) * 13,
                  Y = x.nb > 3 ? 22 + ((i / 3) | 0) * 28 : 36;
                return `<path d="M${X} ${Y}v13" stroke="${R_}" stroke-width="5"/><path d="M${X} ${Y + 14}l-4 9M${X} ${Y + 14}l4 9" stroke="#7cc4f2"/>`;
              }).join("")
        }`,
      );
    }
    if (x.c === "cambio") {
      const gg = (X, Y, r, fl = D) =>
        `<circle cx="${X}" cy="${Y}" r="${r}" fill="${fl}" stroke-dasharray="4 3" stroke-width="5"/><circle cx="${X}" cy="${Y}" r="${r * 0.35}" fill="#1b1817"/>`;
      return g(
        x.im === "alavanca"
          ? `<path d="M42 62L50 22" stroke="${A}" stroke-width="5"/><circle cx="51" cy="17" r="8" fill="${R_}"/><path d="M24 62h36l6 12H18z" fill="${D}"/><path d="M60 66h16" stroke-width="4"/>`
          : x.im === "par"
            ? gg(30, 36, 17) + gg(57, 53, 13, A)
            : x.im === "eixo"
              ? `<path d="M4 42h76" stroke="${A}" stroke-width="7"/><path d="M8 39v6M13 39v6M18 39v6"/>${[
                  [30, 15],
                  [50, 21],
                ]
                  .map(
                    ([X, r]) =>
                      `<rect x="${X - 6}" y="${42 - r}" width="13" height="${r * 2}" fill="${D}"/><path d="M${X - 6} ${42 - r + 5}l13 3M${X - 6} ${42}l13 3M${X - 6} ${42 + r - 7}l13 3"/>`,
                  )
                  .join("")}`
              : x.im === "jogo"
                ? `<path d="M4 30h76M4 58h76" stroke="${A}" stroke-width="4"/>${[
                    [14, 9, 17],
                    [32, 12, 14],
                    [50, 15, 11],
                    [68, 17, 9],
                  ]
                    .map(
                      ([X, a, b]) =>
                        `<rect x="${X - 6}" y="${30 - a}" width="12" height="${a * 2}" fill="${D}"/><rect x="${X - 6}" y="${58 - b}" width="12" height="${b * 2}" fill="${A}"/>`,
                    )
                    .join("")}`
                : `<path d="M6 16l22 8h40l10 8v20l-10 8H28L6 68z" fill="${A}"/><path d="M30 24v36M42 24v36M54 24v36"/><path d="M58 24V10" stroke-width="5"/><circle cx="58" cy="8" r="4" fill="${R_}"/>`,
      );
    }
    if (x.c === "blocante")
      return g(
        `<rect x="16" y="20" width="46" height="44" rx="5" fill="${A}"/><rect x="60" y="10" width="9" height="64" rx="2" fill="${D}"/><path d="M4 42h12M69 42h11" stroke="${A}" stroke-width="9"/>${x.bt === "Torsen" ? [28, 42, 56].map((y) => `<rect x="23" y="${y - 5}" width="31" height="10" rx="3" fill="${D}"/><path d="M27 ${y + 4}l5-8M34 ${y + 4}l5-8M41 ${y + 4}l5-8"/>`).join("") : x.bt === "trava" ? `<path d="M26 28v28M36 28v28M46 28v28" stroke="${R_}" stroke-width="5"/>` : `<path d="M24 30l6 6-6 6 6 6-6 6M40 30l6 6-6 6 6 6-6 6" stroke="${R_}" stroke-width="3"/>`}`,
      );
    if (x.c === "diferencial")
      return g(
        `<circle cx="36" cy="44" r="25" fill="${D}" stroke-dasharray="6 4" stroke-width="6"/><circle cx="36" cy="44" r="8" fill="${A}"/><circle cx="66" cy="24" r="10" fill="${A}" stroke-dasharray="4 3" stroke-width="4"/>`,
      );
    const w = x.tl ? Math.min(80, 52 + x.tl * 4) : 58,
      h = x.tl > 9 ? 36 : x.tl ? w * 0.6 : 34,
      X = 42 - w / 2,
      Y = 42 - h / 2;
    return g(
      `<rect x="${X}" y="${Y}" width="${w}" height="${h}" rx="4" fill="#2a2725"/>${x.tl ? `<rect x="${X + 5}" y="${Y + 5}" width="${w - 10}" height="${h - 10}" fill="#07090b"/><path d="M${X + 9} ${Y + h - 12}q8-3 13-14t11 4 9-10 13-1" stroke="#7cc4f2"/><path d="M${X + 10} ${Y + 12}h14" stroke="${R_}" stroke-width="4"/><path d="M${X + 29} ${Y + 12}h9" stroke="#e2a72c" stroke-width="4"/>` : `<rect x="${X + 6}" y="${Y + 7}" width="${w - 26}" height="13" fill="#0c1a10"/><path d="M${X + 9} ${Y + 13}h${w - 34}" stroke="#7df09a" stroke-dasharray="3 2"/><circle cx="${X + w - 11}" cy="${Y + 12}" r="4" fill="${R_}" stroke="none"/><path d="M${X + 8} ${Y + 27}h6M${X + 19} ${Y + 27}h6M${X + 30} ${Y + 27}h6" stroke-width="4"/>`}<path d="M${X + 12} ${Y + h}v8M${X + 22} ${Y + h}v8M${X + 32} ${Y + h}v8"/>`,
    );
  }
  const custo = (x) => x.pr * (x.c === "bicos" ? c.cyl : 1),
    tem = (i) => free || (car.inv[sel] || {})[i];
  function pay(v) {
    if (free || !v) return true;
    if (car.m < v) return false;
    car.m -= v;
    return true;
  }
  const say2 = (x) => {
    $("risk").textContent = x;
    $("risk").className = "bad";
  };
  // simula o carro com a peça, com o mapa refeito, para comparar
  const EC = new Map();
  function est(c, s0, full) {
    const k = JSON.stringify([c.i, s0.p, s0.b, s0.fu, s0.fd, s0.nv, full]);
    if (EC.has(k)) return EC.get(k);
    const s = { ...s0, p: { ...s0.p }, _k: 0 };
    der(c, s);
    s.cx0 = s.cx;
    s.cx = 1e9;
    s.ecu = 1;
    tune(c, s);
    s.free = 1;
    if (s.n) s.nk = s.n.gk;
    const ncv = s.n ? s.nv : 0,
      p = peak(c, s);
    let lo_ = 0,
      n = 0;
    for (let r = 2000; r <= 3600; r += 200) {
      lo_ += torque(c, s, r);
      n++;
    }
    let du = 0,
      pu = 0,
      tq = p.k;
    for (let r = 2500; r <= s.e.cut; r += 250) {
      const z = wo(c, s, r);
      du = Math.max(du, z.duty);
      pu = Math.max(pu, z.pmp);
    }
    const q = sim(c, s);
    const o = {
      cv: p.p,
      lo: lo_ / n,
      du: Math.max(du, pu),
      pu,
      dq: du,
      pt: p.p + ncv,
      tq: tq + (ncv * 716.2) / Math.max(c.rt, 3000),
      inj: s.inj,
      pump: s.pump,
      ncv,
      eng: ((p.p + ncv) / lim(c, s)) * 100,
      clt: ((tq + (ncv * 716.2) / Math.max(c.rt, 3000)) / s.clt) * 100,
      a: q.m["60"],
      et: q.dead ? 99 : q.m["402"] || 99,
      kg: mass(c, s),
      cx: ((tq + (ncv * 716.2) / Math.max(c.rt, 3000)) / s.cx0) * 100,
      st: s.e.st * s.gs,
    };
    if (EC.size > 900) EC.clear();
    EC.set(k, o);
    return o;
  }
  function com(x) {
    const n = { ...s, p: { ...s.p, [x.c]: x.i } };
    if (x.c === "turbina") n.b = Math.max(s.b, 0.7);
    if (x.c === "diferencial") n.fd = c.fd * 1.12;
    if (x.c === "nitro") n.nv = Math.min(x.nx, s.nv || 50);
    return n;
  }
  const BR = (n, d, m, t, good) => {
    const w = Math.min(50, (Math.abs(d) / m) * 50),
      z = Math.abs(d) < m * 0.012;
    return z
      ? ""
      : `<div><span>${n}</span><u><i style="left:${d < 0 ? 50 - w : 50}%;width:${z ? 0 : w}%;background:var(--${good ? "up" : "dn"})"></i></u><b style="color:${z ? "var(--dim)" : good ? "var(--up)" : "var(--dn)"}">${z ? "igual" : t}</b></div>`;
  };
  function bars(a, b) {
    const dl = (n, k, m, d = 2) =>
      BR(n, a[k] - b[k], m, (b[k] > a[k] ? "+" : "−") + f(Math.abs(b[k] - a[k]), d) + " s", b[k] <= a[k]).replace(
        />[^<]*<\/b>/,
        (m) => (b[k] >= 99 ? ">quebra</b>" : m),
      );
    if (cat === "cambio")
      return (
        BR("Câmbio", a.cx - b.cx, 100, f(b.cx) + "%", b.cx <= a.cx && b.cx <= 100) +
        BR("Troca", a.st - b.st, 250, f(b.st) + " ms", b.st <= a.st) +
        dl("Largada", "a", 0.5)
      );
    if (cat === "nitro")
      return (
        BR("Disparo", b.ncv - a.ncv, c.cv, "+" + f(b.ncv) + " cv", 1) +
        dl("Largada", "a", 0.5) +
        BR("Internos", a.eng - b.eng, 100, f(b.eng) + "%", b.eng <= 100) +
        BR("Embreagem", a.clt - b.clt, 100, f(b.clt) + "%", b.clt <= 100) +
        BR("Peso", a.kg - b.kg, 120, "+" + f(b.kg - a.kg) + " kg", 0)
      );
    if (cat === "blocante") return dl("Largada", "a", 0.5);
    if (cat === "embreagem") {
      const g = (x) => (x.clt <= 100 ? "segura" : "patina");
      return (
        BR("Embreagem", a.clt - b.clt, 100, f(b.clt) + "%, " + g(b), b.clt <= a.clt && b.clt <= 100) + dl("Largada", "a", 0.5)
      );
    }
    const sg = (x, d = 0) => (x > 0 ? "+" : "−") + f(Math.abs(x), d);
    return (
      BR("Potência", b.cv - a.cv, a.cv, sg(b.cv - a.cv) + " cv", b.cv >= a.cv) +
      BR("Em baixa", (b.lo / a.lo - 1) * 100, 60, sg((b.lo / a.lo - 1) * 100) + "%", b.lo >= a.lo) +
      BR("Largada", a.a - b.a, 0.5, sg(b.a - a.a, 2) + " s", b.a <= a.a) +
      (b.du <= 90 ? "" : BR("Bicos", a.du - b.du, 100, f(b.du) + "%", b.du <= a.du && b.du <= 95)) +
      BR("Internos", a.eng - b.eng, 100, f(b.eng) + "%", b.eng <= a.eng && b.eng <= 100) +
      BR("Peso", a.kg - b.kg, 120, sg(b.kg - a.kg) + " kg", b.kg <= a.kg)
    );
  }
  const serve = () => {
    const L = I.filter((x) => x.fx && x.ok.includes(c.k)),
      by = (k) => L.filter((x) => x.c === k),
      mk = Math.max(0, ...by("embreagem").map((x) => x.tk || 0));
    return (x) =>
      x.fx
        ? x.ok.includes(c.k)
        : x.c === "comando"
          ? by("comando").length < 2
          : x.c === "embreagem"
            ? c.kg * x.tq * 1.6 > mk
            : x.c === "suspensao"
              ? !by("suspensao").some((y) => y.ty === x.ty)
              : !/cambio|blocante/.test(x.c) || !by(x.c).length;
  };
  // o que falta para esta configuração não quebrar: [categoria, peça serve?, motivo]
  function falta(n) {
    const e = est(c, n, "p"),
      g = (k) => IT[n.p[k]],
      o = [];
    if (!(g("injecao") || {}).nv && ((n.p.turbina && !c.b0) || (n.p.nitro && IT[n.p.nitro].sc)))
      o.push(["injecao", (x) => x.nv > 0, "comandar o combustível"]);
    const sc = n.p.nitro && IT[n.p.nitro].sc ? 1 + ((n.nv || 50) / c.cv) * 0.8 : 1;
    if (e.dq * sc > 90) o.push(["bicos", (x) => x.cc >= (e.inj * e.dq * sc) / 86, "dar conta do combustível"]);
    if (e.pu > 95) o.push(["bomba", (x) => x.lh >= (e.pump * e.pu) / 92, "alimentar os bicos"]);
    if (e.eng > 102) o.push(["internos", (x) => x.fm * c.lim >= e.pt, "segurar a potência"]);
    if (e.clt > 102) o.push(["embreagem", (x) => (x.tk || c.kg * x.tq * 1.6) >= e.tq, "não patinar"]);
    if (e.cx > 110) o.push(["cambio", (x) => c.kg * 2.3 * (x.cx || 1) >= e.tq * 0.95, "não quebrar a caixa"]);
    return o;
  }
  // o que acontece se o jogador montar sem a peça
  const RISCO = {
    injecao: "sem injeção programável a mistura fica pobre e o motor detona",
    bicos: "vai faltar combustível em alta e o motor detona",
    bomba: "a bomba não acompanha e a mistura empobrece",
    internos: "pistão e biela trabalham além do limite",
    embreagem: "a embreagem patina e queima",
    cambio: "o câmbio pode quebrar na largada",
  };
  let sem = new Set(),
    semK = 0;
  // completa a peça escolhida com o mínimo que ela exige
  function plano(x, base) {
    const n = base || com(x),
      ex = [],
      ja = new Set(falta(s).map((o) => o[0])),
      ok = serve(),
      K = x ? x.c : cat;
    let ruim = "";
    for (let v = 0; v < 7; v++) {
      const F = falta(n).filter((o) => !ja.has(o[0]));
      if (!F.length) break;
      const [k, sv, pq] = F[0];
      if (k === K || ex.some((y) => y.c === k)) {
        ruim = k === K ? "Fraca para este motor" : "Passa do que existe na loja";
        break;
      }
      const L = I.filter((y) => y.c === k && (ok(y) || tem(y.i)) && (!y.ok.length || y.ok.includes(c.k) || !y.fx) && sv(y)).sort(
        (a, b) => (tem(a.i) ? 0 : custo(a)) - (tem(b.i) ? 0 : custo(b)),
      );
      if (!L.length) {
        ruim = "Passa do que existe na loja";
        break;
      }
      const y = L[0];
      n.p = { ...n.p, [k]: y.i };
      ex.push({ ...y, pq });
    }
    return { n, ex, ruim, p: (x && !tem(x.i) ? custo(x) : 0) + ex.reduce((a, y) => a + (tem(y.i) ? 0 : custo(y)), 0) };
  }
  const fichas = (a, b) => {
    const L = [
      ["Controle de tração", (x) => (x ? (x.nv > 1 ? 2 : 1) : 0), (v) => ["não tem", "não tem", "tem"][v]],
      ["Tela", (x) => (x ? x.tl : 0), (v) => (v ? f(v, v % 1 ? 1 : 0) + '"' : "sem tela")],
      ["Canais de log", (x) => (x ? x.cn : 0), (v) => (v ? f(v) : b ? "não informado" : "não grava")],
      ["Saídas de bicos", (x) => (x ? x.sb : 0), (v) => (v ? f(v) : b ? "não informado" : "original")],
      ["Saídas de ignição", (x) => (x ? x.si : 0), (v) => (v ? f(v) : b ? "não informado" : "original")],
    ];
    return `<div class="bars">${L.map(([n, g, t]) => {
      const p = g(a),
        q = g(b),
        z = p === q || (/^(Canais|Sa)/.test(n) && ((b && !q) || (a && !p))),
        m = Math.max(p, q) || 1,
        w = z ? 0 : (Math.abs(q - p) / m) * 50,
        u = q > p;
      return `<div><span>${n}</span><u><i style="left:${u ? 50 : 50 - w}%;width:${w}%;background:var(--${u ? "up" : "dn"})"></i></u><b style="color:${z ? "var(--dim)" : u ? "var(--up)" : "var(--dn)"}">${t(q)}</b></div>`;
    }).join("")}</div>`;
  };
  const desc = (x) =>
    `${esc(x.up)}. ${esc(x.dn)}.${x.ok.length && !x.ok.includes(c.k) ? " Precisa de adaptação neste carro." : ""}${x.nt ? " " + x.nt : ""}${x.nx ? " Sai regulado em 50 cv." : ""}${x.c === "turbina" ? ` Comparado a ${f(com(x).b, 1)} bar.` : ""}${x.es ? ` ${x.es === "tudo" ? "Preço e dados estimados" : "Estimado: " + x.es}.` : ""}`;
  function loja() {
    const T = CT[cat],
      tn = cat === "acerto";
    $("panel").hidden = !cat;
    $("stage").classList.toggle("pn", !!cat);
    $("strip").classList.toggle("cmp", !!cat && !tn);
    $("strip").classList.toggle("ac", tn);
    if (!cat) return;
    {
      const G = grp(cat);
      $("shn").textContent = G[1];
      $("ptabs").hidden = G[4].length < 2;
      for (const k in CT) $("t_" + k).hidden = !G[4].includes(k);
    }
    $("tunp").hidden = !tn;
    $("items").hidden = tn;
    $("flt").hidden = tn;
    $("flt").style.display = tn ? "none" : "";
    if (tn) {
      dyno();
      return;
    }
    const a = est(c, s, cat),
      ord = $("ford").value,
      fi = $("ffit").value,
      cur = s.p[cat] || 0;
    const ev = (i) => s.p[cat] === i || !!(car.inv[sel] || {})[i],
      ok = serve();
    let L = I.filter((x) => x.c === cat && (ok(x) || (ev(x.i) && (!x.fx || x.ok.includes(c.k))))).map((x) => ({
      x,
      e: est(c, com(x), cat),
      p: custo(x),
    }));
    if (fi === "1") L = L.filter((o) => !o.x.ok.length || o.x.ok.includes(c.k));
    if (fi === "2") L = L.filter((o) => tem(o.x.i) || o.p <= car.m);
    L.sort((m, n) => (ord === "pr" ? m.p - n.p : ord === "-pr" ? n.p - m.p : ord === "cv" ? n.e.cv - m.e.cv : m.e.et - n.e.et));
    if (hl === 0 || (hl > 0 && !L.some((o) => o.x.i === hl))) hl = cur || (L[0] ? L[0].x.i : -1);
    const sz = (x) =>
      x.nx
        ? `até ${f(x.nx)} cv, ${x.sc ? "seco" : "molhado"}`
        : x.c === "turbina"
          ? `até ${f(x.mx)} cv${x.rl ? ", roletada" : ""}`
          : x.c === "intercooler"
            ? `${x.d.replace(/x/g, " × ")} mm`
            : x.c === "bicos"
              ? `${f(x.cc)} cc/min`
              : x.c === "bomba"
                ? `${f(x.lh)} L/h`
                : x.kg
                  ? `${x.kg > 0 ? "+" : "−"}${Math.abs(x.kg)} kg`
                  : x.cx
                    ? `até ${f(c.kg * 2.3 * x.cx)} kgfm`
                    : x.df
                      ? `+${f(x.df * 100 - 100, x.df < 1.02 ? 1 : 0)}% de tração`
                      : x.tk
                        ? `até ${f(x.tk)} kgfm`
                        : x.tq
                          ? `até ${f(c.kg * x.tq * 1.6)} kgfm`
                          : x.fm
                            ? `até ${f(c.lim * x.fm)} cv`
                            : x.nv
                              ? `${x.tl ? `tela ${f(x.tl, x.tl % 1 ? 1 : 0)}"` : x.nv > 1 ? "com tração" : "sem tração"}`
                              : x.du
                                ? `${x.du}°${x.lv ? `, ${f(x.lv, x.lv % 1 ? 2 : 0)} mm` : ""}`
                                : x.mu
                                  ? `aderência ${f(x.mu, 2)}`
                                  : "";
    const o0 = cat === "turbina" && !c.b0 ? "Sem turbo" : cat === "alivio" ? "Peso original" : "Original";
    $("items").innerHTML =
      `<button class="it own" data-i="-1" aria-pressed="${hl === -1}"><svg viewBox="0 0 84 84" aria-hidden="true"><path d="M20 42h44" stroke="#5a5450" stroke-width="4"/></svg><b>${o0}</b><span class="r"><b>${cur ? "" : "No carro"}</b></span><small>De fábrica</small></button>` +
      L.map(({ x, e, p }) => {
        const h = tem(x.i) && !free,
          on = cur === x.i;
        return `<button class="it ${on || h ? "own" : ""}" data-i="${x.i}" aria-pressed="${hl === x.i}">${mini(x)}<b>${esc(x.n)}</b><span class="r"><b>${on ? "No carro" : h ? "Sua" : rs(p)}</b></span><small>${esc(x.m || "Genérica")}</small><small class="r">${sz(x)}</small>${hl === x.i ? `<em>${desc(x)}</em>` : ""}</button>`;
      }).join("");
    const o = L.find((o) => o.x.i === hl),
      x = o && o.x,
      on = x ? cur === x.i : !cur,
      h = x && tem(x.i),
      P = on
        ? { ex: [], ruim: "", p: 0 }
        : plano(
            x,
            x
              ? 0
              : (() => {
                  const n = { ...s, p: { ...s.p } };
                  delete n.p[cat];
                  return n;
                })(),
          ),
      exk = semK === hl ? P.ex.filter((y) => !sem.has(y.c)) : ((sem = new Set()), (semK = hl), P.ex),
      N = on ? s : { ...P.n, p: { ...P.n.p } },
      _ = P.ex.forEach((y) => {
        if (!exk.includes(y)) {
          if (s.p[y.c]) N.p[y.c] = s.p[y.c];
          else delete N.p[y.c];
        }
      }),
      e = on ? a : est(c, N, cat),
      ris = on
        ? []
        : falta(N)
            .filter((q) => !falta(s).some((z) => z[0] === q[0]))
            .map((q) => RISCO[q[0]]),
      pt = (x && !h ? custo(x) : 0) + exk.reduce((q, y) => q + (tem(y.i) ? 0 : custo(y)), 0);
    if (x && P.ex.length) {
      const q = document.querySelector(`#items [data-i="${x.i}"]`);
      if (q)
        q.insertAdjacentHTML(
          "afterend",
          `<div class="ds"><p>Recomendado junto</p>${P.ex.map((y) => `<label><input type="checkbox" data-x="${y.c}" ${sem.has(y.c) ? "" : "checked"}><span>${esc(y.m ? y.m + " " : "")}${esc(y.n)}<small>para ${y.pq}</small></span><b>${tem(y.i) ? "você tem" : rs(custo(y))}</b></label>`).join("")}</div>`,
        );
    }
    const bz = e.et - a.et,
      dt_ =
        e.et < 99 && a.et < 99 && Math.abs(bz) >= 0.01
          ? `<i style="color:var(--${bz < 0 ? "up" : "dn"})">${bz < 0 ? "−" : "+"}${f(Math.abs(bz), 2)}</i>`
          : "",
      gf =
        cat === "nitro" && x && on && !free
          ? `<p>Garrafa em ${f((s.nk / x.gk) * 100)}%. ${s.nk < x.gk * 0.98 ? `<button id="rec">Encher por ${rs(recarga())}</button>` : ""}</p>`
          : "",
      bb = on ? "" : cat === "intercooler" && !s.b ? "" : cat === "injecao" ? fichas(IT[cur], x) : bars(a, e);
    $("cmp").innerHTML =
      `<div>${gf || (bb ? (bb.startsWith("<div class") ? bb : `<div class="bars">${bb}</div>`) : `<p>${on ? "Já está no carro." : cat === "intercooler" && !s.b ? "Sem turbo não faz diferença." : "Não muda nada no acerto atual."}</p>`)}${ris.length ? `<p class="warn">Por sua conta: ${ris.join("; ")}.</p>` : ""}</div><div id="buyb"><p class="t">${ris.length ? "incerto" : e.et >= 99 ? "quebra" : f(e.et, 2) + " s"}${ris.length ? "" : dt_}<small>402 m</small></p><button id="buy" class="${on || (h && !exk.length) || !x ? "" : "go"}" ${on || (!free && car.m < pt) ? "disabled" : ""}>${on ? "Instalada" : !free && car.m < pt ? "Falta " + rs(pt - car.m) : ris.length ? `Montar assim${pt && !free ? `<span>${rs(pt)}</span>` : ""}` : !x ? "Voltar ao original" : free || !pt ? "Instalar" + (exk.length ? " conjunto" : "") : (exk.length ? "Comprar conjunto" : "Comprar") + `<span>${rs(pt)}</span>`}</button></div>`;
    if ($("rec"))
      $("rec").onclick = () => {
        const v = recarga();
        if (car.m >= v) {
          car.m -= v;
          s.nb[s.p.nitro] = x.gk;
          der(c, s);
          ui();
        } else say2("Falta dinheiro para encher a garrafa.");
      };
    if (!on) $("buy").onclick = () => compra(x ? x.i : 0, exk, ris.length);
  }
  $("items").onclick = (e) => {
    const b = e.target.closest("[data-i]");
    if (b) {
      hl = +b.dataset.i;
      const y = $("items").scrollTop;
      loja();
      $("items").scrollTop = y;
    }
  };
  const recarga = () => Math.max(10, Math.round((s.n.gk - s.nk) * 130));
  function compra(i, ex = [], arr = 0) {
    const x = IT[i],
      oi = s.inj,
      oc = cut(c, s),
      ot = s.p.turbina,
      nv_ = [...(x ? [x] : []), ...ex].filter((y) => !tem(y.i));
    if (!pay(nv_.reduce((a, y) => a + custo(y), 0))) return;
    for (const y of nv_) {
      (car.inv[sel] = car.inv[sel] || {})[y.i] = 1;
      if (y.vz && !free) (s.nb = s.nb || {})[y.i] = 0;
    }
    if (x) s.p[cat] = i;
    else delete s.p[cat];
    for (const y of ex) s.p[y.c] = y.i;
    if (cat === "turbina" && x && !ot) s.b = Math.max(c.b0, 0.7);
    der(c, s);
    if (s.inj !== oi) s.e.F = s.e.F.map((R) => R.map((v) => +((v * oi) / s.inj).toFixed(2)));
    const d = cut(c, s) - oc;
    s.e.cut += d;
    s.e.sh += d;
    if (!arr && (ex.length || (cat === "turbina" && x))) tune(c, s);
    if (cat === "suspensao") s.alt = x ? x.al * 0.45 : 0;
    if (cat === "diferencial" && !x) s.fd = c.fd;
    hl = i || -1;
    const y = $("items").scrollTop;
    ui();
    $("items").scrollTop = y;
  }
  // sugere a próxima peça: maior ganho de tempo por real gasto, já com o que ela exige
  const SG = { k: "", q: [], b: null, m: null };
  function sugere() {
    if (free || cat || !s || car.sd) return;
    const k = JSON.stringify([sel, s.p, s.b, s.fu, car.m]);
    if (SG.k !== k) {
      SG.k = k;
      SG.b = SG.m = null;
      SG.t0 = est(c, s).et;
      const ok = serve(),
        D = {};
      SG.q = I.filter(
        (x) =>
          x.c !== "diferencial" &&
          x.c !== "injecao" &&
          x.c !== "bicos" &&
          x.c !== "bomba" &&
          ok(x) &&
          s.p[x.c] !== x.i &&
          (!x.ok.length || x.ok.includes(c.k)),
      )
        .sort((a, b) => custo(a) - custo(b))
        .filter((x) => (D[x.c] = (D[x.c] || 0) + 1) <= 5);
      mostra();
      return;
    }
    if (!SG.q.length) return;
    const x = SG.q.shift(),
      oc = cat;
    cat = x.c;
    const P = plano(x);
    cat = oc;
    if (!P.ruim) {
      const g = SG.t0 - est(c, P.n).et,
        v = g / (P.p + 350);
      if (g > 0.04) {
        const o = { x, P, g, v };
        if (P.p <= car.m) {
          if (!SG.b || v > SG.b.v) SG.b = o;
        } else if (P.p < car.m * 4 + 4000 && (!SG.m || v > SG.m.v)) SG.m = o;
      }
    }
    if (!SG.q.length) mostra();
  }
  function mostra() {
    const o = SG.b || SG.m,
      b = $("best");
    if (!o || SG.q.length) {
      b.innerHTML = "";
      return;
    }
    b.innerHTML = `${SG.b ? "Próximo passo" : `Junte ${rs(o.P.p - car.m)} para`}: <b>${esc(o.x.n)}</b>${o.P.ex.length ? ` e mais ${o.P.ex.length} ${o.P.ex.length > 1 ? "peças" : "peça"}` : ""}, ${SG.b ? (o.P.p ? rs(o.P.p) : "já é sua") + ", " : ""}−${f(o.g, 2)} s <button id="sgb">Ver</button><button id="sgx">Sem dicas</button>`;
    $("sgx").onclick = () => {
      car.sd = 1;
      ui();
    };
    $("sgb").onclick = () => {
      const x = o.x;
      abre(x.c);
      hl = x.i;
      loja();
      const e = document.querySelector(`#items [data-i="${x.i}"]`);
      if (e) e.scrollIntoView({ block: "center" });
    };
  }
  $("risk").addEventListener("click", (e) => {
    const b = e.target.closest("[data-ab]");
    if (b) abre(b.dataset.ab);
  });
  $("ford").onchange = $("ffit").onchange = loja;
  $("items").addEventListener("change", (e) => {
    const k = e.target.dataset.x;
    if (k) {
      sem.has(k) ? sem.delete(k) : sem.add(k);
      const y = $("items").scrollTop;
      loja();
      $("items").scrollTop = y;
      const q = document.querySelector(`[data-x="${k}"]`);
      if (q) q.focus();
    }
  });
  const rng = (id, t, st) =>
    `<div class="row" id="w-${id}"><label for="r-${id}">${t}<output id="o-${id}"></output></label><input type="range" id="r-${id}" data-k="${id}" step="${st}"></div>`;
  $("parts").innerHTML =
    rng("b", "Pressão do turbo", 0.1) +
    rng("fd", "Relação do diferencial", 0.01) +
    rng("alt", "Altura do carro", 5) +
    rng("nv", "Disparo do nitro", 25) +
    `<div class="row"><p>Combustível no tanque</p><div class="seg">${FU.map((x, i) => `<button id="fu${i}" data-k="fu" data-v="${i}">${x.n}</button>`).join("")}</div></div>`;
  $("parts").oninput = (e) => {
    const k = e.target.dataset.k;
    if (k) {
      s[k] = +e.target.value;
      ui(1);
    }
  };
  $("parts").onchange = () => ui();
  $("parts").onclick = (e) => {
    const b = e.target.closest("[data-v]");
    if (b) {
      s.fu = +b.dataset.v;
      ui();
    }
  };
  $("pull").onclick = () => {
    sndOn();
    pull = 0.001;
    dynoLog();
  };
  const COR = ["#c4161c", "#e9e4da", "#1c1d20", "#2b4fd6", "#e2a017", "#1f7a4a", "#8d9198"];
  $("paint").innerHTML = COR.map(
    (h, i) =>
      `<button data-h="${h}" aria-label="Pintar de ${["vermelho", "branco", "preto", "azul", "amarelo", "verde", "prata"][i]}"><i style="background:${h}"></i></button>`,
  ).join("");
  $("paint").onclick = (e) => {
    const b = e.target.closest("[data-h]");
    if (b) {
      s.col = b.dataset.h;
      ui(1);
    }
  };
  function ui(lite) {
    c = C[sel];
    s = cfg[sel];
    if (!s.p) s.p = {};
    const p = peak(c, s),
      nc = s.n && s.nk > 0 ? s.nv : 0,
      S = (p.p + nc) / lim(c, s);
    p.k += (nc * 716.2) / Math.max(c.rt, 3000);
    $("cname").textContent = c.n;
    {
      const x = IT[s.p.injecao];
      $("esub").textContent = (x ? x.m + " " + x.n : "Injeção original") + ", " + c.n + " " + c.m;
    }
    $("spec").textContent = `${c.m}, tração ${{ F: "dianteira", R: "traseira", A: "integral" }[c.tr]}, ${f(mass(c, s) - 75)} kg`;
    $("cv").textContent = f(p.p);
    $("kg").textContent = f(p.k - (nc * 716.2) / Math.max(c.rt, 3000), 1);
    $("pp").textContent = f((c.w - s.al) / p.p, 1);
    const bm = bmax(c, s);
    $("w-b").hidden = !bm;
    $("r-b").min = 0;
    $("r-b").max = bm;
    $("w-fd").hidden = !s.p.diferencial && !free;
    $("r-fd").min = (c.fd * 0.75).toFixed(2);
    $("r-fd").max = (c.fd * 1.45).toFixed(2);
    $("w-alt").hidden = !s.p.suspensao;
    $("r-alt").min = (IT[s.p.suspensao] || { al: 0 }).al;
    $("r-alt").max = 0;
    $("w-nv").hidden = !s.n;
    $("r-nv").min = 25;
    $("r-nv").max = s.n ? s.n.nx : 50;
    $("o-nv").textContent = f(s.nv || 50) + " cv";
    for (const k of ["b", "fd", "alt", "nv"]) $("r-" + k).value = s[k] || 0;
    $("o-b").textContent = f(s.b, 1) + " bar";
    $("o-fd").textContent = f(s.fd, 2) + ":1";
    $("o-alt").textContent = s.alt ? f(s.alt) + " mm" : "original";
    document.querySelectorAll("#parts [data-v]").forEach((b) => b.setAttribute("aria-pressed", s[b.dataset.k] == b.dataset.v));
    document.querySelectorAll("#paint [data-h]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.h === s.col));
    $("chn").textContent = free ? "Oficina livre" : car.ch < CAP.length ? `Capítulo ${car.ch + 1}, ${CAP[car.ch].n}` : "Campeão";
    $("cash").textContent = free ? "Tudo liberado" : rs(car.m);
    const Wo = worst(c, s),
      bad =
        S > 1 ||
        Wo.lean ||
        Wo.kn > 0.5 ||
        Wo.duty > 95 ||
        Wo.pmp > 100 ||
        p.k > s.cx * 1.12 ||
        (nc && s.n.sc && (!s.ecu || Wo.duty * (1 + (nc / c.cv) * 0.8) > 115));
    $("risk").className = bad ? "bad" : "";
    const bk = !free && car.brk[sel];
    const ft = s.fora ? Object.keys(s.fora).length : 0;
    if (ft) $("risk").className = "bad";
    $("risk").innerHTML = ft
      ? `Faltam ${ft} ${ft > 1 ? "peças" : "peça"} no motor. Monte na oficina para correr.`
      : bk
        ? `${CP[BK[bk]][0]} quebrou. <button id="fix" class="go">Consertar por ${rs(conserto(BK[bk]))}</button>`
        : S > 1.25
          ? `Vai quebrar. Os internos aguentam uns ${f(lim(c, s))} cv e você está pedindo ${f(p.p + nc)}${nc ? " com o nitro. Diminua o disparo" : ". Baixe a pressão"} ou coloque forjados.`
          : Wo.duty > 95
            ? `Bicos no limite: ${f(Wo.duty)}% de abertura. Coloque bicos maiores ou baixe a pressão.`
            : nc && s.n.sc && !s.ecu
              ? `Nitro seco precisa de injeção programável para mandar combustível junto. Sem ela o motor detona.`
              : nc && s.n.sc && Wo.duty * (1 + (nc / c.cv) * 0.8) > 115
                ? `Bicos pequenos para nitro seco. Coloque bicos maiores ou diminua o disparo.`
                : s.n && s.nk <= 0
                  ? `A garrafa de nitro está vazia. Encha na aba Nitro.`
                  : Wo.pmp > 100
                    ? `A bomba não dá conta: ${f(Wo.pmp)}% da vazão. Troque a bomba.`
                    : p.k > s.cx * 1.12
                      ? `O câmbio pode quebrar: aguenta uns ${f(s.cx)} kgfm e o motor faz ${f(p.k)}. Coloque um reforçado.`
                      : p.k > s.clt
                        ? `A embreagem vai patinar: aguenta ${f(s.clt)} kgfm e o motor faz ${f(p.k)}.`
                        : Wo.lean
                          ? `Mistura pobre: lambda ${f(Wo.lam, 2)} a ${f(Wo.lr)} rpm. Acerte o combustível na injeção.`
                          : Wo.kn > 0.5
                            ? `Detonando ${f(Wo.kn, 1)}° a ${f(Wo.kr)} rpm. Tire ponto na injeção ou use combustível melhor.`
                            : S > 1
                              ? `No limite: passou dos ${f(lim(c, s))} cv que os internos aguentam.`
                              : Wo.rich
                                ? `Mistura gorda: lambda ${f(Wo.rl, 2)}. Seguro, mas está perdendo potência.`
                                : "";
    if ($("risk").className && !bk && !ft) {
      const F = falta(s)[0];
      if (F) $("risk").insertAdjacentHTML("beforeend", ` <button data-ab="${F[0]}">Ver ${CT[F[0]][0].toLowerCase()}</button>`);
    }
    if (bk && !ft)
      $("fix").onclick = () => {
        const k = BK[bk];
        car.m = Math.max(0, car.m - conserto(k));
        gasto()[k] = 0;
        delete car.brk[sel];
        ui();
      };
    for (const k in CT) $("t_" + k).setAttribute("aria-pressed", k === cat);
    for (const [k, , , , L] of GR) {
      const n = L.filter((q) => s.p[q]).length;
      $("g_" + k).lastChild.textContent =
        k === "acerto"
          ? (s.b ? f(s.b, 1) + " bar, " : "") + FU[s.fu].n.toLowerCase().replace("gasolina ", s.b ? "" : "gasolina ")
          : n
            ? n + (n > 1 ? " peças novas" : " peça nova")
            : "original";
    }
    {
      const W_ = gasto(),
        k = Object.keys(W_).sort((a, b) => W_[b] - W_[a])[0];
      if (!free && !cat && !bk && !ft && W_[k] > 0.3) {
        $("risk").insertAdjacentHTML(
          "beforeend",
          `<span class="rv_">${CP[k][0]} está ${f(W_[k] * 100)}% ${/^A/.test(CP[k][0]) ? "gasta" : "gasto"}. <button id="rev">Revisar por ${rs(revisa(k))}</button></span>`,
        );
        $("rev").onclick = () => {
          const v = revisa(k);
          if (car.m < v) return say2("Falta dinheiro para a revisão.");
          car.m -= v;
          W_[k] = 0;
          ui();
        };
      }
    }
    $("best").hidden = !!$("risk").textContent || !!cat || !!car.sd;
    const M = mdl(sel);
    $("ofin").hidden = !temOf();
    $("noc").hidden = !!(W.ok && M);
    const en = $("eng"),
      al = !(W.ok && M) ? $("noc") : $("engw");
    if (en.parentNode !== al) al.append(en);
    if (W.ok && M)
      W.show(M, s.col, s.alt / 1000, bufs[sel]).catch((e) => {
        console.error(e);
        say2("O modelo 3D não abriu.");
      });
    if (cat === "acerto") dyno();
    if (!lite) {
      {
        const q = sim(c, s);
        $("et").textContent = q.dead || !q.m["402"] ? "quebra" : f(q.m["402"], 2);
      }
      loja();
      save();
    }
  }
  // desgaste por conjunto, guardado entre corridas: 0 novo, 1 quebrado
  const CP = {
      motor: ["O motor", "internos"],
      cambio: ["O câmbio", "cambio"],
      embreagem: ["A embreagem", "embreagem"],
      turbina: ["A turbina", "turbina"],
    },
    BK = { 1: "motor", 2: "cambio", 3: "embreagem", 4: "turbina" },
    gasto = () => (car.w = car.w || {})[sel] || (car.w[sel] = { motor: 0, cambio: 0, embreagem: 0, turbina: 0 });
  const preco = (k) => {
      const x = IT[s.p[CP[k][1]]],
        b = { motor: 900 + c.cv * 7, cambio: 700 + c.cv * 3, embreagem: 350, turbina: 900 }[k];
      return Math.round(b + (x ? custo(x) * { motor: 0.4, cambio: 0.35, embreagem: 0.6, turbina: 0.6 }[k] : 0));
    },
    conserto = (k) => Math.min(car.m, preco(k)),
    revisa = (k) => Math.max(60, Math.round(preco(k) * 0.55 * gasto()[k]));
  function worst(c, s) {
    const w = { lam: 0, kn: 0, duty: 0, rl: 2, pmp: 0 };
    for (let r = 2000; r <= s.e.cut; r += 100) {
      const z = wo(c, s, r);
      if (z.lam - z.tg > 0.08 && z.lam > w.lam) {
        w.lam = z.lam;
        w.lr = r;
        w.lean = true;
      }
      if (z.kn > w.kn) {
        w.kn = z.kn;
        w.kr = r;
      }
      w.duty = Math.max(w.duty, z.duty);
      w.pmp = Math.max(w.pmp, z.pmp);
      if (z.lam < w.rl) w.rl = z.lam;
    }
    w.rich = w.rl < 0.74;
    return w;
  }
  // estúdio: posiciona etiquetas e linhas
  let dragS = null;
  const sg_ = $("stage"),
    eng = $("eng");
  sg_.addEventListener("pointerdown", (e) => {
    if (!e.target.closest("button,label,aside,#strip") && !OFI_()) dragS = [e.clientX, e.clientY];
  });
  addEventListener("pointermove", (e) => {
    if (dragS && W.ok) {
      W.drag(e.clientX - dragS[0], e.clientY - dragS[1]);
      dragS = [e.clientX, e.clientY];
    }
  });
  for (const k of ["pointerup", "pointercancel"]) addEventListener(k, () => (dragS = null));
  let stw = 0,
    shx = 0,
    shy = 0;
  function stage(dt) {
    const w = sg_.clientWidth,
      h = sg_.clientHeight,
      big = w > 820,
      m = Math.max(0, (w - 1240) / 2) + Math.max(16, w * 0.03),
      of = OFI_();
    if (OFI) OFI.frame(dt);
    if (of) {
      OFI.render(sg_, dt);
      return;
    }
    sugere();
    const st = [w, h, cat].join(),
      BW = 158;
    if (stw !== st) {
      stw = st;
      $("tags").hidden = !!cat;
      const y0 = { l: h * 0.36, r: h * 0.2 },
        n = { l: 0, r: 0 };
      GR.forEach(([k, , l]) => {
        $("g_" + k).style.cssText = big
          ? `left:${l === "l" ? m : w - m - BW}px;top:${y0[l] + n[l]++ * Math.min(76, h * 0.145)}px;width:${BW}px`
          : "";
      });
    }
    const tx = big && cat ? -180 : 0,
      ty = big ? (cat ? h * 0.05 : h * 0.01) : cat ? h * 0.31 : h * 0.19,
      k = calm ? 1 : Math.min(1, dt * 7);
    shx += (tx - shx) * k;
    shy += (ty - shy) * (shy ? k : 1);
    const on = W.ok && mdl(sel) && W.studio(sg_, calm ? 1 : dt, shx, shy);
    if (!on || !big || cat) {
      $("lines").innerHTML = "";
      return;
    }
    $("lines").innerHTML = GR.map(([k, , l, a]) => {
      const p = W.point(a);
      if (!p || k === "acerto") return "";
      const b = $("g_" + k),
        x = parseFloat(b.style.left) + (l === "l" ? BW : 0),
        y = parseFloat(b.style.top) + 26;
      return `<path d="M${x} ${y}H${x + (l === "l" ? 26 : -26)}L${p[0].toFixed(1)} ${p[1].toFixed(1)}" fill="none" stroke="#b9b4ad" opacity=".35"/><circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.5" fill="#f3efe9" opacity=".85"/>`;
    }).join("");
  }
  // oficina: por enquanto só o Gol tem partes móveis
  let OFI = null;
  const OFI_ = () => OFI && OFI.ativa(),
    temOf = () => W.ok && window.OF && mdl(sel) && !bufs[sel] && !!OF.PARTES[C[sel].md];
  const ofi = (v) => {
    if (v) {
      if (!OFI) OFI = OF.Oficina(W, sg_, { s: () => s, muda: save, sai: () => ofi(0), som: clique });
      if (!W.info()) return;
      cat = "";
      ui(1);
      loja();
      OFI.entra();
    } else if (OFI_()) {
      OFI.sai();
      ui();
    }
    for (const k of ["ttl", "tags", "strip", "lines"]) $(k).style.display = v ? "none" : "";
    $("ofui").hidden = !v;
    stw = 0;
    sg_.style.cursor = "";
  };
  $("ofin").onclick = () => ofi(1);
  $("ofout").onclick = () => ofi(0);
  const clique = (v) => {
    sndOn();
    if (!A) return;
    const x = A.x,
      t = x.currentTime,
      o = x.createOscillator(),
      g = x.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(v ? 420 : 260, t);
    o.frequency.exponentialRampToValueAtTime(v ? 180 : 520, t + 0.09);
    g.gain.setValueAtTime(0.09, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
    o.connect(g).connect(x.destination);
    o.start(t);
    o.stop(t + 0.15);
  };
  // modelo do próprio jogador
  const idb = (m, fn) =>
    new Promise((ok, no) => {
      const o = indexedDB.open("garagem", 1);
      o.onupgradeneeded = () => o.result.createObjectStore("glb");
      o.onerror = no;
      o.onsuccess = () => {
        const t = o.result.transaction("glb", m),
          q = fn(t.objectStore("glb"));
        t.oncomplete = () => ok(q.result);
        t.onerror = no;
      };
    });
  $("glbf").onchange = async (e) => {
    const F = e.target.files[0];
    e.target.value = "";
    if (!F || !W.ok) return;
    const i = sel,
      b = await F.arrayBuffer(),
      old = bufs[i];
    try {
      const g = await W.load("t" + Date.now(), b.slice(0));
      bufs[i] = b;
      await W.load("u" + i + "x", b.slice(0));
      C[i].alt3 = 1;
      idb("readwrite", (o) => o.put(b, i)).catch(() => {});
      location.hash = "";
      MV[i] = (MV[i] || 0) + 1;
      ui(1);
      $("mnote").textContent =
        `Modelo carregado: ${f(g.userData.tris)} triângulos, ${g.userData.wheels === 2 ? "rodas girando" : "sem rodas separadas"}. Se ficou de costas, me avise no chat.`;
    } catch (x) {
      bufs[i] = old;
      if (!old) delete bufs[i];
      console.error(x);
      $("mnote").textContent = "Não consegui abrir esse arquivo. Ele precisa ser .glb.";
    }
  };
  const MV = {};
  if (W.ok)
    C.forEach((_, i) =>
      idb("readonly", (o) => o.get(i))
        .then((b) => {
          if (b) {
            bufs[i] = b;
            if (i === sel) ui(1);
          }
        })
        .catch(() => {}),
    );
  // carreira
  const rcfg = (i, o) => {
    const c = C[i],
      s = { ...stock(c), ...o };
    s.p = {};
    s.tbx = o.mx;
    if (o.mx) {
      const t = I.filter((x) => x.c === "turbina" && x.mx >= o.mx).sort((a, b) => a.mx - b.mx)[0];
      s.p.turbina = t.i;
      s.p.intercooler = I.find((x) => x.c === "intercooler" && x.mx >= Math.min(1300, o.mx)).i;
    }
    s.b = o.b || c.b0;
    s.inj = 2400;
    s.pump = 2000;
    s.clt = 999;
    s.ecu = 1;
    s.cx = 1e9;
    s.gs = 1;
    s.fmx = 9999;
    s.forj = 1;
    s.cam = o.cam || 0;
    s.ex = o.ex || 0;
    s.mu = o.mu || 1.05;
    s.al = o.al || 0;
    s.fd = c.fd * (o.fk || 1);
    s.tw = o.tw || 1;
    s.fu = o.b > 1 ? 2 : 0;
    tune(c, s);
    s.e.tc = o.tc || 0;
    s.e.two = o.two || 3500;
    s.e.st = o.st || 280;
    return s;
  };
  const CAP = [
    {
      n: "Pista do bairro",
      len: 201,
      sky: 0,
      d: "Tarde de domingo, todo mundo de carro de rua.",
      r: [
        { n: "Nando", i: 0, col: "#8d9198", p: 900, rt: 0.42, o: { al: -190 } },
        { n: "Bia", i: 0, col: "#1f7a4a", p: 1300, rt: 0.34, o: { ex: 1 } },
        { n: "Seu Olavo", i: 1, col: "#e2a017", p: 1900, rt: 0.36, o: { al: -250 } },
        { n: "Cabeça", i: 0, col: "#1c1d20", p: 4200, rt: 0.27, o: { b: 0.6, mx: 250, ex: 1, mu: 1.15 } },
      ],
    },
    {
      n: "Copa regional",
      len: 402,
      sky: 1,
      d: "Fim de tarde, primeira vez nos 402.",
      r: [
        { n: "Tati", i: 1, col: "#c4161c", p: 3200, rt: 0.32, o: { ex: 1, al: -60 } },
        { n: "Marcão", i: 0, col: "#e9e4da", p: 4200, rt: 0.28, o: { b: 0.8, mx: 250, ex: 1, mu: 1.15 } },
        { n: "Dona Lurdes", i: 1, col: "#2b4fd6", p: 5500, rt: 0.24, o: { b: 0.3, mx: 290, ex: 1, mu: 1.05 } },
        { n: "Tonho do Skyline", i: 8, col: "#2b4fd6", p: 14000, rt: 0.22, o: {} },
      ],
    },
    {
      n: "Arrancada noturna",
      len: 402,
      sky: 2,
      d: "Holofote ligado e pista fria.",
      r: [
        { n: "Juninho", i: 0, col: "#c4161c", p: 8000, rt: 0.24, o: { b: 1.3, mx: 360, ex: 2, cam: 1, mu: 1.5, al: 80, tc: 14 } },
        { n: "Alemão", i: 1, col: "#1c1d20", p: 10500, rt: 0.21, o: { b: 0.7, mx: 420, ex: 2, mu: 1.3 } },
        { n: "Karina", i: 8, col: "#e9e4da", p: 14000, rt: 0.19, o: { b: 1.2, mx: 650, ex: 2, mu: 1.15 } },
        { n: "Professor", i: 8, col: "#1c1d20", p: 32000, rt: 0.17, o: { b: 1.3, mx: 650, ex: 2, mu: 1.3, st: 200 } },
      ],
    },
    {
      n: "Nacional turbo",
      len: 402,
      sky: 3,
      d: "Os melhores do país, com carro só de pista.",
      r: [
        {
          n: "Zé Boost",
          i: 0,
          col: "#e2a017",
          p: 24000,
          rt: 0.18,
          o: { b: 1.8, mx: 650, ex: 2, cam: 1, mu: 1.75, al: 170, tw: 1.22, tc: 10, two: 5000, st: 140 },
        },
        { n: "Rafa", i: 1, col: "#1f7a4a", p: 32000, rt: 0.16, o: { b: 1.1, mx: 650, ex: 2, cam: 1, mu: 1.5, al: 60, st: 180 } },
        { n: "Vic", i: 8, col: "#c4161c", p: 42000, rt: 0.15, o: { b: 1.7, mx: 650, ex: 2, mu: 1.5, al: 130, st: 150 } },
        {
          n: "Barão",
          i: 8,
          col: "#8d9198",
          p: 110000,
          rt: 0.13,
          o: { b: 1.8, mx: 750, ex: 2, cam: 1, mu: 1.5, al: 170, st: 140 },
        },
      ],
    },
    {
      n: "Final dos campeões",
      len: 402,
      sky: 4,
      d: "Uma noite, quatro lendas.",
      r: [
        {
          n: "Mestre Dirceu",
          i: 0,
          col: "#2b4fd6",
          p: 80000,
          rt: 0.12,
          o: { b: 2.3, mx: 750, ex: 2, cam: 2, mu: 1.75, al: 290, tw: 1.22, tc: 7, st: 120, two: 5600 },
        },
        { n: "Japa", i: 8, col: "#e2a017", p: 120000, rt: 0.12, o: { b: 2, mx: 750, ex: 2, cam: 1, mu: 1.6, al: 180, st: 120 } },
        {
          n: "Índio",
          i: 1,
          col: "#c4161c",
          p: 180000,
          rt: 0.11,
          o: { b: 1.7, mx: 950, ex: 2, cam: 2, mu: 1.75, al: 200, tw: 1.22, tc: 12, st: 120, two: 4200 },
        },
        {
          n: "A Lenda",
          i: 8,
          col: "#1c1d20",
          p: 600000,
          rt: 0.1,
          o: { b: 2.4, mx: 950, ex: 2, cam: 2, mu: 1.75, al: 260, st: 120, two: 6000 },
        },
      ],
    },
  ];
  CAP.forEach((k, a) =>
    k.r.forEach((x, b) => {
      x.cp = k;
      x.id = a + "-" + b;
    }),
  );
  const rset = (x) => {
    if (!x.et) {
      x.s = rcfg(x.i, x.o);
      const L = x.cp.len === 201 ? 201.2 : 402.4;
      x.et = sim(C[x.i], x.s, L).m[x.cp.len];
      x.cv = peak(C[x.i], x.s).p;
    }
    return x;
  };
  let chv = -1;
  $("chl").onclick = (e) => {
    const b = e.target.closest("[data-h]");
    if (b) {
      chv = +b.dataset.h;
      fill();
    }
  };
  function fill() {
    $("chn").textContent = free ? "Oficina livre" : car.ch < CAP.length ? `Capítulo ${car.ch + 1}, ${CAP[car.ch].n}` : "Campeão";
    $("cash").textContent = free ? "Tudo liberado" : rs(car.m);
    $("clead").textContent = free
      ? "Você está na oficina livre. Volte para a carreira na tela de carros para ganhar dinheiro."
      : "Vença os rivais, ganhe dinheiro, compre peças e carros. O último de cada capítulo abre o próximo. Corridas vencidas pagam 40% se você repetir.";
    if (chv < 0 || chv > car.ch) chv = Math.min(car.ch, CAP.length - 1);
    const k = CAP[chv];
    $("chl").innerHTML = CAP.map(
      (k, a) => `<button data-h="${a}" aria-pressed="${a === chv}" ${a > car.ch ? "disabled" : ""}>${k.n}</button>`,
    ).join("");
    $("chs").innerHTML =
      `<p class="note" style="margin-bottom:12px">Capítulo ${chv + 1}. ${k.d} Corrida de ${k.len} metros.</p><div class="rv">${k.r
        .map((x, b) => {
          rset(x);
          const w = car.won.includes(x.id),
            ab = b === 0 || car.won.includes(chv + "-" + (b - 1));
          return `<article><h3>${x.n}</h3><span class="note"><i style="background:${x.col}"></i>${C[x.i].n}, ${f(x.cv)} cv</span><span class="t">${f(x.et, 2)} s</span><span>${rs(w ? x.p * 0.4 : x.p)}<br><span class="note">${w ? "já vencido" : "prêmio"}</span></span><button data-r="${x.id}" class="${!w && ab ? "go" : ""}" ${ab && !free ? "" : "disabled"}>${w ? "Correr de novo" : ab ? "Correr" : "Vença o anterior"}</button></article>`;
        })
        .join("")}</div>`;
    $("glead").textContent = free
      ? "Na oficina livre todos os carros e peças são seus."
      : "Cada carro tem suas próprias peças e seu próprio acerto.";
    $("cgs").innerHTML = C.map((k, i) => {
      const o = free || car.own[i];
      return `<article><div><h2>${k.n}</h2><span class="note">${k.m}, ${f(k.cv)} cv, ${f(k.w)} kg. ${mdl(i) ? "Com modelo 3D" : "Ainda sem modelo 3D"}${[1, 4, 5, 7, 8].includes(i) && !o ? ", preço estimado" : ""}</span></div><span class="t">${o ? "É seu" : rs(k.pr)}</span><button data-k="${i}" class="${o ? "" : "go"}" ${i === sel || (!o && car.m < k.pr) ? "disabled" : ""}>${i === sel ? "Na garagem" : o ? "Usar este" : car.m < k.pr ? "Falta " + rs(k.pr - car.m) : "Comprar"}</button></article>`;
    }).join("");
    $("mode").textContent = free ? "Voltar para a carreira" : "Abrir a oficina livre";
    $("dic").hidden = !car.sd;
    $("mnote").textContent = free
      ? "A carreira fica guardada enquanto você testa."
      : "Na oficina livre tudo está liberado, para testar sem mexer na carreira.";
  }
  $("chs").onclick = (e) => {
    const b = e.target.closest("[data-r]");
    if (b) {
      const [a, d] = b.dataset.r.split("-");
      go(rset(CAP[a].r[d]));
    }
  };
  $("cgs").onclick = (e) => {
    const b = e.target.closest("[data-k]");
    if (!b) return;
    const i = +b.dataset.k;
    if (!free && !car.own[i]) {
      if (!pay(C[i].pr)) return;
      car.own[i] = 1;
    }
    sel = i;
    pull = 0;
    ui();
    nav("garage");
  };
  $("dic").onclick = () => {
    delete car.sd;
    fill();
  };
  $("mode").onclick = () => {
    save();
    free = !free;
    pon();
    ui();
    fill();
  };
  let rst = 0;
  $("reset").onclick = () => {
    if (!rst) {
      rst = 1;
      $("reset").textContent = "Toque de novo para apagar tudo";
      setTimeout(() => {
        rst = 0;
        $("reset").textContent = "Recomeçar a carreira";
      }, 4000);
      return;
    }
    car = nova();
    free = false;
    pon();
    ui();
    fill();
  };
  function nav(k) {
    if (OFI_()) ofi(0);
    if (k === "ecu") openEcu(tab);
    else {
      show(k);
      if (k === "garage") ui();
      else fill();
    }
  }
  document.querySelectorAll("#hd [data-go]").forEach(
    (b) =>
      (b.onclick = () => {
        nav(b.dataset.go);
        if (b.dataset.go === "garage" && cat) abre("");
      }),
  );
  function fit(cv) {
    const d = Math.min(devicePixelRatio || 1, cv.id === "view" ? 1.25 : 2),
      w = cv.clientWidth,
      h = cv.clientHeight;
    if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) {
      cv.width = Math.round(w * d);
      cv.height = Math.round(h * d);
    }
    const g = cv.getContext("2d");
    g.setTransform(d, 0, 0, d, 0, 0);
    return [g, w, h];
  }
  const FT = '"Barlow Condensed","Arial Narrow",sans-serif';
  function dyno() {
    const [g, w, h] = fit($("dyno"));
    if (!w) return;
    g.clearRect(0, 0, w, h);
    if (!s) return;
    const P = peak(c, s),
      L = 40,
      B = 30,
      T = 26,
      mx = Math.ceil(Math.max(P.p, P.k * 6) / 50 + 0.4) * 50,
      rx = 9000,
      X = (r) => L + ((r - 1000) / (rx - 1000)) * (w - L - 12),
      Y = (v) => h - B - (v / mx) * (h - B - T);
    g.font = "14px " + FT;
    g.fillStyle = "#c2b2a2";
    g.strokeStyle = "#3a3533";
    g.lineWidth = 1;
    const st = mx > 500 ? 200 : mx > 250 ? 100 : 50;
    for (let v = 0; v <= mx; v += st) {
      g.beginPath();
      g.moveTo(L, Y(v));
      g.lineTo(w - 12, Y(v));
      g.stroke();
      g.textAlign = "right";
      g.fillText(v, L - 6, Y(v) + 5);
    }
    g.textAlign = "center";
    for (let r = 1000; r < 9000; r += 2000) g.fillText(f(r), X(r) + (r === 1000 ? 12 : 0), h - 9);
    g.textAlign = "right";
    g.fillText("rpm", w - 12, h - 9);
    const line = (z, fn, col, wd, ds, top) => {
      g.beginPath();
      for (let r = 1000; r <= top; r += 60) g.lineTo(X(r), Y(fn(torque(c, z, r), r)));
      g.strokeStyle = col;
      g.lineWidth = wd;
      g.setLineDash(ds);
      g.stroke();
      g.setLineDash([]);
    };
    const pw = (t, r) => (t * r) / 716.2,
      end = pull ? 1000 + (s.e.cut - 1000) * Math.min(1, pull) : s.e.cut;
    line(STK[sel], pw, "#a08f82", 2, [5, 5], c.cut);
    line(s, (t) => t * 6, "#ff7a5c", 3, [], end);
    line(s, pw, "#ffc93c", 4, [], end);
    g.textAlign = "left";
    g.fillStyle = "#ffc93c";
    g.fillText("Potência (cv)", L + 8, 17);
    g.fillStyle = "#ff7a5c";
    g.fillText("Torque (×6)", L + 98, 17);
    g.fillStyle = "#c2b2a2";
    g.fillText("Original (cv)", L + 178, 17);
  }
  let ang = 0;
  const smoke = [];
  function engine(dt, rpm) {
    const [g, w, h] = fit($("eng"));
    if (!w || !s) return;
    ang = (ang + rpm * 0.035 * dt * 6) % 720;
    g.clearRect(0, 0, w, h);
    const n = c.cyl,
      cw = Math.min((w - 150) / n, h * 0.36),
      x0 = (w - cw * n) / 2 - (s.b ? 18 : 0),
      top = h * 0.24,
      cy = h * 0.8,
      bw = cw * 0.74 * cl(c.bore / 90, 0.85, 1.12),
      th = (h * 0.052 * c.str) / 86,
      rod = h * 0.3;
    g.fillStyle = "#050404";
    g.beginPath();
    g.ellipse(w / 2, h * 0.955, cw * n * 0.6, h * 0.035, 0, 0, 7);
    g.fill();
    // cárter, bloco, cabeçote, tampa
    g.fillStyle = "#3b3634";
    g.beginPath();
    g.moveTo(x0 - 12, cy - h * 0.07);
    g.lineTo(x0 + cw * n + 12, cy - h * 0.07);
    g.lineTo(x0 + cw * n - 6, h * 0.94);
    g.lineTo(x0 + 6, h * 0.94);
    g.fill();
    let G = g.createLinearGradient(0, top, 0, cy);
    G.addColorStop(0, "#aaa49c");
    G.addColorStop(1, "#6d6862");
    g.fillStyle = G;
    g.fillRect(x0 - 12, top, cw * n + 24, cy - top - h * 0.05);
    g.fillStyle = "#c9c3b8";
    g.fillRect(x0 - 12, top - h * 0.075, cw * n + 24, h * 0.08);
    g.fillStyle = "#2b2523";
    g.beginPath();
    g.roundRect(x0 - 4, top - h * 0.15, cw * n + 8, h * 0.08, 6);
    g.fill();
    g.fillStyle = "#f4eadc";
    g.font = `700 ${Math.max(13, h * 0.05)}px ${FT}`;
    g.textAlign = "center";
    g.fillText(c.m.split(",")[0], x0 + (cw * n) / 2, top - h * 0.093);
    for (let i = 0; i < n; i++) {
      const cx = x0 + cw * (i + 0.5),
        a = (ang - FIRE[n][i] + 720) % 720,
        r = (a * Math.PI) / 180,
        px = cx + Math.sin(r) * th,
        py = cy - Math.cos(r) * th,
        wy = py - Math.sqrt(rod * rod - (px - cx) ** 2),
        ct = top + 2;
      g.fillStyle = "#1d1817";
      g.fillRect(cx - bw / 2, ct, bw, cy - ct);
      const ph = a < 180 ? 0 : a < 360 ? 1 : a < 540 ? 2 : 3; // explosão, escape, admissão, compressão
      g.fillStyle =
        ph === 0 ? `rgba(255,${(190 - a * 0.7) | 0},60,${1 - a / 200})` : ph === 1 ? "#5b4b45" : ph === 2 ? "#456a80" : "#66808f";
      g.fillRect(cx - bw / 2, ct, bw, Math.max(0, wy - h * 0.05 - ct));
      for (const [k, o] of [
        [-1, ph === 2],
        [1, ph === 1],
      ]) {
        const vy = ct + (o ? h * 0.028 : 0);
        g.fillStyle = "#e9e2d6";
        g.fillRect(cx + k * bw * 0.24 - 1.5, vy - h * 0.07, 3, h * 0.07);
        g.fillRect(cx + k * bw * 0.24 - bw * 0.16, vy, bw * 0.32, 3);
      }
      g.fillStyle = "#fff";
      g.fillRect(cx - 2, ct - h * 0.03, 4, h * 0.04);
      g.fillStyle = "#2b2523";
      g.beginPath();
      g.arc(cx, cy, th * 1.75, 0, 7);
      g.fill();
      g.strokeStyle = s.forj ? "#ffc93c" : "#d5cdc1";
      g.lineWidth = Math.max(5, bw * 0.14);
      g.lineCap = "round";
      g.beginPath();
      g.moveTo(cx, wy);
      g.lineTo(px, py);
      g.stroke();
      g.fillStyle = s.forj ? "#f3d9a0" : "#ded8ce";
      g.fillRect(cx - bw / 2 + 2, wy - h * 0.05, bw - 4, h * 0.09);
      g.fillStyle = "#5d5650";
      g.fillRect(cx - bw / 2 + 2, wy - h * 0.035, bw - 4, 2);
      g.fillRect(cx - bw / 2 + 2, wy - h * 0.022, bw - 4, 2);
      g.beginPath();
      g.arc(cx, wy, bw * 0.07, 0, 7);
      g.fill();
      g.fillStyle = "#efe8dc";
      g.beginPath();
      g.arc(px, py, Math.max(4, bw * 0.1), 0, 7);
      g.fill();
      g.fillStyle = "#8b847b";
      g.beginPath();
      g.arc(cx, cy, Math.max(4, bw * 0.09), 0, 7);
      g.fill();
    }
    if (s.b) {
      const R = h * (0.075 + s.b * 0.022),
        tx = x0 + cw * n + 16 + R,
        ty = top + h * 0.16;
      g.strokeStyle = "#8a5a3c";
      g.lineWidth = h * 0.055;
      g.beginPath();
      g.moveTo(x0 + cw * n + 4, top - h * 0.03);
      g.quadraticCurveTo(tx, top - h * 0.04, tx, ty);
      g.stroke();
      g.fillStyle = "#d8d1c6";
      g.beginPath();
      g.arc(tx, ty, R, 0, 7);
      g.fill();
      g.fillStyle = "#2b2523";
      g.beginPath();
      g.arc(tx, ty, R * 0.62, 0, 7);
      g.fill();
      g.strokeStyle = "#f4eadc";
      g.lineWidth = 2;
      for (let k = 0; k < 8; k++) {
        const q = ang * 0.05 + (k * Math.PI) / 4;
        g.beginPath();
        g.moveTo(tx, ty);
        g.quadraticCurveTo(
          tx + Math.cos(q) * R * 0.4,
          ty + Math.sin(q) * R * 0.4,
          tx + Math.cos(q + 0.5) * R * 0.57,
          ty + Math.sin(q + 0.5) * R * 0.57,
        );
        g.stroke();
      }
      g.fillStyle = "#fff";
      g.font = `600 15px ${FT}`;
      g.textAlign = "center";
      g.fillText(f(s.b, 1) + " bar", tx, ty + R + 18);
    }
  }

  // ---------- som
  let A;
  function sndOn() {
    if (A) {
      A.x.resume();
      return;
    }
    try {
      const x = new (window.AudioContext || webkitAudioContext)(),
        o = [1, 0.5, 2].map((m, i) => {
          const o = x.createOscillator(),
            g = x.createGain();
          o.type = i === 1 ? "square" : "sawtooth";
          g.gain.value = [0.5, 0.35, 0.15][i];
          o.connect(g);
          o.start();
          return { o, g, m };
        }),
        lp = x.createBiquadFilter(),
        ws = x.createWaveShaper(),
        v = x.createGain(),
        w = x.createOscillator(),
        wg = x.createGain(),
        nb = x.createBuffer(1, x.sampleRate, x.sampleRate),
        d = nb.getChannelData(0),
        ns = x.createBufferSource(),
        bp = x.createBiquadFilter(),
        ng = x.createGain();
      ws.curve = Float32Array.from({ length: 257 }, (_, i) => Math.tanh((i / 128 - 1) * 2.6));
      lp.type = "lowpass";
      o.forEach((k) => k.g.connect(ws));
      ws.connect(lp);
      lp.connect(v);
      v.gain.value = 0;
      v.connect(x.destination);
      w.connect(wg);
      wg.gain.value = 0;
      wg.connect(x.destination);
      w.start();
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      ns.buffer = nb;
      ns.loop = true;
      bp.type = "bandpass";
      bp.frequency.value = 950;
      bp.Q.value = 5;
      ns.connect(bp);
      bp.connect(ng);
      ng.gain.value = 0;
      ng.connect(x.destination);
      ns.start();
      A = { x, o, lp, v, w, wg, ng };
    } catch (e) {}
  }
  function snd(r, th, sq, vol) {
    if (!A) return;
    const t = A.x.currentTime,
      fr = Math.max(8, (r / 120) * c.cyl);
    A.o.forEach((k) => k.o.frequency.setTargetAtTime(fr * k.m, t, 0.015));
    A.lp.frequency.setTargetAtTime(250 + th * 1500 + r * 0.22, t, 0.03);
    A.v.gain.setTargetAtTime(vol * (0.045 + th * 0.075), t, 0.03);
    A.w.frequency.setTargetAtTime(1800 + r * 0.85, t, 0.08);
    A.wg.gain.setTargetAtTime(vol * th * Math.min(s.b, 2) * 0.009 * ss(2000, 4500, r), t, 0.12);
    A.ng.gain.setTargetAtTime(vol * sq * 0.2, t, 0.04);
  }

  // ---------- pista
  let q = null,
    gh,
    ph,
    clock,
    green,
    react,
    gas = 0,
    rec = null,
    foul = false,
    off = 0;
  let rv = null,
    LEN = 402.34,
    KM = "402",
    rgo = 0,
    last_ = null;
  async function go(e) {
    sndOn();
    if (!e || e.type) rv = null;
    else rv = e;
    last_ = rv;
    if (s.fora && Object.keys(s.fora).length) {
      nav("garage");
      say2(
        "Faltam peças no motor: " +
          Object.keys(s.fora)
            .map((k) => OF.PECAS[k].n.toLowerCase())
            .join(", ") +
          ". Monte na oficina.",
      );
      return;
    }
    if (!free && car.brk[sel]) {
      say2(CP[BK[car.brk[sel]]][0] + " quebrou. Conserte antes de correr.");
      nav("garage");
      return;
    }
    LEN = rv && rv.cp.len === 201 ? 201.17 : 402.34;
    KM = LEN < 300 ? "201" : "402";
    show("track");
    $("slip").hidden = true;
    gas = 0;
    ph = "load";
    q = null;
    if (W.ok) {
      $("ldg").hidden = false;
      try {
        await W.setup({
          ch: rv ? rv.cp.sky : 1,
          len: LEN,
          me: mdl(sel),
          col: s.col,
          buf: bufs[sel],
          rv: rv ? C[rv.i].md : mdl(sel) && C[sel].md,
          rcol: rv ? rv.col : "#8d9198",
        });
      } catch (x) {
        console.error(x);
      }
      $("ldg").hidden = true;
      if ($("track").hidden) return;
    }
    $("camb").hidden = !W.ok || !W.hasMe();
    q = start();
    if (!free) q.w0 = { ...gasto() };
    gh = start();
    gh.rpm = 3500;
    rgo = rv ? rv.rt + Math.random() * 0.06 : 0;
    rec = [];
    rt = 0;
    ph = "tree";
    clock = 0;
    green = 3 + Math.random() * 1.2;
    react = null;
    foul = false;
    smoke.length = 0;
    $("shift").textContent = "Largar";
    $("nos").hidden = !s.n;
    rot();
  }
  let rt = 0;
  const show = (id) => {
    for (const k of ["garage", "ecu", "career", "cars", "track"]) $(k).hidden = k !== id;
    $("hd").hidden = id === "track";
    document
      .querySelectorAll("#hd [data-go]")
      .forEach((b) => (b.dataset.go === id ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current")));
    scrollTo(0, 0);
  };
  function home() {
    q = null;
    gas = 0;
    show("garage");
    snd(0, 0, 0, 0);
    ui();
  }
  const nos = () => {
    if (q && s.n && ph !== "end") q.no = !q.no;
  };
  function shift() {
    if (!q) return;
    if (ph === "tree") {
      q.gear = 1;
      react = clock - green;
      foul = react < 0;
      ph = "run";
      $("shift").textContent = "Subir marcha";
    } else if (ph === "run") up(c, q, s);
  }
  $("race").onclick = () => go();
  $("camb").onclick = () => W.chase(!W.chase());
  $("back").onclick = () => {
    const r = rv;
    home();
    if (r) nav("career");
  };
  $("auto").onclick = () => {
    auto = !auto;
    rot();
    save();
  };
  $("nos").addEventListener("pointerdown", (e) => {
    e.preventDefault();
    nos();
  });
  $("shift").addEventListener("pointerdown", (e) => {
    e.preventDefault();
    shift();
  });
  const gb = $("gas");
  gb.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    gas = 1;
    try {
      gb.setPointerCapture(e.pointerId);
    } catch (_) {}
  });
  for (const k of ["pointerup", "pointercancel"]) gb.addEventListener(k, () => (gas = 0));
  addEventListener("keydown", (e) => {
    if (!q) return;
    if (["ArrowUp", "KeyW"].includes(e.code)) {
      gas = 1;
      e.preventDefault();
    }
    if ((e.code === "Space" || e.code === "ArrowRight") && !e.repeat && ph !== "end") {
      e.preventDefault();
      shift();
    }
    if (e.code === "Escape") $("back").click();
    if (e.code === "KeyR" && ph !== "load") go(rv);
    if (e.code === "KeyC") $("camb").click();
    if (e.code === "KeyN" && !e.repeat) nos();
  });
  addEventListener("keyup", (e) => {
    if (["ArrowUp", "KeyW"].includes(e.code)) gas = 0;
  });
  addEventListener("blur", () => (gas = 0));
  function finish() {
    ph = "end";
    const m = q.m,
      T = m[KM],
      why = q.dead ? Object.entries(q.dm).sort((a, b) => b[1] - a[1])[0][0] : "";
    addLog(rec, q.dead ? pq(q)[0].toLowerCase() : T ? f(T, 3) + " s" + (rv ? " x " + rv.n : "") : "pista", m);
    const g = sim(rv ? C[rv.i] : c, rv ? rv.s : STK[sel], LEN + 0.1).m,
      ok = !foul && !q.dead && T,
      win = rv && ok && react + T < rgo + g[KM];
    let nw = false,
      pz = 0,
      cap = false,
      custo_ = 0;
    if (ok && KM === "402" && (!bests["n" + sel] || T < bests["n" + sel])) {
      bests["n" + sel] = T;
      nw = true;
    }
    if (rv && !free) {
      const w = car.won.includes(rv.id);
      if (win) {
        pz = Math.round(w ? rv.p * 0.4 : rv.p);
        if (!w) {
          car.won.push(rv.id);
          if (rv.id === car.ch + "-3") {
            car.ch++;
            cap = true;
          }
        }
      } else pz = Math.round(rv.p * 0.12);
      car.m += pz;
    }
    if (s.n && !free) {
      s.nb[s.p.nitro] = Math.max(0, s.nk - q.nu);
      s.nk = s.nb[s.p.nitro];
    }
    if (q.dead && !free) car.brk[sel] = { motor: 1, cambio: 2, embreagem: 3, turbina: 4 }[quem(q)];
    if (!free) {
      const g = gasto(),
        D = q.dm;
      g.motor = Math.min(1, g.motor + D.pot + D.kn + D.egt + D.rev);
      g.cambio = Math.min(1, g.cambio + D.cx);
      g.embreagem = Math.min(1, g.embreagem + D.emb);
      g.turbina = Math.min(1, g.turbina + D.tb);
    }
    save();
    const R = (n, a, b, d = 2) => `<tr><td>${n}</td><td>${a ? f(a, d) : "–"}</td><td>${b ? f(b, d) : "–"}</td></tr>`;
    $("slip").innerHTML =
      `<h2>${q.dead ? pq(q)[0] : foul ? "Queimou a largada" : rv ? (win ? (cap ? "Capítulo vencido" : "Você ganhou") : rv.n + " ganhou") : nw ? "Novo recorde" : KM + " metros"}</h2>${pz ? `<p class="pz">+ ${rs(pz)}</p>` : ""}${cap ? `<p style="margin-bottom:8px">${car.ch < CAP.length ? `Abriu o capítulo ${car.ch + 1}, ${CAP[car.ch].n}.` : "Você é o campeão. Não sobrou ninguém para vencer."}</p>` : ""}<table><tr><th>${c.n}</th><th>Você</th><th>${rv ? rv.n : "Original"}</th></tr>${R("Reação (s)", react > 0 ? react : 0, rgo, 3)}${R("18 m (s)", m["60"], g["60"])}${R("0 a 100 (s)", m.cem, g.cem)}${KM === "402" ? R("201 m (s)", m["201"], g["201"]) : ""}${R(KM + " m (s)", T, g[KM], 3)}${R("Final (km/h)", m["v" + KM], g["v" + KM], 0)}</table>${q.dead ? `<p>${pq(q)[1]}</p>` : q.safe ? `<p>A proteção cortou a pressão: ${q.safe}. Abra o log.</p>` : ""}<div class="seg"><button class="go" id="again">${q.dead && !free ? "Consertar" : "De novo"}</button><button id="slog">Ver log</button><button id="tune">${rv ? "Carreira" : "Garagem"}</button></div>`;
    $("slip").hidden = false;
    const r = rv;
    $("again").onclick = () => (q.dead && !free ? home() : go(r));
    $("tune").onclick = () => {
      home();
      if (r) nav("career");
    };
    $("slog").onclick = () => {
      home();
      openEcu("log");
    };
  }
  // relógios e tela da injeção, pintados em textura
  // mostrador com fundo guardado, para redesenhar só o ponteiro
  const FACE = {};
  function dial(g, x, y, r, v, max, red, step, lab) {
    const key = [r, max, red, step, lab].join();
    let c = FACE[key];
    if (!c) {
      c = FACE[key] = document.createElement("canvas");
      c.width = c.height = r * 2 + 8;
      const k = c.getContext("2d"),
        o = r + 4,
        A = (t) => Math.PI * (0.75 + 1.5 * t);
      const b = k.createRadialGradient(o, o, r * 0.2, o, o, r);
      b.addColorStop(0, "#17181b");
      b.addColorStop(1, "#08090a");
      k.fillStyle = b;
      k.beginPath();
      k.arc(o, o, r, 0, 7);
      k.fill();
      k.strokeStyle = "#3b3e43";
      k.lineWidth = r * 0.022;
      k.stroke();
      if (red < 1) {
        k.strokeStyle = "#e0281e";
        k.lineWidth = r * 0.055;
        k.beginPath();
        k.arc(o, o, r * 0.925, A(red), A(1));
        k.stroke();
      }
      const n = Math.round(max / step);
      k.textAlign = "center";
      k.textBaseline = "middle";
      for (let i = 0; i <= n * 5; i++) {
        const t = i / (n * 5),
          a = A(t),
          M = i % 5 === 0;
        k.strokeStyle = t >= red ? "#ff5a4a" : "#eef1f4";
        k.lineWidth = M ? r * 0.026 : r * 0.012;
        k.beginPath();
        k.moveTo(o + Math.cos(a) * r * 0.93, o + Math.sin(a) * r * 0.93);
        k.lineTo(o + Math.cos(a) * r * (M ? 0.81 : 0.875), o + Math.sin(a) * r * (M ? 0.81 : 0.875));
        k.stroke();
        if (M) {
          k.fillStyle = t >= red ? "#ff6a5a" : "#eef1f4";
          k.font = `600 ${r * (max > 99 ? 0.145 : 0.2)}px ${FT}`;
          k.fillText(f((i / 5) * step), o + Math.cos(a) * r * 0.65, o + Math.sin(a) * r * 0.65);
        }
      }
      k.fillStyle = "#9aa1a8";
      k.font = `500 ${r * 0.12}px ${FT}`;
      k.fillText(lab, o, o - r * 0.3);
    }
    g.drawImage(c, x - r - 4, y - r - 4);
    const a = Math.PI * (0.75 + 1.5 * cl(v / max, 0, 1.02));
    g.save();
    g.translate(x, y);
    g.rotate(a);
    g.shadowColor = "#ff5a1e";
    g.shadowBlur = r * 0.06;
    g.fillStyle = "#ff6a2a";
    g.beginPath();
    g.moveTo(-r * 0.14, -r * 0.026);
    g.lineTo(r * 0.84, -r * 0.009);
    g.lineTo(r * 0.84, r * 0.009);
    g.lineTo(-r * 0.14, r * 0.026);
    g.fill();
    g.restore();
    g.fillStyle = "#1d1f22";
    g.beginPath();
    g.arc(x, y, r * 0.105, 0, 7);
    g.fill();
    g.strokeStyle = "#34373b";
    g.lineWidth = r * 0.015;
    g.stroke();
  }
  function paint(g, e) {
    const red = s.e.cut,
      mx = Math.ceil(red / 1000 + 0.5),
      kmh = (q.v + q.slip) * 3.6;
    g.fillStyle = "#050506";
    g.fillRect(0, 0, 1024, 400);
    dial(g, 262, 204, 184, q.rpm / 1000, mx, red / 1000 / mx, 1, "rpm ×1000");
    dial(g, 762, 204, 184, kmh, 260, 1, 20, "km/h");
    if (s.b) dial(g, 512, 292, 86, Math.max(0, q.map), s.b > 1.4 ? 3 : 2, 1, 0.5, "bar");
    else dial(g, 512, 292, 86, 3, 4, 1, 1, "tanque");
    g.textAlign = "center";
    g.textBaseline = "alphabetic";
    g.fillStyle = "#0c1012";
    g.fillRect(462, 96, 100, 92);
    g.fillStyle = q.rpm > s.e.sh - 350 ? "#ff4b3a" : "#ffb347";
    g.font = `700 84px ${FT}`;
    g.fillText(q.gear || "N", 512, 172);
    g.fillStyle = "#eef1f4";
    g.font = `700 44px ${FT}`;
    g.fillText(f(kmh), 762, 322);
    g.fillText(f(q.rpm / 1000, 1), 262, 322);
    [
      ["#3ddc6a", 436, q.nit],
      ["#ffb347", 474, q.slip > 1.5],
      ["#ff3b30", 550, q.x1 && q.x1.kn > 0.5],
      ["#ff3b30", 588, q.safe || q.dead],
    ].forEach(([c_, x, on]) => {
      g.fillStyle = on ? c_ : "#1b1e21";
      g.beginPath();
      g.arc(x, 52, 11, 0, 7);
      g.fill();
    });
    const z = q.x1 || { lam: 1, ign: 0, duty: 0, kn: 0, tg: 1 };
    e.fillStyle = "#0a0d10";
    e.fillRect(0, 0, 420, 260);
    [
      ["Lambda", f(Math.min(z.lam, 1.99), 2), z.lam > z.tg + 0.08 && q.th > 0.5],
      ["Ponto", f(z.ign, 1) + "°", z.kn > 0.5],
      ["Bicos", f(Math.min(z.duty, 199)) + "%", z.duty > 95],
      ["Escape", f(q.egt) + "°", q.egt > 1000],
    ].forEach(([k, v, w], i) => {
      const x = (i % 2) * 210,
        y = (i >> 1) * 112;
      e.fillStyle = w ? "#7d1a12" : "#161b20";
      e.fillRect(x + 5, y + 5, 200, 102);
      e.fillStyle = "#9fb0bd";
      e.font = `500 27px ${FT}`;
      e.textAlign = "left";
      e.fillText(k, x + 18, y + 34);
      e.fillStyle = "#fff";
      e.font = `700 58px ${FT}`;
      e.fillText(v, x + 18, y + 90);
    });
    e.fillStyle = "#161b20";
    e.fillRect(5, 231, 410, 22);
    e.fillStyle = q.rpm > s.e.sh - 200 ? "#ff3420" : "#7cc4f2";
    e.fillRect(5, 231, 410 * cl(q.rpm / red, 0, 1), 22);
  }
  let hn = 0;
  const rot = () => {
    $("auto").textContent = auto ? "Troca automática" : "Troca manual";
    if (W.ok) $("graf").textContent = "Gráficos: " + { auto: "automático", leve: "leve", alto: "alto" }[W.graf()];
  };
  $("graf").hidden = !W.ok;
  $("graf").onclick = () => {
    W.graf({ auto: "leve", leve: "alto", alto: "auto" }[W.graf()]);
    rot();
  };
  function hud() {
    hn++;
    if (ph === "run" && hn % 2) return;
    if (hn % 30 === 0 && W.ok) $("fps").textContent = Math.round(W.fps()) + " fps";
    if (s.n) {
      const u = Math.max(0, ((s.nk - q.nu) / s.n.gk) * 100);
      $("nos").textContent = u > 0.5 ? "Nitro " + f(u) + "%" : "Garrafa vazia";
      $("nos").setAttribute("aria-pressed", !!q.nit || !!q.no);
    }
    const [g, w, h] = fit($("view"));
    if (!w) return;
    g.clearRect(0, 0, w, h);
    const mob = w < 620,
      bx = w * (mob ? 0.08 : 0.2),
      bl = w * (mob ? 0.84 : 0.6),
      by = 72;
    g.fillStyle = "#100e0ecc";
    g.fillRect(bx - 12, by - 10, bl + 24, 44);
    g.fillStyle = "#f3efe955";
    g.fillRect(bx, by + 4, bl, 3);
    const mk = (z, k, t) => {
      const x = bx + bl * cl(z / LEN, 0, 1);
      g.fillStyle = k;
      g.beginPath();
      g.arc(x, by + 5.5, 7, 0, 7);
      g.fill();
      g.font = "600 15px " + FT;
      const R = x > bx + bl * 0.75;
      g.textAlign = R ? "right" : "left";
      g.fillText(t, x + (R ? 6 : -6), by + 27);
    };
    mk(gh.x, "#b9b4ad", Math.abs(gh.x - q.x) < LEN * 0.17 ? "" : rv ? rv.n : "original");
    mk(q.x, "#ff5a4a", "você");
    if (W.chase() || mob) {
      const x = mob ? 14 : 24,
        y = mob ? 122 : h - 190;
      g.fillStyle = "#100e0ecc";
      g.fillRect(x, y, mob ? 112 : 170, mob ? 98 : 88);
      g.fillStyle = "#fff";
      g.textAlign = "left";
      g.font = `700 ${mob ? 34 : 44}px ${FT}`;
      g.fillText(f(q.v * 3.6), x + 10, y + (mob ? 34 : 42));
      g.font = `500 15px ${FT}`;
      g.fillStyle = "#b9b4ad";
      g.fillText("km/h, " + (q.gear ? q.gear + "ª" : "N"), x + 10, y + (mob ? 52 : 60));
      g.fillStyle = q.rpm > s.e.sh - 300 ? "#ff3420" : "#7cc4f2";
      g.fillRect(x + 10, y + (mob ? 62 : 68), (mob ? 92 : 150) * cl(q.rpm / s.e.cut, 0, 1), 9);
      if (mob && q.x1) {
        g.fillStyle = "#f3efe9";
        g.fillText(
          "λ " + f(Math.min(q.x1.lam, 1.99), 2) + (s.b ? "   " + f(Math.max(0, q.map), 1) + " bar" : ""),
          x + 10,
          y + 89,
        );
      }
    }
    const msg =
      ph === "tree"
        ? clock < green
          ? "Segure o acelerador e largue no verde"
          : "Vai!"
        : q.dead
          ? pq(q)[0]
          : foul && q.t < 2
            ? "Queimou a largada"
            : q.safe
              ? "Proteção: " + q.safe
              : q.nit && q.slip < 1.5 && q.t % 1.2 < 0.6
                ? "Nitro"
                : q.emb
                  ? "Embreagem patinando"
                  : q.slip > 1.5
                    ? "Patinando"
                    : !auto && q.rpm > s.e.sh - 350 && q.gear < gr(c, s).length
                      ? "Troca!"
                      : ph === "run"
                        ? f(q.t, 2) + " s"
                        : "";
    if (msg && ph !== "end") {
      g.textAlign = "center";
      g.lineWidth = 5;
      g.lineJoin = "round";
      g.strokeStyle = "#100e0e";
      g.fillStyle = "#fff";
      g.font = `700 ${Math.min(32, w * 0.056)}px ${FT}`;
      g.strokeText(msg, w / 2, by + 68);
      g.fillText(msg, w / 2, by + 68);
      if (ph === "tree" && !mob) {
        g.font = "600 18px " + FT;
        const t = "Seta para cima acelera, espaço larga e troca marcha, C muda a câmera" + (s.n ? ", N liga o nitro" : "");
        g.strokeText(t, w / 2, by + 96);
        g.fillText(t, w / 2, by + 96);
      }
    }
  }
  function gauge(g, x, y, r, v, max, red, lab, val, num) {
    g.fillStyle = "#100c0b";
    g.beginPath();
    g.arc(x, y, r, 0, 7);
    g.fill();
    g.strokeStyle = "#6b5d55";
    g.lineWidth = r * 0.05;
    g.stroke();
    const a = (k) => Math.PI * (0.75 + 1.5 * k);
    if (red < 1) {
      g.strokeStyle = "#e23b25";
      g.lineWidth = r * 0.09;
      g.beginPath();
      g.arc(x, y, r * 0.86, a(red), a(1));
      g.stroke();
    }
    g.strokeStyle = "#f4eadc";
    g.fillStyle = "#f4eadc";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = `600 ${r * 0.19}px ${FT}`;
    for (let i = 0; i <= num; i++) {
      const k = a(i / num);
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(x + Math.cos(k) * r * 0.8, y + Math.sin(k) * r * 0.8);
      g.lineTo(x + Math.cos(k) * r * 0.91, y + Math.sin(k) * r * 0.91);
      g.stroke();
      if (r > 38 && (num < 10 || !(i % 2)))
        g.fillText(f((max / num) * i, max < 5 ? 1 : 0), x + Math.cos(k) * r * 0.64, y + Math.sin(k) * r * 0.64);
    }
    g.font = `700 ${r * 0.34}px ${FT}`;
    g.fillText(val, x, y + r * 0.42);
    g.font = `500 ${Math.max(11, r * 0.17)}px ${FT}`;
    g.fillStyle = "#c2b2a2";
    g.fillText(lab, x, y + r * 0.72);
    const k = a(cl(v / max, 0, 1.03));
    g.strokeStyle = "#ff5a36";
    g.lineWidth = r * 0.055;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(x - Math.cos(k) * r * 0.12, y - Math.sin(k) * r * 0.12);
    g.lineTo(x + Math.cos(k) * r * 0.8, y + Math.sin(k) * r * 0.8);
    g.stroke();
    g.fillStyle = "#d5cdc1";
    g.beginPath();
    g.arc(x, y, r * 0.09, 0, 7);
    g.fill();
    g.textBaseline = "alphabetic";
  }
  function tree(g, x, b, h) {
    g.fillStyle = "#3a2430";
    g.fillRect(x - h * 0.025, b - h, h * 0.05, h);
    for (let i = 0; i < 4; i++) {
      const y = b - h * (1 - i * 0.09),
        r = h * (0.42 - i * 0.05);
      g.beginPath();
      g.moveTo(x - r, y - h * 0.05);
      g.quadraticCurveTo(x, y + h * 0.13, x + r, y - h * 0.05);
      g.quadraticCurveTo(x, y + h * 0.05, x - r, y - h * 0.05);
      g.fill();
    }
  }
  function view(dt) {
    if (
      W.ok &&
      W.race($("w3"), dt, {
        x: q.x,
        v: q.v,
        a: q.dead ? -3 : q.a,
        rpm: q.rpm,
        slip: q.slip,
        sh: q.sh,
        dead: q.dead,
        rx: gh.x,
        go: green - clock,
        foul,
        sred: s.e.sh,
        fwd: c.tr === "F",
        paint,
      })
    )
      return hud();
    const [g, w, h] = fit($("view"));
    if (!w) return;
    const mob = w < 620,
      sh = q.slip * 0.25 + q.v * 0.018,
      hy = h * (mob ? 0.36 : 0.4) + (Math.random() - 0.5) * sh + q.a * 0.7,
      cx = w / 2,
      F = h * 0.95,
      X = q.x;
    let G = g.createLinearGradient(0, 0, 0, hy);
    G.addColorStop(0, "#7c3b52");
    G.addColorStop(0.6, "#e2714a");
    G.addColorStop(1, "#ffc777");
    g.fillStyle = G;
    g.fillRect(0, 0, w, hy + 2);
    g.fillStyle = "#fff0bd";
    g.beginPath();
    g.arc(cx + w * 0.17, hy - h * 0.055, h * 0.05, 0, 7);
    g.fill();
    for (const [col, a, sd] of [
      ["#b7566a", 0.1, 1],
      ["#7c3b52", 0.055, 4],
    ]) {
      g.fillStyle = col;
      g.beginPath();
      g.moveTo(0, hy + 2);
      for (let i = 0; i <= w; i += 12)
        g.lineTo(i, hy - h * a * (0.75 + 0.4 * Math.sin((i / w) * 7 + sd) + 0.2 * Math.sin((i / w) * 17 + sd * 2)));
      g.lineTo(w, hy + 2);
      g.fill();
    }
    for (let i = 0; i < 13; i++)
      tree(g, (w * (i + 0.4)) / 13 + Math.sin(i * 9) * 14, hy + 3, h * (0.07 + 0.03 * Math.sin(i * 5)));
    g.fillStyle = "#5a4a35";
    g.fillRect(0, hy, w, h - hy);
    const H = 1.15,
      L = -2.6,
      pj = (x, y, z) => [cx + ((x - L) * F) / z, hy + ((H - y) * F) / z],
      quad = (x1, x2, z1, z2, col, y = 0) => {
        if (z2 < 1.2) return;
        z1 = Math.max(z1, 1.2);
        const a = pj(x1, y, z1),
          b = pj(x2, y, z1),
          d = pj(x2, y, z2),
          e = pj(x1, y, z2);
        g.fillStyle = col;
        g.beginPath();
        g.moveTo(...a);
        g.lineTo(...b);
        g.lineTo(...d);
        g.lineTo(...e);
        g.fill();
      };
    quad(-6, 6, 1, 900, "#4b4549");
    for (let k = Math.floor(X / 12) * 12; k < X + 240; k += 12) quad(-6, 6, k - X, k + 6 - X, "#514b4f");
    quad(-4.1, -3.3, 1, 420 - Math.min(X, 410), "#393438");
    quad(-1.9, -1.1, 1, 420 - Math.min(X, 410), "#393438");
    for (const x of [-5.9, -0.12, 5.7]) quad(x, x + 0.22, 1, 800, "#f1e6d6");
    for (const d of [0, 402.34])
      if (d - X > 1)
        for (let i = 0; i < 12; i++)
          for (let j = 0; j < 2; j++)
            quad(-6 + i, -5 + i, d - X + j * 1.2, d - X + j * 1.2 + 1.2, (i + j) % 2 ? "#f4eadc" : "#211a18");
    for (const sd of [-1, 1]) {
      const x = sd * 7.2,
        a = pj(x, 0.85, 1.2),
        b = pj(x, 0.85, 900),
        d = pj(x, 0.3, 900),
        e = pj(x, 0.3, 1.2);
      g.fillStyle = "#c9beb4";
      g.beginPath();
      g.moveTo(...a);
      g.lineTo(...b);
      g.lineTo(...d);
      g.lineTo(...e);
      g.fill();
    }
    for (let k = Math.floor(X / 25) * 25 + 300; k > X + 2; k -= 25)
      for (const sd of [-1, 1]) {
        const z = k - X,
          a = pj(sd * 8.4, 0, z),
          b = pj(sd * 8.4, 8, z),
          d = pj(sd * 6, 8.3, z);
        g.strokeStyle = "#33262a";
        g.lineWidth = Math.max(1, (F * 0.14) / z);
        g.beginPath();
        g.moveTo(...a);
        g.lineTo(...b);
        g.lineTo(...d);
        g.stroke();
        g.fillStyle = "#fff3c4";
        g.beginPath();
        g.arc(d[0], d[1], Math.max(1.4, (F * 0.2) / z), 0, 7);
        g.fill();
      }
    for (const m of [400, 300, 200, 100]) {
      const z = m - X;
      if (z > 2) {
        const a = pj(6.7, 2.6, z),
          b = pj(8.6, 1.3, z);
        g.fillStyle = "#b92b1b";
        g.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
        if (z < 130) {
          g.fillStyle = "#fff";
          g.textAlign = "center";
          g.font = `700 ${(b[1] - a[1]) * 0.75}px ${FT}`;
          g.fillText(m, (a[0] + b[0]) / 2, b[1] - (b[1] - a[1]) * 0.24);
        }
      }
    }
    {
      const z = 402.34 - X;
      if (z > 1.5) {
        const a = pj(-7.5, 7, z),
          b = pj(7.5, 5.5, z),
          e = pj(0, 0, z);
        g.fillStyle = "#211a18";
        g.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
        g.fillRect(a[0], a[1], (F * 0.3) / z, e[1] - a[1]);
        g.fillRect(b[0] - (F * 0.3) / z, a[1], (F * 0.3) / z, e[1] - a[1]);
        if (z < 200) {
          g.fillStyle = "#ffc93c";
          g.textAlign = "center";
          g.font = `700 ${(b[1] - a[1]) * 0.75}px ${FT}`;
          g.fillText("402 m", (a[0] + b[0]) / 2, b[1] - (b[1] - a[1]) * 0.25);
        }
      }
    }
    // pinheirinho
    if (X < 9) {
      const u = Math.min(h * 0.036, w * 0.036),
        x = cx + w * (mob ? 0.3 : 0.27),
        y = mob ? h * 0.2 : 150,
        st = green - clock;
      g.fillStyle = "#1a1514";
      g.beginPath();
      g.roundRect(x - u * 1.5, y - u * 1.4, u * 3, u * 13.4, 8);
      g.fill();
      [
        ["#fff2c0", true],
        ["#ffb52e", st < 1.5],
        ["#ffb52e", st < 1],
        ["#ffb52e", st < 0.5],
        ["#59e06a", st <= 0 && !foul],
      ].forEach(([k, on], i) => {
        g.fillStyle = on && !(i && i < 4 && st <= 0) ? k : "#443a37";
        g.beginPath();
        g.arc(x, y + i * u * 2.35, u * 0.95, 0, 7);
        g.fill();
      });
      if (foul) {
        g.fillStyle = "#ff3420";
        g.beginPath();
        g.arc(x, y + u * 11, u * 0.95, 0, 7);
        g.fill();
      }
    }
    // fumaça do motor quebrado / pneu
    if (q.dead && smoke.length < 60) smoke.push({ x: cx + (Math.random() - 0.5) * w * 0.5, y: h * 0.62, r: h * 0.03, t: 1 });
    for (const p of smoke) {
      p.t -= dt * 0.35;
      p.y -= dt * h * 0.25;
      p.r += dt * h * 0.12;
      g.fillStyle = `rgba(225,215,205,${cl(p.t, 0, 1) * 0.4})`;
      g.beginPath();
      g.arc(p.x, p.y, p.r, 0, 7);
      g.fill();
    }
    for (let i = smoke.length; i--;) if (smoke[i].t <= 0) smoke.splice(i, 1);
    // cabine
    const dy = h * (mob ? 0.56 : 0.62);
    g.fillStyle = "#171211";
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(w * 0.07, 0);
    g.lineTo(-w * 0.02, dy);
    g.lineTo(0, dy);
    g.fill();
    g.beginPath();
    g.moveTo(w, 0);
    g.lineTo(w * 0.93, 0);
    g.lineTo(w * 1.02, dy);
    g.lineTo(w, dy);
    g.fill();
    G = g.createLinearGradient(0, dy - h * 0.05, 0, h);
    G.addColorStop(0, "#4c3733");
    G.addColorStop(0.18, "#2a201e");
    G.addColorStop(1, "#120e0d");
    g.fillStyle = G;
    g.beginPath();
    g.moveTo(0, dy + h * 0.03);
    g.quadraticCurveTo(cx, dy - h * 0.075, w, dy + h * 0.03);
    g.lineTo(w, h);
    g.lineTo(0, h);
    g.fill();
    const r = Math.min(h * 0.15, w * (mob ? 0.2 : 0.13)),
      gy = dy + r * 1.12,
      red = s.e.cut,
      mx = Math.ceil(red / 1000 + 0.5) * 1000,
      kmh = q.v * 3.6,
      bar = Math.max(0, q.map);
    g.fillStyle = "#0c0908";
    g.beginPath();
    g.roundRect(cx - r * 2.35, gy - r * 1.13, r * 4.7, r * 2.3, r);
    g.fill();
    gauge(g, cx - r * 1.12, gy, r, q.rpm / 1000, mx / 1000, red / mx, "rpm ×1000", q.gear ? q.gear + "ª" : "N", mx / 1000);
    gauge(g, cx + r * 1.12, gy, r, (q.v + q.slip) * 3.6, 300, 1, "km/h", f((q.v + q.slip) * 3.6), 6);
    if (q.rpm > s.e.sh - 350) {
      g.fillStyle = "#ff3420";
      g.beginPath();
      g.arc(cx, gy - r * 0.8, r * 0.15, 0, 7);
      g.fill();
    }
    if (s.b)
      gauge(
        g,
        cx + r * 2.9 > w - r * 0.5 ? w - r * 0.55 : cx + r * 2.9,
        gy - r * (mob ? 1.0 : 0.35),
        r * 0.46,
        bar,
        3,
        1,
        "bar",
        f(bar, 1),
        3,
      );
    if (q.x1) {
      const z = q.x1,
        bw = mob ? 104 : Math.min(150, cx - r * 2.45 - 10),
        bx = mob ? 14 : cx - r * 2.45 - bw,
        by = mob ? 118 : gy - r * 0.7,
        fs = mob ? 16 : 20,
        hot = z.lam > z.tg + 0.08 && q.th > 0.5;
      if (bw > 84) {
        g.fillStyle = "#0c0908";
        g.beginPath();
        g.roundRect(bx, by, bw, fs * 4.4 + 10, 6);
        g.fill();
        [
          ["Lambda", f(Math.min(z.lam, 1.99), 2), hot],
          ["Ponto", f(z.ign, 1) + "°", z.kn > 0.5],
          ["Bicos", f(Math.min(z.duty, 100)) + "%", z.duty > 95],
          ["Escape", f(q.egt) + "°", q.egt > 1000],
        ].forEach(([k, v, w], i) => {
          const y = by + fs * (1.05 + i * 1.1) + 3;
          g.font = `500 ${fs * 0.85}px ${FT}`;
          g.textAlign = "left";
          g.fillStyle = "#c2b2a2";
          g.fillText(k, bx + 8, y);
          g.font = `700 ${fs}px ${FT}`;
          g.textAlign = "right";
          g.fillStyle = w ? "#ff5a36" : "#f4eadc";
          g.fillText(v, bx + bw - 8, y);
        });
      }
    }
    // volante
    const vy = gy + r * 2.55,
      vr = r * 2.2;
    g.strokeStyle = "#080606";
    g.lineWidth = r * 0.3;
    g.beginPath();
    g.arc(cx, vy, vr, Math.PI * 1.04, Math.PI * 1.96);
    g.stroke();
    g.strokeStyle = "#5a4640";
    g.lineWidth = r * 0.05;
    g.beginPath();
    g.arc(cx, vy, vr + r * 0.07, Math.PI * 1.12, Math.PI * 1.88);
    g.stroke();
    g.strokeStyle = "#ffc93c";
    g.lineWidth = r * 0.3;
    g.beginPath();
    g.arc(cx, vy, vr, Math.PI * 1.49, Math.PI * 1.51);
    g.stroke();
    // progresso
    const bx = w * 0.12,
      bl = w * 0.76,
      by = 72;
    g.fillStyle = "#211a18cc";
    g.beginPath();
    g.roundRect(bx - 10, by - 9, bl + 20, 42, 8);
    g.fill();
    g.fillStyle = "#f4eadc55";
    g.fillRect(bx, by + 4, bl, 3);
    const mk = (z, col, t, dn) => {
      const x = bx + bl * cl(z / 402.34, 0, 1);
      g.fillStyle = col;
      g.beginPath();
      g.arc(x, by + 5.5, 7, 0, 7);
      g.fill();
      g.font = "600 14px " + FT;
      g.textAlign = x > w * 0.7 ? "right" : "left";
      g.fillText(t, x + (x > w * 0.7 ? 6 : -6), by + 27);
    };
    const near = Math.abs(gh.x - X) < 65;
    mk(gh.x, "#c2b2a2", near ? "" : "original");
    mk(X, "#ffc93c", "você");
    g.textAlign = "center";
    g.fillStyle = "#fff";
    g.font = `700 ${Math.min(30, w * 0.055)}px ${FT}`;
    const msg =
      ph === "tree"
        ? clock < green
          ? "Segure o acelerador e largue no verde"
          : "Vai!"
        : q.dead
          ? pq(q)[0]
          : foul && q.t < 2
            ? "Queimou a largada"
            : q.safe
              ? "Proteção: " + q.safe
              : q.slip > 1.5
                ? "Patinando"
                : !auto && q.rpm > s.e.sh - 350 && q.gear < gr(c, s).length
                  ? "Troca!"
                  : ph === "run"
                    ? f(q.t, 2) + " s"
                    : "";
    if (msg && ph !== "end") {
      g.lineWidth = 5;
      g.strokeStyle = "#211a18";
      g.strokeText(msg, cx, by + 66);
      g.fillText(msg, cx, by + 66);
    }
    if (ph === "tree" && !mob) {
      g.font = "500 17px " + FT;
      g.lineWidth = 4;
      const t = "Seta para cima acelera, espaço larga e troca marcha";
      g.strokeText(t, cx, by + 92);
      g.fillText(t, cx, by + 92);
    }
  }
  function tick(dt) {
    if (ph === "load" && !q) return;
    if (q) {
      clock += dt;
      const n = Math.ceil(dt / 0.005);
      if (ph !== "end")
        for (let i = 0; i < n; i++) {
          step(c, s, q, dt / n, gas, auto);
          if ((rt += dt / n) >= 0.04) {
            rt = 0;
            if (q.gear || clock > green - 1) rec.push(samp(q, s));
          }
          if (clock >= green + rgo) {
            if (!gh.gear) gh.gear = 1;
            step(rv ? C[rv.i] : c, rv ? rv.s : STK[sel], gh, dt / n, 1, true);
          }
        }
      else {
        gh.v = Math.max(0, gh.v - 9 * dt);
        gh.x += gh.v * dt;
        q.v = Math.max(0, q.v - 9 * dt);
        q.a = q.v ? -6 : 0;
        q.x += q.v * dt;
        q.rpm += ((q.dead ? 0 : 950) - q.rpm) * dt * 2;
        q.slip = 0;
        q.th = 0;
      }
      if (ph === "run" && (q.x >= LEN || (q.dead && (off += dt) > 2.2) || q.t > 60)) {
        off = 0;
        finish();
      }
      view(dt);
      snd(q.rpm, q.th, cl(q.slip / 4, 0, 1), q.dead ? 0.15 : 1);
    } else {
      let r = 850;
      if (pull) {
        pull += dt / 4.5;
        r = 1000 + (s.e.cut - 1000) * Math.min(1, pull);
        dyno();
        if (pull > 1.12) {
          pull = 0;
          dyno();
        }
      }
      snd(r, pull ? 1 : 0, 0, pull ? 1 : 0);
      if (!$("garage").hidden) {
        if (eng.clientWidth) engine(calm ? 0 : dt, r);
        stage(dt);
      } else if (!$("ecu").hidden && !pull) painel(dt);
    }
  }
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  let last = performance.now();
  // ---------- injeção
  // canais do log: [chave, nome, unidade, casas, cor, faixa, min, max]
  const CH = [
    ["rpm", "Giro", "rpm", 0, "#ffc93c", 0, 0, 9000],
    ["v", "Velocidade", "km/h", 0, "#f4eadc", 0, 0, 300],
    ["map", "Pressão", "bar", 2, "#6fc3df", 1, -1, 2.6],
    ["lam", "Lambda", "", 2, "#7ddb86", 2, 0.6, 1.3],
    ["ign", "Ponto", "°", 1, "#ffa14d", 3, 0, 45],
    ["kn", "Detonação", "°", 1, "#ff5a3c", 3, 0, 45],
    ["egt", "Escape", "°C", 0, "#ff8f7a", 4, 400, 1100],
    ["duty", "Bicos", "%", 0, "#b9a6f2", 4, 0, 120],
    ["slip", "Patinagem", "%", 0, "#ff9ecb", 5, 0, 100],
    ["tps", "Acelerador", "%", 0, "#a08f82", 5, 0, 105],
  ];
  const KEY = ["t", "rpm", "v", "map", "lam", "ign", "kn", "egt", "duty", "slip", "tps", "gear", "co", "ok"],
    K = Object.fromEntries(KEY.map((k, i) => [k, i]));
  const rd = (x, n) => +x.toFixed(n);
  const samp = (q, s) => {
    const z = q.x1,
      ok = q.th > 0.8 && !q.cutT && q.sh <= 0 && !q.dead && q.gear > 0;
    return [
      rd(clock - green, 2),
      Math.round(q.rpm),
      rd(q.v * 3.6, 1),
      rd(q.map, 2),
      rd(Math.min(z.lam, 2), 3),
      rd(z.ign, 1),
      rd(ok ? z.kn : 0, 1),
      Math.round(q.egt),
      Math.round(z.duty),
      Math.round((q.slip / (q.v + q.slip + 0.5)) * 100),
      Math.round(q.th * 100),
      q.gear,
      rd(z.co, 3),
      ok ? 1 : 0,
    ];
  };
  function addLog(d, res, m) {
    if (!d || d.length < 5 || !s) return;
    const h = new Date();
    logs.unshift({
      car: sel,
      res,
      at: `${String(h.getHours()).padStart(2, "0")}:${String(h.getMinutes()).padStart(2, "0")}`,
      la: s.e.la,
      lb: s.e.lb,
      d,
    });
    saveL();
    lo = 0;
    lc = -1;
    cur = 0;
    zo = 1;
  }
  function dynoLog() {
    const d = [];
    let eg = 500,
      kr = 0;
    for (let t = 0; t <= 4.5; t += 0.04) {
      const r = 1500 + ((s.e.cut - 1500) * t) / 4.5,
        m = wot(c, s, r),
        z = ev(c, s, r, m, kr);
      kr = z.kn ? Math.min(s.e.kr, kr + 1.2) : Math.max(0, kr - 0.06);
      eg += (z.egt - eg) * 0.036;
      d.push([
        rd(t, 2),
        Math.round(r),
        0,
        rd(m, 2),
        rd(Math.min(z.lam, 2), 3),
        rd(z.ign, 1),
        rd(z.kn, 1),
        Math.round(eg),
        Math.round(z.duty),
        0,
        100,
        0,
        rd(z.co, 3),
        1,
      ]);
    }
    addLog(d, "dinamômetro " + f(peak(c, s).p) + " cv");
  }
  let tab = "dash",
    lo = 0,
    lc = -1,
    cur = 0,
    zo = 1,
    selc = new Set(["3-3"]),
    undo = [],
    off_ = new Set(),
    drag = null;
  const TB = [
    ["dash", "Painel"],
    ["fuel", "Mistura"],
    ["ign", "Ignição"],
    ["larg", "Largada"],
    ["prot", "Proteções"],
    ["log", "Logs"],
  ];
  $("tabs").innerHTML = TB.map(([k, n]) => `<button id="tab-${k}" data-t="${k}">${n}</button>`).join("");
  $("tabs").onclick = (e) => {
    const b = e.target.closest("[data-t]");
    if (b) {
      tab = b.dataset.t;
      say("");
      ecuUi();
    }
  };
  const say = (x) => ($("msg").textContent = x),
    snap = () => {
      undo.push(JSON.stringify(s.e));
      if (undo.length > 40) undo.shift();
    };
  function openEcu(t) {
    if (t) tab = t;
    show("ecu");
    $("etune").textContent = free ? "Acerto pronto" : "Pagar o preparador (R$ 350)";
    say("");
    ecuUi();
  }
  $("erace").onclick = () => go();
  $("etune").onclick = () => {
    const p = free ? 0 : 350;
    if (!pay(p)) return say(`O preparador cobra ${rs(p)} e você tem ${rs(car.m)}.`);
    snap();
    tune(c, s);
    ui();
    ecuUi();
    say(`Preparador acertou o mapa${p ? " por " + rs(p) : ""}. Seguro, mas dá para tirar mais no log.`);
  };
  $("edyno").onclick = () => {
    dynoLog();
    const p = peak(c, s);
    openEcu("log");
    say(`Dinamômetro: ${f(p.p)} cv a ${f(p.pr)} rpm e ${f(p.k, 1)} kgfm.`);
  };
  // médias do log em cada célula do mapa
  function cells(L) {
    const a = MP.map(() => RP.map(() => ({ w: 0, l: 0, k: 0 })));
    if (L && L.car === sel)
      for (const x of L.d) {
        if (!x[K.ok]) continue;
        const r = x[K.rpm],
          m = x[K.map];
        let i = 0,
          j = 0;
        while (i < 7 && RP[i + 1] < r) i++;
        while (j < 6 && MP[j + 1] < m) j++;
        const u = cl((r - RP[i]) / 1000, 0, 1),
          v = cl((m - MP[j]) / (MP[j + 1] - MP[j]), 0, 1);
        for (const [p, o, w] of [
          [j, i, (1 - u) * (1 - v)],
          [j, i + 1, u * (1 - v)],
          [j + 1, i, (1 - u) * v],
          [j + 1, i + 1, u * v],
        ]) {
          const z = a[p][o];
          z.w += w;
          z.l += w * x[K.lam] * (1 + x[K.co]);
          if (w > 0.12) z.k = Math.max(z.k, x[K.kn]);
        }
      }
    return a.map((R) => R.map((z) => (z.w > 0.6 ? { l: z.l / z.w, k: z.k } : null)));
  }
  const rows = () =>
      MP.map((m, j) => j)
        .filter((j) => MP[j] <= Math.max(0, s.b) + 0.49)
        .reverse(),
    myLog = () => logs.find((L) => L.car === sel);
  function drawMap() {
    const F = tab === "fuel",
      T = F ? s.e.F : s.e.I,
      ce = cells(myLog());
    let lo_ = 1e9,
      hi = 0;
    for (const j of rows())
      for (const v of T[j]) {
        lo_ = Math.min(lo_, v);
        hi = Math.max(hi, v);
      }
    $("mt").textContent = F ? "Tempo de injeção, em ms" : "Avanço de ignição, em graus";
    $("ml").textContent = F
      ? "Mais ms engorda, menos empobrece. A etiqueta é o lambda do último log, branca quando está longe do alvo."
      : "Mais ponto dá potência até o combustível detonar. A etiqueta mostra quantos graus passaram do limite no último log.";
    $("map").innerHTML = `<thead><tr><th>bar \\ rpm</th>${RP.map((r) => `<th>${f(r)}</th>`).join("")}</tr></thead><tbody>${rows()
      .map(
        (j) =>
          `<tr><th>${MP[j] > 0 ? "+" : ""}${f(MP[j], 1)}</th>${T[j]
            .map((v, i) => {
              const k = (v - lo_) / (hi - lo_ || 1),
                z = ce[j][i],
                tg = lt(s.e, MP[j]);
              return `<td data-c="${j}-${i}" class="${selc.has(j + "-" + i) ? "on" : ""}" style="background:hsl(${212 - k * 212} ${58 + k * 14}% ${30 + Math.sin(k * 3.14) * 6 + k * 8}%)">${f(v, 1)}${z && F ? `<small class="${Math.abs(z.l - tg) > 0.05 ? "w" : ""}">λ ${f(z.l, 2)}</small>` : z && z.k > 0 ? `<small class="w">${f(z.k, 1)}°</small>` : ""}</td>`;
            })
            .join("")}</tr>`,
      )
      .join("")}</tbody>`;
    const B = F
      ? [
          ["-5p", "−5%"],
          ["-1p", "−1%"],
          ["1p", "+1%"],
          ["5p", "+5%"],
        ]
      : [
          ["-2", "−2°"],
          ["-0.5", "−0,5°"],
          ["0.5", "+0,5°"],
          ["2", "+2°"],
        ];
    $("tool").innerHTML =
      B.map(([k, n]) => `<button id="d${k}" data-d="${k}">${n}</button>`).join("") +
      `<button id="mall" data-d="all">Selecionar tudo</button><button id="mund" data-d="undo" ${undo.length ? "" : "disabled style=opacity:.45"}>Desfazer</button><button id="mstd" data-d="std">Gerar mapa padrão</button>`;
  }
  $("tool").onclick = (e) => {
    const b = e.target.closest("[data-d]");
    if (!b) return;
    const d = b.dataset.d;
    if (d === "undo") {
      if (undo.length) s.e = JSON.parse(undo.pop());
      say("Alteração desfeita.");
    } else if (d === "all") {
      selc = new Set(rows().flatMap((j) => RP.map((_, i) => j + "-" + i)));
    } else if (d === "std") {
      snap();
      if (tab === "fuel") {
        s.e.F = mkF(c, s, NEUT);
        say("Mapa refeito para os bicos e o combustível atuais. Comando e escape não entram na conta: puxe e corrija pelo log.");
      } else {
        s.e.I = mkI();
        say("Mapa de ponto padrão carregado.");
      }
    } else edit(d);
    ecuUi();
  };
  function edit(d) {
    snap();
    for (const k of selc) {
      const [j, i] = k.split("-").map(Number);
      if (tab === "fuel") s.e.F[j][i] = rd(cl(s.e.F[j][i] * (1 + parseFloat(d) / 100), 0.3, 60), 2);
      else s.e.I[j][i] = cl(s.e.I[j][i] + parseFloat(d), -10, 50);
    }
  }
  const at = (e) => {
    const x = document.elementFromPoint(e.clientX, e.clientY);
    return x && x.closest("[data-c]");
  };
  const box = (a, b) => {
    const [j, i] = a.split("-").map(Number),
      [l, k] = b.split("-").map(Number);
    selc = new Set();
    for (let y = Math.min(j, l); y <= Math.max(j, l); y++)
      for (let x = Math.min(i, k); x <= Math.max(i, k); x++) selc.add(y + "-" + x);
    document.querySelectorAll("#map [data-c]").forEach((t) => t.classList.toggle("on", selc.has(t.dataset.c)));
  };
  $("map").addEventListener("pointerdown", (e) => {
    const t = at(e);
    if (t) {
      drag = t.dataset.c;
      box(drag, drag);
    }
  });
  addEventListener("pointermove", (e) => {
    if (drag && e.pointerType === "mouse") {
      const t = at(e);
      if (t) box(drag, t.dataset.c);
    }
  });
  addEventListener("pointerup", () => (drag = null));
  $("map").onkeydown = (e) => {
    const a = [...selc][0] || "3-3",
      [j, i] = a.split("-").map(Number),
      R = rows(),
      m = { ArrowUp: [1, 0], ArrowDown: [-1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
    if (m) {
      e.preventDefault();
      const k = cl(j + m[0], 0, R[0]) + "-" + cl(i + m[1], 0, 8);
      box(k, k);
    } else if ("+-=".includes(e.key)) {
      e.preventDefault();
      edit(e.key === "-" ? (tab === "fuel" ? "-1" : "-0.5") : tab === "fuel" ? "1" : "0.5");
      ecuUi();
    }
  };
  // parâmetros: [id, nome, min, max, passo, texto, ajuda]
  const n1 =
      (u, d = 0) =>
      (v) =>
        f(v, d) + u,
    offv =
      (u, d = 0) =>
      (v) =>
        v ? f(v, d) + u : "desligado";
  const PR = {
    mopt: [
      ["la", "Lambda alvo sem pressão", 0.75, 1.05, 0.01, n1("", 2), "Perto de 0,87 dá mais força."],
      ["lb", "Lambda alvo com pressão", 0.7, 1, 0.01, n1("", 2), "Mais gordo esfria e afasta a detonação."],
      ["cl", "Malha fechada", 0, 20, 1, offv("%"), "Quanto a sonda pode corrigir sozinha."],
    ],
    plarg: [
      ["two", "Giro do two-step", 1500, 7500, 100, n1(" rpm"), "Segura o giro antes do verde."],
      ["tb", "Pressão na largada", 0, 100, 5, offv("%"), "Atrasa o ponto para o turbo já sair cheio. Esquenta o escape."],
      [
        "tc",
        "Controle de tração",
        0,
        40,
        1,
        (v) => (v ? `até ${v}% de patinagem` : "desligado"),
        "Corta a força quando a roda passa desse valor.",
      ],
      ["st", "Corte na troca de marcha", 120, 300, 10, n1(" ms"), "Menor é mais rápido."],
      ["sh", "Luz e ponto de troca", 3000, 9000, 50, n1(" rpm"), "O câmbio automático troca aqui."],
    ],
    pprot: [
      ["cut", "Corte de giro", 4000, 9500, 50, n1(" rpm"), "Passar muito do original flutua as válvulas."],
      [
        "pl",
        "Proteção de mistura pobre",
        0,
        1.2,
        0.01,
        (v) => (v ? "acima de λ " + f(v, 2) : "desligada"),
        "Com pressão no turbo, corta para 25%.",
      ],
      ["pe", "Proteção do escape", 0, 1150, 10, offv(" °C"), "Mesma ação quando passa da temperatura."],
      [
        "kr",
        "Controle de detonação",
        0,
        10,
        0.5,
        (v) => (v ? `tira até ${f(v, 1)}°` : "desligado"),
        "Atrasa o ponto sozinho quando o sensor ouve detonação.",
      ],
    ],
  };
  const prow = ([k, n, a, b, st, , h]) =>
    `<div class="row"><label for="p-${k}">${n}</label><div class="sp"><button data-st="-1" data-for="${k}" aria-label="Diminuir ${n}">−</button><output id="q-${k}"></output><button data-st="1" data-for="${k}" aria-label="Aumentar ${n}">+</button></div><input type="range" id="p-${k}" data-p="${k}" min="${a}" max="${b}" step="${st}"><small>${h}</small></div>`;
  for (const k in PR) $(k).innerHTML = PR[k].map(prow).join("");
  $("plarg").innerHTML += [1, 2, 3, 4, 5, 6]
    .map(
      (i) =>
        `<div class="row" id="bgr${i}"><label for="p-bg${i}">Pressão na ${i}ª</label><div class="sp"><button data-st="-1" data-for="bg${i}" aria-label="Diminuir pressão na ${i}ª">−</button><output id="q-bg${i}"></output><button data-st="1" data-for="bg${i}" aria-label="Aumentar pressão na ${i}ª">+</button></div><input type="range" id="p-bg${i}" data-p="bg${i}" min="20" max="100" step="5"></div>`,
    )
    .join("");
  const NV = { cl: 1, two: 1, tb: 1, st: 1, tc: 2 },
    nv = () => (free ? 2 : (IT[s.p.injecao] || { nv: 0 }).nv);
  const vals = () => {
    for (const k in NV) {
      const b = nv() < NV[k];
      $("p-" + k).disabled = b;
      $("p-" + k).closest(".row").style.opacity = b ? 0.45 : 1;
      $("p-" + k).title = b ? "Precisa de uma injeção programável " + (NV[k] > 1 ? "completa" : "de entrada") : "";
    }
    for (let i = 1; i < 7; i++) $("p-bg" + i).disabled = nv() < 1;
    $("p-kr").max = nv() > 1 ? 10 : 4;
    $("lock").hidden = nv() > 1;
    for (const k in PR)
      for (const [p, , , , , t] of PR[k]) {
        $("p-" + p).value = s.e[p];
        $("q-" + p).textContent = t(s.e[p]);
      }
    for (let i = 1; i < 7; i++) {
      $("bgr" + i).hidden = i > gr(c, s).length || !s.b;
      $("p-bg" + i).value = s.e.bg[i - 1];
      $("q-bg" + i).textContent = f((s.b * s.e.bg[i - 1]) / 100, 2) + " bar";
    }
  };
  let held = null;
  $("ecu").addEventListener("input", (e) => {
    const p = e.target.dataset.p;
    if (!p) return;
    if (held !== p) {
      snap();
      held = p;
    }
    const v = +e.target.value;
    if (p.startsWith("bg")) s.e.bg[p[2] - 1] = v;
    else {
      s.e[p] = v;
      if (p === "cut" && s.e.sh > v - 50) s.e.sh = v - 50;
      if (p === "pl" && v && v < 0.85) s.e.pl = 0;
      if (p === "pe" && v && v < 850) s.e.pe = 0;
    }
    vals();
    save();
  });
  $("ecu").addEventListener("change", () => {
    held = null;
    if (tab === "fuel") drawMap();
  });
  function ecuUi() {
    for (const [k] of TB) $("tab-" + k).setAttribute("aria-pressed", k === tab);
    const M = tab === "fuel" || tab === "ign";
    $("t-mapa").hidden = !M;
    $("t-dash").hidden = tab !== "dash";
    $("t-larg").hidden = tab !== "larg";
    $("t-prot").hidden = tab !== "prot";
    $("t-log").hidden = tab !== "log";
    $("mopt").hidden = tab !== "fuel";
    selc = new Set([...selc].filter((k) => rows().includes(+k.split("-")[0])));
    vals();
    if (M) drawMap();
    if (tab === "log") logUi();
    save();
  }
  // logs
  const nm = (L) => `${C[L.car].n}, ${L.res}, ${L.at}`;
  function logUi() {
    const L = logs[lo];
    $("lbody").hidden = !L;
    $("lsel").hidden = $("lcmp").hidden = !L;
    $("lempty").hidden = !!L;
    if (!L) return;
    $("lsel").innerHTML = logs.map((x, i) => `<option value="${i}">${nm(x)}</option>`).join("");
    $("lsel").value = lo;
    $("lcmp").innerHTML =
      `<option value="-1">Sem comparação</option>` +
      logs.map((x, i) => (i === lo ? "" : `<option value="${i}">Comparar: ${nm(x)}</option>`)).join("");
    $("lcmp").value = lc;
    if (!cur) {
      let b = 0;
      L.d.forEach((x, i) => {
        if (x[K.rpm] > b) {
          b = x[K.rpm];
          cur = i;
        }
      });
    }
    $("chips").innerHTML = CH.map(
      (h) =>
        `<button id="c-${h[0]}" data-h="${h[0]}" aria-pressed="${!off_.has(h[0])}"><i style="background:${h[4]}"></i>${h[1]}<b id="v-${h[0]}"></b></button>`,
    ).join("");
    diag(L);
    plot();
  }
  $("chips").onclick = (e) => {
    const b = e.target.closest("[data-h]");
    if (b) {
      const k = b.dataset.h;
      off_.has(k) ? off_.delete(k) : off_.add(k);
      b.setAttribute("aria-pressed", !off_.has(k));
      plot();
    }
  };
  $("lsel").onchange = (e) => {
    lo = +e.target.value;
    lc = -1;
    cur = 0;
    zo = 1;
    logUi();
  };
  $("lcmp").onchange = (e) => {
    lc = +e.target.value;
    plot();
  };
  $("zin").onclick = () => {
    zo = Math.min(8, zo * 2);
    plot();
  };
  $("zout").onclick = () => {
    zo = Math.max(1, zo / 2);
    plot();
  };
  $("ldel").onclick = () => {
    logs.splice(lo, 1);
    lo = 0;
    lc = -1;
    cur = 0;
    saveL();
    logUi();
  };
  $("csv").onclick = () => {
    const L = logs[lo],
      x =
        [
          "tempo_s",
          "rpm",
          "km_h",
          "map_bar",
          "lambda",
          "ponto",
          "detonacao",
          "escape_C",
          "bicos_pct",
          "patinagem_pct",
          "tps_pct",
          "marcha",
          "correcao",
        ].join(";") +
        "\n" +
        L.d.map((r) => r.slice(0, 13).join(";").replace(/\./g, ",")).join("\n");
    (navigator.clipboard ? navigator.clipboard.writeText(x) : Promise.reject()).then(
      () => say("Log copiado. Cole no Excel."),
      () => say("O navegador não deixou copiar."),
    );
  };
  let span_ = [0, 1];
  function plot() {
    const L = logs[lo];
    if (!L) return;
    const [g, w, h] = fit($("plot"));
    if (!w) return;
    g.clearRect(0, 0, w, h);
    const D = L.d,
      t0 = D[0][0],
      t1 = D[D.length - 1][0],
      T = (t1 - t0) / zo,
      ct = D[cur][0],
      a = cl(ct - T / 2, t0, t1 - T),
      X = (t) => 12 + ((t - a) / T) * (w - 24);
    span_ = [a, T];
    const ln = [0, 1, 2, 3, 4, 5].filter((i) => CH.some((c) => c[5] === i && !off_.has(c[0]))),
      H = (h - 24) / (ln.length || 1);
    g.save();
    g.beginPath();
    g.rect(0, 0, w, h);
    g.clip();
    ln.forEach((l, n) => {
      const y0 = n * H;
      if (n) {
        g.fillStyle = "#262b31";
        g.fillRect(0, y0, w, 1);
      }
      if (l === 2) {
        const y = (v) => y0 + H - 6 - ((v - 0.6) / 0.7) * (H - 12);
        g.fillStyle = "#7ddb8622";
        g.fillRect(0, y(0.92), w, y(0.78) - y(0.92));
      }
      for (const c of CH)
        if (c[5] === l && !off_.has(c[0]))
          for (const [Q, cmp] of [
            [logs[lc], 1],
            [L, 0],
          ]) {
            if (!Q) continue;
            g.beginPath();
            for (const x of Q.d) {
              const v = cl((x[K[c[0]]] - c[6]) / (c[7] - c[6]), 0, 1);
              g.lineTo(X(x[0]), y0 + H - 6 - v * (H - 12));
            }
            g.strokeStyle = c[4];
            g.globalAlpha = cmp ? 0.55 : 1;
            g.lineWidth = cmp ? 1.5 : 2.2;
            g.setLineDash(cmp ? [5, 4] : []);
            g.stroke();
            g.globalAlpha = 1;
            g.setLineDash([]);
          }
    });
    let pg = 0;
    g.font = "14px " + FT;
    g.textAlign = "center";
    for (const x of D) {
      if (x[K.gear] !== pg && x[K.gear]) {
        pg = x[K.gear];
        const xx = X(x[0]);
        g.fillStyle = "#f4eadc55";
        g.fillRect(xx, 0, 1, h - 24);
        g.fillStyle = "#c2b2a2";
        g.fillText(pg + "ª", xx + 13, h - 28);
      }
    }
    g.fillStyle = "#c2b2a2";
    const st = T > 8 ? 2 : T > 3 ? 1 : 0.5;
    for (let t = Math.ceil(a / st) * st + 0; t <= a + T; t += st)
      if (X(t) > 16 && X(t) < w - 16) g.fillText(f(t + 0 || 0, st < 1 ? 1 : 0) + " s", X(t), h - 7);
    g.restore();
    g.fillStyle = "#fff";
    g.fillRect(X(ct) - 1, 0, 2, h - 24);
    for (const c of CH) $("v-" + c[0]).textContent = f(D[cur][K[c[0]]], c[3]);
  }
  const pick = (e) => {
    const L = logs[lo];
    if (!L) return;
    const b = $("plot").getBoundingClientRect(),
      t = span_[0] + ((e.clientX - b.left - 12) / (b.width - 24)) * span_[1];
    let k = 0,
      m = 1e9;
    L.d.forEach((x, i) => {
      const d = Math.abs(x[0] - t);
      if (d < m) {
        m = d;
        k = i;
      }
    });
    cur = k;
    const z = zo,
      sp = span_;
    plot.keep = 1;
    if (z === 1) plot();
    else {
      plot();
    }
  };
  $("plot").addEventListener("pointerdown", pick);
  $("plot").addEventListener("pointermove", (e) => {
    if (zo === 1 && (e.pointerType === "mouse" || e.buttons)) pick(e);
  });
  $("plot").onkeydown = (e) => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (d && logs[lo]) {
      e.preventDefault();
      cur = cl(cur + d, 0, logs[lo].d.length - 1);
      plot();
    }
  };
  function diag(L) {
    const V = L.d.filter((x) => x[K.ok]),
      o = [],
      rg = (A) => {
        const r = A.map((x) => x[K.rpm]);
        return `de ${f(Math.min(...r))} a ${f(Math.max(...r))} rpm`;
      },
      tg = (x) => lt(L, x[K.map]),
      mx = (A, k) => (A.length ? Math.max(...A.map((x) => x[K[k]])) : 0),
      wd = V.filter((x) => x[K.rpm] > 1800);
    const le = wd.filter((x) => x[K.lam] - tg(x) > 0.05),
      ri = wd.filter((x) => tg(x) - x[K.lam] > 0.05),
      kn = V.filter((x) => x[K.kn] > 0.3),
      du = mx(V, "duty"),
      eg = mx(L.d, "egt"),
      sl = V.filter((x) => x[K.slip] > 15);
    if (du > 90)
      o.push([
        "Bicos no limite",
        `Chegaram a ${f(du)}% de abertura. Acima de 90% falta combustível: troque por bicos maiores antes de mexer no mapa.`,
      ]);
    if (le.length > 2)
      o.push([
        "Mistura pobre",
        `Lambda até ${f(mx(le, "lam"), 2)} ${rg(le)}. Precisa de cerca de ${f((le.reduce((a, x) => a + x[K.lam] / tg(x), 0) / le.length - 1) * 100)}% a mais de combustível.`,
      ]);
    if (ri.length > 2)
      o.push([
        "Mistura gorda",
        `Lambda até ${f(Math.min(...ri.map((x) => x[K.lam])), 2)} ${rg(ri)}. Dá para tirar cerca de ${f((1 - ri.reduce((a, x) => a + x[K.lam] / tg(x), 0) / ri.length) * 100)}% e ganhar potência.`,
      ]);
    if (kn.length)
      o.push(["Detonação", `Até ${f(mx(kn, "kn"), 1)}° além do limite ${rg(kn)}. Tire ponto nessa faixa ou use etanol.`]);
    if (eg > 980) o.push(["Escape quente", `Bateu ${f(eg)} °C. Mistura pobre ou ponto atrasado demais.`]);
    if (sl.length > 8)
      o.push([
        "Patinando",
        `${f(sl.length * 0.04, 1)} s acima de 15%. Baixe a pressão nas primeiras marchas, ligue o controle de tração ou ponha pneu melhor.`,
      ]);
    if (!o.length)
      o.push([
        "Acerto redondo",
        "Mistura no alvo, sem detonação e com folga nos bicos. Dá para tentar um pouco mais de pressão ou ponto.",
      ]);
    $("diag").innerHTML = o.map(([a, b]) => `<li><b>${a}.</b> ${b}</li>`).join("");
    $("fixf").disabled = $("fixi").disabled = L.car !== sel;
    $("fixf").style.opacity = $("fixi").style.opacity = L.car !== sel ? 0.45 : 1;
  }
  $("fixf").onclick = () => {
    const ce = cells(logs[lo]);
    let n = 0;
    snap();
    ce.forEach((R, j) =>
      R.forEach((z, i) => {
        if (z) {
          const k = z.l / lt(s.e, MP[j]);
          if (Math.abs(k - 1) > 0.01) {
            s.e.F[j][i] = rd(cl(s.e.F[j][i] * k, 0.3, 60), 2);
            n++;
          }
        }
      }),
    );
    save();
    say(n ? `${n} células corrigidas. Faça outra puxada para conferir.` : "O mapa já está no alvo.");
  };
  $("fixi").onclick = () => {
    const ce = cells(logs[lo]);
    let n = 0;
    snap();
    ce.forEach((R, j) =>
      R.forEach((z, i) => {
        if (z && z.k > 0) {
          s.e.I[j][i] = cl(s.e.I[j][i] - Math.ceil(z.k * 2) / 2 - 0.5, -10, 50);
          n++;
        }
      }),
    );
    save();
    say(n ? `Ponto reduzido em ${n} células. Faça outra puxada para conferir.` : "Não houve detonação neste log.");
  };
  const rp = new ResizeObserver(() => {
    if (!$("ecu").hidden && tab === "log") plot();
  });
  rp.observe($("plot"));
  window.G.openEcu = openEcu;
  // painel ao vivo do módulo: motor girando em ponto morto, com leitura dos mapas atuais
  const IC = {
    dash: '<path d="M4 20a11 11 0 1 1 20 0M14 18l5-7"/><circle cx="14" cy="18" r="1.6"/>',
    fuel: '<path d="M14 4q8 9 8 14a8 8 0 0 1-16 0q0-5 8-14z"/>',
    ign: '<path d="M15 3L7 16h6l-1 9 9-14h-7z"/>',
    larg: '<path d="M9 4h10v20H9z"/><circle cx="14" cy="9" r="2"/><circle cx="14" cy="14" r="2"/><circle cx="14" cy="19" r="2"/>',
    prot: '<path d="M14 3l9 3v8q0 7-9 11-9-4-9-11V6z"/><path d="M10 14l3 3 5-6"/>',
    log: '<path d="M4 4v20h20"/><path d="M7 19l5-7 4 4 7-10"/>',
  };
  for (const [k] of TB)
    $("tab-" + k).insertAdjacentHTML("afterbegin", `<svg viewBox="0 0 28 28" aria-hidden="true">${IC[k]}</svg>`);
  const E = { r: 900, th: 0, m: -0.65, eg: 480, hold: 0, h: [], pk: 0 };
  const bl = $("blip"),
    sol = () => {
      E.hold = 0;
      bl.classList.remove("on");
    };
  bl.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    sndOn();
    E.hold = 1;
    bl.classList.add("on");
    try {
      bl.setPointerCapture(e.pointerId);
    } catch (_) {}
  });
  for (const k of ["pointerup", "pointercancel"]) bl.addEventListener(k, sol);
  bl.addEventListener("keydown", (e) => {
    if ((e.key === " " || e.key === "Enter") && !e.repeat) {
      e.preventDefault();
      sndOn();
      E.hold = 1;
      bl.classList.add("on");
    }
  });
  bl.addEventListener("keyup", sol);
  bl.addEventListener("blur", sol);
  $("ecu").addEventListener("click", (e) => {
    const b = e.target.closest("[data-st]");
    if (!b) return;
    const i = $("p-" + b.dataset.for);
    if (+b.dataset.st > 0) i.stepUp();
    else i.stepDown();
    i.dispatchEvent(new Event("input", { bubbles: true }));
    i.dispatchEvent(new Event("change", { bubbles: true }));
  });
  function leds(r, red, sh) {
    const [g, w, h] = fit($("led"));
    if (!w) return;
    g.clearRect(0, 0, w, h);
    const n = 20,
      mx = Math.ceil(red / 1000 + 0.5) * 1000,
      p = (r - (sh - 2400)) / 2400;
    for (let i = 0; i < n; i++) {
      const k = i / (n - 1),
        on = k <= p,
        c = k < 0.45 ? "#3ddc6a" : k < 0.75 ? "#ffc52e" : "#ff3b30",
        W = Math.min(26, (w / n) * 0.62),
        x = w / 2 + (i - (n - 1) / 2) * Math.min(38, w / n);
      g.fillStyle = on && !(r > sh && performance.now() % 160 < 70) ? c : "#1b2025";
      g.shadowColor = c;
      g.shadowBlur = on ? 12 : 0;
      g.beginPath();
      g.roundRect(x - W / 2, 5, W, 9, 4);
      g.fill();
    }
    g.shadowBlur = 0;
    const y = 24,
      H = h - y - 19;
    g.fillStyle = "#12161a";
    g.fillRect(0, y, w, H);
    const q = g.createLinearGradient(0, 0, w, 0);
    q.addColorStop(0, "#1f6f9c");
    q.addColorStop(0.6, "#6cc8f5");
    q.addColorStop(1, "#e9f7ff");
    g.fillStyle = r > sh ? "#ff3b30" : q;
    g.fillRect(0, y, w * cl(r / mx, 0, 1), H);
    g.fillStyle = "#ff3b3066";
    g.fillRect((w * red) / mx, y, w, H);
    g.font = "600 14px " + FT;
    for (let k = 0; k <= mx; k += 250) {
      const x = (w * k) / mx,
        b = k % 1000 === 0;
      g.fillStyle = b ? "#050607" : "#0506078c";
      g.fillRect(x - 1, y, b ? 3 : 1, H);
      if (b) {
        g.fillStyle = k >= red ? "#ff6b62" : "#b7bec6";
        g.textAlign = k === 0 ? "left" : k === mx ? "right" : "center";
        g.fillText(k / 1000, x, h - 3);
      }
    }
    g.fillStyle = "#fff";
    g.textAlign = "right";
    g.font = `700 ${H * 0.86}px ${FT}`;
    g.shadowColor = "#000";
    g.shadowBlur = 5;
    g.fillText(f(Math.round(r / 10) * 10), w - 10, y + H * 0.8);
    g.shadowBlur = 0;
  }
  function painel(dt) {
    const red = s.e.cut;
    if (tab === "log" && logs[lo]) {
      const x = logs[lo].d[cur];
      if (x) leds(x[K.rpm], red, s.e.sh);
      return;
    }
    E.th += cl((E.hold ? 1 : 0) - E.th, -dt * 9, dt * 6);
    const cutt = E.r >= red - 20 && E.hold;
    E.r +=
      (900 + Math.sin(performance.now() / 420) * 18 + (cutt ? -900 : 0) + E.th * (red + 500 - 900) - E.r) *
      Math.min(1, dt * (E.th > 0.3 ? 3.4 : 2));
    if (cutt) E.r = red - 140;
    E.m +=
      ((E.hold ? 0 : -0.66) + Math.max(0, E.th - 0.5) * Math.min(s.b, 0.4) * ss(2500, 5500, E.r) * 2 - E.m) * Math.min(1, dt * 7);
    const z = ev(c, s, Math.max(1000, E.r), E.m);
    E.eg += ((E.th > 0.4 ? z.egt * 0.8 : 430) - E.eg) * dt * 0.5;
    E.pk = Math.max(E.pk * (1 - dt * 0.05), E.r);
    E.h.push([E.r / red, z.lam]);
    if (E.h.length > 240) E.h.shift();
    leds(E.r, red, s.e.sh);
    if (tab !== "dash") {
      if (E.hold) sol();
      return;
    }
    const [g, w, h] = fit($("dash"));
    if (!w) return;
    g.clearRect(0, 0, w, h);
    const mob = w < 560,
      cw = mob ? w : Math.min(w * 0.36, h * 1.05),
      R = mob ? Math.min(w * 0.24, h * 0.2) : Math.min(cw * 0.46, h * 0.44),
      cx = mob ? w / 2 : cw / 2,
      cy = mob ? R + 8 : h / 2;
    // conta-giros redondo
    const a0 = Math.PI * 0.75,
      mx = Math.ceil(red / 1000 + 0.5) * 1000,
      A = (k) => a0 + Math.PI * 1.5 * cl(k, 0, 1);
    g.lineCap = "butt";
    g.lineWidth = R * 0.16;
    g.strokeStyle = "#151a1f";
    g.beginPath();
    g.arc(cx, cy, R * 0.88, A(0), A(1));
    g.stroke();
    g.strokeStyle = "#7a1512";
    g.beginPath();
    g.arc(cx, cy, R * 0.88, A(red / mx), A(1));
    g.stroke();
    g.strokeStyle = E.r > s.e.sh ? "#ff3b30" : "#6cc8f5";
    g.beginPath();
    g.arc(cx, cy, R * 0.88, A(0), A(E.r / mx));
    g.stroke();
    g.textBaseline = "middle";
    g.textAlign = "center";
    for (let k = 0; k <= mx; k += 1000) {
      const a = A(k / mx);
      g.fillStyle = k >= red ? "#ff6b62" : "#b7bec6";
      g.font = `600 ${R * 0.13}px ${FT}`;
      g.fillText(k / 1000, cx + Math.cos(a) * R * 0.68, cy + Math.sin(a) * R * 0.68);
    }
    g.fillStyle = "#fff";
    g.font = `700 ${R * 0.42}px ${FT}`;
    g.fillText(f(Math.round(E.r / 10) * 10), cx, cy - R * 0.02);
    g.fillStyle = "#98a2ac";
    g.font = `500 ${Math.max(13, R * 0.11)}px ${FT}`;
    g.fillText("rpm", cx, cy + R * 0.26);
    g.fillStyle = "#ffd046";
    g.font = `700 ${R * 0.24}px ${FT}`;
    g.fillText("N", cx, cy + R * 0.6);
    // blocos de leitura
    const tg = lt(s.e, E.m),
      pm = z.pmp,
      T = [
        ["Pressão", f(E.m, 2), "bar", (E.m + 1) / (s.b + 1.2), 0],
        ["Lambda", f(Math.min(z.lam, 1.99), 2), "alvo " + f(tg, 2), (z.lam - 0.6) / 0.8, z.lam - tg > 0.08],
        ["Ponto", f(z.ign, 1), "graus", z.ign / 45, z.kn > 0.5],
        ["Bicos", f(z.duty), "% aberto", z.duty / 100, z.duty > 90],
        ["Escape", f(E.eg), "°C", E.eg / 1150, E.eg > 950],
        ["Bomba", f(pm), "% da vazão", pm / 100, pm > 100],
        ["Acelerador", f(E.th * 100), "%", E.th, 0],
        ["Embreagem", f(s.clt), "kgfm no limite", 0, 0],
      ],
      X0 = mob ? 0 : cw + 10,
      Y0 = mob ? R * 2 + 10 : 0,
      cl_ = mob ? 2 : w - X0 > 620 ? 4 : 3,
      L = mob ? T.slice(0, 6) : T.slice(0, cl_ === 3 ? 6 : 8),
      ln = Math.ceil(L.length / cl_),
      gp = 8,
      gh_ = mob ? 0 : Math.min(110, h * 0.27),
      tw = (w - X0 - gp * (cl_ - 1)) / cl_,
      th = (h - Y0 - gh_ - (gh_ ? gp : 0) - gp * (ln - 1)) / ln;
    L.forEach(([n, v, u, k, al], i) => {
      const x = X0 + (i % cl_) * (tw + gp),
        y = Y0 + ((i / cl_) | 0) * (th + gp);
      g.fillStyle = al ? "#5c100d" : "#12161a";
      g.strokeStyle = al ? "#ff3b30" : "#262b31";
      g.lineWidth = 1;
      g.beginPath();
      g.roundRect(x + 0.5, y + 0.5, tw - 1, th - 1, 8);
      g.fill();
      g.stroke();
      g.textAlign = "left";
      g.fillStyle = "#b7bec6";
      g.font = `500 ${mob ? 14 : 16}px ${FT}`;
      g.fillText(n, x + 11, y + 17);
      const S = Math.min(th * 0.46, tw * 0.36, 52);
      g.fillStyle = "#fff";
      g.font = `700 ${S}px ${FT}`;
      g.fillText(v, x + 11, y + th * 0.52);
      const W = g.measureText(v).width;
      g.fillStyle = "#87919b";
      g.font = `500 ${mob ? 13 : 14}px ${FT}`;
      if (W + g.measureText(u).width + 26 < tw) g.fillText(u, x + 17 + W, y + th * 0.52 + S * 0.2);
      g.fillStyle = "#232930";
      g.fillRect(x + 11, y + th - 14, tw - 22, 5);
      g.fillStyle = al ? "#ff3b30" : "#6cc8f5";
      g.fillRect(x + 11, y + th - 14, (tw - 22) * cl(k, 0, 1), 5);
    });
    if (gh_) {
      const y = h - gh_,
        W = w - X0;
      g.fillStyle = "#0b0e11";
      g.strokeStyle = "#262b31";
      g.beginPath();
      g.roundRect(X0 + 0.5, y + 0.5, W - 1, gh_ - 1, 8);
      g.fill();
      g.stroke();
      for (const [i, c_, a, b] of [
        [0, "#6cc8f5", 0, 1.1],
        [1, "#3ddc6a", 0.6, 1.4],
      ]) {
        g.strokeStyle = c_;
        g.lineWidth = 2;
        g.beginPath();
        E.h.forEach((v, j) => g.lineTo(X0 + 8 + (j / 239) * (W - 16), y + gh_ - 8 - cl((v[i] - a) / (b - a), 0, 1) * (gh_ - 16)));
        g.stroke();
      }
      g.font = "600 14px " + FT;
      g.textAlign = "left";
      g.fillStyle = "#6cc8f5";
      g.fillText("Giro", X0 + 12, y + 15);
      g.fillStyle = "#3ddc6a";
      g.fillText("Lambda", X0 + 50, y + 15);
    }
    g.textBaseline = "alphabetic";
    snd(E.r, E.th * 0.8, 0, E.hold || E.r > 1300 ? 1 : 0);
  }
  ui();
  fill();
  nav("garage");
  window.G.tick = tick;
  window.G.go = go;
  window.G.nav = nav;
  window.G.get = () => ({ q, ph, clock, green });
  const ro = new ResizeObserver(() => {
    if (!q && !$("garage").hidden) dyno();
  });
  ro.observe($("dyno"));
  if (document.fonts) document.fonts.ready.then(dyno);
  setInterval(() => {
    if (!document.hidden && !q) save();
  }, 15000);
  const loop = (t) => {
    const dt = Math.min(0.05, (t - last) / 1000);
    last = t;
    if (!window.G.stop && !document.hidden) tick(Math.max(0, dt));
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && A) A.x.suspend();
    else if (A) A.x.resume();
  });
}
