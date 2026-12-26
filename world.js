// Mundo 3D do jogo: estúdio da garagem, pista e cabine.
// Os modelos em cars/ são de terceiros, com crédito na página.
window.World = function () {
  const T = THREE,
    V = (x, y, z) => new T.Vector3(x, y, z),
    col = (h) => new T.Color(h).convertSRGBToLinear();
  const mt = (h, r = 0.7, m = 0, o = {}) => new T.MeshStandardMaterial({ color: col(h), roughness: r, metalness: m, ...o });
  const em = (h, k = 1) => new T.MeshBasicMaterial({ color: col(h).multiplyScalar(k), toneMapped: true });
  const mesh = (g, m, x = 0, y = 0, z = 0) => {
    const o = new T.Mesh(g, m);
    o.position.set(x, y, z);
    return o;
  };
  const box = (w, h, d, m, x, y, z) => mesh(new T.BoxGeometry(w, h, d), m, x, y, z);
  const tube = (a, b, r, m, seg = 10) => {
    const d = b.clone().sub(a),
      o = mesh(new T.CylinderGeometry(r, r, d.length(), seg), m);
    o.position.copy(a).addScaledVector(d, 0.5);
    o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
    return o;
  };
  const cv = (w, h, f) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    f(c.getContext("2d"), w, h);
    return c;
  };
  const tex = (c) => {
    const t = new T.CanvasTexture(c);
    t.encoding = T.sRGBEncoding;
    t.anisotropy = 8;
    return t;
  };
  const rnd = (
    (s) => () =>
      (s = (s * 16807) % 2147483647) / 2147483647
  )(77);

  const R = new T.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
  R.outputEncoding = T.sRGBEncoding;
  R.toneMapping = T.ACESFilmicToneMapping;
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  R.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
  R.shadowMap.enabled = true;
  R.shadowMap.type = T.PCFSoftShadowMap;
  R.shadowMap.autoUpdate = false;
  const pm = new T.PMREMGenerator(R);
  function envOf(top, side, floor, lights) {
    const s = new T.Scene();
    s.background = col(side);
    s.add(mesh(new T.SphereGeometry(30, 16, 8, 0, 7, 0, 1.2), new T.MeshBasicMaterial({ color: col(top), side: T.BackSide })));
    const fl = mesh(new T.CircleGeometry(40, 24), em(floor), 0, -1, 0);
    fl.rotation.x = -Math.PI / 2;
    s.add(fl);
    for (const [w, h, x, y, z, k] of lights) {
      const o = mesh(
        new T.PlaneGeometry(w, h),
        new T.MeshBasicMaterial({ color: new T.Color(k, k * 0.97, k * 0.92), side: T.DoubleSide }),
        x,
        y,
        z,
      );
      o.lookAt(0, 0, 0);
      s.add(o);
    }
    return pm.fromScene(s, 0.02).texture;
  }
  const softTex = tex(
    cv(128, 128, (g, w) => {
      const q = g.createRadialGradient(64, 64, 4, 64, 64, 62);
      q.addColorStop(0, "rgba(255,255,255,1)");
      q.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = q;
      g.fillRect(0, 0, w, w);
    }),
  );
  const blob = (w, l, o = 0.85) => {
    const m = mesh(
      new T.PlaneGeometry(w, l),
      new T.MeshBasicMaterial({ map: softTex, color: 0, transparent: true, opacity: o, depthWrite: false }),
      0,
      0.012,
      0,
    );
    m.rotation.x = -Math.PI / 2;
    m.renderOrder = 1;
    return m;
  };

  // ---------- modelos de carro
  const MOD = {
      gol: { u: "cars/gol.glb", L: 3.81, front: -1, paint: /^paint$/i, wh: [/wheel_F/i, /wheel_R/i] },
      opala: { u: "cars/opala.glb", L: 4.67, front: -1, pick: ["Object_7", "Object_8"], recolor: true },
      skyline: {
        u: "cars/skyline.glb",
        L: 4.6,
        front: 1,
        paint: /body_?color|car_?paint/i,
        wh: [/^front_*tire|^ring/i, /^bback_*tire|^back_*ring/i],
      },
    },
    cache = {};
  const loader = new T.GLTFLoader();
  self.createImageBitmap = undefined;
  async function load(key, buf) {
    if (cache[key]) return cache[key];
    return (cache[key] = (async () => {
      const sp = MOD[key] || { L: 4.3, front: 1, paint: /pintura|paint|body_?colou?r|lataria/i, auto: true };
      const src = (buf ? await new Promise((a, b) => loader.parse(buf, "", a, b)) : await loader.loadAsync(sp.u)).scene;
      src.updateMatrixWorld(true);
      const root = new T.Group(),
        parts = [];
      src.traverse((o) => {
        if (o.isMesh && (!sp.pick || sp.pick.includes(o.name))) parts.push(o);
      });
      const bb = new T.Box3();
      parts.forEach((o) => bb.expandByObject(o));
      const sz = bb.getSize(V(0, 0, 0)),
        ct = bb.getCenter(V(0, 0, 0)),
        side = sz.x > sz.z,
        k = sp.L / Math.max(sz.x, sz.z);
      const M = new T.Matrix4()
        .makeRotationY((sp.front > 0 ? Math.PI : 0) + (side ? Math.PI / 2 : 0))
        .multiply(new T.Matrix4().makeScale(k, k, k))
        .multiply(new T.Matrix4().makeTranslation(-ct.x, -bb.min.y, -ct.z));
      const named = (o, r) => {
        for (let p = o; p; p = p.parent) if (r.test(p.name)) return true;
      };
      const ax = sp.wh || [
          /roda_?d|front.*(wheel|tire)|(wheel|tire).*_?f/i,
          /roda_?t|(rear|back).*(wheel|tire)|(wheel|tire).*_?r/i,
        ],
        groups = [[], []];
      for (const o of parts) {
        const m = (o.material = o.material.clone()),
          n = m.name || "";
        m.transmission = 0;
        m.envMapIntensity = 1;
        const isP = sp.paint && sp.paint.test(n);
        if (isP) {
          o.userData.paint = 1;
          m.map = m.normalMap = null;
          m.metalness = 0.5;
          m.roughness = 0.3;
          if ("clearcoat" in m) {
            m.clearcoat = 1;
            m.clearcoatRoughness = 0.05;
          }
        }
        if (/glass|vidro/i.test(n) && !/sefid/i.test(n)) {
          m.color.set(0x07080a);
          m.transparent = true;
          m.opacity = 0.82;
          m.roughness = 0.05;
          m.metalness = 0.1;
        }
        if (sp.recolor) {
          o.userData.recolor = 1;
          m.side = T.DoubleSide;
          m.transparent = false;
          m.alphaTest = 0;
          m.depthWrite = true;
          m.roughness = 0.5;
          m.metalness = 0;
        }
        const w = !isP && ax.findIndex((r) => named(o, r));
        if (w !== 0 && w !== 1 && !buf && window.OF && OF.PARTES[key]) {
          const rest = OF.recorta(T, o, OF.PARTES[key], M, root, named, isP);
          if (!rest) continue;
          const y = mesh(rest, m);
          y.userData = { ...o.userData };
          y.matrixAutoUpdate = false;
          y.matrix.copy(M);
          root.add(y);
          continue;
        }
        const x = mesh(o.geometry, m);
        x.userData = { ...o.userData };
        x.matrixAutoUpdate = false;
        x.matrix.copy(M).multiply(o.matrixWorld);
        if (w === 0 || w === 1) groups[w].push(x);
        else root.add(x);
      }
      // disco de freio traseiro às vezes vem com nome de peça da frente: confere pela posição
      {
        const A = groups.flat();
        groups[0].length = groups[1].length = 0;
        for (const x of A) {
          x.geometry.computeBoundingBox();
          const z = x.geometry.boundingBox
            .clone()
            .applyMatrix4(x.matrix)
            .getCenter(V(0, 0, 0)).z;
          groups[z < 0 ? 0 : 1].push(x);
        }
      }
      groups.forEach((g, i) => {
        if (!g.length) return;
        const b = new T.Box3();
        g.forEach((x) => {
          x.updateMatrixWorld(true);
          x.matrixWorld.copy(x.matrix);
          x.geometry.computeBoundingBox();
          b.union(x.geometry.boundingBox.clone().applyMatrix4(x.matrix));
        });
        const c = b.getCenter(V(0, 0, 0)),
          pv = new T.Group();
        pv.name = "pv" + i;
        pv.position.copy(c);
        pv.userData.r = (b.max.y - b.min.y) / 2;
        g.forEach((x) => {
          x.matrix.premultiply(new T.Matrix4().makeTranslation(-c.x, -c.y, -c.z));
          pv.add(x);
        });
        root.add(pv);
      });
      {
        let lo = 1e9;
        root.children.forEach((p) => {
          if (/^pv/.test(p.name)) lo = Math.min(lo, p.position.y - p.userData.r);
        });
        if (lo < 1e8 && Math.abs(lo) > 0.01)
          root.children.forEach((p) => {
            if (/^p[vn]/.test(p.name)) p.position.y -= lo;
            else p.matrix.elements[13] -= lo;
          });
      }
      root.userData = {
        M,
        L: sp.L,
        H: Math.min(sz.y * k, 1.42),
        W: Math.min(sz.x, sz.z) * k,
        tris: parts.reduce(
          (a, o) => a + (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3,
          0,
        ),
        wheels: groups.filter((g) => g.length).length,
      };
      return root;
    })().catch((e) => {
      delete cache[key];
      throw e;
    }));
  }
  function recolor(o, h) {
    // troca só a cor da lataria na textura pronta do Opala
    const im = o.userData.img || (o.userData.img = o.material.map && o.material.map.image);
    if (!im) return;
    const c = cv(im.width, im.height, (g) => {
      g.drawImage(im, 0, 0);
      const d = g.getImageData(0, 0, im.width, im.height),
        a = d.data,
        t = new T.Color(h);
      for (let i = 0; i < a.length; i += 4) {
        const r = a[i],
          G = a[i + 1],
          b = a[i + 2];
        if (r > 95 && G > r * 0.6 && b < r * 0.82 && r - b > 28) {
          const v = Math.min(1.25, (r + G) / 2 / 205);
          a[i] = 255 * t.r * v;
          a[i + 1] = 255 * t.g * v;
          a[i + 2] = 255 * t.b * v;
        }
      }
      g.putImageData(d, 0, 0);
    });
    const n = tex(c);
    n.flipY = o.material.map.flipY;
    o.material.map = n;
    o.material.needsUpdate = true;
  }
  async function car(key, h, buf) {
    const b = await load(key, buf),
      g = b.clone(true),
      pv = [];
    g.traverse((o) => {
      if (o.isMesh && !o.userData.livre) {
        o.matrixAutoUpdate = false;
        if (o.userData.paint || o.userData.recolor) o.material = o.material.clone();
      }
      if (/^pv/.test(o.name)) pv.push(o);
      if (/^pn_/.test(o.name)) (g.pn = g.pn || {})[o.name.slice(3)] = o;
    });
    g.paint = (c) =>
      g.traverse((o) => {
        if (o.userData.paint) o.material.color.copy(col(c));
        if (o.userData.recolor) recolor(o, c);
      });
    g.roll = (d) => pv.forEach((p) => (p.rotation.x -= d / (p.userData.r || 0.3)));
    g.userData = b.userData;
    g.paint(h);
    g.add(blob(b.userData.W * 1.35, b.userData.L * 1.18));
    return g;
  }

  function funde(g) {
    const junta = (pai, L, rel) => {
      const by = new Map();
      for (const o of L) {
        const m = o.material,
          k = [m.name, m.map && m.map.uuid, m.color.getHex(), m.opacity, m.side, o.userData.paint].join("|");
        by.has(k) || by.set(k, []);
        by.get(k).push(o);
      }
      for (const A of by.values()) {
        let n = 0;
        A.forEach((o) => (n += (o.geometry.index || o.geometry.attributes.position).count));
        const P = new Float32Array(n * 3),
          N = new Float32Array(n * 3),
          U = new Float32Array(n * 2),
          v = V(0, 0, 0),
          nm = new T.Matrix3(),
          M = new T.Matrix4();
        let c = 0;
        for (const o of A) {
          const a = o.geometry.attributes,
            ix = o.geometry.index,
            q = ix ? ix.count : a.position.count;
          rel(o, M);
          nm.getNormalMatrix(M);
          for (let i = 0; i < q; i++, c++) {
            const e = ix ? ix.getX(i) : i;
            v.fromBufferAttribute(a.position, e)
              .applyMatrix4(M)
              .toArray(P, c * 3);
            if (a.normal)
              v.fromBufferAttribute(a.normal, e)
                .applyMatrix3(nm)
                .normalize()
                .toArray(N, c * 3);
            if (a.uv) {
              U[c * 2] = a.uv.getX(e);
              U[c * 2 + 1] = a.uv.getY(e);
            }
          }
          o.parent.remove(o);
        }
        const G = new T.BufferGeometry();
        G.setAttribute("position", new T.BufferAttribute(P, 3));
        G.setAttribute("normal", new T.BufferAttribute(N, 3));
        G.setAttribute("uv", new T.BufferAttribute(U, 2));
        const m = A[0].material.clone();
        m.normalMap = null;
        if ("clearcoat" in m) m.clearcoat = 0;
        const J = new T.Mesh(G, m);
        J.userData = { ...A[0].userData };
        pai.add(J);
      }
    };
    g.updateMatrixWorld(true);
    const inv = g.matrixWorld.clone().invert(),
      corpo = [],
      rodas = new Map();
    g.traverse((o) => {
      if (!o.isMesh || o.geometry.type === "PlaneGeometry") return;
      let pv = null;
      for (let p = o; p; p = p.parent) if (/^pv/.test(p.name)) pv = p;
      if (pv) {
        rodas.has(pv) || rodas.set(pv, []);
        rodas.get(pv).push(o);
      } else corpo.push(o);
    });
    junta(g, corpo, (o, M) => M.multiplyMatrices(inv, o.matrixWorld));
    for (const [pv, L] of rodas) {
      const iv = pv.matrixWorld.clone().invert();
      junta(pv, L, (o, M) => M.multiplyMatrices(iv, o.matrixWorld));
    }
    return g;
  }
  // ---------- estúdio
  const st = new T.Scene();
  st.background = new T.Color(0x040303);
  st.fog = new T.Fog(0x040303, 9, 24);
  const stCam = new T.PerspectiveCamera(26, 2, 0.1, 80);
  const envS = envOf("#050506", "#0b0a0b", "#1a1818", [
    [12, 1.5, 0, 9, 0, 9],
    [2, 7, -10, 4, 3, 4.5],
    [2, 7, 10, 4, -3, 3.6],
    [15, 0.8, 0, 3.4, 11, 4],
    [15, 0.8, 0, 3.4, -11, 3],
  ]);
  st.environment = envS;
  {
    const fl = mesh(
      new T.CircleGeometry(26, 64),
      new T.MeshStandardMaterial({
        color: col("#2b2726"),
        roughness: 0.42,
        metalness: 0.25,
        envMapIntensity: 0.35,
        map: tex(
          cv(1024, 1024, (g, w) => {
            g.fillStyle = "#777";
            g.fillRect(0, 0, w, w);
            for (let i = 0; i < 9000; i++) {
              const v = (90 + rnd() * 60) | 0;
              g.fillStyle = `rgba(${v},${v},${v},.25)`;
              g.fillRect(rnd() * w, rnd() * w, 1 + rnd() * 3, 1 + rnd() * 3);
            }
            g.strokeStyle = "#0008";
            g.lineWidth = 2;
            for (let i = 0; i <= 8; i++) {
              g.beginPath();
              g.moveTo(i * 128, 0);
              g.lineTo(i * 128, w);
              g.moveTo(0, i * 128);
              g.lineTo(w, i * 128);
              g.stroke();
            }
          }),
        ),
      }),
      0,
      0,
      0,
    );
    fl.rotation.x = -Math.PI / 2;
    st.add(fl);
    const po = mesh(
      new T.PlaneGeometry(13, 13),
      new T.MeshBasicMaterial({
        map: softTex,
        color: col("#6a5d55"),
        transparent: true,
        opacity: 0.5,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
      0,
      0.006,
      0,
    );
    po.rotation.x = -Math.PI / 2;
    st.add(po);
    for (const z of [-3.2, 0, 3.2])
      st.add(box(6, 0.05, 0.1, em("#fff4e2", 3), 0, 3.55, z), box(6.2, 0.12, 0.22, mt("#1b1918"), 0, 3.64, z));
    const wall = mt("#1a1716", 0.9);
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * 6.283,
        o = box(6.4, 6, 0.3, wall, Math.sin(a) * 12, 3, Math.cos(a) * 12);
      o.lookAt(0, 3, 0);
      st.add(o);
    }
    const key = new T.SpotLight(0xfff1dd, 7, 16, 0.8, 1, 2);
    key.position.set(0, 5, 2.5);
    st.add(key, key.target);
  }
  let sc = null,
    scKey = "",
    yaw = 0.72,
    tyaw = 0.72,
    el = 0.13,
    box_ = null,
    lift = 0;
  const ANC = {
    motor: [0, 0.62, -0.36],
    turbina: [0.12, 0.6, -0.31],
    frente: [0, 0.3, -0.47],
    rodaF: [0.47, 0.22, -0.3],
    rodaT: [0.47, 0.22, 0.29],
    cabine: [0.1, 0.72, 0.02],
    painel: [-0.05, 0.68, -0.12],
    escape: [0.22, 0.16, 0.49],
    tanque: [0.3, 0.4, 0.38],
    cambio: [0, 0.22, -0.1],
  };

  // ---------- pista
  const rs = new T.Scene(),
    cam = new T.PerspectiveCamera(60, 2, 0.05, 1500),
    rig = new T.Group(),
    LX = 2.3;
  rs.add(rig);
  const hemi = new T.HemisphereLight(0xffffff, 0x444444, 1),
    sun = new T.DirectionalLight(0xffffff, 2);
  rs.add(hemi, sun, sun.target);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0008;
  sun.shadow.normalBias = 0.04;
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 8, bottom: -8, near: 1, far: 130 });
  const SK = [
    { top: "#3f83b8", mid: "#a9cfe0", low: "#f3e2bd", sun: "#fff0c8", si: 2.5, hi: 0.62, g: "#5b7a3c", d: [6, 9, 4], night: 0 },
    {
      top: "#4b2a55",
      mid: "#d8623f",
      low: "#ffc46b",
      sun: "#ffa565",
      si: 2.7,
      hi: 0.5,
      g: "#4c4a2a",
      d: [5, 2.4, -9],
      night: 0.35,
    },
    { top: "#05070f", mid: "#101a33", low: "#33304f", sun: "#9fb4ff", si: 0.5, hi: 0.38, g: "#1b2418", d: [-5, 9, 3], night: 1 },
    { top: "#6f7f8c", mid: "#b8c2c6", low: "#dcdcd2", sun: "#ffffff", si: 1.3, hi: 0.85, g: "#57693f", d: [3, 9, 2], night: 0 },
    { top: "#030308", mid: "#1a0f2a", low: "#5a2340", sun: "#ffc8a0", si: 0.5, hi: 0.42, g: "#171d15", d: [5, 9, -3], night: 1 },
  ];
  const skyG = new T.SphereGeometry(1100, 24, 24),
    sky = mesh(skyG, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide, fog: false }));
  rs.add(sky);
  const stars = new T.Points(
    new T.BufferGeometry().setAttribute(
      "position",
      new T.Float32BufferAttribute(
        Array.from({ length: 1500 }, () => {
          const a = rnd() * 6.28,
            b = rnd() * 1.4 + 0.08;
          return [Math.cos(a) * Math.cos(b) * 1000, Math.sin(b) * 1000, Math.sin(a) * Math.cos(b) * 1000];
        }).flat(),
        3,
      ),
    ),
    new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false }),
  );
  rs.add(stars);
  const disc = new T.Sprite(new T.SpriteMaterial({ map: softTex, fog: false, transparent: true, depthWrite: false }));
  rs.add(disc);
  const sunD = V(0, 1, 0),
    cloudT = tex(
      cv(512, 220, (g, w, h) => {
        for (let i = 0; i < 70; i++) {
          const x = w * (0.16 + rnd() * 0.68),
            y = h * (0.62 - rnd() * 0.3 * Math.sin((x / w) * 3.14)),
            r = 18 + rnd() * 44,
            q = g.createRadialGradient(x, y, 0, x, y, r);
          q.addColorStop(0, "rgba(255,255,255,.2)");
          q.addColorStop(1, "rgba(255,255,255,0)");
          g.fillStyle = q;
          g.fillRect(0, 0, w, h);
        }
      }),
    );
  const clouds = Array.from({ length: 16 }, (_, i) => {
    const s = new T.Sprite(
        new T.SpriteMaterial({ map: cloudT, transparent: true, depthWrite: false, fog: false, opacity: 0.85 }),
      ),
      a = (i / 16 - 0.5) * 4.4 + Math.PI;
    s.position.set(Math.sin(a) * 900, 150 + rnd() * 250, Math.cos(a) * 900);
    const w = 260 + rnd() * 260;
    s.scale.set(w, w * 0.4, 1);
    rs.add(s);
    return s;
  });
  const grassT = tex(
    cv(512, 512, (g, w) => {
      g.fillStyle = "#b4b4b4";
      g.fillRect(0, 0, w, w);
      for (let i = 0; i < 15000; i++) {
        const v = (110 + rnd() * 130) | 0;
        g.fillStyle = `rgba(${v},${v},${(v * 0.85) | 0},.55)`;
        g.fillRect(rnd() * w, rnd() * w, 1.5, 3 + rnd() * 5);
      }
    }),
  );
  grassT.wrapS = grassT.wrapT = T.RepeatWrapping;
  grassT.repeat.set(130, 220);
  const ground = mesh(new T.PlaneGeometry(900, 1500), mt("#4c4a2a", 1, 0, { map: grassT }), 0, -0.03, -350);
  ground.receiveShadow = true;
  ground.rotation.x = -Math.PI / 2;
  rs.add(ground);
  const world = new T.Group();
  rs.add(world);
  const glows = [],
    LAMPS = [];
  const text = (t, w, h, bg, fg, px = 0.62) =>
    tex(
      cv(512, Math.round((512 * h) / w), (g, W, H) => {
        g.fillStyle = bg;
        g.fillRect(0, 0, W, H);
        g.fillStyle = fg;
        g.font = `600 ${H * px}px "Barlow Condensed","Arial Narrow",sans-serif`;
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText(t, W / 2, H * 0.54);
      }),
    );
  let fin = null,
    treeL = [],
    publico = [],
    mato = [],
    cerca = [];
  {
    // asfalto
    const at = tex(
      cv(1024, 1024, (g, w) => {
        g.fillStyle = "#4a474a";
        g.fillRect(0, 0, w, w);
        for (let i = 0; i < 26000; i++) {
          const v = (45 + rnd() * 62) | 0;
          g.fillStyle = `rgba(${v},${v},${v + 3},.5)`;
          g.fillRect(rnd() * w, rnd() * w, 1 + rnd() * 2, 1 + rnd() * 2);
        }
        const m = (x) => ((x + 6) / 12) * w;
        for (const l of [-LX, LX])
          for (const k of [-0.72, 0.72]) {
            const q = g.createLinearGradient(m(l + k - 0.42), 0, m(l + k + 0.42), 0);
            q.addColorStop(0, "#17141600");
            q.addColorStop(0.5, "#171416c8");
            q.addColorStop(1, "#17141600");
            g.fillStyle = q;
            g.fillRect(m(l + k - 0.42), 0, m(0.84) - m(0), w);
          }
        g.strokeStyle = "#2a272a";
        g.lineWidth = 2;
        for (let i = 0; i < 9; i++) {
          g.beginPath();
          let x = rnd() * w,
            y = rnd() * w;
          g.moveTo(x, y);
          for (let j = 0; j < 7; j++) g.lineTo((x += (rnd() - 0.5) * 60), (y += rnd() * 50));
          g.stroke();
        }
      }),
    );
    at.wrapT = T.RepeatWrapping;
    at.repeat.set(1, 60);
    const road = mesh(
      new T.PlaneGeometry(12, 720),
      new T.MeshStandardMaterial({
        map: at,
        roughness: 0.86,
        metalness: 0,
        envMapIntensity: 0.35,
        bumpMap: at,
        bumpScale: 0.012,
      }),
      0,
      0,
      -330,
    );
    road.rotation.x = -Math.PI / 2;
    world.add(road);
    const wh = mt("#ece6da", 0.6);
    for (const x of [-5.6, 5.6]) world.add(box(0.14, 0.012, 720, wh, x, 0.004, -330));
    world.add(box(0.12, 0.012, 720, mt("#e0a92a", 0.6), 0, 0.004, -330));
    world.add(box(11.2, 0.012, 0.3, wh, 0, 0.005, -1.9));
    // muros pintados
    const wt = tex(
      cv(512, 64, (g, w, h) => {
        for (let i = 0; i < 4; i++) {
          g.fillStyle = i % 2 ? "#e8e2d8" : "#a81a1c";
          g.fillRect(i * 128, 0, 128, h);
        }
        g.fillStyle = "#0004";
        g.fillRect(0, h - 14, w, 14);
        for (let i = 0; i < 240; i++) {
          g.fillStyle = "#0002";
          g.fillRect(rnd() * w, rnd() * h, 6 * rnd(), 2);
        }
      }),
    );
    wt.wrapS = T.RepeatWrapping;
    wt.repeat.set(90, 1);
    for (const x of [-7.1, 7.1]) {
      const m = box(0.35, 0.85, 720, new T.MeshStandardMaterial({ map: wt, roughness: 0.8 }), x, 0.42, -330);
      m.geometry.attributes.uv.needsUpdate = true;
      world.add(m);
    }
    // pórticos
    const st_ = mt("#24282c", 0.5, 0.6),
      gan = (z, t, bg) => {
        const G = new T.Group();
        for (const x of [-7.6, 7.6]) for (const d of [-0.3, 0.3]) G.add(tube(V(x, 0, d), V(x, 7, d), 0.07, st_));
        for (const y of [6, 7]) for (const d of [-0.3, 0.3]) G.add(tube(V(-7.6, y, d), V(7.6, y, d), 0.06, st_));
        for (let i = -7; i < 7; i++) G.add(tube(V(i, 6, 0.3), V(i + 1, 7, 0.3), 0.03, st_, 6));
        const b = mesh(new T.PlaneGeometry(9, 1.5), new T.MeshBasicMaterial({ map: text(t, 9, 1.5, bg, "#fff") }), 0, 6.5, 0.42);
        G.add(b);
        G.position.z = z;
        return G;
      };
    world.add(gan(-9, "LARGADA", "#1b1817"));
    fin = new T.Group();
    fin.add(gan(0, "CHEGADA", "#b3161b"));
    for (let i = 0; i < 22; i++)
      for (let j = 0; j < 3; j++)
        fin.add(box(0.51, 0.012, 0.5, (i + j) % 2 ? wh : mt("#151313"), -5.35 + i * 0.51, 0.006, j * 0.5 - 0.5));
    world.add(fin);
    for (const d of [100, 200, 300, 400])
      for (const s of [-1, 1]) {
        const b = mesh(
          new T.PlaneGeometry(1.7, 1),
          new T.MeshBasicMaterial({ map: text(d + " m", 1.7, 1, "#f3efe9", "#1b1817") }),
          s * 7.9,
          1.75,
          -d,
        );
        world.add(b, box(0.08, 1.4, 0.08, st_, s * 7.9, 0.7, -d - 0.05));
      }
    // arquibancadas e público
    const conc = mt("#8b8680", 0.95),
      roof = mt("#5a1517", 0.6, 0.3),
      sk = ["#c99272", "#8a5a3c", "#e0b090", "#5f3d29", "#b57e58"],
      o = new T.Object3D();
    const cs = [
        "#c4161c",
        "#f3efe9",
        "#2f5fae",
        "#e2a72c",
        "#20201f",
        "#3b7a4b",
        "#8a4fa0",
        "#d86a35",
        "#87a9c4",
        "#5b5f66",
        "#26324a",
      ],
      jeans = ["#2b3a55", "#23252b", "#4a4f57", "#6b5a45"];
    // cada pessoa: tronco, pernas dobradas, cabeça com cabelo e braços; poucas faces e cor por vértice
    const pint = (g, h) => {
      const n = g.attributes.position.count,
        k = new T.Color(h).convertSRGBToLinear(),
        a = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        a[i * 3] = k.r;
        a[i * 3 + 1] = k.g;
        a[i * 3 + 2] = k.b;
      }
      g.setAttribute("color", new T.BufferAttribute(a, 3));
      return g.index ? g.toNonIndexed() : g;
    };
    const soma = (L) => {
      const g = new T.BufferGeometry();
      for (const [n, d] of [
        ["position", 3],
        ["normal", 3],
        ["color", 3],
      ])
        g.setAttribute(
          n,
          new T.Float32BufferAttribute(
            L.flatMap((x) => Array.from(x.attributes[n].array)),
            d,
          ),
        );
      return g;
    };
    const gente = (up) => {
      const c = "#ffffff",
        p = "#c08a68",
        L = [
          pint(new T.CylinderGeometry(0.17, 0.13, 0.46, 7, 1, true).scale(0.72, 1, 1.05).translate(0, 0.23, 0), c),
          pint(new T.CylinderGeometry(0.06, 0.17, 0.07, 7, 1, true).scale(0.72, 1, 1.05).translate(0, 0.49, 0), c),
          pint(new T.SphereGeometry(0.098, 7, 6).scale(1, 1.18, 0.95).translate(-0.01, 0.62, 0), p),
          pint(new T.SphereGeometry(0.108, 7, 3, 0, 6.3, 0, 1.45).scale(1, 1.15, 1).translate(0.012, 0.64, 0), "#231812"),
        ];
      for (const q of [-1, 1]) {
        L.push(
          pint(new T.BoxGeometry(0.4, 0.12, 0.12).translate(-0.2, 0.04, q * 0.085), "#2b3142"),
          pint(new T.BoxGeometry(0.11, 0.36, 0.11).translate(-0.38, -0.16, q * 0.085), "#2b3142"),
        );
        const a =
          up && q > 0
            ? new T.BoxGeometry(0.075, 0.5, 0.075).translate(0, 0.25, 0).rotateX(0.25).translate(-0.03, 0.42, 0.2)
            : new T.BoxGeometry(0.075, 0.34, 0.075)
                .translate(0, -0.17, 0)
                .rotateZ(-0.55)
                .translate(0, 0.43, q * 0.2);
        L.push(pint(a, up && q > 0 ? p : c));
      }
      return soma(L);
    };
    const gG = [gente(0), gente(1)],
      pm2 = new T.MeshLambertMaterial({ vertexColors: true });
    let grupos = [];
    for (const s of [-1, 1])
      for (const [z0, len] of [
        [4, 78],
        [-150, 62],
        [-345, 78],
      ]) {
        for (let k = 0; k < 6; k++) world.add(box(1, 0.5 + k * 0.5, len, conc, s * (10 + k), (0.5 + k * 0.5) / 2, z0 - len / 2));
        const rf = box(7.4, 0.15, len, roof, s * 13, 6.6, z0 - len / 2);
        rf.rotation.z = s * 0.1;
        world.add(rf);
        for (let z = 2; z < len; z += 15) world.add(tube(V(s * 15.6, 0, z0 - z), V(s * 15.6, 6.9, z0 - z), 0.1, st_));
        for (let zb = 0; zb < len; zb += 20) {
          const L = [[], []];
          for (let k = 0; k < 6; k++)
            for (let z = zb + 0.5; z < Math.min(len, zb + 20); z += 0.66)
              if (rnd() < 0.5) {
                o.position.set(s * (10.1 + k), 0.5 + k * 0.5 + 0.22, z0 - z);
                o.rotation.set(0, (s > 0 ? 0 : Math.PI) + (rnd() - 0.5) * 0.7 - s * 0.25, 0);
                o.scale.setScalar(0.92 + rnd() * 0.16);
                o.updateMatrix();
                L[rnd() < 0.28 ? 1 : 0].push([o.matrix.clone(), col(cs[(rnd() * cs.length) | 0])]);
              }
          L.forEach((q, u) => {
            if (!q.length) return;
            const g = gG[u].clone(),
              m = new T.InstancedMesh(g, pm2, q.length);
            q.forEach(([a, c], i) => {
              m.setMatrixAt(i, a);
              m.setColorAt(i, c);
            });
            g.boundingSphere = new T.Sphere(V(s * 12.6, 2, z0 - zb - 10), 13);
            m.userData.z = z0 - zb - 10;
            grupos.push(m);
            world.add(m);
          });
        }
      }
    publico = grupos;
    // alambrado, faixas de publicidade inventadas e caixa de brita
    const fnT = tex(
      cv(64, 64, (g) => {
        g.strokeStyle = "rgba(210,215,220,.75)";
        g.lineWidth = 2;
        for (const [a, b] of [
          [0, 64],
          [64, 0],
        ]) {
          g.beginPath();
          g.moveTo(a, 0);
          g.lineTo(b, 64);
          g.stroke();
        }
      }),
    );
    fnT.wrapS = fnT.wrapT = T.RepeatWrapping;
    fnT.repeat.set(1100, 4);
    for (const s of [-1, 1]) {
      const m = mesh(
        new T.PlaneGeometry(700, 2.3),
        new T.MeshStandardMaterial({ map: fnT, transparent: true, side: T.DoubleSide, depthWrite: false, roughness: 0.6 }),
        s * 7.25,
        2,
        -330,
      );
      m.rotation.y = Math.PI / 2;
      world.add(m);
      cerca.push(m);
      for (let z = 14; z > -640; z -= 6) world.add(box(0.07, 3.1, 0.07, st_, s * 7.25, 1.6, z));
      const br = mesh(new T.PlaneGeometry(1.4, 720), mt("#8c8478", 1), s * 6.35, 0.003, -330);
      br.rotation.x = -Math.PI / 2;
      world.add(br);
    }
    [
      ["OFICINA DO ZÉ", "#1d3f7a"],
      ["TURBO ARAUCÁRIA", "#1b1817"],
      ["PNEUS SERRA AZUL", "#0f5c4a"],
      ["CAFÉ DO BOX", "#7a3b12"],
      ["RETÍFICA PARANÁ", "#8d1216"],
    ].forEach(([t, c], i, A) => {
      const m = new T.MeshStandardMaterial({ map: text(t, 7, 0.7, c, "#fff", 0.72), roughness: 0.7 });
      for (let k = 0; k < 8; k++)
        for (const s of [-1, 1]) {
          const b = mesh(new T.PlaneGeometry(7, 0.7), m, s * 6.915, 0.43, -16 - (k * A.length + i) * 15 - (s > 0 ? 7 : 0));
          b.rotation.y = (-s * Math.PI) / 2;
          world.add(b);
        }
    });
    // postes de luz
    for (let z = 10; z > -640; z -= 45)
      for (const s of [-1, 1]) {
        world.add(tube(V(s * 9, 0, z), V(s * 9, 11, z), 0.11, st_, 8));
        const l = box(1.8, 0.5, 0.16, em("#fff6e0", 1), s * 8.6, 11, z);
        l.lookAt(0, 0, z + 8);
        l.material = LAMPS[0] || (LAMPS[0] = em("#fff6e0", 1));
        world.add(l);
        const g = new T.Sprite(
          new T.SpriteMaterial({
            map: softTex,
            color: 0xffe9c0,
            transparent: true,
            depthWrite: false,
            blending: T.AdditiveBlending,
            opacity: 0.8,
          }),
        );
        g.position.set(s * 8.4, 10.9, z);
        g.scale.setScalar(7);
        world.add(g);
        glows.push(g);
        const p = mesh(
          new T.PlaneGeometry(17, 26),
          new T.MeshBasicMaterial({
            map: softTex,
            color: 0xffe2b0,
            transparent: true,
            opacity: 0.16,
            depthWrite: false,
            blending: T.AdditiveBlending,
          }),
          s * 2.4,
          0.02,
          z + 3,
        );
        p.rotation.x = -Math.PI / 2;
        world.add(p);
        glows.push(p);
      }
    // araucárias
    const tr = 190,
      tk = new T.InstancedMesh(new T.CylinderGeometry(0.16, 0.3, 1, 7), mt("#4a372b", 1), tr),
      cr = [0, 1, 2, 3].map(
        (i) =>
          new T.InstancedMesh(
            new T.ConeGeometry(1 - i * 0.17, 0.3, 11).rotateX(Math.PI),
            mt(["#29452c", "#2f5033", "#274129", "#35583a"][i], 1),
            tr,
          ),
      );
    for (let i = 0; i < tr; i++) {
      const s = i % 2 ? 1 : -1,
        x = s * (24 + rnd() * 85),
        z = 40 - rnd() * 720,
        h = 9 + rnd() * 9;
      o.rotation.set(0, rnd() * 6, 0);
      o.position.set(x, h / 2, z);
      o.scale.set(1.2, h, 1.2);
      o.updateMatrix();
      tk.setMatrixAt(i, o.matrix);
      cr.forEach((m, k) => {
        const w = h * 0.34;
        o.position.y = h * (0.98 - k * -0.05) - (3 - k) * h * 0.09 + 0.2;
        o.scale.set(w, w * 0.8, w);
        o.updateMatrix();
        m.setMatrixAt(i, o.matrix);
      });
    }
    world.add(tk, ...cr);
    mato = [tk, ...cr];
    // cidade e serra ao fundo
    const win = [0, 1].map((q) =>
      tex(
        cv(64, 128, (g, w, h) => {
          g.fillStyle = "#23262d";
          g.fillRect(0, 0, w, h);
          for (let y = 4; y < h; y += 8)
            for (let x = 4; x < w; x += 8) {
              g.fillStyle = rnd() < 0.45 ? "#ffd98c" : "#39404b";
              g.fillRect(x, y, 4, 5);
            }
        }),
      ),
    );
    for (let i = 0; i < 46; i++) {
      const h = 18 + rnd() * 62,
        w = 12 + rnd() * 14;
      world.add(
        mesh(
          new T.BoxGeometry(w, h, w),
          LAMPS[1 + (i % 2)] ||
            (LAMPS[1 + (i % 2)] = new T.MeshStandardMaterial({
              color: 0x8a8f98,
              roughness: 0.9,
              emissive: 0xffffff,
              emissiveMap: win[i % 2],
              map: win[i % 2],
              emissiveIntensity: 0.1,
            })),
          (rnd() - 0.5) * 460,
          h / 2 - 2,
          -760 - rnd() * 90,
        ),
      );
    }
    for (const [z, h, c] of [
      [-1010, 120, 0],
      [-930, 74, 1],
    ]) {
      const sh = new T.Shape();
      sh.moveTo(-900, 0);
      for (let x = -900; x <= 900; x += 30)
        sh.lineTo(x, h * (0.55 + 0.3 * Math.sin(x * 0.008 + c * 2) + 0.15 * Math.sin(x * 0.023 + c)));
      sh.lineTo(900, 0);
      LAMPS[3 + c] = new T.MeshBasicMaterial({ color: 0x445566, fog: false });
      world.add(mesh(new T.ShapeGeometry(sh), LAMPS[3 + c], 0, -4, z));
    }
    // pinheirinho de largada
    const pt = new T.Group();
    pt.add(box(0.34, 2.1, 0.2, mt("#151313", 0.5), 0, 1.75, 0), box(0.1, 0.8, 0.1, st_, 0, 0.4, 0));
    for (let i = 0; i < 5; i++)
      for (const s of [-1, 1]) {
        const l = mesh(new T.CircleGeometry(0.085, 18), em("#443a37"), s * 0.087, 2.6 - i * 0.4, 0.105);
        treeL.push([i, l]);
        pt.add(l);
      }
    pt.position.set(0, 0, -7.5);
    world.add(pt);
    // equipe, tendas e pneus
    for (const [x, z, c] of [
      [-9.6, 6, "#c4161c"],
      [9.6, 7, "#2f5fae"],
      [-9.6, 12, "#e2a72c"],
      [9.6, 13, "#3b7a4b"],
    ]) {
      const t = mesh(new T.ConeGeometry(2.4, 1, 4).rotateY(Math.PI / 4), mt(c, 0.8), x, 3.2, z);
      world.add(t);
      for (const a of [-1.6, 1.6])
        for (const b of [-1.6, 1.6]) world.add(tube(V(x + a, 0, z + b), V(x + a, 2.7, z + b), 0.035, st_, 6));
    }
    const ty = mt("#171616", 0.9);
    for (let i = 0; i < 26; i++)
      for (let k = 0; k < 3; k++) {
        const t = mesh(new T.TorusGeometry(0.24, 0.11, 7, 14), ty, (i % 2 ? 1 : -1) * 6.65, 0.12 + k * 0.21, -1 - i * 0.62);
        t.rotation.x = Math.PI / 2;
        world.add(t);
      }
  }

  // ---------- cabine: hatch esportivo dos anos 90, desenho próprio, dentro da carroceria do carro escolhido
  const ck = new T.Group(),
    frame = new T.Group();
  rig.add(ck);
  ck.add(frame);
  let gT,
    sT,
    wheel,
    leds = [],
    mirror,
    hood,
    espM;
  const gC = cv(1024, 400, () => {}),
    sC = cv(420, 260, () => {}),
    rt = new T.WebGLRenderTarget(384, 120),
    back = new T.PerspectiveCamera(26, 3.2, 0.5, 1400);
  const CAB = {
      gol: { eye: [-0.36, 1.125, 0.33], y: 0, top: 1.0, W: 0.79, col: [[-0.665, 0.9, -0.85], [-0.5, 1.275, -0.19], 0.13] },
      opala: { eye: [-0.36, 1.185, 0.3], y: 0.055, top: 1.03, W: 0.74, vidro: 1, col: null },
      skyline: {
        eye: [-0.36, 1.105, 0.34],
        y: -0.005,
        top: 0.93,
        W: 0.79,
        col: [
          [-0.75, 0.9, -0.7],
          [-0.59, 1.235, -0.1],
        ],
      },
    },
    CAB0 = {
      eye: [-0.36, 1.125, 0.32],
      y: 0,
      col: [
        [-0.74, 0.9, -0.76],
        [-0.6, 1.29, -0.16],
      ],
    };
  const colunas = new T.Group();
  ck.add(colunas);
  let montaCol;
  {
    const grao = tex(
      cv(256, 256, (g, w) => {
        g.fillStyle = "#808080";
        g.fillRect(0, 0, w, w);
        for (let i = 0; i < 4200; i++) {
          const x = rnd() * w,
            y = rnd() * w,
            r = 1 + rnd() * 2.6;
          g.strokeStyle = rnd() < 0.5 ? "rgba(50,50,50,.5)" : "rgba(205,205,205,.45)";
          g.beginPath();
          g.ellipse(x, y, r, r * 0.7, rnd() * 3, 0, 7);
          g.stroke();
        }
      }),
    );
    grao.wrapS = grao.wrapT = T.RepeatWrapping;
    const gr = (u, v) => {
        const t = grao.clone();
        t.needsUpdate = true;
        t.repeat.set(u, v);
        return t;
      },
      pl = (h, r, u = 10, v = 5, o = {}) => mt(h, r, 0, { bumpMap: gr(u, v), bumpScale: 0.0011, ...o });
    const macio = pl("#27282b", 0.78, 13, 5, { vertexColors: true, side: T.DoubleSide }),
      claro = pl("#3b3c40", 0.8, 13, 4, { vertexColors: true, side: T.DoubleSide }),
      peca = pl("#1b1c1e", 0.7, 3, 3),
      dk = mt("#0a0a0b", 0.55),
      pz = mt("#141416", 0.28),
      al = mt("#a3a6aa", 0.3, 0.95),
      crm = mt("#c9ccd0", 0.16, 1),
      red = mt("#a5141a", 0.55),
      couro = pl("#17171a", 0.52, 22, 2),
      tec = mt("#2b2c31", 0.95, 0, {
        map: tex(
          cv(64, 64, (g) => {
            g.fillStyle = "#b0b0b0";
            g.fillRect(0, 0, 64, 64);
            for (let y = 0; y < 64; y += 4)
              for (let x = 0; x < 64; x += 4) {
                g.fillStyle = (x + y) % 8 ? "#8a8a8a" : "#d8d8d8";
                g.fillRect(x, y, 3, 3);
              }
          }),
        ),
      });
    tec.map.wrapS = tec.map.wrapT = T.RepeatWrapping;
    tec.map.repeat.set(16, 6);
    const ret = (w, h, r) => {
      const s = new T.Shape(),
        a = w / 2,
        b = h / 2;
      s.moveTo(-a + r, -b);
      s.lineTo(a - r, -b);
      s.quadraticCurveTo(a, -b, a, -b + r);
      s.lineTo(a, b - r);
      s.quadraticCurveTo(a, b, a - r, b);
      s.lineTo(-a + r, b);
      s.quadraticCurveTo(-a, b, -a, b - r);
      s.lineTo(-a, -b + r);
      s.quadraticCurveTo(-a, -b, -a + r, -b);
      return s;
    };
    const rb = (w, h, d, r, m, x = 0, y = 0, z = 0, b = 0.0025) =>
      mesh(
        new T.ExtrudeGeometry(ret(w - b * 2, h - b * 2, r), {
          depth: d,
          bevelEnabled: true,
          bevelSize: b,
          bevelThickness: b,
          bevelSegments: 3,
          curveSegments: 8,
        }),
        m,
        x,
        y,
        z,
      );
    // superfície varrida: f(u, v) devolve [x, y, z, sombra]
    const casca = (nu, nv, f, m) => {
      const P = [],
        C = [],
        U = [],
        I = [];
      for (let j = 0; j <= nv; j++)
        for (let i = 0; i <= nu; i++) {
          const [x, y, z, a = 1] = f(i / nu, j / nv);
          P.push(x, y, z);
          C.push(a, a, a);
          U.push(i / nu, j / nv);
        }
      for (let j = 0; j < nv; j++)
        for (let i = 0; i < nu; i++) {
          const a = j * (nu + 1) + i,
            b = a + 1,
            c = a + nu + 1,
            d = c + 1;
          I.push(a, c, b, b, c, d);
        }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(P, 3));
      g.setAttribute("color", new T.Float32BufferAttribute(C, 3));
      g.setAttribute("uv", new T.Float32BufferAttribute(U, 2));
      g.setIndex(I);
      g.computeVertexNormals();
      return mesh(g, m);
    };
    const curva = (A) =>
        new T.CatmullRomCurve3(
          A.map(([z, y]) => V(0, y, z)),
          false,
          "centripetal",
        ),
      smt = (a, b, x) => {
        x = Math.min(1, Math.max(0, (x - a) / (b - a)));
        return x * x * (3 - 2 * x);
      },
      HX = -0.36;
    const recuo = (u) => 0.055 * Math.abs(u) ** 5,
      dentroR = (x) => smt(0.235, 0.19, Math.abs(x - HX));
    // almofada de cima, com o berço dos relógios
    const c1 = curva([
      [-0.9, 0.85],
      [-0.83, 0.888],
      [-0.7, 0.912],
      [-0.56, 0.92],
      [-0.46, 0.912],
      [-0.415, 0.888],
      [-0.402, 0.856],
      [-0.408, 0.838],
    ]);
    ck.add(
      casca(
        110,
        46,
        (a, b) => {
          const u = a * 2 - 1,
            x = u * 0.745,
            p = c1.getPoint(b),
            q = dentroR(x),
            z = p.z - recuo(u);
          let y = p.y;
          const f = smt(-0.66, -0.56, z) * q;
          y -= f * 0.052 * smt(-0.395, -0.45, z) + f * 0.02;
          const pas = smt(0.2, 0.27, x) * smt(-0.72, -0.64, z) * smt(-0.45, -0.52, z);
          y -= pas * 0.016;
          return [
            x,
            y,
            z,
            (1 - q * 0.55 * smt(-0.62, -0.52, z) * smt(-0.42, -0.47, z)) *
              (1 - pas * 0.35) *
              (0.55 + 0.45 * smt(-0.88, -0.74, z)),
          ];
        },
        macio,
      ),
    );
    // friso e parte de baixo, em tom mais claro
    ck.add(
      casca(
        80,
        3,
        (a, b) => {
          const u = a * 2 - 1;
          return [u * 0.742, 0.84 - b * 0.012, -0.418 - recuo(u), 0.25];
        },
        macio,
      ),
    );
    const c2 = curva([
      [-0.412, 0.83],
      [-0.399, 0.815],
      [-0.402, 0.76],
      [-0.418, 0.68],
      [-0.45, 0.58],
      [-0.5, 0.47],
    ]);
    ck.add(
      casca(
        90,
        26,
        (a, b) => {
          const u = a * 2 - 1,
            x = u * 0.742,
            p = c2.getPoint(b);
          return [x, p.y, p.z - recuo(u), 0.5 + 0.5 * smt(0, 0.1, b) - 0.3 * smt(0.45, 1, b)];
        },
        claro,
      ),
    );
    // cobertura dos relógios
    const se = (t, w, h) => {
      const c = Math.cos(t),
        s = Math.sin(t);
      return [Math.sign(c) * Math.abs(c) ** 0.42 * w, Math.abs(s) ** 0.5 * h];
    };
    ck.add(
      casca(
        60,
        18,
        (a, b) => {
          const k = smt(0, 1, b),
            [x, y] = se(Math.PI * (1 - a), 0.205 - k * 0.012, 0.122 - k * 0.085);
          return [HX + x, 0.884 + y, -0.452 - b * 0.3, 1 - k * 0.15];
        },
        macio,
      ),
      casca(
        60,
        8,
        (a, b) => {
          const [x, y] = se(Math.PI * (1 - a), 0.193, 0.11 - b * 0.022);
          return [HX + x, 0.884 + y, -0.452 - b * 0.115, 0.5 - b * 0.3];
        },
        macio,
      ),
    );
    ck.add(
      mesh(
        new T.TubeGeometry(
          new T.CatmullRomCurve3(
            Array.from({ length: 61 }, (_, i) => {
              const [x, y] = se(Math.PI * (1 - i / 60), 0.199, 0.116);
              return V(HX + x, 0.884 + y, -0.452);
            }),
          ),
          90,
          0.0062,
          10,
        ),
        peca,
      ),
    );
    {
      const s = new T.Shape();
      s.moveTo(-0.193, -0.06);
      for (let i = 0; i <= 40; i++) {
        const [x, y] = se(Math.PI * (1 - i / 40), 0.193, 0.087);
        s.lineTo(x, y);
      }
      s.lineTo(0.193, -0.06);
      ck.add(mesh(new T.ShapeGeometry(s, 10), dk, HX, 0.884, -0.566));
    }
    gT = tex(gC);
    gT.generateMipmaps = false;
    gT.minFilter = T.LinearFilter;
    const gp = mesh(
      new T.PlaneGeometry(0.336, 0.1312),
      new T.MeshBasicMaterial({ map: gT, toneMapped: false }),
      HX,
      0.904,
      -0.556,
    );
    gp.rotation.x = -0.16;
    ck.add(gp);
    for (let i = 0; i < 10; i++) {
      const l = mesh(new T.SphereGeometry(0.0036, 8, 6), em("#2a2523"), HX + (i - 4.5) * 0.0155, 0.9835, -0.4475);
      leds.push(l);
      ck.add(l);
    }
    // saída de ar retangular com aletas
    const saida = (w, h, x, y, z, ry = 0, rx = -0.06) => {
      const g = new T.Group();
      g.add(rb(w, h, 0.012, 0.009, peca, 0, 0, -0.008), rb(w - 0.014, h - 0.014, 0.002, 0.006, dk, 0, 0, 0.0045));
      const n = Math.round(h / 0.0115) - 1;
      for (let i = 0; i < n; i++) {
        const b = box(w - 0.02, 0.0022, 0.012, pz, 0, (i - (n - 1) / 2) * 0.0108, 0.008);
        b.rotation.x = 0.35;
        g.add(b);
      }
      for (const k of [-0.25, 0.25]) g.add(box(0.003, h - 0.02, 0.006, pz, k * w, 0, 0.004));
      g.add(rb(0.012, 0.016, 0.008, 0.003, peca, 0, 0, 0.012));
      g.position.set(x, y, z);
      g.rotation.set(rx, ry, 0, "YXZ");
      return g;
    };
    ck.add(saida(0.12, 0.062, -0.652, 0.788, -0.415, 0.16), saida(0.13, 0.062, 0.642, 0.788, -0.412, -0.16));
    // console central: saídas, rádio e ar
    const cc = new T.Group();
    cc.add(rb(0.286, 0.43, 0.03, 0.022, peca, 0, -0.17, -0.022, 0.005));
    cc.position.set(0.085, 0.805, -0.392);
    cc.rotation.set(-0.1, -0.1, 0, "YXZ");
    cc.add(saida(0.122, 0.058, -0.066, -0.012, 0.014, 0, 0), saida(0.122, 0.058, 0.066, -0.012, 0.014, 0, 0));
    const rd = tex(
      cv(768, 230, (g, w, h) => {
        g.fillStyle = "#101113";
        g.fillRect(0, 0, w, h);
        g.fillStyle = "#07140d";
        g.fillRect(214, 26, 340, 84);
        g.fillStyle = "#6df2a0";
        g.font = `600 60px "Barlow Condensed",sans-serif`;
        g.textAlign = "left";
        g.fillText("FM 98.5", 236, 90);
        g.font = `500 24px "Barlow Condensed",sans-serif`;
        g.fillText("ST  15:30", 452, 88);
        g.fillStyle = "#1c1e21";
        g.fillRect(214, 128, 340, 20);
        g.fillStyle = "#050505";
        g.fillRect(222, 134, 324, 8);
        for (let i = 0; i < 6; i++) {
          g.fillStyle = "#24272b";
          g.fillRect(214 + i * 58, 166, 50, 38);
          g.fillStyle = "#d5d9dd";
          g.font = `600 24px "Barlow Condensed",sans-serif`;
          g.textAlign = "center";
          g.fillText(i + 1, 239 + i * 58, 193);
        }
        g.fillStyle = "#a9afb5";
        g.font = `500 21px "Barlow Condensed",sans-serif`;
        for (const [t, x, y] of [
          ["VOL", 104, 214],
          ["SINT", 664, 214],
        ])
          g.fillText(t, x, y);
      }),
    );
    cc.add(
      rb(0.232, 0.066, 0.006, 0.004, pz, 0, -0.098, 0.012),
      mesh(
        new T.PlaneGeometry(0.222, 0.0665 * 0.92),
        new T.MeshStandardMaterial({ map: rd, emissiveMap: rd, emissive: 0xffffff, emissiveIntensity: 0.35, roughness: 0.4 }),
        0,
        -0.098,
        0.0215,
      ),
    );
    for (const x of [-0.081, 0.081])
      cc.add(
        mesh(new T.CylinderGeometry(0.0125, 0.0135, 0.014, 24).rotateX(Math.PI / 2), peca, x, -0.095, 0.028),
        box(0.0018, 0.009, 0.001, crm, x, -0.089, 0.0355),
      );
    const hv = tex(
      cv(768, 240, (g, w, h) => {
        g.fillStyle = "#17181a";
        g.fillRect(0, 0, w, h);
        g.textAlign = "center";
        g.strokeStyle = "#c9ced3";
        g.lineWidth = 3;
        [140, 384, 628].forEach((x, k) => {
          for (let i = 0; i <= 8; i++) {
            const a = 2.3 + (i / 8) * 4.95,
              q = k === 1 ? "#c9ced3" : i < 4 ? "#5aa7e8" : "#e5533c";
            g.strokeStyle = q;
            g.beginPath();
            g.moveTo(x + Math.cos(a) * 82, 118 + Math.sin(a) * 82);
            g.lineTo(x + Math.cos(a) * (i % 2 ? 92 : 98), 118 + Math.sin(a) * (i % 2 ? 92 : 98));
            g.stroke();
          }
        });
      }),
    );
    cc.add(mesh(new T.PlaneGeometry(0.236, 0.0738), new T.MeshStandardMaterial({ map: hv, roughness: 0.75 }), 0, -0.188, 0.0142));
    [-0.075, 0, 0.075].forEach((x, i) => {
      const k = new T.Group();
      k.add(
        mesh(new T.CylinderGeometry(0.0205, 0.0225, 0.016, 32).rotateX(Math.PI / 2), peca, 0, 0, 0.008),
        rb(0.008, 0.038, 0.008, 0.003, pz, 0, 0, 0.014),
        box(0.0022, 0.012, 0.001, em("#e8edf2"), 0, 0.012, 0.0246),
      );
      k.rotation.z = [0.6, -0.4, -1][i];
      k.position.set(x, -0.1875, 0.0145);
      cc.add(k);
    });
    for (let i = 0; i < 5; i++) cc.add(rb(0.036, 0.02, 0.006, 0.003, i === 2 ? red : pz, -0.084 + i * 0.042, -0.05, 0.012));
    cc.add(rb(0.2, 0.06, 0.002, 0.006, dk, 0, -0.275, 0.0125));
    ck.add(cc);
    // porta-luvas, grade do alto-falante e friso do passageiro
    ck.add(rb(0.36, 0.15, 0.008, 0.014, claro.clone(), 0.475, 0.7, -0.436));
    ck.children[ck.children.length - 1].material.vertexColors = false;
    ck.children[ck.children.length - 1].rotation.x = -0.1;
    ck.add(rb(0.07, 0.02, 0.008, 0.006, pz, 0.475, 0.758, -0.417));
    {
      const n = 9 * 22,
        im = new T.InstancedMesh(new T.CylinderGeometry(0.0021, 0.0021, 0.001, 6), dk, n),
        o = new T.Object3D();
      for (let i = 0; i < n; i++) {
        o.position.set(0.36 + (i % 22) * 0.0098, 0.9075, -0.68 + ((i / 22) | 0) * 0.0098);
        o.updateMatrix();
        im.setMatrixAt(i, o.matrix);
      }
      ck.add(im);
    }
    // tela da injeção no suporte
    sT = tex(sC);
    sT.generateMipmaps = false;
    sT.minFilter = T.LinearFilter;
    const tb = new T.Group();
    tb.add(
      rb(0.158, 0.104, 0.012, 0.008, pz, 0, 0, -0.0145),
      mesh(new T.PlaneGeometry(0.144, 0.0892), new T.MeshBasicMaterial({ map: sT, toneMapped: false }), 0, 0, 0.0004),
    );
    tb.position.set(-0.052, 0.972, -0.5);
    tb.rotation.set(-0.12, -0.42, 0, "YXZ");
    ck.add(
      tb,
      tube(V(-0.03, 0.905, -0.53), V(-0.048, 0.955, -0.513), 0.006, al, 12),
      mesh(new T.CylinderGeometry(0.02, 0.023, 0.008, 24), dk, -0.03, 0.912, -0.53),
    );
    // volante
    wheel = new T.Group();
    wheel.add(mesh(new T.TorusGeometry(0.177, 0.0152, 18, 90), couro));
    for (const a of [0.62, Math.PI - 0.62]) {
      const p = mesh(new T.TorusGeometry(0.177, 0.0172, 16, 20, 0.42), couro);
      p.rotation.z = a - 0.21;
      wheel.add(p);
    }
    {
      const n = 150,
        im = new T.InstancedMesh(new T.CapsuleGeometry(0.0006, 0.0055, 2, 5), mt("#8d2a2c", 0.8), n),
        o = new T.Object3D();
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.283;
        o.position.set(Math.cos(a) * 0.1625, Math.sin(a) * 0.1625, 0.0065);
        o.rotation.set(0, 0, a + (i % 2 ? 0.5 : -0.5) + Math.PI / 2);
        o.updateMatrix();
        im.setMatrixAt(i, o.matrix);
      }
      wheel.add(im);
    }
    for (const [a, w0] of [
      [Math.PI, 1],
      [0, 1],
      [-Math.PI / 2, 0.8],
    ]) {
      const s = new T.Shape();
      s.moveTo(0.035, -0.026 * w0);
      s.quadraticCurveTo(0.1, -0.021 * w0, 0.166, -0.015);
      s.lineTo(0.166, 0.015);
      s.quadraticCurveTo(0.1, 0.021 * w0, 0.035, 0.026 * w0);
      for (const [x, q] of [
        [0.082, 0.0085],
        [0.108, 0.007],
        [0.132, 0.0056],
      ]) {
        const h = new T.Path();
        h.absarc(x, 0, q, 0, 7, true);
        s.holes.push(h);
      }
      const m = mesh(
        new T.ExtrudeGeometry(s, {
          depth: 0.004,
          bevelEnabled: true,
          bevelSize: 0.0012,
          bevelThickness: 0.0012,
          bevelSegments: 2,
          curveSegments: 16,
        }),
        pz,
        0,
        0,
        -0.018,
      );
      m.rotation.z = a;
      wheel.add(m);
    }
    wheel.add(
      mesh(new T.CylinderGeometry(0.047, 0.053, 0.03, 40).rotateX(Math.PI / 2), couro, 0, 0, -0.002),
      mesh(new T.TorusGeometry(0.0445, 0.0022, 8, 40), al, 0, 0, 0.0135),
      mesh(new T.CylinderGeometry(0.021, 0.021, 0.006, 32).rotateX(Math.PI / 2), pz, 0, 0, 0.016),
    );
    for (let i = 0; i < 6; i++) {
      const a = i * 1.0472 + 0.52;
      wheel.add(
        mesh(
          new T.CylinderGeometry(0.0038, 0.0038, 0.004, 6).rotateX(Math.PI / 2),
          crm,
          Math.cos(a) * 0.034,
          Math.sin(a) * 0.034,
          0.015,
        ),
      );
    }
    const wg = new T.Group();
    wg.add(wheel);
    wg.position.set(HX, 0.762, -0.165);
    wg.rotation.x = -0.4;
    ck.add(wg);
    // coluna de direção e alavancas
    {
      const g = new T.Group();
      g.add(mesh(new T.CylinderGeometry(0.036, 0.046, 0.17, 28).rotateX(Math.PI / 2), peca, 0, 0, -0.1));
      for (const s of [-1, 1]) {
        g.add(
          tube(V(s * 0.03, 0.004, -0.05), V(s * 0.115, 0.018, -0.043), 0.0052, pz, 12),
          tube(V(s * 0.11, 0.0175, -0.0433), V(s * 0.15, 0.0235, -0.04), 0.0075, pz, 14),
        );
      }
      g.position.copy(wg.position);
      g.rotation.x = -0.4;
      ck.add(g);
    }
    // porta por dentro: borda, tecido e puxador
    for (const s of [-1, 1]) {
      ck.add(
        casca(
          24,
          20,
          (a, b) => {
            const z = -0.84 + a * 1.75,
              y = 0.935 - b * 0.5,
              k = smt(0.0, 0.1, b),
              br = smt(0.3, 0.36, b) * smt(0.56, 0.5, b);
            return [
              s * (0.79 - k * 0.055 - br * 0.05),
              y - a * 0.012 + Math.max(0, 0.04 - b) * 0.2,
              z,
              0.55 + 0.45 * k - br * 0.12,
            ];
          },
          macio,
        ),
      );
      const t = mesh(new T.PlaneGeometry(1.2, 0.12), tec, s * 0.7315, 0.82, 0.08);
      t.rotation.y = (-s * Math.PI) / 2;
      ck.add(t);
      ck.add(tube(V(s * 0.775, 0.93, 0.3), V(s * 0.775, 0.955, 0.3), 0.004, crm, 10));
    }
    // retrovisor interno
    rt.texture.encoding = T.sRGBEncoding;
    rt.texture.wrapS = T.RepeatWrapping;
    rt.texture.repeat.x = -1;
    espM = new T.MeshBasicMaterial({ map: rt.texture, toneMapped: false });
    mirror = new T.Group();
    mirror.add(rb(0.212, 0.062, 0.016, 0.02, dk, 0, 0, -0.0205));
    {
      const g = new T.ShapeGeometry(ret(0.2, 0.05, 0.017), 8),
        p = g.attributes.position,
        u = g.attributes.uv;
      for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / 0.2 + 0.5, p.getY(i) / 0.05 + 0.5);
      mirror.add(mesh(g, espM, 0, 0, 0.0002));
    }
    mirror.position.set(0.0, 1.226, -0.33);
    mirror.rotation.set(0.08, -0.48, 0, "YXZ");
    ck.add(mirror, tube(V(0, 1.24, -0.345), V(0, 1.3, -0.3), 0.006, dk, 10));
    // para-sóis e colunas forradas
    for (const x of [-0.33, 0.33]) {
      const p = rb(0.36, 0.13, 0.012, 0.02, mt("#3a3a3c", 0.95), x, 1.262, -0.16);
      p.rotation.x = -1.32;
      colunas.add(p);
    }
    const colM = mt("#2f3033", 0.92, 0, { side: T.DoubleSide }),
      cols = [new T.Group(), new T.Group()];
    colunas.add(...cols);
    montaCol = (A0) =>
      cols.forEach((g, i) => {
        g.clear();
        if (!A0) return;
        const [a, b, lw = 0.075] = A0;
        const s = i ? -1 : 1,
          A = V(a[0] * s, a[1], a[2]),
          B = V(b[0] * s, b[1], b[2]),
          sg = Math.sign(A.x),
          m = casca(
            10,
            24,
            (u, v) => {
              const p = A.clone().lerp(B, v),
                w = lw + 0.012 * (1 - v),
                t = (u - 0.5) * 2;
              return [
                p.x - sg * (t * w * 0.55 + 0.02),
                p.y + Math.sin(v * Math.PI) * 0.012,
                p.z + t * w * 0.75 + (1 - t * t) * 0.016,
                1,
              ];
            },
            colM,
          );
        g.add(m);
      });
    // moldura para carro ainda sem modelo 3D
    for (const s of [-1, 1])
      frame.add(tube(V(s * 0.6, 1.3, -0.16), V(s * 0.6, 1.31, 1), 0.03, dk, 8), box(0.05, 0.04, 1.8, dk, s * 0.81, 0.915, 0));
    frame.add(
      tube(V(-0.6, 1.3, -0.16), V(0.6, 1.3, -0.16), 0.026, dk, 10),
      box(1.24, 0.02, 1.3, mt("#201f1f", 0.95), 0, 1.325, 0.48),
    );
    const hgx = new T.PlaneGeometry(1.46, 1.15, 30, 20);
    hgx.rotateX(-Math.PI / 2);
    const pa = hgx.attributes.position;
    for (let i = 0; i < pa.count; i++) {
      const x = pa.getX(i),
        z = pa.getZ(i);
      pa.setY(
        i,
        0.03 * (1 - (x / 0.73) ** 2) -
          (z < 0 ? z * z * 0.13 : 0) +
          0.007 * smt(0.36, 0.32, Math.abs(x)) * smt(0.28, 0.32, Math.abs(x)),
      );
    }
    hgx.computeVertexNormals();
    hood = mesh(hgx, mt("#c4161c", 0.3, 0.4), 0, 0.865, -1.47);
    frame.add(hood);
  }
  let eye = V(-0.36, 1.12, 0.32);
  ck.traverse((o) => {
    if (o.isMesh && o.material.isMeshStandardMaterial) {
      o.material.envMapIntensity = o.material.metalness > 0.5 ? 0.9 : 0.5;
      o.receiveShadow = true;
      if (!o.isInstancedMesh) o.castShadow = true;
    }
  });
  // separa a carroceria vista de dentro: tira o painel do modelo, escurece o forro e limpa os vidros
  const forroM = new T.MeshLambertMaterial({ color: col("#1d1c1d"), side: T.DoubleSide });
  function porDentro(g, P) {
    const L = [];
    g.children.forEach((o) => {
      if (o.isMesh && o.geometry.type !== "PlaneGeometry") L.push(o);
    });
    g.fora = L;
    g.dentro = [];
    const esc = { P: [], N: [] },
      esp = { P: [], N: [] },
      a = V(0, 0, 0),
      b = V(0, 0, 0),
      c = V(0, 0, 0),
      n = V(0, 0, 0),
      m = V(0, 0, 0),
      alvo = V(0, 1, 0.3);
    for (const o of L) {
      const p = o.geometry.attributes.position.array,
        N = o.geometry.attributes.normal.array,
        U = o.geometry.attributes.uv.array,
        k = { P: [], N: [], U: [] },
        vd = o.material.transparent;
      for (let i = 0; i < p.length; i += 9) {
        a.fromArray(p, i);
        b.fromArray(p, i + 3);
        c.fromArray(p, i + 6);
        m.copy(a).add(b).add(c).divideScalar(3);
        const ax = Math.abs(m.x);
        if (!vd && ax < P.W && m.y > 0.3 && m.y < P.top && m.z > -0.8 && m.z < 1.8) continue;
        if (
          !vd &&
          ax < 0.22 &&
          m.y > 1.08 &&
          m.y < 1.262 &&
          m.z > -0.62 &&
          m.z < 0 &&
          n.copy(b).sub(a).cross(c.clone().sub(a)).length() < 0.012
        )
          continue;
        if (
          P.vidro &&
          ((ax < 0.66 && m.y > 1.03 && m.y < 1.37 && m.z > -0.84 && m.z < -0.44) ||
            (ax > 0.55 && m.y > 1.0 && m.y < 1.34 && m.z > -0.62 && m.z < 0.7))
        ) {
          n.copy(b).sub(a).cross(c.clone().sub(a));
          if (n.length() > 0.03) continue;
        }
        n.copy(b).sub(a).cross(c.sub(a));
        const dentro = !vd && m.z > -0.8 && m.z < 1.9 && ax < 0.82 && m.y > 0.86 && n.dot(alvo.clone().sub(m)) > 0;
        if (dentro && m.z < 0.12 && m.y < 1.3 && ax > 0.5) continue;
        const es = (vd || /miror|mirror|^metal$/i.test(o.material.name)) && ax > 0.8 && m.y < 1.12 && m.z < 0;
        const D = es ? esp : dentro ? esc : k;
        for (let q = 0; q < 9; q++) {
          D.P.push(p[i + q]);
          D.N.push(N[i + q]);
        }
        if (D === k) for (let q = 0; q < 6; q++) k.U.push(U[(i / 3) * 2 + q]);
      }
      if (!k.P.length) continue;
      const G = new T.BufferGeometry();
      G.setAttribute("position", new T.Float32BufferAttribute(k.P, 3));
      G.setAttribute("normal", new T.Float32BufferAttribute(k.N, 3));
      G.setAttribute("uv", new T.Float32BufferAttribute(k.U, 2));
      let M = o.material;
      if (!vd && !P.vidro && M.side !== T.FrontSide) {
        M = M.clone();
        M.side = T.FrontSide;
      }
      if (vd) {
        M = M.clone();
        M.opacity = 0.06;
        M.depthWrite = false;
      }
      const J = new T.Mesh(G, M);
      g.add(J);
      g.dentro.push(J);
    }
    if (esp.P.length)
      for (const s of [-1, 1]) {
        const Q = [];
        for (let i = 0; i < esp.P.length; i += 9) if (Math.sign(esp.P[i]) === s) for (let q = 0; q < 9; q++) Q.push(esp.P[i + q]);
        if (!Q.length) continue;
        const G = new T.BufferGeometry();
        G.setAttribute("position", new T.Float32BufferAttribute(Q, 3));
        G.computeBoundingBox();
        const b = G.boundingBox,
          U = [];
        for (let i = 0; i < Q.length; i += 3)
          U.push(((Q[i] - b.min.x) / (b.max.x - b.min.x)) * 0.42 + 0.29, (Q[i + 1] - b.min.y) / (b.max.y - b.min.y));
        G.setAttribute("uv", new T.Float32BufferAttribute(U, 2));
        const M = espM.clone();
        M.side = T.DoubleSide;
        const J = new T.Mesh(G, M);
        g.add(J);
        g.dentro.push(J);
      }
    if (esc.P.length) {
      const G = new T.BufferGeometry();
      G.setAttribute("position", new T.Float32BufferAttribute(esc.P, 3));
      G.setAttribute("normal", new T.Float32BufferAttribute(esc.N, 3));
      const J = new T.Mesh(G, forroM);
      g.add(J);
      g.dentro.push(J);
    }
  }
  // junta as peças fixas da pista por material, para desenhar rápido
  {
    const by = new Map(),
      skip = new Set(treeL.map((x) => x[1]));
    world.updateMatrixWorld(true);
    world.traverse((o) => {
      if (!o.isMesh || o.isInstancedMesh || o.material.transparent || skip.has(o)) return;
      for (let p = o; p; p = p.parent) if (p === fin) return;
      const k = o.material.uuid;
      by.has(k) || by.set(k, []);
      by.get(k).push(o);
    });
    for (const L of by.values()) {
      if (L.length < 3) continue;
      const P = [],
        N = [],
        U = [],
        nm = new T.Matrix3(),
        v = V(0, 0, 0);
      for (const o of L) {
        const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry,
          a = g.attributes;
        nm.getNormalMatrix(o.matrixWorld);
        for (let i = 0; i < a.position.count; i++) {
          v.fromBufferAttribute(a.position, i).applyMatrix4(o.matrixWorld);
          P.push(v.x, v.y, v.z);
          v.fromBufferAttribute(a.normal, i).applyMatrix3(nm).normalize();
          N.push(v.x, v.y, v.z);
          U.push(a.uv ? a.uv.getX(i) : 0, a.uv ? a.uv.getY(i) : 0);
        }
        o.parent.remove(o);
      }
      const m_ = L[0].material,
        g = new T.BufferGeometry();
      for (const [n, d, s] of [
        ["position", P, 3],
        ["normal", N, 3],
        ["uv", U, 2],
      ])
        g.setAttribute(n, new T.Float32BufferAttribute(d, s));
      const J = new T.Mesh(g, m_);
      J.receiveShadow = true;
      world.add(J);
    }
    world.children.forEach((o) => {
      if (o.isMesh && !o.isInstancedMesh && o.material.isMeshStandardMaterial) o.receiveShadow = true;
    });
  }
  {
    const C = new Map(),
      tr_ = (o) => {
        const m = o.material;
        if (!m || !m.isMeshStandardMaterial) return;
        if (!C.has(m)) {
          const l = new T.MeshLambertMaterial({
            color: m.color,
            map: m.map,
            emissive: m.emissive,
            emissiveMap: m.emissiveMap,
            emissiveIntensity: m.emissiveIntensity,
            transparent: m.transparent,
            opacity: m.opacity,
            side: m.side,
            depthWrite: m.depthWrite,
          });
          l.color = m.color.clone();
          C.set(m, l);
          const i = LAMPS.indexOf(m);
          if (i >= 0) LAMPS[i] = l;
        }
        o.material = C.get(m);
      };
    world.traverse(tr_);
    tr_(ground);
    // o retrovisor só enxerga o cenário básico
    [sky, ground, hemi, sun].forEach((o) => o.layers.enable(1));
    world.traverse((o) => {
      if (o.isMesh && !o.isInstancedMesh && !o.material.transparent) o.layers.enable(1);
    });
    back.layers.set(1);
  }
  // se o aparelho não acompanhar, baixa a resolução
  let ema = 14,
    slow = 0,
    bom = 0,
    pr = Math.min(devicePixelRatio || 1, 1.5),
    nivel = 0,
    fps = 60,
    trava = false;
  const lerN = () => {
      try {
        return JSON.parse(localStorage.getItem("garagemGraf") || "{}");
      } catch (e) {
        return {};
      }
    },
    guarda = () => {
      try {
        localStorage.setItem("garagemGraf", JSON.stringify({ n: nivel, t: trava }));
      } catch (e) {}
    };
  {
    const g = lerN();
    nivel = g.n || 0;
    trava = !!g.t;
  }
  const PX = [1.5, 1.15, 0.9, 0.7, 0.55],
    aplica = () => {
      pr = Math.min(devicePixelRatio || 1, 1.5, PX[nivel]);
      mato.forEach((m) => (m.visible = nivel < 4));
      cerca.forEach((m) => (m.visible = nivel < 3));
    };
  const adapt = (dt) => {
    if (dt <= 0) return;
    ema += (Math.min(dt, 0.2) * 1000 - ema) * 0.06;
    fps = 1000 / ema;
    if (trava) return;
    slow = ema > 21 ? slow + dt : 0;
    if (slow > 0.7 && nivel < 4) {
      nivel++;
      aplica();
      R.setPixelRatio(pr);
      slow = 0;
      ema = 16;
      guarda();
    }
  };
  // fumaça
  const smk = Array.from({ length: 46 }, () => {
    const s = new T.Sprite(
      new T.SpriteMaterial({ map: softTex, color: 0xd8d2cc, transparent: true, opacity: 0, depthWrite: false }),
    );
    s.userData = { t: 0 };
    rs.add(s);
    return s;
  });
  const puff = (x, y, z, k, vz, c) => {
    const s = smk.find((s) => s.userData.t <= 0);
    if (!s) return;
    s.position.set(x, y, z);
    s.userData = { t: 1, k, vz, vx: (rnd() - 0.5) * 1.6 };
    s.material.color.set(c || 0xd8d2cc);
  };
  let me = null,
    rv = null,
    host = null,
    chase = false,
    fr = 0,
    sm = 0,
    lastX = 0,
    lastR = 0,
    pt_ = 0,
    am_ = 0,
    vb_ = 0;

  function size(el) {
    const w = el.clientWidth,
      h = el.clientHeight;
    if (!w || !h) return 0;
    if (R.domElement.parentNode !== el) {
      el.prepend(R.domElement);
      aplica();
      R.setPixelRatio(el.id === "w3" ? pr : Math.min(devicePixelRatio || 1, 1.5));
    }
    if (size.w !== w || size.h !== h) {
      size.w = w;
      size.h = h;
      R.setSize(w, h, false);
    }
    return w / h;
  }
  function setSky(i) {
    const k = SK[i % 5],
      c = [col(k.low), col(k.mid), col(k.top)],
      p = skyG.attributes.position,
      a = [];
    for (let j = 0; j < p.count; j++) {
      const y = Math.max(0, p.getY(j) / 1100),
        q = y < 0.22 ? c[0].clone().lerp(c[1], y / 0.22) : c[1].clone().lerp(c[2], Math.min(1, (y - 0.22) / 0.5));
      a.push(q.r, q.g, q.b);
    }
    skyG.setAttribute("color", new T.Float32BufferAttribute(a, 3));
    rs.fog = new T.Fog(
      col(k.low)
        .lerp(col(k.mid), 0.45)
        .multiplyScalar(k.night ? 0.6 : 1),
      120,
      1150,
    );
    hemi.color.copy(col(k.mid)).lerp(new T.Color(1, 1, 1), 0.5);
    hemi.groundColor.copy(col(k.g));
    hemi.intensity = k.hi * 1.75;
    sun.color.copy(col(k.sun));
    sun.intensity = k.si;
    sun.position.set(...k.d);
    ground.material.color.copy(col(k.g));
    stars.visible = k.night > 0.5;
    disc.position
      .set(...k.d)
      .normalize()
      .multiplyScalar(900);
    if (disc.position.y < 100) disc.position.y = 95;
    disc.scale.setScalar(k.night > 0.5 ? 70 : 230);
    disc.material.color.copy(col(k.sun)).multiplyScalar(k.night > 0.5 ? 0.8 : 1.8);
    glows.forEach((g) => (g.visible = k.night > 0.2));
    LAMPS[0].color.copy(col("#fff6e0")).multiplyScalar(k.night > 0.2 ? 4 : 0.8);
    LAMPS[1].emissiveIntensity = LAMPS[2].emissiveIntensity = k.night > 0.2 ? 0.9 : 0.04;
    LAMPS[3].color.copy(col(k.mid)).lerp(col(k.top), 0.35);
    LAMPS[4].color.copy(col(k.mid)).lerp(col("#10130f"), 0.5);
    rs.environment = envOf(
      k.top,
      k.low,
      k.g,
      k.night > 0.2
        ? [
            [3, 3, -6, 8, -4, 9],
            [3, 3, 6, 8, 4, 9],
            [3, 3, 6, 8, -8, 7],
          ]
        : [[5, 5, ...k.d.map((x) => x * 1.6), 10]],
    );
    R.toneMappingExposure = k.night > 0.5 ? 1.2 : 0.92;
    clouds.forEach((c) => {
      c.visible = k.night < 0.5;
      c.material.color.copy(col(k.low)).lerp(new T.Color(1, 1, 1), k.night ? 0.15 : 0.7);
    });
    sunD.set(...k.d).normalize();
  }
  const altura = () => {
    sc.children.forEach((o) => {
      if (/^pn/.test(o.name)) {
        if (o.userData.y0 === undefined) o.userData.y0 = o.position.y;
        o.position.y = o.userData.y0 + lift;
      }
    });
    sc.children.forEach((o) => {
      if (!/^pv/.test(o.name) && o.geometry && o.geometry.type !== "PlaneGeometry") {
        if (!o.userData.m0) o.userData.m0 = o.matrix.clone();
        o.matrix.copy(o.userData.m0);
        o.matrix.elements[13] += lift;
        o.matrixWorldNeedsUpdate = true;
      }
    });
  };
  return {
    of: {
      T,
      st,
      cam: stCam,
      R,
      size,
      car: () => sc,
      altura,
      mt,
      mesh,
      box,
      tube,
      em,
      tex,
      cv,
      col,
      hud: (o) => {
        R.toneMappingExposure = 1.12;
      },
    },
    ok: true,
    fps: () => fps,
    graf: (v) => {
      if (v !== undefined) {
        trava = v !== "auto";
        nivel = v === "leve" ? 4 : v === "alto" ? 0 : 0;
        aplica();
        guarda();
        if (R.domElement.parentNode && R.domElement.parentNode.id === "w3") R.setPixelRatio(pr);
        ema = 14;
        slow = 0;
      }
      return trava ? (nivel ? "leve" : "alto") : "auto";
    },
    calls: () => R.info.render.calls,
    canvas: R.domElement,
    load: (k, b) => load(k, b),
    models: MOD,
    info: () => sc && sc.userData,
    r: R,
    async show(key, h, alt, buf) {
      const id = key || "";
      lift = alt || 0;
      if (scKey === id && sc) {
        sc.paint(h);
        return;
      }
      scKey = id;
      if (sc) {
        st.remove(sc);
        sc = null;
      }
      if (!key) return;
      const g = await car(key, h, buf);
      if (scKey !== id) return;
      if (sc) st.remove(sc);
      sc = g;
      st.add(g);
    },
    drag(dx, dy) {
      tyaw -= dx * 0.008;
      el = Math.max(0.03, Math.min(0.6, el + dy * 0.004));
    },
    view(a) {
      tyaw = a;
    },
    studio(host_, dt, shift = 0, sy = 0) {
      const as = size(host_);
      if (!as || !sc) return false;
      R.toneMappingExposure = 1.12;
      yaw += (tyaw - yaw) * Math.min(1, dt * 5);
      const L = sc.userData.L,
        D = L * 2.3,
        a = Math.PI + yaw;
      stCam.fov = as > 1.22 ? 26 : 2 * Math.atan((Math.tan(0.227) * 1.22) / as) * 57.3;
      stCam.aspect = as;
      stCam.position.set(Math.sin(a) * Math.cos(el) * D, 0.62 + Math.sin(el) * D, Math.cos(a) * Math.cos(el) * D);
      stCam.lookAt(0, 0.58, 0);
      stCam.setViewOffset(size.w, size.h, -shift, sy, size.w, size.h);
      stCam.updateProjectionMatrix();
      altura();
      R.render(st, stCam);
      return true;
    },
    point(n) {
      if (!sc) return null;
      const a = ANC[n],
        u = sc.userData,
        p = V(a[0] * u.W * (a[0] > 0.3 ? (Math.sin(Math.PI + yaw) > 0 ? 1 : -1) : 1), a[1] * u.H, a[2] * u.L).project(stCam);
      return [((p.x + 1) / 2) * size.w, ((1 - p.y) / 2) * size.h];
    },
    async setup(o) {
      setSky(o.ch);
      fin.position.z = -o.len - 1.9;
      [me, rv].forEach((x) => x && (rig.remove(x), rs.remove(x)));
      me = rv = null;
      smk.forEach((s) => {
        s.userData.t = 0;
        s.material.opacity = 0;
      });
      hood.material.color.copy(col(o.col));
      lastX = lastR = sm = 0;
      const a = o.me ? await car(o.me, o.col, o.buf).catch(() => null) : null,
        b = o.rv ? await car(o.rv, o.rcol).catch(() => null) : null;
      [a, b].forEach((g) => {
        if (!g) return;
        funde(g);
        g.traverse((o) => {
          if (o.isMesh && !o.material.transparent && o.geometry.type !== "PlaneGeometry") o.castShadow = true;
        });
      });
      if (b) b.traverse((o) => o.layers.enable(1));
      me = a;
      rv = b;
      const P = CAB[o.me] || CAB0;
      eye.set(...P.eye);
      ck.position.y = P.y;
      frame.visible = !a || !CAB[o.me];
      montaCol(P.col);
      if (a && CAB[o.me]) {
        porDentro(a, P);
        a.dentro.forEach((m) => {
          if (!m.material.transparent) m.castShadow = true;
        });
      }
      if (a) rig.add(a);
      if (b) rs.add(b);
    },
    chase(v) {
      if (v !== undefined) chase = v;
      return chase && !!me;
    },
    hasMe: () => !!me,
    race(host_, dt, q) {
      const as = size(host_);
      if (!as) return false;
      fr++;
      adapt(dt);
      for (const m of publico) {
        const d = -q.x - m.userData.z;
        m.visible = d > -14 && d < (nivel < 2 ? 260 : nivel < 4 ? 130 : 70);
      }
      const t = performance.now() / 1000,
        out = chase && me;
      am_ += (Math.max(-12, Math.min(12, q.a)) - am_) * Math.min(1, dt * 5);
      pt_ += (am_ - pt_) * Math.min(1, dt * 3.5);
      rig.position.set(-LX, 0, -q.x);
      sun.target.position.set(0, 0, -q.x - 24);
      sun.position.copy(sun.target.position).addScaledVector(sunD, 80);
      sm = Math.max(0, sm + (q.slip > 1 ? dt : -dt) * 3);
      if (me) {
        const den = !out && me.dentro;
        me.visible = !!out || !!den;
        if (me.fora) {
          me.fora.forEach((o) => (o.visible = !!out));
          me.dentro.forEach((o) => (o.visible = !!den));
        }
        me.roll(q.x - lastX + q.slip * dt);
        me.rotation.x = out ? Math.max(-0.02, Math.min(0.03, pt_ * 0.0022)) : 0;
      }
      if (rv) {
        rv.position.set(LX, 0, -q.rx);
        rv.roll(q.rx - lastR);
      }
      lastX = q.x;
      lastR = q.rx;
      ck.visible = !out;
      treeL.forEach(([i, l]) => {
        const g = q.go,
          s = i === 0 ? "#fff2c0" : i < 4 ? "#ffb52e" : q.foul ? "#ff3420" : "#59e06a",
          on = i === 0 || (i < 4 ? g > 0 && g < 2 - i * 0.5 : g <= 0 || q.foul);
        l.material.color.copy(col(on ? s : "#2f2927")).multiplyScalar(on ? 3 : 1);
      });
      if (q.slip > 1.2 && fr % 2 === 0)
        for (const x of [-0.62, 0.62]) puff(-LX + x, 0.2, -q.x + (q.fwd ? -1.2 : 1.35), 1, q.v * 0.8);
      if (q.dead && fr % 3 === 0) puff(-LX + (rnd() - 0.5) * 0.8, 0.95, -q.x - 1.9, 0.8, q.v * 0.97, 0xb9b3ae);
      smk.forEach((s) => {
        const u = s.userData;
        if (u.t <= 0) {
          s.material.opacity = 0;
          return;
        }
        u.t -= dt * 0.8;
        s.position.y += dt * 0.7;
        s.position.z -= dt * u.vz;
        s.position.x += u.vx * dt;
        s.scale.setScalar((0.5 + (1 - u.t) * 3) * u.k);
        s.material.opacity = Math.max(0, u.t) * 0.42;
      });
      vb_ += ((q.dead ? 0 : 0.00012 + Math.min(1, q.v / 60) * 0.00035) - vb_) * Math.min(1, dt * 2);
      const jx = Math.sin(t * 7.3) * vb_,
        jy = (Math.sin(t * 9.1) + Math.sin(t * 15.7) * 0.5) * vb_;
      const base = out ? 50 : 50,
        hf = out ? 50 : 54;
      let fv = Math.max(base, (2 * Math.atan(Math.tan((hf * Math.PI) / 360) / as) * 180) / Math.PI) + Math.min(12, q.v * 0.15);
      cam.fov = Math.min(92, fv);
      cam.aspect = as;
      cam.updateProjectionMatrix();
      if (out) {
        cam.position.set(-LX + 0.5 + jx * 4, 1.75 + jy * 4, -q.x + 5.9 + pt_ * 0.06);
        cam.lookAt(-LX + 0.35, 0.85, -q.x - 9);
      } else {
        const ret = as < 1;
        cam.position.set(-LX + eye.x + jx, eye.y + jy, -q.x + eye.z + Math.min(0.05, pt_ * 0.0035));
        cam.rotation.set(-0.115 + pt_ * 0.0014 + (ret ? -0.03 : 0), ret ? 0 : -0.09, 0, "YXZ");
        wheel.rotation.z = Math.sin(t * 1.7) * 0.01 + Math.min(1, q.slip / 4) * Math.sin(t * 3.1) * 0.03;
        leds.forEach((l, i) => {
          const on = q.rpm > q.sred - 1500 + i * 150;
          l.material.color
            .copy(col(on ? (i < 4 ? "#59e06a" : i < 7 ? "#ffc23d" : "#ff3420") : "#2a2523"))
            .multiplyScalar(on ? 3 : 1);
        });
        if (fr % 2) {
          q.paint(gC.getContext("2d"), sC.getContext("2d"));
          gT.needsUpdate = sT.needsUpdate = true;
        }
        if (fr % (nivel < 2 ? 3 : nivel < 4 ? 6 : 20) === 0 || (q.x === 0 && fr % 3 === 0)) {
          {
            const v = me && me.visible;
            ck.visible = false;
            if (me) me.visible = false;
            back.position.set(-LX, 1.25, -q.x + 1.9);
            back.lookAt(-LX + 0.4, 1.1, -q.x + 60);
            R.setRenderTarget(rt);
            R.render(rs, back);
            R.setRenderTarget(null);
            ck.visible = true;
            if (me) me.visible = v;
          }
        }
      }
      R.shadowMap.needsUpdate = true;
      R.render(rs, cam);
      return true;
    },
  };
};
