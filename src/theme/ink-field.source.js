/* Ink Field theme: an always-moving particle field that follows the cursor.
   Original implementation, modelled on the behaviour of Google Antigravity's hero background
   (measured, not copied): blue-noise particles, slow noise wobble, a breathing ring that eases
   after the cursor (and wanders on its own when idle), radial capsule dashes, drifting colour.
   Usage: InkField.start(canvas); InkField.setVariant('classic'|'halo'|'silk'|'ember'|'depth'|'sonar'|'constellation');
   InkField.stop(); InkField.refresh() after a colour change. */
(function () {
  'use strict';

  /* ---------- 3D simplex noise (standard algorithm, written from scratch) ---------- */
  function makeSimplex(seed) {
    const perm = new Uint8Array(512), p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) p[i] = i;
    let s = seed >>> 0;
    const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
    for (let i = 255; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; const t = p[i]; p[i] = p[j]; p[j] = t; }
    for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
    const G = [1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1];
    const F3 = 1 / 3, G3 = 1 / 6;
    return function (x, y, z) {
      const sk = (x + y + z) * F3;
      const i = Math.floor(x + sk), j = Math.floor(y + sk), k = Math.floor(z + sk);
      const t = (i + j + k) * G3;
      const x0 = x - (i - t), y0 = y - (j - t), z0 = z - (k - t);
      let i1, j1, k1, i2, j2, k2;
      if (x0 >= y0) {
        if (y0 >= z0) { i1=1;j1=0;k1=0;i2=1;j2=1;k2=0; }
        else if (x0 >= z0) { i1=1;j1=0;k1=0;i2=1;j2=0;k2=1; }
        else { i1=0;j1=0;k1=1;i2=1;j2=0;k2=1; }
      } else {
        if (y0 < z0) { i1=0;j1=0;k1=1;i2=0;j2=1;k2=1; }
        else if (x0 < z0) { i1=0;j1=1;k1=0;i2=0;j2=1;k2=1; }
        else { i1=0;j1=1;k1=0;i2=1;j2=1;k2=0; }
      }
      const x1 = x0 - i1 + G3, y1 = y0 - j1 + G3, z1 = z0 - k1 + G3;
      const x2 = x0 - i2 + 2 * G3, y2 = y0 - j2 + 2 * G3, z2 = z0 - k2 + 2 * G3;
      const x3 = x0 - 1 + 0.5, y3 = y0 - 1 + 0.5, z3 = z0 - 1 + 0.5;
      const ii = i & 255, jj = j & 255, kk = k & 255;
      let n = 0;
      const corner = (gi, cx, cy, cz) => {
        let tt = 0.6 - cx * cx - cy * cy - cz * cz;
        if (tt < 0) return 0;
        const g = (gi % 12) * 3; tt *= tt;
        return tt * tt * (G[g] * cx + G[g + 1] * cy + G[g + 2] * cz);
      };
      n += corner(perm[ii + perm[jj + perm[kk]]], x0, y0, z0);
      n += corner(perm[ii + i1 + perm[jj + j1 + perm[kk + k1]]], x1, y1, z1);
      n += corner(perm[ii + i2 + perm[jj + j2 + perm[kk + k2]]], x2, y2, z2);
      n += corner(perm[ii + 1 + perm[jj + 1 + perm[kk + 1]]], x3, y3, z3);
      return 32 * n; // roughly -1..1
    };
  }
  const noise = makeSimplex(1337);

  // Smooth 1D value noise for the idle wander of the ring.
  function valueNoise1(seed) {
    const r = makeSimplex(seed);
    return (t) => r(t, 0.37, 0.71) * 1.2;
  }
  const wanderX = valueNoise1(11), wanderY = valueNoise1(23);

  const smooth = (e0, e1, x) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
  const ease = (rate, f) => 1 - Math.pow(1 - rate, f); // per-frame rate, frame-rate independent

  /* ---------- Blue-noise placement (Bridson Poisson disk) ---------- */
  function poisson(w, h, r, k) {
    const cell = r / Math.SQRT2, gw = Math.ceil(w / cell), gh = Math.ceil(h / cell);
    const grid = new Int32Array(gw * gh).fill(-1), pts = [], active = [];
    let s = 98765;
    const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
    const add = (x, y) => { pts.push([x, y]); active.push(pts.length - 1); grid[((y / cell) | 0) * gw + ((x / cell) | 0)] = pts.length - 1; };
    add(rnd() * w, rnd() * h);
    while (active.length) {
      const ai = (rnd() * active.length) | 0, [px, py] = pts[active[ai]];
      let placed = false;
      for (let n = 0; n < k; n++) {
        const a = rnd() * Math.PI * 2, d = r * (1 + rnd() * 0.26);
        const x = px + Math.cos(a) * d, y = py + Math.sin(a) * d;
        if (x < 0 || y < 0 || x >= w || y >= h) continue;
        const gx = (x / cell) | 0, gy = (y / cell) | 0;
        let ok = true;
        for (let yy = Math.max(0, gy - 2); yy <= Math.min(gh - 1, gy + 2) && ok; yy++)
          for (let xx = Math.max(0, gx - 2); xx <= Math.min(gw - 1, gx + 2); xx++) {
            const q = grid[yy * gw + xx];
            if (q >= 0) { const dx = pts[q][0] - x, dy = pts[q][1] - y; if (dx * dx + dy * dy < r * r) { ok = false; break; } }
          }
        if (ok) { add(x, y); placed = true; break; }
      }
      if (!placed) active.splice(ai, 1);
    }
    return pts;
  }

  /* ---------- Engine ---------- */
  let cv, ctx, W = 0, H = 0, K = 1, dpr = 1, parts = [], raf = 0, last = 0, clock = 0, running = false;
  let colors = null;
  const ring = { x: 0, y: 0 }, pointer = { x: 0, y: 0, active: false };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const SPEED = reduce ? 0.35 : 1;

  /* ---------- Variations ---------- */
  // orient: dash direction; trail: how much of the last frame fades (0 = clear every frame);
  // palette: 'flow' (drifting colour) or 'ember' (orange body, lime rim); depth: far parallax layer;
  // sonar: periodic pulse; links: faint lines between lit neighbours; swirl: flow around the ring.
  const VARIANTS = {
    classic:       { orient: 'radial',  trail: 0,    palette: 'flow',  depth: false, sonar: false, links: false, swirl: 0 },
    halo:          { orient: 'tangent', trail: 0,    palette: 'flow',  depth: false, sonar: false, links: false, swirl: 1 },
    silk:          { orient: 'radial',  trail: 0.16, palette: 'flow',  depth: false, sonar: false, links: false, swirl: 0.4 },
    ember:         { orient: 'radial',  trail: 0,    palette: 'ember', depth: false, sonar: false, links: false, swirl: 0 },
    depth:         { orient: 'radial',  trail: 0,    palette: 'flow',  depth: true,  sonar: false, links: false, swirl: 0 },
    sonar:         { orient: 'radial',  trail: 0,    palette: 'flow',  depth: false, sonar: true,  links: false, swirl: 0 },
    constellation: { orient: 'radial',  trail: 0,    palette: 'flow',  depth: false, sonar: false, links: true,  swirl: 0 }
  };
  let V = VARIANTS.classic;

  const hex = (h) => { h = String(h).trim().replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; };
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

  function readColors() {
    const cs = getComputedStyle(document.documentElement);
    const o = hex(cs.getPropertyValue('--orange') || '#FF6A2B');
    const y = hex(cs.getPropertyValue('--yellow') || '#D7F25C');
    const dot = hex(cs.getPropertyValue('--dot') || '#283141'), text = hex(cs.getPropertyValue('--text') || '#ECEFF4');
    // Like Antigravity's three stops (main colour, a contrasting second, a rare warm third): orange -> lime -> warm yellow.
    colors = { dot: mix(dot, text, 0.22), c1: o, c2: y, c3: [255, 210, 92] };
  }

  function layout() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight; K = 2.77 * H;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const m = 120, r = Math.max(30, 0.043 * H);
    const near = poisson(W + 2 * m, H + 2 * m, r, 20).map(([x, y]) => ({ hx: x - m, hy: y - m, x: x - m, y: y - m, s: 0.3, v: 0.15, z: 1 }));
    // Depth adds a fainter, smaller, slower layer behind (drawn first).
    const far = V.depth ? poisson(W + 2 * m, H + 2 * m, r * 0.7, 20).map(([x, y]) => ({ hx: x - m + r * 0.35, hy: y - m + r * 0.35, x: x - m, y: y - m, s: 0.3, v: 0.15, z: 0.5 })) : [];
    parts = far.concat(near);
    if (!ring.x) { ring.x = W / 2; ring.y = H / 2; }
  }

  function step(f) {
    const t = clock;
    const cx = W / 2, cy = H / 2;
    // Ring target: cursor (pushed slightly outward, with a slow orbit) or an idle wander.
    let tx, ty, rate;
    if (pointer.active) {
      tx = cx + (pointer.x - cx) * 1.09 + noise(t * 0.3, 1.7, 0) * 0.1 * K;
      ty = cy + (pointer.y - cy) * 1.09 + noise(4.2, t * 0.3, 0) * 0.1 * K;
      rate = 0.02;
    } else {
      tx = cx + wanderX(t * 0.66) * 0.2 * K;
      ty = cy + wanderY(t * 0.75) * 0.1 * K;
      rate = 0.01;
    }
    ring.x += (tx - ring.x) * ease(rate, f);
    ring.y += (ty - ring.y) * ease(rate, f);

    const R = (0.175 + 0.03 * Math.sin(t) + 0.02 * Math.cos(3 * t)) * K;
    const w1 = 0.006 * K, w2 = 0.107 * K, tt = t * 0.5;
    const kS = ease(0.2, f), kV = ease(0.5, f), kP = ease(0.2, f);
    const size0 = 1.49 * (W / 1440);
    const { dot, c1, c2, c3 } = colors;
    const restDot = V.palette === 'ember' ? mix(dot, c1, 0.12) : dot;

    // Sonar: a soft wave leaves the ring centre every 5 s.
    const age = V.sonar ? (t % 5) / 5 : 0, sonarR = age * 0.5 * K, sonarFade = Math.pow(1 - age, 1.5), sonarW = 0.035 * K;

    if (V.trail > 0) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = `rgba(0,0,0,${Math.min(1, V.trail * f)})`;
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
    } else ctx.clearRect(0, 0, W, H);
    ctx.lineCap = 'round';
    const lit = V.links ? [] : null;

    for (let i = 0; i < parts.length; i++) {
      const p = parts[i], z = p.z;
      // Far layer: ring and motion seen with parallax (moves less, slower).
      const rx = z < 1 ? cx + (ring.x - cx) * 0.6 : ring.x, ry = z < 1 ? cy + (ring.y - cy) * 0.6 : ring.y;
      const tz = z < 1 ? t * 0.7 : t;
      const nx = p.hx / K, ny = p.hy / K;
      let dx = (noise(nx * 4, ny * 4, tz * 0.175) * 0.03 * K + noise(nx * 20 + 31, ny * 20, tz * 0.25) * 0.005 * K) * z;
      let dy = (noise(nx * 4 + 11, ny * 4 + 7, tz * 0.175) * 0.03 * K + noise(nx * 20, ny * 20 + 57, tz * 0.25) * 0.005 * K) * z;
      const hx = p.hx - rx, hy = p.hy - ry, hd = Math.hypot(hx, hy) || 1, ux = hx / hd, uy = hy / hd;
      dx += Math.sin(20 * nx + 2 * tt) * 0.02 * hd * z;
      dy += Math.cos(20 * ny + 1.5 * tt) * 0.02 * hd * z;
      const bx = p.hx + dx, by = p.hy + dy;
      const d2 = hd + noise(nx * 40, ny * 40, t) * 0.005 * K;

      let a = smooth(R - 2 * w1, R, hd) - smooth(R, R + w1, d2); a = a > 0 ? a * a : 0;
      let b = smooth(R - 2 * w2, R, hd) - smooth(R, R + w2, d2); b = b > 0 ? b * b * b : 0;
      const c = 1 - smooth(R, R + w2, hd);
      const idle = 0.6 * Math.pow((noise(nx * 2, ny * 2, t * 0.25) + 1.5) / 2, 2);
      let target = a + 3 * b + 0.4 * c + 0.5 * c * noise(nx * 30, ny * 30, t * 0.5) + idle;
      let sb = 0;
      if (V.sonar) { sb = Math.max(0, 1 - Math.abs(hd - sonarR) / sonarW); sb = sb * sb * sonarFade; target += 2.4 * sb; }
      if (z < 1) target *= 0.85;

      p.s += (target - p.s) * kS;
      p.v += (0.5 * p.s - p.v) * kV;

      // Push: outward from the ring (smaller when the field swirls), plus an optional flow around it.
      const pb = Math.pow(b, 0.75);
      const push = (0.19 * (1 - 0.5 * V.swirl) * pb + 0.08 * sb) * z;
      const sw = V.swirl ? V.swirl * 0.1 * pb * hd * Math.sin(t * 0.6 + (hd / K) * 8) * z : 0;
      p.x += (bx + push * (bx - rx) - uy * sw - p.x) * kP;
      p.y += (by + push * (by - ry) + ux * sw - p.y) * kP;
      if (p.x < -20 || p.y < -20 || p.x > W + 20 || p.y > H + 20) continue;

      const alpha = smooth(0.1, 0.2, p.s);
      if (alpha < 0.01) continue;
      const len = Math.max(1.4 * z, p.s * size0 * z);
      const width = Math.max(1.1 * z, len * 0.4);
      let ang = Math.atan2(p.y - ry, p.x - rx) + 0.5 * noise(nx * 10, ny * 10, t * 0.85);
      if (V.orient === 'tangent') ang += Math.PI / 2;
      let hue;
      if (V.palette === 'ember') {
        hue = mix(c1, c2, Math.min(1, a * 1.6 + sb));
      } else {
        const n01 = (noise(nx * 2 + 100, ny * 2, t * 0.5) + 1) / 2;
        const pp = smooth(0, 0.75, n01 * n01);
        hue = pp < 0.8 ? mix(c1, c2, pp / 0.8) : mix(c2, c3, (pp - 0.8) / 0.2);
      }
      const energy = Math.min(1, Math.max(0, p.v));
      const col = mix(restDot, hue, energy);
      const op = (0.55 + 0.45 * energy) * alpha * (z < 1 ? 0.5 : 1);
      ctx.strokeStyle = `rgba(${col[0] | 0},${col[1] | 0},${col[2] | 0},${op})`;
      ctx.lineWidth = width;
      const hl = Math.max(0.01, (len - width) / 2), ca = Math.cos(ang) * hl, sa = Math.sin(ang) * hl;
      ctx.beginPath(); ctx.moveTo(p.x - ca, p.y - sa); ctx.lineTo(p.x + ca, p.y + sa); ctx.stroke();
      if (lit && energy > 0.7 && z === 1) lit.push(p.x, p.y, col[0], col[1], col[2]);
    }

    // Constellation: hairlines between lit neighbours (spatial hash keeps it cheap).
    if (lit && lit.length) {
      const L = Math.max(46, 0.075 * H), cell = L, map = new Map();
      for (let i = 0; i < lit.length; i += 5) {
        const key = ((lit[i] / cell) | 0) + ',' + ((lit[i + 1] / cell) | 0);
        (map.get(key) || map.set(key, []).get(key)).push(i);
      }
      ctx.lineWidth = 0.6;
      for (let i = 0; i < lit.length; i += 5) {
        const gx = (lit[i] / cell) | 0, gy = (lit[i + 1] / cell) | 0;
        for (let ox = 0; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) {
          if (ox === 0 && oy < 0) continue;
          const bucket = map.get((gx + ox) + ',' + (gy + oy)); if (!bucket) continue;
          for (const j of bucket) {
            if (j <= i && ox === 0 && oy === 0) continue;
            const dx = lit[j] - lit[i], dy = lit[j + 1] - lit[i + 1], d = Math.hypot(dx, dy);
            if (d > L) continue;
            const o = 0.22 * (1 - d / L);
            ctx.strokeStyle = `rgba(${lit[i + 2] | 0},${lit[i + 3] | 0},${lit[i + 4] | 0},${o})`;
            ctx.beginPath(); ctx.moveTo(lit[i], lit[i + 1]); ctx.lineTo(lit[j], lit[j + 1]); ctx.stroke();
          }
        }
      }
    }
  }

  function loop(now) {
    if (!running) return;
    const dt = Math.min(0.1, (now - (last || now)) / 1000); last = now;
    clock += dt * SPEED;
    step(Math.min(6, dt * 60) * SPEED || 1);
    raf = requestAnimationFrame(loop);
  }

  function onMove(e) { pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true; }
  function onLeave() { pointer.active = false; }
  function onTap(e) { pointer.x = e.clientX; pointer.y = e.clientY; pointer.active = true; }
  function onResize() { if (running) layout(); }
  function onVis() { if (!running) return; if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else if (!raf) { last = 0; raf = requestAnimationFrame(loop); } }

  window.InkField = {
    start(canvas) {
      if (running) return;
      cv = canvas; ctx = cv.getContext('2d'); running = true; last = 0;
      readColors(); layout();
      if (fine) { addEventListener('pointermove', onMove, { passive: true }); document.addEventListener('pointerleave', onLeave); }
      else addEventListener('pointerdown', onTap, { passive: true });
      addEventListener('resize', onResize); document.addEventListener('visibilitychange', onVis);
      raf = requestAnimationFrame(loop);
    },
    stop() {
      running = false; cancelAnimationFrame(raf); raf = 0;
      removeEventListener('pointermove', onMove); document.removeEventListener('pointerleave', onLeave);
      removeEventListener('pointerdown', onTap); removeEventListener('resize', onResize); document.removeEventListener('visibilitychange', onVis);
    },
    refresh() { if (colors) readColors(); },
    setVariant(name) {
      const next = VARIANTS[name] || VARIANTS.classic, needLayout = next.depth !== V.depth;
      V = next; if (running && ctx) { ctx.clearRect(0, 0, W, H); if (needLayout) layout(); }
    },
    get variants() { return Object.keys(VARIANTS); },
    get running() { return running; }
  };
})();
