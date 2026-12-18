// Schematische Figuren (Körperformen, Zeichnen siehe bodySVG): Posen über Gelenkwinkel (0° = nach oben, im Uhrzeigersinn)
// oder IK-Ziele für Hände (w) und Füße (a). Blickrichtung = rechts.

const L = { torso: 28, neck: 10, head: 6, thigh: 20, shin: 20, ua: 14, fa: 13, foot: 5 };
const GROUND = 90;

const rad = (d) => (d * Math.PI) / 180;
const dir = (a, len) => [Math.sin(rad(a)) * len, -Math.cos(rad(a)) * len];
const add = (p, q) => [p[0] + q[0], p[1] + q[1]];
const sub = (p, q) => [p[0] - q[0], p[1] - q[1]];
const norm = (v) => { const d = Math.hypot(v[0], v[1]) || 1; return [v[0] / d, v[1] / d]; };
const lerp = (a, b, t) => a + (b - a) * t;

// Zweigelenk-IK; bend +1/-1 wählt die Seite des Mittelgelenks
function ik(root, target, l1, l2, bend) {
  const v = sub(target, root);
  let d = Math.hypot(v[0], v[1]);
  const u = norm(v);
  if (d >= l1 + l2) {
    return [add(root, [u[0] * l1, u[1] * l1]), add(root, [u[0] * (l1 + l2), u[1] * (l1 + l2)])];
  }
  d = Math.max(d, Math.abs(l1 - l2) + 0.01);
  const a = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)) * (bend >= 0 ? 1 : -1);
  const m = [u[0] * Math.cos(a) - u[1] * Math.sin(a), u[0] * Math.sin(a) + u[1] * Math.cos(a)];
  return [add(root, [m[0] * l1, m[1] * l1]), target];
}

function limb(root, a1, a2, target, l1, l2, bend) {
  if (target) return ik(root, target, l1, l2, bend);
  const m = add(root, dir(a1, l1));
  return [m, add(m, dir(a2, l2))];
}

function footOf(k, a, flip = 1) {
  const s = norm(sub(a, k));
  return add(a, [s[1] * L.foot * flip, -s[0] * L.foot * flip]);
}

export function solve(p) {
  const hp = p.hp;
  const n = add(hp, dir(p.tr, L.torso));
  const h = add(n, dir(p.hd ?? p.tr, L.neck));
  // Fehlende Winkel = Glied hängt senkrecht nach unten
  const [e, w] = limb(n, p.ua ?? 180, p.fa ?? 180, p.w, L.ua, L.fa, p.wb ?? 1);
  const hasArm2 = p.ua2 != null || p.w2;
  const [e2, w2] = hasArm2 ? limb(n, p.ua2, p.fa2, p.w2, L.ua, L.fa, p.wb2 ?? 1) : [e, w];
  const [k, a] = limb(hp, p.th ?? 180, p.sh ?? 180, p.a, L.thigh, L.shin, p.ab ?? -1);
  const hasLeg2 = p.th2 != null || p.a2;
  const [k2, a2] = hasLeg2 ? limb(hp, p.th2, p.sh2, p.a2, L.thigh, L.shin, p.ab2 ?? -1) : [k, a];
  // fd = Richtung des Fußes (Winkel), sonst rechtwinklig zum Schienbein
  const f = p.fd != null ? add(a, dir(p.fd, L.foot)) : footOf(k, a, p.ff ?? 1);
  const f2 = !hasLeg2 ? f : p.fd2 != null ? add(a2, dir(p.fd2, L.foot)) : footOf(k2, a2, p.ff2 ?? p.ff ?? 1);
  return { hp, n, h, e, w, e2, w2, k, a, k2, a2, f, f2 };
}

// Zwischenpose: Gelenkwinkel (nicht Punkte) verschieben, damit alle Glieder ihre Länge behalten.
// Hände/Füße mit festem Ziel in beiden Posen folgen dem Ziel (IK), Füße auch, wenn nur eine Pose ein Ziel hat (Bodenkontakt).
const angOf = (p, q) => (Math.atan2(q[0] - p[0], p[1] - q[1]) * 180) / Math.PI;
const wrap = (d, min) => ((((d - min) % 360) + 360) % 360) + min; // auf [min, min + 360) bringen
const lerpAng = (a, b, t) => a + wrap(b - a, -180) * t;
const lerpPt = (p, q, t) => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];

// Arm in Seitenansicht: Schulter relativ zum Rumpf nie durch den Rücken (von hinten-unten über vorn bis über den Kopf),
// Ellbogen nur beugen/strecken.
function armAng(A, B, t, trA, trB) {
  const sh = lerp(wrap(A.up - trA, -70), wrap(B.up - trB, -70), t);
  const el = lerp(wrap(A.up - A.lo, -60), wrap(B.up - B.lo, -60), t);
  const up = sh + lerpAng(trA, trB, t);
  return { up, lo: up - el };
}

function inbetween(pA, pB, A, B, t) {
  if (t <= 0) return A;
  if (t >= 1) return B;
  const hp = lerpPt(A.hp, B.hp, t), tr = lerpAng(pA.tr, pB.tr, t);
  const p = { hp, tr, hd: lerpAng(pA.hd ?? pA.tr, pB.hd ?? pB.tr, t), ff: pA.ff, ff2: pA.ff2 };
  if (pA.fd != null || pB.fd != null) p.fd = lerpAng(angOf(A.a, A.f), angOf(B.a, B.f), t);
  if (pA.fd2 != null || pB.fd2 != null) p.fd2 = lerpAng(angOf(A.a2, A.f2), angOf(B.a2, B.f2), t);
  const arm = (far) => {
    const spec = (q) => (far && (q.ua2 != null || q.w2) ? [q.w2, q.wb2] : [q.w, q.wb]);
    const [wA, bA] = spec(pA), [wB, bB] = spec(pB), s = far ? '2' : '';
    if (wA && wB) return { ['w' + s]: lerpPt(wA, wB, t), ['wb' + s]: bA ?? bB };
    const of = (J) => ({ up: angOf(J.n, J['e' + s]), lo: angOf(J['e' + s], J['w' + s]) });
    const a = armAng(of(A), of(B), t, pA.tr, pB.tr);
    return { ['ua' + s]: a.up, ['fa' + s]: a.lo };
  };
  const leg = (far) => {
    const spec = (q) => (far && (q.th2 != null || q.a2) ? [q.a2, q.ab2] : [q.a, q.ab]);
    const [tA, bA] = spec(pA), [tB, bB] = spec(pB), s = far ? '2' : '';
    if (tA || tB) return { ['a' + s]: lerpPt(tA || A['a' + s], tB || B['a' + s], t), ['ab' + s]: tA ? bA : bB };
    const of = (J) => [angOf(J.hp, J['k' + s]), angOf(J['k' + s], J['a' + s])];
    const [t1, s1] = of(A), [t2, s2] = of(B);
    return { ['th' + s]: lerpAng(t1, t2, t), ['sh' + s]: lerpAng(s1, s2, t) };
  };
  return solve(Object.assign(p, arm(false), arm(true), leg(false), leg(true)));
}

const f1 = (x) => Math.round(x * 10) / 10;
const pt = (p) => `${f1(p[0])},${f1(p[1])}`;
const line = (p, q) => `M${pt(p)}L${pt(q)}`;
const poly = (...ps) => 'M' + ps.map(pt).join('L');

// ── Zeichnen: Körperformen statt Linien (Variante „Duoton“, 2026-12-18) ──
// Glieder als sich verjüngende Kapseln, Rumpf als weiche Form. Ferne Seite heller, naher Arm mit schmalem Rand in Hintergrundfarbe.
// Jede Ebene zweimal: .o = Rand (nur beim nahen Arm sichtbar), .f = Fläche.
const C = (p, r) => `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${f1(r)}"/>`;
function cap(p, q, r1, r2) {
  if (!p || !q) return '';
  const d = sub(q, p), len = Math.hypot(d[0], d[1]);
  if (len < 0.01) return C(p, Math.max(r1, r2));
  // äußere Tangenten der beiden Endkreise
  const u = [d[0] / len, d[1] / len], n = [-u[1], u[0]], s = Math.max(-0.95, Math.min(0.95, (r1 - r2) / len)), c = Math.sqrt(1 - s * s);
  const m1 = [n[0] * c + u[0] * s, n[1] * c + u[1] * s], m2 = [-n[0] * c + u[0] * s, -n[1] * c + u[1] * s];
  const at = (o, m, r) => [o[0] + m[0] * r, o[1] + m[1] * r];
  return `<path d="${poly(at(p, m1, r1), at(q, m1, r2), at(q, m2, r2), at(p, m2, r1))}Z"/>` + C(p, r1) + C(q, r2);
}
// Geschlossene, weich gerundete Form durch die Punkte
function blob(ps) {
  const m = (a, b) => lerpPt(a, b, 0.5), n = ps.length;
  let d = 'M' + pt(m(ps[n - 1], ps[0]));
  for (let i = 0; i < n; i++) d += 'Q' + pt(ps[i]) + ' ' + pt(m(ps[i], ps[(i + 1) % n]));
  return `<path d="${d}Z"/>`;
}
const layer = (cls, inner) => (inner ? `<g class="fig-${cls}"><g class="o">${inner}</g><g class="f">${inner}</g></g>` : '');
const armVol = (n, e, w) => cap(n, e, 2.7, 2.0) + cap(e, w, 1.95, 1.45) + C(w, 1.9);
const legVol = (hp, k, a, f) => cap(hp, k, 4.2, 2.9) + cap(k, a, 2.9, 1.7) + (f ? cap(a, f, 1.7, 1.25) : '');

function bodySVG(J, ghost) {
  const v = sub(J.n, J.hp), len = Math.hypot(v[0], v[1]) || 1, u = [v[0] / len, v[1] / len], fr = [-u[1], u[0]]; // fr = Bauchseite
  const at = (t, side) => add(add(J.hp, [v[0] * t, v[1] * t]), [fr[0] * side, fr[1] * side]);
  // Eine durchgehende Kontur für Rumpf, Becken und Ansatz des nahen Oberschenkels (keine Stufe zwischen Bauch und Bein).
  // Oberschenkel-Rahmen: dT entlang des Beins, ft = Vorderseite des Beins (passt zu fr, wenn Bein und Rumpf in einer Linie stehen).
  const dT = norm(sub(J.k, J.hp)), ft = [dT[1], -dT[0]];
  const th = (sl, side) => add(J.hp, [dT[0] * L.thigh * sl + ft[0] * side, dT[1] * L.thigh * sl + ft[1] * side]);
  // Leiste: zwischen Bauch und Oberschenkel, zieht bei Hüftbeugung nach innen · Gesäß: zwischen Rücken und Oberschenkelrückseite
  const fsum = add(fr, ft), fl = Math.hypot(fsum[0], fsum[1]) / 2;
  const gr = 1 + 2.3 * fl, groin = add(J.hp, [(fsum[0] / (2 * fl || 1)) * gr, (fsum[1] / (2 * fl || 1)) * gr]);
  const bsum = [-fr[0] - ft[0], -fr[1] - ft[1]], bl = Math.hypot(bsum[0], bsum[1]) / 2, bk = norm(bsum);
  const gd = 4.4 + 1.4 * bl, gl = add(J.hp, [bk[0] * gd + dT[0] * 1.2 * bl, bk[1] * gd + dT[1] * 1.2 * bl]); // tiefe Hüftbeugung: Gesäß flacher
  // Weibliche Silhouette – vorn: Bauch, Taille, Brust · hinten: Schulterblatt, Taille, Gesäß
  const torso = blob([
    th(0.45, 3.6), groin, at(0.16, 3.2), at(0.32, 3.1), at(0.47, 3.0), at(0.58, 3.9), at(0.68, 5.3), at(0.78, 5.2), at(0.9, 4.2), at(0.99, 3.4), at(1.1, 0.6),
    at(1.0, -4.2), at(0.78, -4.1), at(0.52, -3.0), at(0.3, -4.2), at(0.14, -5.2), gl, th(0.3, -4.1), th(0.55, -3.4)]);
  const hu = norm(sub(J.h, J.n)), hf = [-hu[1], hu[0]];
  const head = cap(J.n, lerpPt(J.n, J.h, 0.6), 2.3, 2.1) +
    `<ellipse cx="${f1(J.h[0])}" cy="${f1(J.h[1])}" rx="5.4" ry="6.2" transform="rotate(${f1(angOf(J.n, J.h))} ${f1(J.h[0])} ${f1(J.h[1])})"/>` +
    C(add(J.h, [hu[0] * 2.6 - hf[0] * 5.6, hu[1] * 2.6 - hf[1] * 5.6]), 2.7); // Dutt
  const far = legVol(J.hp, J.k2, J.a2, J.f2) + armVol(J.n, J.e2, J.w2);
  const near = legVol(J.hp, J.k, J.a, J.f) + torso + head;
  if (ghost) return `<g class="fig-ghost">${far + near + armVol(J.n, J.e, J.w)}</g>`;
  return `<g class="fig-body">${layer('far', far) + layer('near', near) + layer('arm', armVol(J.n, J.e, J.w))}</g>`;
}

// Weicher Bodenschatten, fest je Übung: deckt alle Posen ab (Punkte nahe am Boden), bewegt sich nicht mit
const shadows = new Map();
function shadowSVG(ex) {
  if (shadows.has(ex.id)) return shadows.get(ex.id);
  const xs = [];
  for (const J of posesOf(ex)) {
    const pts = Object.values(J).filter((p) => Array.isArray(p) && p.length === 2);
    const near = pts.filter((p) => p[1] > GROUND - 10), low = Math.max(...pts.map((p) => p[1]));
    for (const p of near.length ? near : pts.filter((q) => q[1] > low - 3)) xs.push(p[0]);
  }
  const x0 = Math.min(...xs), x1 = Math.max(...xs);
  const svg = `<ellipse class="fig-shadow" cx="${f1((x0 + x1) / 2)}" cy="${GROUND + 1.2}" rx="${f1((x1 - x0) / 2 + 9)}" ry="2"/>`;
  shadows.set(ex.id, svg);
  return svg;
}

// ── Ansichten „von vorn“ und „von oben“ (ex.cam: 'front' | 'top') ──
// Posen als Punkte mit Schulter- und Hüftbreite, L/R = links/rechts im Bild: h, sL/sR Schultern, pL/pR Hüfte,
// eL/eR Ellbogen, wL/wR Hände, kL/kR Knie, aL/aR Füße. nose = Blickrichtung (°, 0 = oben). Glieder dürfen perspektivisch kürzer sein.
const WIDE_PARENT = { eL: 'sL', eR: 'sR', wL: 'eL', wR: 'eR' };
const WIDE_KEYS = ['h', 'sL', 'sR', 'pL', 'pR', 'kL', 'kR', 'aL', 'aR', 'eL', 'eR', 'wL', 'wR'];
function wideBetween(A, B, t) {
  if (t <= 0) return A;
  if (t >= 1) return B;
  const o = {};
  for (const k of WIDE_KEYS) {
    if (!A[k] || !B[k]) continue;
    const pa = WIDE_PARENT[k];
    if (!pa || A.lin) { o[k] = lerpPt(A[k], B[k], t); continue; } // lin: Bewegung auf den Betrachter zu
    const va = sub(A[k], A[pa]), vb = sub(B[k], B[pa]), ga = angOf([0, 0], va);
    o[k] = add(o[pa], dir(lerpAng(ga, angOf([0, 0], vb), t), lerp(Math.hypot(...va), Math.hypot(...vb), t)));
  }
  if (A.nose != null) o.nose = lerp(A.nose, B.nose, t);
  return o;
}
// Querschnitt von oben: Ellipse über die Breite L_–R_ (plus over), Tiefe front + back; fr = vorn (Brust/Bauch)
function section(L_, R_, fr, front, back, over = 1.5) {
  const d = sub(R_, L_), c = add(lerpPt(L_, R_, 0.5), [fr[0] * (front - back) / 2, fr[1] * (front - back) / 2]);
  const rot = (Math.atan2(d[1], d[0]) * 180) / Math.PI;
  return `<ellipse cx="${f1(c[0])}" cy="${f1(c[1])}" rx="${f1(Math.hypot(d[0], d[1]) / 2 + over)}" ry="${f1((front + back) / 2)}" transform="rotate(${f1(rot)} ${f1(c[0])} ${f1(c[1])})"/>`;
}
// Aufrecht von oben: Hüfte (fast) unter der Schultermitte
const upright = (J) => !!(J.sL && J.sR && J.pL && J.pR) && Math.hypot(...sub(lerpPt(J.pL, J.pR, 0.5), lerpPt(J.sL, J.sR, 0.5))) < 8;
function wideSVG(ex, J, ghost) {
  const ns = J.sL && J.sR ? lerpPt(J.sL, J.sR, 0.5) : J.h;
  const flat = ex.cam === 'top' && upright(J);
  const foot = (a, x) => (ex.cam === 'front' && a ? [a[0] + x, a[1] + 0.5] : null);
  const legs = (J.kL ? legVol(J.pL, J.kL, J.aL, foot(J.aL, -3)) : '') + (J.kR ? legVol(J.pR, J.kR, J.aR, foot(J.aR, 3)) : '');
  const arms = (J.eL ? armVol(J.sL, J.eL, J.wL) : '') + (J.eR ? armVol(J.sR, J.eR, J.wR) : '');
  if (flat) {
    const across = (l, r) => { const d = norm(sub(r, l)); return [d[1], -d[0]]; }; // rechtwinklig zur Schulterlinie, nach vorn
    const fs = across(J.sL, J.sR), fp = across(J.pL, J.pR), fn = J.nose != null ? dir(J.nose, 1) : fs;
    const hips = section(J.pL, J.pR, fp, 4.2, 5.4, 3.4);
    const torso = section(J.sL, J.sR, fs, 4.6, 5.4, 2.2);
    const head = C(J.h, 5.4) + C(add(J.h, [fn[0] * 5.2, fn[1] * 5.2]), 1.6) + C(add(J.h, [-fn[0] * 5.4, -fn[1] * 5.4]), 2.6); // Nase vorn, Dutt hinten
    if (ghost) return `<g class="fig-ghost">${hips + legs + torso + arms + head}</g>`;
    return `<g class="fig-body">${layer('far', hips + legs) + layer('near', torso) + layer('arm', arms) + layer('arm', head)}</g>`; // Beine liegen tiefer: heller
  }
  let torso = '';
  if (J.pL && J.pR) {
    const wL = lerpPt(J.sL, J.pL, 0.6), wR = lerpPt(J.sR, J.pR, 0.6);
    // Sanduhr: schmale Taille, breitere Hüfte
    torso = blob([J.sL, J.sR, add(J.sR, [1.2, 3]), [wR[0] - 1.9, wR[1]], [J.pR[0] + 3.4, J.pR[1] - 1], [J.pR[0] + 2.4, J.pR[1] + 3.5],
      [J.pL[0] - 2.4, J.pL[1] + 3.5], [J.pL[0] - 3.4, J.pL[1] - 1], [wL[0] + 1.9, wL[1]], add(J.sL, [-1.2, 3])]);
  } else if (J.sL && J.sR) torso = cap(J.sL, J.sR, 3.4, 3.4);
  const nose = J.nose == null ? '' : C(add(J.h, dir(J.nose, L.head - 0.4)), 1.8);
  // Liegend von oben: kräftigerer Hals, etwas größerer Kopf (Abstand Kopf–Schultern ist in den Posen großzügig)
  const top = ex.cam === 'top';
  const head = cap(ns, J.h, top ? 2.9 : 2.3, top ? 2.6 : 2.1) + C(J.h, top ? 6.2 : 5.6) + nose;
  if (ghost) return `<g class="fig-ghost">${legs + torso + head + arms}</g>`;
  const bent = ex.cam === 'front' && J.h[1] > J.sL[1]; // vorgebeugt: Beine hinter dem Rumpf
  return `<g class="fig-body">${layer('far', bent ? legs : '') + layer('near', (bent ? '' : legs) + torso + head) + layer('arm', arms)}</g>`;
}
function wideProps(props, J, ghost) {
  return props.filter((pr) => pr.t === 'db').map((pr) => (pr.mid ? [lerpPt(J.wL, J.wR, 0.5)] : [J.wL, J.wR]).map((p) =>
    `<g class="prop${ghost ? ' prop-ghost' : ''}"><circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="4.2"/></g>`).join('')).join('');
}
const drawn = (ex, J, ghost) => (ghost || ex.noGround || ex.cam === 'top' ? '' : shadowSVG(ex)) +
  (ex.cam ? wideSVG(ex, J, ghost) + wideProps(ex.props || [], J, ghost) : propsSVG(ex.props || [], J, ghost) + bodySVG(J, ghost));
export const CAM_LABEL = { front: 'Von vorn', top: 'Von oben' };

function propsSVG(props, J, ghost) {
  let s = '';
  const cls = ghost ? ' prop-ghost' : '';
  for (const pr of props) {
    if (pr.t === 'db') {
      for (const key of pr.at ? [pr.at] : pr.both === false ? ['w'] : ['w2', 'w']) {
        const p = J[key];
        s += `<g class="prop${cls}"><circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="4.2"/></g>`;
        if (J.w2[0] === J.w[0] && J.w2[1] === J.w[1]) break;
      }
    } else if (pr.t === 'bb') {
      let p = J[pr.at || 'w'];
      if (pr.back) { const td = norm(sub(J.n, J.hp)); p = add(J.n, [td[1] * pr.back, -td[0] * pr.back]); }
      s += `<g class="prop${cls}"><circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="7.5"/><circle class="prop-hub" cx="${f1(p[0])}" cy="${f1(p[1])}" r="1.6"/></g>`;
    } else if (pr.t === 'kb') {
      const u = norm(sub(J.w, J.e));
      const c = add(J.w, [u[0] * 6.5, u[1] * 6.5]);
      s += `<g class="prop${cls}"><path class="prop-line" d="${line(J.w, c)}"/><circle cx="${f1(c[0])}" cy="${f1(c[1])}" r="5"/></g>`;
    } else if (pr.t === 'band' && !ghost) {
      // from = fester Ankerpunkt oder Gelenkname (Band am Körper, z. B. um den Fuß)
      const body = typeof pr.from === 'string', q = body ? J[pr.from] : pr.from;
      s += `<path class="prop-band" d="${line(q, J[pr.to || 'w'])}"/>` + (body ? '' : `<circle class="prop-anchor" cx="${q[0]}" cy="${q[1]}" r="1.8"/>`);
    }
  }
  return s;
}

function staticSVG(props) {
  let s = '';
  for (const pr of props) {
    if (pr.t === 'bench') {
      s += `<g class="equip"><rect x="${pr.x}" y="${pr.y}" width="${pr.w}" height="3.5" rx="1.5"/>` +
        `<path d="M${pr.x + 4},${pr.y + 3}V${GROUND}M${pr.x + pr.w - 4},${pr.y + 3}V${GROUND}"/></g>`;
    } else if (pr.t === 'bar') {
      s += `<g class="equip"><path d="M${pr.x - 24},${pr.y}H${pr.x + 24}"/></g>`;
    } else if (pr.t === 'wall') {
      s += `<g class="equip"><path d="M${pr.x},4V${GROUND}"/></g>`;
    }
  }
  return s;
}

// Quadratischer Ausschnitt um den Inhalt (für runde Thumbnails)
function fitView(ex, min = 0) {
  const xs = [], ys = [];
  for (const J of posesOf(ex)) for (const k in J) if (Array.isArray(J[k])) { xs.push(J[k][0]); ys.push(J[k][1]); }
  const hs = posesOf(ex).map((J) => J.h);
  hs.forEach((h) => { xs.push(h[0] - L.head, h[0] + L.head); ys.push(h[1] - L.head, h[1] + L.head); });
  for (const pr of ex.props || []) {
    if (pr.t === 'bench') { xs.push(pr.x, pr.x + pr.w); ys.push(pr.y); }
    if (pr.t === 'bar') { ys.push(pr.y); }
    if (pr.t === 'band' && typeof pr.from !== 'string') { xs.push(pr.from[0]); ys.push(pr.from[1]); }
  }
  if (!ex.noGround && ex.cam !== 'top') ys.push(GROUND);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const s = Math.max(min, Math.max(x1 - x0, y1 - y0) * 1.3 + 8);
  return `${f1((x0 + x1) / 2 - s / 2)} ${f1((y0 + y1) / 2 - s / 2)} ${f1(s)} ${f1(s)}`;
}

// Aufrecht von oben füllt die Figur sonst nur ein Drittel des Bildes: dann auf den Inhalt zoomen
const zoomTop = (ex) => ex.cam === 'top' && !ex.view && posesOf(ex).every(upright);
function frame(ex, inner, fit) {
  const view = fit ? fitView(ex) : ex.view || (zoomTop(ex) ? fitView(ex, 66) : '0 0 100 100');
  const [vx, vy, vw, vh] = view.split(' ').map(Number), k = vw / 100; // Hinweis „Von oben“ immer unten in der Mitte, gleich groß
  return `<svg class="fig" viewBox="${view}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${staticSVG(ex.props || [])}${inner}${!fit && ex.cam ? `<text class="fig-cam" x="${f1(vx + vw / 2)}" y="${f1(vy + vh - 1 * k)}" style="font-size:${f1(5 * k)}px">${CAM_LABEL[ex.cam]}</text>` : ''}</svg>`;
}

const cache = new Map();
function posesOf(ex) {
  if (!cache.has(ex.id)) cache.set(ex.id, ex.cam ? ex.poses : ex.poses.map(solve));
  return cache.get(ex.id);
}

// Statische Darstellung: Startpose blass, Hauptpose kräftig (ex.key, sonst die zweite Pose)
export function figureStatic(ex, fit = false) {
  const P = posesOf(ex);
  if (P.length === 1) return frame(ex, drawn(ex, P[0]), fit);
  return frame(ex, drawn(ex, P[0], true) + drawn(ex, P[ex.key ?? 1]), fit);
}

// Ablauf einer Wiederholung: ex.seq = Reihenfolge der Posen (Standard: alle der Reihe nach), danach zurück zur ersten.
// Posen mit via: true werden ohne Halt durchlaufen. Zusammen HOLD_SUM der Zeit wird in den übrigen Posen gehalten.
const HOLD_SUM = 0.24;
const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
const timelines = new Map();
function timeline(ex) {
  if (timelines.has(ex.id)) return timelines.get(ex.id);
  const seq = ex.seq || ex.poses.map((_, i) => i), n = seq.length;
  const stops = seq.map((_, i) => i).filter((i) => i === 0 || !ex.poses[seq[i]].via);
  // ex.dur = Gewicht je Abschnitt (Standard: alle gleich lang)
  const w = seq.map((_, i) => ex.dur?.[i] ?? 1), sum = w.reduce((a, b) => a + b, 0);
  const hold = HOLD_SUM / stops.length, unit = (1 - HOLD_SUM) / sum;
  let at = 0;
  const legs = stops.map((from, k) => {
    const to = k + 1 < stops.length ? stops[k + 1] : n, part = w.slice(from, to), len = part.reduce((a, b) => a + b, 0), o = { from, segs: to - from, part, len, t1: at + hold, t2: at + hold + len * unit };
    at = o.t2;
    return o;
  });
  const tl = { seq, n, legs };
  timelines.set(ex.id, tl);
  return tl;
}

// Nahe und ferne Seite tauschen (ex.alt: jede zweite Wiederholung mit der anderen Seite)
function mirror(q) {
  const o = { ...q }, leg2 = q.th2 != null || q.a2, arm2 = q.ua2 != null || q.w2;
  const swap = (has, keys) => { if (has) for (const k of keys) { o[k] = q[k + '2']; o[k + '2'] = q[k]; } };
  swap(leg2, ['th', 'sh', 'a', 'ab', 'ff', 'fd']);
  swap(arm2, ['ua', 'fa', 'w', 'wb']);
  return o;
}
const mirrored = new Map();
function poseOf(ex, i, m) {
  if (!m) return [ex.poses[i], posesOf(ex)[i]];
  if (!mirrored.has(ex.id)) mirrored.set(ex.id, ex.poses.map((q) => { const p = mirror(q); return [p, solve(p)]; }));
  return mirrored.get(ex.id)[i];
}

// Figur zur Phase ph: ganze Zahl = Wiederholung, Nachkomma = Fortschritt darin
export function figureAt(ex, ph) {
  const P = posesOf(ex);
  let J = P[0];
  if (P.length > 1) {
    const rep = Math.floor(ph + 1e-9), { seq, n, legs } = timeline(ex);
    let x = Math.max(0, ph - rep);
    if (ex.rev && rep % 2 === 1) x = 1 - x; // jede zweite Wiederholung rückwärts
    const L = legs.find((l) => x < l.t2) || legs[legs.length - 1];
    let u = x <= L.t1 ? 0 : ease(Math.min(1, (x - L.t1) / (L.t2 - L.t1))) * L.len, k = 0;
    while (k < L.segs - 1 && u >= L.part[k]) u -= L.part[k++];
    const v = k + Math.min(1, u / L.part[k]), i = L.from + k, m = !!ex.alt && rep % 2 === 1;
    const [pA, A] = poseOf(ex, seq[i], m);
    const [pB, B] = i + 1 < n ? poseOf(ex, seq[i + 1], m) : poseOf(ex, seq[0], ex.alt ? !m : false);
    J = ex.cam ? wideBetween(A, B, v - k) : inbetween(pA, pB, A, B, v - k);
  }
  return drawn(ex, J);
}

// Animiert die Posenfolge; liefert Stop-Funktion. Ein Zyklus = eine Wiederholung, passend zum Tempo der Übung.
// period: Sekunden pro Wiederholung. phase(): optional, liefert die Phase vom Trainings-Timer
// (Wiederholung + Anteil) oder null = in Startpose halten (Vorlauf, noch nicht gestartet).
export function animateFigure(el, ex, { period = 3, phase } = {}) {
  const P = posesOf(ex);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (P.length === 1 || reduce) { el.innerHTML = figureStatic(ex); return () => {}; }
  el.innerHTML = frame(ex, '<g class="anim"></g>');
  const g = el.querySelector('.anim');
  let raf, start = performance.now(), stopped = false, last = '';
  const tick = (now) => {
    if (stopped || !el.isConnected) return;
    const ph = phase ? phase() : Math.max(0, (now - start) / 1000 / period);
    const svg = figureAt(ex, ph ?? 0);
    if (svg !== last) { g.innerHTML = svg; last = svg; }
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  return () => { stopped = true; cancelAnimationFrame(raf); };
}
