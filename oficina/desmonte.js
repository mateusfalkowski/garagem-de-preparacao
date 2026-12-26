// Regras de desmontar e montar, e o inventário de peças removidas (salvo junto do carro).
window.OF = window.OF || {};
OF.Desmonte = (motor, fora) => {
  const D = OF.PECAS,
    an = {},
    base = {};
  for (const k in motor.P) base[k] = motor.P[k].position.clone();
  const poe = (k) => {
    const g = motor.P[k];
    g.visible = !fora[k];
    g.position.copy(base[k]);
  };
  Object.keys(D).forEach(poe);
  const N = (k) => D[k].n.toLowerCase(),
    lista = (L) => L.map(N).join(" e ");
  return {
    inventario: () => Object.keys(D).filter((k) => fora[k]),
    fora: (k) => !!fora[k],
    // devolve texto quando não dá para mexer na peça ainda
    trava: (k) => {
      if (!fora[k]) {
        const p = Object.keys(D).filter((x) => (D[k].antes || []).includes(x) && !fora[x]);
        return p.length ? `Tire antes: ${lista(p)}.` : "";
      }
      const p = Object.keys(D).filter((x) => fora[x] && (D[k].antes || []).includes(x)),
        q = Object.keys(D).filter((x) => (D[x].antes || []).includes(k) && fora[x]);
      return q.length ? `Monte antes: ${lista(q)}.` : "";
    },
    tira(k) {
      if (fora[k] || this.trava(k)) return false;
      fora[k] = 1;
      an[k] = { t: 0, d: 1 };
      return true;
    },
    monta(k) {
      if (!fora[k] || this.trava(k)) return false;
      delete fora[k];
      an[k] = { t: 1, d: -1 };
      motor.P[k].visible = true;
      return true;
    },
    frame(dt) {
      for (const k in an) {
        const a = an[k],
          g = motor.P[k];
        a.t = Math.max(0, Math.min(1, a.t + a.d * dt * 1.5));
        const e = a.t * a.t * (3 - 2 * a.t);
        g.position.set(base[k].x + e * 0.12, base[k].y + e * 0.62, base[k].z - e * 0.1);
        g.rotation.z = e * 0.25;
        if ((a.d > 0 && a.t === 1) || (a.d < 0 && a.t === 0)) {
          delete an[k];
          g.rotation.z = 0;
          poe(k);
        }
      }
    },
  };
};
