// Partes móveis do carro: onde cortar a lataria e em que eixo cada parte gira.
// Para outro carro, basta criar outra entrada em OF.PARTES com as mesmas chaves.
window.OF = window.OF || {};
{
  // plano: a*x + b*y + c*z + d >= 0 fica dentro. Medidas no espaço do modelo, em metros, com a frente em -z
  const zy = (pts) => {
    const cz = pts.reduce((a, p) => a + p[0], 0) / pts.length,
      cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
    return pts.map(([z, y], i) => {
      const [Z, Y] = pts[(i + 1) % pts.length],
        b = Z - z,
        c = y - Y,
        d = -b * y - c * z,
        s = b * cy + c * cz + d < 0 ? -1 : 1;
      return [0, s * b, s * c, s * d];
    });
  };
  const porta = (s) => ({
    nome: s < 0 ? "Porta do motorista" : "Porta do passageiro",
    gira: { p: [s * 0.735, 0.4, -1.13], ax: "y", a: s * -1.12 },
    onde: [
      [
        [s, 0, 0, -0.5],
        ...zy([
          [0.11, 0.735],
          [0.135, 0.6],
          [0.14, 0.38],
          [0.12, 0.2],
          [0.06, 0.117],
          [-1.11, 0.117],
          [-1.155, 0.35],
          [-1.16, 0.5],
          [-1.13, 0.735],
        ]),
      ],
      [
        [s, 0, 0, -0.42],
        ...zy([
          [0.11, 1.152],
          [0.11, 0.735],
          [-1.075, 0.735],
          [-0.79, 0.99],
          [-0.61, 1.09],
          [-0.48, 1.125],
          [-0.1, 1.152],
        ]),
      ],
    ],
  });
  OF.PARTES = {
    gol: {
      porta_E: porta(-1),
      porta_D: porta(1),
      capo: {
        nome: "Capô",
        gira: { p: [0, 0.745, -1.25], ax: "x", a: 1.02 },
        inteiro: /hump/i,
        onde: [
          [
            [0, 1, 0, -0.532],
            [0, 0, -1, -1.2],
            [-1, 0, 0.042, 0.697],
            [1, 0, 0.042, 0.697],
          ],
          Object.assign(
            [
              [0, 1, 0, -0.425],
              [0, 0, -1, -1.9],
            ],
            { so: /^Black$/ },
          ),
        ],
      },
      porta_malas: {
        nome: "Porta-malas",
        gira: { p: [0, 1.16, 0.97], ax: "x", a: -1.28 },
        inteiro: /spoiler|trunk|wiper_R|rearbadge/i,
        onde: [
          [
            [0, 1, 0, -0.785],
            [0, 0, 1, -0.965],
            [0, 0.34, 0.3, -0.653],
            [1, 0, 0, 0.6],
            [-1, 0, 0, 0.6],
          ],
          [
            [0, 1, 0, -0.468],
            [0, -1, 0, 0.785],
            [0, 0, 1, -1.2],
            [1, 0, 0, 0.507],
            [-1, 0, 0, 0.507],
          ],
        ],
      },
    },
  };
  // separa uma malha: devolve o que fica na carroceria e pendura o resto na parte móvel
  OF.recorta = (T, o, P, M, root, named, pint) => {
    const g = o.geometry,
      at = g.attributes,
      ix = g.index,
      n = (ix ? ix.count : at.position.count) / 3,
      nm = new T.Matrix3().getNormalMatrix(o.matrixWorld),
      V = new T.Vector3();
    const vert = (i) => {
      V.fromBufferAttribute(at.position, i).applyMatrix4(o.matrixWorld);
      const p = [V.x, V.y, V.z];
      V.fromBufferAttribute(at.normal, i).applyMatrix3(nm).normalize();
      return [...p, V.x, V.y, V.z, at.uv ? at.uv.getX(i) : 0, at.uv ? at.uv.getY(i) : 0];
    };
    const corta = (pol, [a, b, c, d]) => {
      const D = pol.map((v) => a * v[0] + b * v[1] + c * v[2] + d),
        I = [],
        F = [];
      pol.forEach((v, i) => {
        const j = (i + 1) % pol.length,
          w = pol[j];
        (D[i] >= 0 ? I : F).push(v);
        if (D[i] >= 0 !== D[j] >= 0) {
          const t = D[i] / (D[i] - D[j]),
            m = v.map((x, k) => x + (w[k] - x) * t);
          I.push(m);
          F.push(m);
        }
      });
      return [I.length > 2 ? I : null, F.length > 2 ? F : null];
    };
    const sai = {},
      fica = [];
    const bota = (L, pol) => {
      for (let i = 1; i < pol.length - 1; i++) L.push(pol[0], pol[i], pol[i + 1]);
    };
    const todo = Object.keys(P).find((k) => P[k].inteiro && named(o, P[k].inteiro));
    for (let t = 0; t < n; t++) {
      let S = [[0, 1, 2].map((k) => vert(ix ? ix.getX(t * 3 + k) : t * 3 + k))];
      if (todo) {
        bota((sai[todo] = sai[todo] || []), S[0]);
        continue;
      }
      for (const k in P)
        for (const R of P[k].onde) {
          if (R.so && !R.so.test(o.material.name)) continue;
          const N = [];
          for (const pol of S) {
            let q = pol;
            for (const pl of R) {
              const [I, F] = corta(q, pl);
              if (F) N.push(F);
              q = I;
              if (!q) break;
            }
            if (q) bota((sai[k] = sai[k] || []), q);
          }
          S = N;
        }
      S.forEach((q) => bota(fica, q));
    }
    const geo = (L) => {
      const G = new T.BufferGeometry(),
        f = (a, b) => new Float32Array(L.flatMap((v) => v.slice(a, b)));
      G.setAttribute("position", new T.BufferAttribute(f(0, 3), 3));
      G.setAttribute("normal", new T.BufferAttribute(f(3, 6), 3));
      G.setAttribute("uv", new T.BufferAttribute(f(6, 8), 2));
      return G;
    };
    for (const k in sai) {
      if (!sai[k].length) continue;
      let h = root.getObjectByName("pn_" + k);
      if (!h) {
        h = new T.Group();
        h.name = "pn_" + k;
        h.position.set(...P[k].gira.p).applyMatrix4(M);
        root.add(h);
      }
      const m = new T.Mesh(geo(sai[k]), o.material);
      m.userData = { ...o.userData };
      m.matrixAutoUpdate = false;
      m.matrix.makeTranslation(-h.position.x, -h.position.y, -h.position.z).multiply(M);
      h.add(m);
    }
    return fica.length ? geo(fica) : null;
  };
  // abre e fecha com movimento suave
  OF.Partes = (car, def) => {
    const E = {};
    for (const k in def) E[k] = { v: 0, alvo: 0 };
    return {
      def,
      aberta: (k) => E[k].alvo > 0.5,
      abre: (k, v) => {
        E[k].alvo = v === undefined ? +(E[k].alvo < 0.5) : +v;
      },
      fecha: () => {
        for (const k in E) E[k].alvo = 0;
      },
      quanto: (k) => E[k].v,
      frame: (dt) => {
        for (const k in E) {
          const e = E[k],
            d = e.alvo - e.v;
          e.v += Math.sign(d) * Math.min(Math.abs(d), dt * 1.5);
          const s = e.v * e.v * (3 - 2 * e.v),
            h = car.pn && car.pn[k];
          if (h) h.rotation[def[k].gira.ax] = s * def[k].gira.a;
        }
      },
    };
  };
}
