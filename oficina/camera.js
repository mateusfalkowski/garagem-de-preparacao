// Câmera da oficina: girar, aproximar, posições prontas e andar em volta do carro.
window.OF = window.OF || {};
OF.Camera = (T, cam) => {
  const P = {
    geral: [-0.72, 0.2, 6.4, 0, 0.6, 0],
    frente: [0, 0.12, 5.4, 0, 0.55, -0.5],
    traseira: [Math.PI, 0.14, 5.4, 0, 0.6, 0.4],
    esquerda: [-Math.PI / 2, 0.1, 5.8, 0, 0.6, 0],
    direita: [Math.PI / 2, 0.1, 5.8, 0, 0.6, 0],
    motor: [-0.18, 0.92, 1.85, 0, 0.5, -1.32],
    interior: [-1.25, 0.3, 2, -0.3, 0.75, -0.2],
    malas: [Math.PI - 0.25, 0.42, 2.9, 0, 0.7, 1.45],
  };
  let g = [...P.geral],
    a = [...g],
    pe = false,
    pos = new T.Vector3(-2.6, 1.62, -3),
    yaw = 0,
    pit = -0.15;
  const K = {};
  const cl = (x, a, b) => Math.min(b, Math.max(a, x));
  return {
    vai: (n) => {
      pe = false;
      const p = P[n];
      let y = p[0];
      while (y - a[0] > Math.PI) y -= 6.28319;
      while (a[0] - y > Math.PI) y += 6.28319;
      g = [y, ...p.slice(1)];
    },
    foca: (p) => {
      if (!pe) {
        g[3] = p.x;
        g[4] = p.y;
        g[5] = p.z;
        g[2] = Math.min(g[2], 1.25);
        if (p.z < -1.5 && p.y < 0.55) {
          g[1] = 1.32;
          g[2] = 1.35;
        }
      }
    },
    arrasta: (dx, dy) => {
      if (pe) {
        yaw += dx * 0.0045;
        pit = cl(pit + dy * 0.0045, -1.2, 0.8);
      } else {
        g[0] += dx * 0.008;
        g[1] = cl(g[1] + dy * 0.006, -0.02, 1.45);
      }
    },
    zoom: (k) => {
      if (!pe) g[2] = cl(g[2] * k, 0.55, 9);
    },
    tecla: (k, v) => (K[k] = v),
    solta: () => {
      for (const k in K) K[k] = 0;
    },
    ape: (v) => {
      if (v === undefined) return pe;
      pe = v;
      if (v) {
        pos.set(cam.position.x, 1.62, cam.position.z);
        const r = Math.hypot(pos.x, pos.z);
        if (r > 6) pos.multiplyScalar(6 / r).setY(1.62);
        yaw = Math.atan2(pos.x, pos.z);
        pit = -0.2;
      }
      return v;
    },
    frame: (dt, as) => {
      cam.aspect = as;
      cam.near = 0.03;
      if (as < 1) cam.setViewOffset(as, 1, 0, 0.15, as, 1);
      else cam.clearViewOffset();
      if (pe) {
        const f = (K.w || K.arrowup || 0) - (K.s || K.arrowdown || 0),
          l = (K.d || K.arrowright || 0) - (K.a || K.arrowleft || 0),
          v = dt * 2.4,
          x = pos.x + (-Math.sin(yaw) * f + Math.cos(yaw) * l) * v,
          z = pos.z + (-Math.cos(yaw) * f - Math.sin(yaw) * l) * v,
          bate = (x, z) => Math.abs(x) < 1.12 && Math.abs(z) < 2.2;
        if (!bate(x, pos.z) && Math.hypot(x, pos.z) < 8.5) pos.x = x;
        if (!bate(pos.x, z) && Math.hypot(pos.x, z) < 8.5) pos.z = z;
        cam.fov = as < 1 ? 72 : 58;
        cam.position.copy(pos);
        cam.position.y += f || l ? Math.sin(performance.now() / 120) * 0.012 : 0;
        cam.rotation.set(pit, yaw, 0, "YXZ");
      } else {
        const q = 1 - Math.exp(-dt * 6);
        a = a.map((v, i) => v + (g[i] - v) * q);
        const [y, p, d, X, Y, Z] = a,
          D = d * (as < 1 ? 1.25 : 1);
        cam.fov = as < 1 ? 46 : 38;
        cam.position.set(
          X + Math.sin(y) * Math.cos(p) * D,
          Math.max(0.08, Y + Math.sin(p) * D),
          Z - Math.cos(y) * Math.cos(p) * D,
        );
        const r = Math.hypot(cam.position.x, cam.position.z);
        if (r > 10.5) {
          cam.position.x *= 10.5 / r;
          cam.position.z *= 10.5 / r;
        }
        cam.lookAt(X, Y, Z);
      }
      cam.updateProjectionMatrix();
    },
  };
};
