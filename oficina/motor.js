// Compartimento do motor e interior do Gol. Cada peça é um grupo 3D próprio.
// Peça nova: uma entrada em OF.PECAS (nome, texto, o que precisa sair antes) e um desenho em D.
window.OF = window.OF || {};
OF.PECAS = {
  bateria: { n: "Bateria", d: "60 Ah, alimenta a partida e a injeção.", f: "Chave 10 mm" },
  tampa_filtro: {
    n: "Caixa do filtro de ar",
    d: "Tampa com presilhas. Embaixo dela fica o elemento.",
    f: "Presilhas, sem ferramenta",
  },
  filtro: { n: "Filtro de ar", d: "Elemento de papel. Sujo, tira potência.", f: "Sem ferramenta", antes: ["tampa_filtro"] },
  mangote: { n: "Mangote de admissão", d: "Leva o ar da caixa até a borboleta.", f: "Chave de fenda" },
  cabos: { n: "Cabos de vela", d: "Levam a alta tensão da bobina até as velas.", f: "Sem ferramenta" },
  velas: { n: "Velas de ignição", d: "Jogo de 4. Mostram se a mistura está boa.", f: "Soquete 16 mm", antes: ["cabos"] },
  bobina: { n: "Bobina de ignição", d: "Transforma 12 V na alta tensão da faísca.", f: "Chave 10 mm", antes: ["cabos"] },
  ventoinha: { n: "Ventoinha", d: "Puxa ar pelo radiador com o carro parado.", f: "Chave 10 mm" },
  mangueira: { n: "Mangueira do radiador", d: "Leva a água quente do cabeçote ao radiador.", f: "Chave de fenda" },
  radiador: { n: "Radiador", d: "Esfria a água do motor.", f: "Chave 10 mm", antes: ["ventoinha", "mangueira"] },
  correia: { n: "Correia do alternador", d: "Liga o virabrequim ao alternador e à bomba d'água.", f: "Chave 17 mm" },
  alternador: { n: "Alternador", d: "Recarrega a bateria com o motor ligado.", f: "Chave 13 mm", antes: ["correia"] },
  tampa_valvulas: {
    n: "Tampa de válvulas",
    d: "Cobre os comandos. Tire para ver os dois eixos.",
    f: "Soquete 10 mm",
    antes: ["cabos"],
  },
  coletor_adm: { n: "Coletor de admissão", d: "Distribui o ar para os quatro cilindros.", f: "Allen 6 mm", antes: ["mangote"] },
  coletor_esc: { n: "Coletor de escape", d: "Junta os gases dos quatro cilindros.", f: "Chave 13 mm" },
};
OF.Motor = (H, M) => {
  const { T, mesh, mt, tube, tex, cv, box } = H,
    V = (x, y, z) => new T.Vector3(x, y, z),
    root = new T.Group();
  root.applyMatrix4(M);
  const P = {},
    fixo = new T.Group();
  root.add(fixo);
  const pr = mt("#101011", 0.55),
    pl = mt("#1b1c1e", 0.7),
    al = mt("#a6a8aa", 0.42, 0.8),
    ff = mt("#4b4744", 0.75, 0.5),
    aco = mt("#c9cbcd", 0.25, 1),
    ver = mt("#a3161a", 0.5),
    lat = mt("#26282b", 0.8, 0.2),
    bor = mt("#0b0b0c", 0.9),
    cob = mt("#b06a35", 0.35, 0.9),
    br = mt("#d9d6cc", 0.6);
  const cil = (r, h, m, x, y, z, e = "y", s = 24, r2) => {
    const g = new T.CylinderGeometry(r2 === undefined ? r : r2, r, h, s);
    e === "x" ? g.rotateZ(Math.PI / 2) : e === "z" && g.rotateX(Math.PI / 2);
    return mesh(g, m, x, y, z);
  };
  const cano = (pts, r, m, s = 40) => mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p) => V(...p))), s, r, 12), m),
    paraf = (g, L, e = "y") => L.forEach((p) => g.add(cil(0.0065, 0.008, aco, ...p, e, 6)));
  const rot = (t, w, h, bg, fg, px) =>
    new T.MeshStandardMaterial({
      roughness: 0.6,
      map: tex(
        cv(256, Math.round((256 * h) / w), (g, W, Hh) => {
          g.fillStyle = bg;
          g.fillRect(0, 0, W, Hh);
          g.fillStyle = fg;
          g.font = `700 ${px}px "Barlow Condensed","Arial Narrow",sans-serif`;
          g.textAlign = "center";
          g.textBaseline = "middle";
          t.split("|").forEach((l, i, A) => g.fillText(l, W / 2, Hh / 2 + (i - (A.length - 1) / 2) * px * 1.05));
        }),
      ),
    });
  const chanf = (w, h, d, m, x, y, z, r = 0.012) => {
    const s = new T.Shape(),
      a = w / 2 - r,
      b = h / 2 - r;
    s.absarc(a, b, r, 0, 1.571);
    s.absarc(-a, b, r, 1.571, 3.142);
    s.absarc(-a, -b, r, 3.142, 4.712);
    s.absarc(a, -b, r, 4.712, 6.283);
    const g = new T.ExtrudeGeometry(s, {
      depth: d - 0.008,
      bevelEnabled: true,
      bevelSize: 0.004,
      bevelThickness: 0.004,
      bevelSegments: 2,
      curveSegments: 5,
    });
    g.translate(0, 0, -(d - 0.008) / 2);
    return mesh(g, m, x, y, z);
  };
  // cofre
  fixo.add(
    box(1.24, 0.5, 0.02, lat, 0, 0.42, -1.235),
    box(1.2, 0.02, 0.92, lat, 0, 0.13, -1.7),
    box(1.0, 0.02, 0.03, lat, 0, 0.497, -2.1),
    box(1.0, 0.05, 0.04, lat, 0, 0.17, -2.09),
  );
  for (const s of [-1, 1]) {
    fixo.add(
      box(0.02, 0.32, 0.88, lat, s * 0.605, 0.34, -1.68),
      cil(0.085, 0.17, lat, s * 0.5, 0.5, -1.56),
      cil(0.055, 0.02, al, s * 0.5, 0.592, -1.56),
      box(0.07, 0.02, 0.84, lat, s * 0.59, 0.505, -1.66),
    );
    paraf(
      fixo,
      [0, 2.09, 4.19].map((a) => [s * 0.5 + Math.cos(a) * 0.04, 0.606, -1.56 + Math.sin(a) * 0.04]),
    );
  }
  fixo.add(
    chanf(0.86, 0.1, 0.02, bor, 0, 0.6, -1.25),
    cil(0.1, 0.1, pr, -0.33, 0.5, -1.3, "z"),
    cil(0.025, 0.09, al, -0.33, 0.5, -1.38, "z"),
    chanf(0.07, 0.05, 0.09, br, -0.33, 0.55, -1.385),
    cil(0.02, 0.012, ver, -0.33, 0.582, -1.385),
  );
  // bloco, cárter, cabeçote e comandos
  fixo.add(
    chanf(0.22, 0.22, 0.46, ff, 0, 0.3, -1.67),
    chanf(0.18, 0.07, 0.4, al, 0, 0.165, -1.67),
    chanf(0.25, 0.085, 0.47, al, 0, 0.455, -1.67),
    cil(0.04, 0.09, mt("#e6e2d6", 0.5), 0.15, 0.25, -1.62, "x"),
    chanf(0.26, 0.3, 0.03, pl, 0, 0.37, -1.915),
    box(0.03, 0.015, 0.3, aco, -0.055, 0.505, -1.67),
  );
  for (let i = 0; i < 5; i++)
    fixo.add(
      box(0.012, 0.15, 0.012, ff, 0.114, 0.3, -1.86 + i * 0.095),
      box(0.012, 0.15, 0.012, ff, -0.114, 0.3, -1.86 + i * 0.095),
    );
  for (const x of [-0.06, 0.06]) {
    fixo.add(cil(0.013, 0.42, aco, x, 0.515, -1.67, "z"));
    for (let i = 0; i < 8; i++) fixo.add(cil(0.02, 0.016, aco, x, 0.515 + ((i % 3) - 1) * 0.004, -1.85 + i * 0.051, "z", 18));
  }
  for (const [x, y, r] of [
    [0, 0.22, 0.062],
    [0.05, 0.34, 0.045],
  ])
    fixo.add(cil(r, 0.022, pr, x, y, -1.945, "z", 28), cil(r * 0.45, 0.026, aco, x, y, -1.947, "z", 18));
  fixo.add(
    cano(
      [
        [-0.03, 0.5, -1.27],
        [0.1, 0.56, -1.33],
        [0.33, 0.5, -1.32],
      ],
      0.008,
      bor,
    ),
    cano(
      [
        [0.33, 0.5, -1.32],
        [0.36, 0.4, -1.5],
        [0.2, 0.43, -1.6],
      ],
      0.011,
      bor,
    ),
  );
  const nova = (k, ...f) => {
    const g = new T.Group();
    f.forEach((o) => g.add(o));
    g.userData.id = k;
    root.add(g);
    P[k] = g;
    return g;
  };
  // peças
  {
    const g = nova(
      "bateria",
      chanf(0.25, 0.15, 0.17, pr, -0.43, 0.345, -1.37),
      chanf(0.252, 0.03, 0.172, pl, -0.43, 0.435, -1.37),
      mesh(new T.PlaneGeometry(0.2, 0.1), rot("60 Ah|12 V", 0.2, 0.1, "#a3161a", "#fff", 52), -0.43, 0.345, -1.457),
    );
    g.children[2].rotation.y = Math.PI;
    for (const [x, m] of [
      [-0.52, ver],
      [-0.34, bor],
    ])
      g.add(cil(0.012, 0.03, aco, x, 0.462, -1.33), chanf(0.045, 0.022, 0.04, m, x, 0.472, -1.33));
    g.add(
      cano(
        [
          [-0.52, 0.475, -1.33],
          [-0.56, 0.5, -1.4],
          [-0.56, 0.3, -1.6],
          [-0.2, 0.2, -1.7],
        ],
        0.009,
        ver,
      ),
      cano(
        [
          [-0.34, 0.475, -1.33],
          [-0.28, 0.5, -1.27],
          [-0.1, 0.4, -1.25],
        ],
        0.009,
        bor,
      ),
      box(0.27, 0.012, 0.025, aco, -0.43, 0.456, -1.41),
    );
  }
  fixo.add(chanf(0.25, 0.11, 0.3, pl, 0.43, 0.34, -1.86));
  {
    const g = nova(
      "tampa_filtro",
      chanf(0.255, 0.075, 0.305, pr, 0.43, 0.435, -1.86),
      chanf(0.17, 0.02, 0.2, pl, 0.43, 0.478, -1.86),
    );
    for (let i = 0; i < 4; i++) g.add(box(0.18, 0.008, 0.01, pr, 0.43, 0.492, -1.93 + i * 0.045));
    for (const x of [0.3, 0.56]) for (const z of [-1.95, -1.77]) g.add(box(0.01, 0.05, 0.022, aco, x, 0.41, z));
    g.add(cil(0.035, 0.05, pr, 0.3, 0.435, -1.79, "x"));
  }
  {
    const g = nova("filtro", chanf(0.225, 0.012, 0.27, mt("#c2601c", 0.8), 0.43, 0.4, -1.86));
    for (let i = 0; i < 22; i++) g.add(box(0.2, 0.03, 0.0035, mt("#e3d6b4", 0.95), 0.43, 0.392, -1.98 + i * 0.0115));
  }
  {
    const g = nova("mangote");
    g.add(
      cano(
        [
          [0.285, 0.435, -1.79],
          [0.22, 0.47, -1.78],
          [0.23, 0.5, -1.7],
          [0.255, 0.5, -1.62],
        ],
        0.032,
        bor,
      ),
    );
    for (let i = 0; i < 7; i++) {
      const t = mesh(new T.TorusGeometry(0.033, 0.0045, 6, 20), bor, 0.222 + i * 0.0035, 0.474 + i * 0.004, -1.775 + i * 0.017);
      g.add(t);
    }
    g.add(cil(0.036, 0.012, aco, 0.275, 0.44, -1.79, "x"));
  }
  {
    const g = nova(
      "coletor_adm",
      cil(0.038, 0.4, al, 0.265, 0.5, -1.6, "z"),
      cil(0.036, 0.06, al, 0.262, 0.5, -1.6, "z"),
      cil(0.042, 0.012, al, 0.265, 0.5, -1.4, "z"),
    );
    for (let i = 0; i < 4; i++) {
      const z = -1.84 + i * 0.113;
      g.add(
        cano(
          [
            [0.125, 0.46, z],
            [0.17, 0.46, z],
            [0.215, 0.475, (z + -1.6) / 2],
            [0.255, 0.495, Math.max(-1.77, Math.min(-1.43, z * 0.8 - 0.33))],
          ],
          0.019,
          al,
          20,
        ),
        box(0.012, 0.055, 0.06, al, 0.13, 0.458, z),
      );
      const b = new T.Group();
      b.name = "bico";
      b.add(cil(0.009, 0.05, ver, 0.165, 0.51, z), cil(0.011, 0.016, aco, 0.165, 0.54, z));
      g.add(b);
    }
    g.add(cil(0.009, 0.4, aco, 0.165, 0.553, -1.67, "z"));
  }
  {
    const g = nova("coletor_esc");
    for (let i = 0; i < 4; i++) {
      const z = -1.84 + i * 0.113;
      g.add(
        cano(
          [
            [-0.125, 0.45, z],
            [-0.18, 0.44, z],
            [-0.215, 0.37, (z - 1.62) / 2],
            [-0.22, 0.28, -1.62],
          ],
          0.017,
          cob,
          20,
        ),
        box(0.01, 0.05, 0.055, ff, -0.13, 0.45, z),
      );
    }
    g.add(cil(0.03, 0.09, cob, -0.22, 0.24, -1.62));
    paraf(
      g,
      [0, 1, 2, 3].flatMap((i) => [
        [-0.138, 0.47, -1.84 + i * 0.113],
        [-0.138, 0.43, -1.84 + i * 0.113],
      ]),
      "x",
    );
  }
  {
    const g = nova(
      "tampa_valvulas",
      chanf(0.225, 0.05, 0.44, ver, 0, 0.53, -1.67),
      chanf(0.07, 0.012, 0.4, pr, 0, 0.558, -1.67),
      cil(0.024, 0.018, pr, 0.07, 0.565, -1.52),
    );
    const t = mesh(new T.PlaneGeometry(0.2, 0.045), rot("2.0 16V", 0.2, 0.045, "#a3161a", "#fff", 46), 0.073, 0.5562, -1.72);
    t.rotation.set(-Math.PI / 2, 0, -Math.PI / 2);
    g.add(t);
    for (let i = 0; i < 6; i++) g.add(box(0.05, 0.005, 0.008, ver, -0.072, 0.557, -1.83 + i * 0.05));
    paraf(
      g,
      [-0.1, 0.1].flatMap((x) => [-1.87, -1.74, -1.6, -1.47].map((z) => [x, 0.558, z])),
    );
  }
  {
    const g = nova("velas");
    for (let i = 0; i < 4; i++) {
      const z = -1.84 + i * 0.113;
      g.add(cil(0.009, 0.03, br, 0, 0.578, z), cil(0.0125, 0.012, aco, 0, 0.563, z, "y", 6), cil(0.005, 0.014, aco, 0, 0.598, z));
    }
  }
  {
    const g = nova("cabos");
    for (let i = 0; i < 4; i++) {
      const z = -1.84 + i * 0.113;
      g.add(
        cil(0.013, 0.035, bor, 0, 0.603, z),
        cano(
          [
            [0, 0.62, z],
            [0.03, 0.642, z + 0.03],
            [0.1, 0.64, -1.5 + i * 0.012],
            [0.25, 0.6, -1.37],
            [0.375 + i * 0.017, 0.555, -1.3],
          ],
          0.006,
          mt(["#1d4fa0", "#1d4fa0"][i % 2], 0.6),
          30,
        ),
      );
    }
  }
  {
    const g = nova("bobina", chanf(0.11, 0.07, 0.06, pr, 0.4, 0.5, -1.285), box(0.12, 0.012, 0.05, al, 0.4, 0.458, -1.285));
    for (let i = 0; i < 4; i++) g.add(cil(0.009, 0.022, bor, 0.375 + i * 0.017, 0.546, -1.29));
    paraf(g, [
      [0.35, 0.468, -1.285],
      [0.45, 0.468, -1.285],
    ]);
  }
  {
    const g = nova("radiador", box(0.56, 0.3, 0.03, mt("#17181a", 0.85, 0.3), -0.1, 0.34, -2.055));
    const al2 = tex(
      cv(256, 128, (c) => {
        c.fillStyle = "#23262a";
        c.fillRect(0, 0, 256, 128);
        c.strokeStyle = "#6b7075";
        for (let y = 4; y < 128; y += 8) {
          c.beginPath();
          c.moveTo(0, y);
          c.lineTo(256, y);
          c.stroke();
        }
        c.strokeStyle = "#4b5055";
        for (let x = 0; x < 256; x += 3) {
          c.beginPath();
          c.moveTo(x, 0);
          c.lineTo(x, 128);
          c.stroke();
        }
      }),
    );
    const f = mesh(
      new T.PlaneGeometry(0.54, 0.28),
      new T.MeshStandardMaterial({ map: al2, metalness: 0.5, roughness: 0.5 }),
      -0.1,
      0.34,
      -2.038,
    );
    g.add(f);
    const f2 = f.clone();
    f2.rotation.y = Math.PI;
    f2.position.z = -2.072;
    g.add(
      f2,
      chanf(0.045, 0.32, 0.05, pr, -0.4, 0.34, -2.055),
      chanf(0.045, 0.32, 0.05, pr, 0.2, 0.34, -2.055),
      cil(0.017, 0.04, pr, 0.2, 0.46, -2.02, "z"),
      cil(0.02, 0.02, pr, -0.4, 0.51, -2.055),
    );
  }
  {
    const g = nova("ventoinha"),
      a = mesh(new T.TorusGeometry(0.125, 0.009, 8, 36), pr, -0.13, 0.33, -2.0);
    g.add(a, cil(0.034, 0.05, pl, -0.13, 0.33, -1.985, "z"));
    for (let i = 0; i < 4; i++) {
      const b = box(0.011, 0.13, 0.01, pr, 0, 0, 0);
      b.position.set(-0.13 + Math.cos(i * 1.571 + 0.4) * 0.075, 0.33 + Math.sin(i * 1.571 + 0.4) * 0.075, -1.99);
      b.rotation.z = i * 1.571 + 0.4 - 1.571;
      g.add(b);
    }
    const h = new T.Group();
    h.position.set(-0.13, 0.33, -2.008);
    h.name = "helice";
    for (let i = 0; i < 7; i++) {
      const s = new T.Shape();
      s.moveTo(0, 0.028);
      s.quadraticCurveTo(0.045, 0.07, 0.034, 0.115);
      s.lineTo(-0.004, 0.117);
      s.quadraticCurveTo(-0.004, 0.06, -0.014, 0.028);
      const b = mesh(new T.ExtrudeGeometry(s, { depth: 0.003, bevelEnabled: false }), bor);
      b.rotation.set(0, 0.35, i * 0.8976, "ZYX");
      h.add(b);
    }
    g.add(h);
  }
  nova(
    "mangueira",
    cano(
      [
        [0.03, 0.47, -1.92],
        [0.09, 0.52, -1.96],
        [0.19, 0.51, -1.98],
        [0.2, 0.46, -2.02],
      ],
      0.017,
      bor,
    ),
    cil(0.02, 0.01, aco, 0.2, 0.46, -2.005, "z"),
    cil(0.02, 0.01, aco, 0.035, 0.475, -1.925, "z"),
  );
  {
    const g = nova(
      "alternador",
      cil(0.062, 0.1, al, -0.19, 0.27, -1.84, "z", 30),
      cil(0.05, 0.13, al, -0.19, 0.27, -1.84, "z", 30),
      cil(0.032, 0.022, pr, -0.19, 0.27, -1.945, "z"),
      cil(0.014, 0.03, aco, -0.19, 0.27, -1.95, "z"),
      box(0.02, 0.05, 0.02, ff, -0.125, 0.29, -1.85),
    );
    for (let i = 0; i < 14; i++) {
      const a = i * 0.449;
      g.add(box(0.007, 0.016, 0.104, pr, -0.19 + Math.cos(a) * 0.056, 0.27 + Math.sin(a) * 0.056, -1.84));
    }
    const w = mesh(new T.TorusGeometry(0.045, 0.007, 6, 24), cob, -0.19, 0.27, -1.787);
    g.add(w);
  }
  nova(
    "correia",
    cano(
      [
        [0, 0.158, -1.947],
        [0.045, 0.178, -1.947],
        [0.062, 0.23, -1.947],
        [0.09, 0.32, -1.947],
        [0.088, 0.365, -1.947],
        [0.05, 0.385, -1.947],
        [0.01, 0.372, -1.947],
        [-0.1, 0.325, -1.947],
        [-0.185, 0.302, -1.947],
        [-0.217, 0.285, -1.947],
        [-0.222, 0.262, -1.947],
        [-0.2, 0.24, -1.947],
        [-0.1, 0.19, -1.947],
        [0, 0.158, -1.947],
      ],
      0.006,
      bor,
      90,
    ),
  );
  fixo.add(
    chanf(0.1, 0.13, 0.1, mt("#dfe3dc", 0.4, 0, { transparent: true, opacity: 0.8 }), -0.5, 0.45, -1.72),
    cil(0.024, 0.016, pr, -0.5, 0.525, -1.72),
    chanf(0.09, 0.15, 0.09, br, 0.53, 0.42, -1.42),
    cil(0.028, 0.012, mt("#1d4fa0", 0.5), 0.53, 0.502, -1.42),
  );
  // peças da loja aparecem aqui
  const loja = new T.Group();
  root.add(loja);
  const poe = (s) => {
    loja.clear();
    const I = window.PECAS,
      a = (k) => I.find((x) => x.i === s.p[k]),
      t = a("turbina"),
      ic = a("intercooler"),
      bi = a("bicos"),
      pn = a("internos");
    if (t) {
      const r = 0.045 + Math.min(1, t.mx / 950) * 0.05,
        m = new T.Group();
      m.position.set(-0.27, 0.4, -1.6);
      m.add(
        mesh(new T.TorusGeometry(r, r * 0.42, 12, 30), al, 0, 0, -0.05),
        cil(r * 0.8, 0.03, al, 0, 0, -0.06, "z"),
        cil(r * 0.55, 0.06, al, 0, 0, -0.1, "z", 24, r * 0.62),
        cil(r * 0.5, 0.012, bor, 0, 0, -0.131, "z"),
        cil(r * 0.5, 0.08, ff, 0, 0, 0, "z"),
        mesh(new T.TorusGeometry(r * 0.92, r * 0.4, 12, 30), cob, 0, 0, 0.06),
        cil(r * 0.7, 0.05, cob, 0, 0, 0.08, "z"),
      );
      loja.add(
        m,
        cano(
          [
            [-0.27 + r, 0.4 + r * 0.5, -1.65],
            [-0.12, 0.6, -1.86],
            [0.05, 0.61, -1.95],
            [0.24, 0.52, -1.88],
            [0.265, 0.5, -1.78],
          ],
          0.022,
          al,
        ),
        cano(
          [
            [-0.27, 0.4, -1.74],
            [-0.36, 0.43, -1.86],
            [-0.42, 0.45, -1.92],
          ],
          0.026,
          bor,
        ),
        chanf(0.05, 0.05, 0.1, ver, -0.44, 0.46, -1.95),
      );
    }
    if (ic) {
      const [w, h, d] = ic.d.split("x").map((x) => x / 1000),
        W = Math.min(w, 0.9),
        Hh = Math.min(h, 0.22);
      loja.add(
        box(W - 0.1, Hh, Math.min(d, 0.07), mt("#8f9396", 0.5, 0.7), 0, 0.2, -2.13),
        chanf(0.05, Hh, 0.06, al, -W / 2, 0.2, -2.13),
        chanf(0.05, Hh, 0.06, al, W / 2, 0.2, -2.13),
      );
    }
    root.traverse((o) => {
      if (o.name === "bico") o.children[0].material = bi ? mt(/Fuel/.test(bi.m) ? "#c4161c" : "#1d4fa0", 0.5) : pr;
    });
    P.tampa_valvulas.children[0].material = pn ? mt("#1c1c1e", 0.35, 0.4) : ver;
  };
  // interior
  const it = new T.Group();
  root.add(it);
  {
    const c = mt("#17161a", 0.95),
      e = mt("#0f0f10", 0.8);
    it.add(
      box(1.24, 0.02, 2.2, mt("#121113", 1), 0, 0.15, -0.1),
      chanf(1.24, 0.17, 0.24, e, 0, 0.68, -0.98),
      chanf(1.22, 0.05, 0.3, pl, 0, 0.775, -0.97),
      chanf(0.36, 0.1, 0.1, e, -0.3, 0.8, -0.9),
      chanf(0.17, 0.22, 0.1, pl, 0, 0.58, -0.86),
      chanf(0.16, 0.16, 0.7, e, 0, 0.28, -0.35),
      tube(V(0, 0.35, -0.45), V(0, 0.5, -0.43), 0.008, aco),
      mesh(new T.SphereGeometry(0.022, 16, 12), bor, 0, 0.515, -0.43),
      chanf(1.1, 0.16, 0.46, c, 0, 0.36, 0.62),
      chanf(1.1, 0.48, 0.12, c, 0, 0.62, 0.88),
      box(1.16, 0.02, 0.5, mt("#1a191b", 1), 0, 0.5, 1.18),
      tube(V(0.06, 0.37, -0.12), V(0.06, 0.42, -0.32), 0.011, pr),
    );
    for (const x of [-0.33, 0.33]) it.add(chanf(0.44, 0.15, 0.46, c, x, 0.36, -0.12), chanf(0.42, 0.3, 0.1, c, x, 0.55, 0.1));
    const p = mesh(
      new T.PlaneGeometry(0.3, 0.075),
      new T.MeshBasicMaterial({
        map: tex(
          cv(400, 100, (g) => {
            g.fillStyle = "#070708";
            g.fillRect(0, 0, 400, 100);
            for (const x of [120, 280]) {
              g.strokeStyle = "#cfcac2";
              g.lineWidth = 3;
              g.beginPath();
              g.arc(x, 52, 40, 2.4, 7);
              g.stroke();
              g.strokeStyle = "#ff5a36";
              g.beginPath();
              g.moveTo(x, 52);
              g.lineTo(x - 26, 72);
              g.stroke();
            }
          }),
        ),
      }),
      -0.3,
      0.8,
      -0.845,
    );
    it.add(p);
    for (const x of [-0.03, 0.03]) it.add(cil(0.016, 0.012, bor, x, 0.5, -0.806, "z"));
    it.add(box(0.13, 0.035, 0.01, mt("#050506", 0.3), 0, 0.63, -0.806));
  }
  // forro das portas
  const forro = (h, s) => {
    const S = new T.Shape();
    [
      [-1.1, 0.15],
      [0.05, 0.15],
      [0.105, 0.22],
      [0.12, 0.4],
      [0.1, 0.7],
      [-1.08, 0.7],
      [-1.13, 0.5],
      [-1.125, 0.33],
    ].forEach(([z, y], i) => (i ? S.lineTo(z, y) : S.moveTo(z, y)));
    const G = new T.Group(),
      g = new T.ExtrudeGeometry(S, {
        depth: 0.07,
        bevelEnabled: true,
        bevelSize: 0.004,
        bevelThickness: 0.004,
        bevelSegments: 1,
      });
    g.rotateY(-Math.PI / 2);
    const a = mesh(g, pl, s * 0.7 + (s > 0 ? 0.02 : 0.05), 0, 0);
    G.add(
      a,
      chanf(0.03, 0.05, 0.5, pr, s * 0.625, 0.47, -0.35),
      chanf(0.012, 0.16, 0.7, mt("#3a1214", 0.95), s * 0.632, 0.56, -0.45),
      cil(0.075, 0.012, bor, s * 0.632, 0.29, -0.85, "x"),
      box(0.02, 0.02, 0.09, aco, s * 0.625, 0.6, -0.12),
    );
    G.name = "forro";
    G.matrixAutoUpdate = false;
    G.matrix.makeTranslation(-h.position.x, -h.position.y, -h.position.z).multiply(M);
    G.traverse((o) => (o.userData.livre = 1));
    return G;
  };
  const capo = (h) => {
    const G = new T.Group(),
      S = [];
    G.add(box(0.9, 0.012, 0.05, lat, 0, 0.672, -1.35), box(0.9, 0.012, 0.05, lat, 0, 0.575, -2.02));
    for (const s of [-1, 1]) {
      const a = tube(V(s * 0.12, 0.672, -1.36), V(s * 0.42, 0.578, -2.02), 0.018, lat);
      G.add(a);
    }
    G.matrixAutoUpdate = false;
    G.matrix.makeTranslation(-h.position.x, -h.position.y, -h.position.z).multiply(M);
    return G;
  };
  const luz = new T.PointLight(0xfff2de, 0, 2.6, 1.6);
  luz.position.set(0.1, 1.05, -1.75);
  root.add(luz);
  const vareta = tube(V(0.56, 0.52, -1.95), V(0.34, 1.13, -1.72), 0.006, aco, 8);
  vareta.visible = false;
  root.add(vareta);
  root.traverse((o) => {
    if (o.isMesh) {
      o.userData.livre = 1;
      if (o.material.isMeshStandardMaterial) o.material.envMapIntensity = 0.8;
    }
  });
  return { root, P, poe, forro, capo, luz, vareta };
};
