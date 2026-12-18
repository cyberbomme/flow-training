// Automatisches Aufwärmen vor einem Plan (Wunsch 2026-12-18).
// Wird nicht gespeichert: beim Start aus den Übungen des Plans, der Ausrüstung und einem Wechselzähler berechnet.
// Aufbau: erst Puls (lockere Ausdauer), dann Mobilisation passend zu den Muskeln des Plans – alles auf Zeit.
import { byId, targetsOf } from './exercises.js';

export const WARM_SIZES = [
  { id: 'kurz', name: 'Kurz', n: 3 },
  { id: 'normal', name: 'Normal', n: 4 },
  { id: 'lang', name: 'Ausführlich', n: 6 },
];
export const WARM_MIN = 20, WARM_MAX = 60;

// Puls: im Stand, ohne Sprungkraft-Spitzen. Reihenfolge = Wechsel von Training zu Training.
const PULSE = ['sprints', 'schattenboxen', 'crossleg-jumps', 'seitsprints', 'rudergeraet'];
// Mobilisation: dynamisch, ohne Halten. pos sortiert vom Boden in den Stand (zum Schluss aufrecht und bereit).
const MOBIL = [
  { id: 'katze-kuh', pos: 1 }, { id: 'knie-kreisen', pos: 0 }, { id: 'hueftheben', pos: 0 }, { id: 'superman', pos: 0 },
  { id: 'dead-bug', pos: 0 }, { id: 'crawling', pos: 1 }, { id: 'walkout', pos: 2 }, { id: 'wand-liegestuetz', pos: 2 },
  { id: 'band-rudern', pos: 2 }, { id: 'kniebeuge', pos: 2 }, { id: 'reverse-lunge-knee', pos: 2 },
  { id: 'seitlicher-ausfallschritt', pos: 2 }, { id: 'hocke-drehung', pos: 2 },
].filter((m) => byId[m.id]);

const allowed = (ex, equip) => ex && ex.equip.every((e) => equip.includes(e));

// done: [{ exId, sets }] – Übungen des Plans; equip: verfügbare Ausrüstung; extra: zusätzliche Zielmuskeln (z. B. Hangboard)
// Liefert die Übungen in Reihenfolge.
export function pickWarmup(done, n, rot = 0, equip = [], extra = []) {
  const need = {};
  for (const d of done) {
    const ex = byId[d.exId];
    if (!ex) continue;
    for (const k of targetsOf(ex)) need[k] = (need[k] || 0) + Math.max(1, d.sets || 1);
  }
  for (const k of extra) need[k] = (need[k] || 0) + 3;
  const pulse = PULSE.map((id) => byId[id]).filter((ex) => allowed(ex, equip));
  const nPulse = Math.min(pulse.length, n >= 6 ? 2 : 1);
  const chosen = [];
  for (let i = 0; i < nPulse; i++) chosen.push(pulse[(rot + i) % pulse.length]);
  // Mobilisation gierig nach Nutzen, danach zählen die Muskeln weniger. Bei Gleichstand entscheidet der Wechselzähler.
  const pool = MOBIL.filter((m) => allowed(byId[m.id], equip));
  const off = pool.length ? rot % pool.length : 0;
  const ring = [...pool.slice(off), ...pool.slice(0, off)];
  const mob = [];
  while (chosen.length + mob.length < n && ring.length) {
    let best = 0, bs = -1;
    ring.forEach((m, i) => { const v = targetsOf(byId[m.id]).reduce((a, k) => a + (need[k] || 0), 0); if (v > bs) { bs = v; best = i; } });
    const [m] = ring.splice(best, 1);
    mob.push(m);
    for (const k of targetsOf(byId[m.id])) if (need[k]) need[k] *= 0.4;
  }
  mob.sort((a, b) => a.pos - b.pos);
  return [...chosen, ...mob.map((m) => byId[m.id])];
}

// Plan-Items fürs Training: alles auf Zeit, ein Durchgang, ohne Pause dazwischen
export function warmItems(exs, dur, uid) {
  return exs.map((ex) => ({ id: uid(), type: 'ex', exId: ex.id, sets: 1, mode: 'time', reps: 1, dur, weight: null, rest: 0, warm: true }));
}
