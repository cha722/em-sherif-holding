/* A globe that visits every Em Sherif city from Beirut. */
(() => {
  const { $, all, calm, clamp, follow } = M; if (calm) return;
  all('.stats dd').forEach(el => { const end = +el.textContent; const o = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; o.disconnect(); const s = performance.now(); const t = n => { const k = clamp((n - s) / 1500); el.textContent = Math.round(end * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(t); }; requestAnimationFrame(t); }); o.observe(el); });
  const c = $('#world'), label = $('.now'), R = Math.PI / 180, unit = (o, a) => [Math.cos(a * R) * Math.sin(o * R), Math.sin(a * R), Math.cos(a * R) * Math.cos(o * R)];
  const land = []; for (let i = 0; i < LAND.length; i += 2) land.push(unit(LAND[i], LAND[i + 1]));
  const towns = CITIES.map(([n, o, a]) => ({ n, o, a, v: unit(o, a) })), home = towns[0]; let lo = -150, la = 35, i = 0, since = 0, drag = null, v;
  const arcs = towns.slice(1).map(t => { const om = Math.acos(clamp(home.v.reduce((s, x, j) => s + x * t.v[j], 0), -1, 1)) || .001, pts = []; for (let k = 0; k <= 40; k++) { const f = k / 40, p = Math.sin((1 - f) * om) / Math.sin(om), q = Math.sin(f * om) / Math.sin(om), up = 1 + Math.sin(f * Math.PI) * Math.min(.3, om * .3); pts.push(home.v.map((x, j) => (x * p + t.v[j] * q) * up)); } return pts; });
  const size = () => { if (v && v.w === c.clientWidth) return; const d = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth; c.width = c.height = w * d; const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); v = { g, w }; }; M.resize.push(size); size(); M.track(c);
  c.addEventListener('pointerdown', e => { drag = e.clientX; c.setPointerCapture(e.pointerId); }); c.addEventListener('pointermove', e => { if (drag !== null) { lo -= (e.clientX - drag) * .3; drag = e.clientX; } }); ['pointerup', 'pointercancel'].forEach(n => c.addEventListener(n, () => { drag = null; since = 0; }));
  M.each((now, dt) => {
    if (!M.near(c)) return; since += dt; if (since > 2300) { since = 0; i = (i + 1) % towns.length; label.textContent = i ? `Beirut to ${towns[i].n}` : 'Beirut'; }
    const t = towns[i], { g, w } = v, s = w * .44, m = w / 2; if (drag === null) { lo += (((t.o - lo + 540) % 360) - 180) * (1 - Math.exp(-dt / 700)); la = follow(la, clamp(t.a - 4, -40, 50), dt, 700); }
    const A = -lo * R, B = la * R, ca = Math.cos(A), sa = Math.sin(A), cb = Math.cos(B), sb = Math.sin(B), pr = q => { const x = q[0] * ca + q[2] * sa, z = q[2] * ca - q[0] * sa; return [m + x * s, m - (q[1] * cb - z * sb) * s, q[1] * sb + z * cb]; };
    g.clearRect(0, 0, w, w); g.fillStyle = '#183861'; g.beginPath(); g.arc(m, m, s, 0, 7); g.fill(); const rows = [[], [], [], []]; for (const q of land) { const p = pr(q); if (p[2] > .02) rows[Math.min(3, p[2] * 4 | 0)].push(p); } g.fillStyle = '#fffff7'; const dot = s / 190; rows.forEach((ps, k) => { g.globalAlpha = .25 + k * .2; g.beginPath(); for (const [x, y, z] of ps) g.rect(x - dot * z, y - dot * z, dot * 2 * z, dot * 2 * z); g.fill(); }); g.globalAlpha = 1;
    arcs.forEach((pts, k) => { const on = k === i - 1, upto = on ? clamp(since / 1100) * 40 : 40; g.strokeStyle = on ? '#fffff7' : '#c69a7480'; g.lineWidth = on ? 2.4 : 1; g.beginPath(); let pen = false; for (let j = 0; j <= upto; j++) { const [x, y, z] = pr(pts[j]); if (z > -.05) { pen ? g.lineTo(x, y) : g.moveTo(x, y); pen = true; } else pen = false; } g.stroke(); });
    towns.forEach((q, k) => { const [x, y, z] = pr(q.v); if (z < 0) return; const on = k === i; g.fillStyle = on ? '#fffff7' : '#c69a74'; g.beginPath(); g.arc(x, y, on ? 6 : 3.2, 0, 7); g.fill(); if (on) { const r = now % 1800 / 1800; g.strokeStyle = `rgba(255,255,247,${1 - r})`; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 6 + r * 24, 0, 7); g.stroke(); } });
  });
})();
