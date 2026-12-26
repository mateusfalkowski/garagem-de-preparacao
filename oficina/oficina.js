// Junta os sistemas da oficina e cuida da interface e da seleção com o mouse ou o dedo.
window.OF = window.OF || {};
OF.Oficina = (W, el, api) => {
  const H = W.of,
    T = H.T,
    $ = (i) => document.getElementById(i),
    cam = OF.Camera(T, H.cam),
    ray = new T.Raycaster();
  let on = false,
    car = null,
    par,
    mot,
    des,
    sel = null,
    hov = null,
    ini = null,
    pts = new Map(),
    dist0 = 0,
    ult = 0;
  const monta = () => {
    if (car === H.car()) return;
    car = H.car();
    const s = api.s();
    par = OF.Partes(car, OF.PARTES.gol);
    mot = OF.Motor(H, car.userData.M);
    car.add(mot.root);
    for (const [k, l] of [
      ["porta_E", -1],
      ["porta_D", 1],
    ])
      car.pn[k].add(mot.forro(car.pn[k], l));
    car.pn.capo.add(mot.capo(car.pn.capo));
    // vidros mais claros para enxergar o interior
    car.traverse((o) => {
      if (o.isMesh && o.material && /glass/i.test(o.material.name) && o.material.opacity > 0.5) {
        o.material = o.material.clone();
        o.material.opacity = 0.42;
      }
      if (o.isMesh && o.userData.paint) o.material.side = T.DoubleSide;
    });
    s.fora = s.fora || {};
    des = OF.Desmonte(mot, s.fora);
    mot.poe(s);
    sel = hov = null;
  };
  const nome = (k) => (OF.PECAS[k] ? OF.PECAS[k].n : par.def[k].nome);
  const brilha = (k, h) => {
    const g = !k ? null : OF.PECAS[k] ? mot.P[k] : car.pn[k];
    if (!g) return;
    g.traverse((o) => {
      if (!o.isMesh || !o.material.emissive) return;
      if (h) {
        if (!o.userData.m0) o.userData.m0 = o.material;
        o.material = o.userData.m0.clone();
        o.material.emissive.set(h === 2 ? 0xc4161c : 0x8a8a8a);
        o.material.emissiveIntensity = h === 2 ? 0.55 : 0.22;
        o.material.emissiveMap = null;
      } else if (o.userData.m0) {
        o.material = o.userData.m0;
        delete o.userData.m0;
      }
    });
  };
  const escolhe = (k, foca) => {
    brilha(hov, 0);
    hov = null;
    brilha(sel, 0);
    sel = k;
    brilha(sel, 2);
    if (k && OF.PECAS[k]) {
      if (!par.aberta("capo")) par.abre("capo", 1);
      if (foca) {
        if (cam.ape()) {
          cam.ape(false);
          $("ofw").hidden = true;
        }
        cam.vai("motor");
        marca("motor");
        car.updateMatrixWorld(true);
        const b = new T.Box3().setFromObject(mot.P[k]);
        if (!b.isEmpty()) cam.foca(b.getCenter(new T.Vector3()));
      }
    }
    desenha();
  };
  const acha = (e) => {
    const b = H.R.domElement.getBoundingClientRect();
    ray.setFromCamera({ x: ((e.clientX - b.left) / b.width) * 2 - 1, y: 1 - ((e.clientY - b.top) / b.height) * 2 }, H.cam);
    for (const h of ray.intersectObject(car, true)) {
      let v = 1;
      for (let p = h.object; p; p = p.parent) if (!p.visible) v = 0;
      if (
        !v ||
        h.object.material.opacity === 0 ||
        (h.object.geometry.type === "PlaneGeometry" && h.object.material.map && !h.object.material.isMeshStandardMaterial)
      )
        continue;
      for (let p = h.object; p; p = p.parent) {
        if (p.userData.id) return p.userData.id;
        if (/^pn_/.test(p.name)) return p.name.slice(3);
      }
      return null;
    }
    return null;
  };
  function desenha() {
    const inv = des.inventario(),
      D = OF.PECAS;
    $("ofpt").innerHTML = Object.keys(par.def)
      .map(
        (k) =>
          `<button id="of_${k}" data-p="${k}" aria-pressed="${par.aberta(k)}">${par.def[k].nome}<small>${(par.aberta(k) ? "abert" : "fechad") + (/^porta_[ED]$/.test(k) ? "a" : "o")}</small></button>`,
      )
      .join("");
    const p = sel && D[sel],
      tr = p && des.trava(sel);
    $("ofi").innerHTML = !sel
      ? `<h2>Oficina</h2><p>Clique em uma peça do carro ou escolha na lista.</p>`
      : p
        ? `<h2>${p.n}</h2><p>${p.d}</p><p class="note">Ferramenta: ${p.f}. ${des.fora(sel) ? "Fora do carro." : "Instalada."}</p>${tr ? `<p class="warn">${tr}</p>` : ""}<button class="go" id="ofa" ${tr ? "disabled" : ""}>${des.fora(sel) ? "Reinstalar" : "Desmontar"}</button>`
        : `<h2>${nome(sel)}</h2><button class="go" id="ofa">${par.aberta(sel) ? "Fechar" : "Abrir"}</button>`;
    $("ofl").innerHTML = Object.keys(D)
      .map(
        (k) =>
          `<button id="ofk_${k}" data-k="${k}" aria-pressed="${k === sel}" class="${des.fora(k) ? "out" : ""}">${D[k].n}</button>`,
      )
      .join("");
    $("ofn").textContent = inv.length ? `Peças removidas (${inv.length})` : "Nenhuma peça removida";
    $("ofv").innerHTML = inv
      .map((k) => `<li><span>${D[k].n}</span><button id="ofr_${k}" data-r="${k}">Reinstalar</button></li>`)
      .join("");
    $("oft").hidden = !inv.length;
  }
  const age = (k) => {
    if (!k) return;
    if (OF.PECAS[k]) {
      const ok = des.fora(k) ? des.monta(k) : des.tira(k);
      if (ok) {
        if (des.fora(k)) brilha(k, 0);
        else brilha(k, sel === k ? 2 : 0);
        api.som(des.fora(k));
        api.muda();
      }
    } else {
      par.abre(k);
      api.som(1);
    }
    desenha();
  };
  $("ofi").onclick = (e) => {
    if (e.target.id === "ofa") age(sel);
  };
  $("ofpt").onclick = (e) => {
    const b = e.target.closest("[data-p]");
    if (b) {
      par.abre(b.dataset.p);
      api.som(1);
      desenha();
    }
  };
  $("ofl").onclick = (e) => {
    const b = e.target.closest("[data-k]");
    if (b) escolhe(b.dataset.k, 1);
  };
  $("ofv").onclick = (e) => {
    const b = e.target.closest("[data-r]");
    if (b) {
      sel === b.dataset.r || escolhe(b.dataset.r, 1);
      age(b.dataset.r);
    }
  };
  $("oft").onclick = () => {
    let n = 1;
    while (n) {
      n = 0;
      for (const k of des.inventario()) if (des.monta(k)) n++;
    }
    api.som(0);
    api.muda();
    escolhe(null);
  };
  $("ofc").onclick = (e) => {
    const b = e.target.closest("[data-v]");
    if (!b) return;
    const v = b.dataset.v;
    if (v === "pe") {
      cam.ape(!cam.ape());
      $("ofw").hidden = !cam.ape();
      el.focus();
    } else {
      cam.vai(v);
      $("ofw").hidden = true;
      if (v === "motor") par.abre("capo", 1);
      if (v === "interior") par.abre("porta_E", 1);
      if (v === "malas") par.abre("porta_malas", 1);
      desenha();
    }
    marca(v);
  };
  const marca = (v) =>
    $("ofc")
      .querySelectorAll("[data-v]")
      .forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === v && (v !== "pe" || cam.ape())));
  $("ofz").onclick = (e) => {
    const b = e.target.closest("[data-z]");
    if (b) cam.zoom(+b.dataset.z);
  };
  $("ofw")
    .querySelectorAll("button")
    .forEach((b) => {
      b.onpointerdown = (e) => {
        e.preventDefault();
        cam.tecla(b.dataset.w, 1);
      };
      b.onpointerup = b.onpointerleave = b.onpointercancel = () => cam.tecla(b.dataset.w, 0);
    });
  // entrada
  el.addEventListener("pointerdown", (e) => {
    if (!on || e.target.closest("button,.ofpanel")) return;
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    ini = [e.clientX, e.clientY];
    dist0 = 0;
  });
  addEventListener("pointermove", (e) => {
    if (!on) return;
    const p = pts.get(e.pointerId);
    if (p) {
      if (pts.size === 2) {
        p[0] = e.clientX;
        p[1] = e.clientY;
        const [a, b] = [...pts.values()],
          d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (dist0) cam.zoom(dist0 / d);
        dist0 = d;
        ini = null;
      } else {
        cam.arrasta(e.clientX - p[0], e.clientY - p[1]);
        p[0] = e.clientX;
        p[1] = e.clientY;
        if (ini && Math.hypot(e.clientX - ini[0], e.clientY - ini[1]) > 6) ini = null;
      }
    } else if (
      e.pointerType === "mouse" &&
      el.contains(e.target) &&
      !e.target.closest("button,.ofpanel") &&
      e.timeStamp - ult > 50
    ) {
      ult = e.timeStamp;
      const k = acha(e);
      if (k !== hov) {
        if (hov !== sel) brilha(hov, 0);
        hov = k;
        if (k && k !== sel) brilha(k, 1);
        $("ofh").hidden = !k;
        if (k) $("ofh").textContent = nome(k);
      }
      const b = el.getBoundingClientRect();
      $("ofh").style.transform = `translate(${e.clientX - b.left + 16}px,${e.clientY - b.top + 14}px)`;
      el.style.cursor = k ? "pointer" : "grab";
    }
  });
  const fim = (e) => {
    if (!pts.delete(e.pointerId) || !on) return;
    dist0 = 0;
    if (ini && e.type === "pointerup") {
      const k = acha(e);
      if (k === sel && k && !OF.PECAS[k]) age(k);
      else escolhe(k);
    }
    ini = null;
  };
  addEventListener("pointerup", fim);
  addEventListener("pointercancel", fim);
  el.addEventListener(
    "wheel",
    (e) => {
      if (on && !e.target.closest(".ofpanel")) {
        e.preventDefault();
        cam.zoom(Math.exp(e.deltaY * 0.001));
      }
    },
    { passive: false },
  );
  addEventListener("keydown", (e) => {
    if (!on || /INPUT|SELECT/.test(e.target.tagName)) return;
    const k = e.key.toLowerCase();
    if (k === "escape") api.sai();
    if (cam.ape() && /^(w|a|s|d|arrow.*)$/.test(k)) {
      cam.tecla(k, 1);
      e.preventDefault();
    }
  });
  addEventListener("keyup", (e) => cam.tecla(e.key.toLowerCase(), 0));
  addEventListener("blur", () => cam.solta());
  return {
    ativa: () => on,
    cam,
    get par() {
      return par;
    },
    get des() {
      return des;
    },
    escolhe,
    age,
    acha,
    entra: () => {
      monta();
      on = true;
      mot.poe(api.s());
      cam.vai("geral");
      marca("geral");
      desenha();
    },
    sai: () => {
      escolhe(null);
      par.fecha();
      cam.ape(false);
      cam.solta();
      pts.clear();
      on = false;
      $("ofh").hidden = true;
      $("ofw").hidden = true;
    },
    // chamado sempre, para as portas terminarem de fechar depois de sair
    frame: (dt) => {
      if (!car || car !== H.car()) {
        if (on) {
          monta();
          desenha();
        } else return;
      }
      par.frame(dt);
      des.frame(dt);
      mot.luz.intensity = par.quanto("capo") * 1.5;
      mot.vareta.visible = par.quanto("capo") > 0.96;
      mot.root.position.y = car.userData.M.elements[13] + api.s().alt / 1000;
    },
    render: (host, dt) => {
      const as = H.size(host);
      if (!as) return;
      H.hud();
      cam.frame(dt, as);
      H.altura();
      H.R.render(H.st, H.cam);
    },
  };
};
