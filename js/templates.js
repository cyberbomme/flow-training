// Beispielpläne als Vorlagen. „Übernehmen“ kopiert sie mit neuen IDs in die eigenen Pläne.
// Gewichte sind bewusst moderat gewählt – nach dem Übernehmen an das eigene Niveau anpassen.
// Kurzform: ex(id, sets, reps|'45s', kg, satzpause) · ss(runden, pause, …übungen) · rest(s)

const ex = (exId, sets, amount, weight = null, rest = 60) => {
  const time = typeof amount === 'string';
  return { type: 'ex', exId, sets, mode: time ? 'time' : 'reps', reps: time ? 10 : amount, dur: time ? parseInt(amount, 10) : 30, weight, rest };
};
const ss = (rounds, rest, ...items) => ({ type: 'group', rounds, rest, items });
const rest = (dur) => ({ type: 'rest', dur });
// Dehnung: Haltezeit in s (je Seite), Durchgänge
const st = (exId, dur = 30, sets = 1) => ({ type: 'ex', exId, sets, mode: 'time', reps: 1, dur, weight: null, rest: 0 });
// Intervall-Abschnitt: reps × (on s Belastung, off s Pause), sets Sätze mit rest s Satzpause. In einem Zirkel (zk) zählen dessen Runden.
const iv = (name, on, off = 0, reps = 1, sets = 1, restS = 0, note = '') => ({ type: 'iv', name, on, off, reps, sets, rest: restS, note });
const zk = (rounds, restS, ...items) => ({ type: 'group', rounds, rest: restS, items });

export const TEMPLATES = [
  {
    id: 'tpl-ganzkoerper-start', name: 'Ganzkörper Einstieg',
    note: 'Ohne Geräte, ruhiges Tempo – ideal zum Ankommen.',
    items: [
      ex('kniebeuge', 3, 12),
      ex('liegestuetz', 3, 8),
      ex('hueftheben', 3, 15),
      ss(3, 60, ex('superman', 3, 10), ex('crunch', 3, 12)),
      ex('unterarmstuetz', 3, '30s', null, 45),
    ],
  },
  {
    id: 'tpl-oberkoerper-kh', name: 'Oberkörper Kraft',
    note: 'Kurzhanteln und Bank. Drücken und Ziehen im Wechsel.',
    items: [
      ex('bankdruecken-kh', 3, 10, 8, 90),
      ex('rudern-kh', 3, 10, 8, 90),
      ss(3, 75, ex('schulterdruecken-kh', 3, 10, 5), ex('frontheben', 3, 10, 3)),
      ex('bizepscurl', 3, 12, 5),
      ex('bank-dips', 3, 10),
    ],
  },
  {
    id: 'tpl-beine-po', name: 'Beine & Po',
    note: 'Kurzhantel für Squat und Kreuzheben, zum Schluss halten.',
    items: [
      ex('goblet-squat', 4, 10, 10, 90),
      ex('rumaenisches-kreuzheben', 3, 10, 10, 90),
      ex('ausfallschritt', 3, 10, 4),
      ex('hueftheben', 3, 15),
      rest(60),
      ex('wandsitzen', 2, '45s', null, 45),
    ],
  },
  {
    id: 'tpl-hiit-zirkel', name: 'HIIT Zirkel',
    note: 'Vier Runden ohne Geräte, Pause erst nach jeder Runde.',
    items: [
      ss(4, 60,
        ex('bergsteiger', 4, '30s'),
        ex('kniebeuge', 4, 15),
        ex('liegestuetz', 4, 10),
        ex('seitstuetz', 4, '20s')),
    ],
  },
  {
    id: 'tpl-core', name: 'Core 15',
    note: 'Rumpf-Superset, dann Seitstütz und Rücken.',
    items: [
      ss(3, 45, ex('unterarmstuetz', 3, '40s'), ex('crunch', 3, 15), ex('hollow-hold', 3, '30s')),
      ex('seitstuetz', 2, '30s', null, 30),
      ex('superman', 3, 12, null, 45),
    ],
  },
  {
    id: 'tpl-follikel-kraft', name: 'Follikelphase Kraft',
    note: 'Langhantel, wenige Wiederholungen. In dieser Phase fühlen sich schwere Sätze oft leichter an – hör auf deinen Körper.',
    items: [
      ex('kniebeuge-lh', 4, 6, 30, 120),
      ex('bankdruecken-lh', 4, 6, 25, 120),
      ex('kreuzheben', 3, 5, 40, 150),
      ex('rudern-lh', 3, 8, 25, 90),
    ],
  },
  {
    id: 'tpl-luteal-sanft', name: 'Lutealphase sanft',
    note: 'Moderate Last, längere Pausen. Dieselbe Last kann sich jetzt schwerer anfühlen – Anpassung, nicht Verzicht.',
    items: [
      ex('goblet-squat', 3, 12, 6, 90),
      ex('hueftheben', 3, 15, null, 90),
      ss(3, 90, ex('band-rudern', 3, 15), ex('band-brustpresse', 3, 12)),
      ex('unterarmstuetz', 2, '30s', null, 60),
    ],
  },
  {
    id: 'tpl-klettern', name: 'Klettern Zugkraft',
    note: 'Klimmzugstange und Kurzhantel – für starke Züge an der Wand.',
    items: [
      ex('klimmzug', 4, 5, null, 120),
      ex('rudern-kh', 3, 10, 10, 90),
      ss(3, 60, ex('beinheben-haengend', 3, 8), ex('hollow-hold', 3, '30s')),
    ],
  },
  // ── Aus den Studio-Workouts (Whiteboard/Notizen, 2026-11-19) ──
  // Gleicher Aufbau wie im Studio: 2 Runden Aufwärmen, dann Supersets aus zwei Übungen, je 3 Runden.
  // Die Übungen sind auf sechs Schwerpunkte verteilt, damit sich die Pläne kaum wiederholen.
  {
    id: 'tpl-studio-power', name: 'Ganzkörper Power',
    note: 'Explosiv und mit Puls: Thruster, Snatches, Burpees, Swings. Gewicht so wählen, dass die Technik sauber bleibt.',
    items: [
      ss(2, 30, ex('schattenboxen', 2, '30s'), ex('crawling', 2, 12)),
      ss(3, 60, ex('thruster', 3, 12, 6), ex('jump-squat', 3, 12)),
      ss(3, 60, ex('snatch-einarmig', 3, 10, 8), ex('bergsteiger', 3, '30s')),
      ss(3, 60, ex('snatch-beidarmig', 3, 10, 6), ex('burpee-kh', 3, 8, 4)),
      ss(3, 60, ex('kb-swing', 3, 15, 12), ex('battle-rope', 3, '30s')),
      ss(3, 60, ex('high-pull', 3, 12, 10), ex('v-up', 3, 10)),
    ],
  },
  {
    id: 'tpl-studio-beine', name: 'Beine & Po Supersets',
    note: 'Viel einbeinige Arbeit für Kraft und Stabilität. Bei „je Seite“ erst alle Wiederholungen auf einer Seite.',
    items: [
      ss(2, 30, ex('seitsprints', 2, '30s'), ex('einbeinsprung', 2, 8)),
      ss(3, 60, ex('bulgarian-split-squat', 3, 10, 6), ex('einbeiniges-kreuzheben', 3, 10, 6)),
      ss(3, 60, ex('hip-thrust', 3, 12, 12), ex('goblet-reverse-lunge', 3, 8, 8)),
      ss(3, 60, ex('cossack-squat', 3, 8), ex('seitlicher-ausfallschritt', 3, 10, 4)),
      ss(3, 60, ex('good-morning', 3, 12), ex('beincurl-kh', 3, 12, 4)),
      ss(3, 60, ex('hamstring-bruecke', 3, 12), ex('diagonal-ausfallschritt-band', 3, 10)),
    ],
  },
  {
    id: 'tpl-studio-ober', name: 'Oberkörper Supersets',
    note: 'Drücken und Ziehen im Wechsel, zum Schluss Arme. Kurzhanteln und Bank.',
    items: [
      ss(2, 30, ex('sprints', 2, '30s'), ex('wand-liegestuetz', 2, 12)),
      ss(3, 60, ex('floor-press', 3, 12, 8), ex('reverse-flys', 3, 12, 3)),
      ss(3, 60, ex('rudern-einarmig', 3, 10, 10), ex('liegestuetz', 3, 10)),
      ss(3, 60, ex('curl-arnold', 3, 10, 5), ex('seitheben', 3, 10, 3)),
      ss(3, 60, ex('skull-crusher', 3, 10, 5), ex('flys', 3, 12, 5)),
      ss(3, 60, ex('zottman-curl', 3, 10, 5), ex('bank-dips', 3, 12)),
    ],
  },
  {
    id: 'tpl-studio-trx', name: 'Ganzkörper mit Schlingentrainer',
    note: 'Schlingentrainer und Kurzhanteln. Am Schlingentrainer steuerst du die Last über den Winkel deines Körpers.',
    items: [
      ss(2, 30, ex('crossleg-jumps', 2, '30s'), ex('walkout', 2, 8)),
      ss(3, 60, ex('trx-overhead-squat', 3, 12), ex('trx-curtsy', 3, 10)),
      ss(3, 60, ex('trx-rudern', 3, 12), ex('push-plank', 3, 10)),
      ss(3, 60, ex('reverse-lunge-knee', 3, 10), ex('kang-squat', 3, 12)),
      ss(3, 60, ex('schulterdruecken-kniend', 3, 10, 6), ex('rudern-breit', 3, 12, 6)),
      ss(3, 60, ex('plank-pull-through', 3, 8, 6), ex('hollow-brustpresse', 3, 12, 4)),
    ],
  },
  {
    id: 'tpl-studio-core', name: 'Core & Stabilität',
    note: 'Rumpf aus allen Richtungen, dazu Rudern und Drücken in instabiler Lage. Langsam und kontrolliert.',
    items: [
      ss(2, 30, ex('rudergeraet', 2, '120s'), ex('dead-bug', 2, 10)),
      ss(3, 60, ex('schulter-tippen', 3, 20), ex('trizeps-plank', 3, 10)),
      ss(3, 60, ex('einbein-rotation', 3, 8, 4), ex('beinheben-seitlich', 3, 8)),
      ss(3, 60, ex('crunch-gestreckt', 3, 12), ex('seitstuetz', 3, '30s')),
      ss(3, 60, ex('vierfuessler-rudern', 3, 10, 8), ex('v-sit-schulterdruecken', 3, 10, 3)),
      ss(3, 60, ex('renegade-row', 3, 8, 6), ex('hollow-hold', 3, '30s')),
    ],
  },
  {
    id: 'tpl-studio-hantel', name: 'Ganzkörper Hantel-Komplexe',
    note: 'Verbundene Bewegungen mit Kurzhanteln – viel Arbeit in wenig Zeit.',
    items: [
      ss(2, 30, ex('jump-lunge', 2, 20), ex('liegestuetz', 2, 10)),
      ss(3, 60, ex('sumo-jump-squat', 3, 12, 6), ex('kreuzheben-push-press', 3, 10, 6)),
      ss(3, 60, ex('rdl-rudern', 3, 10, 8), ex('goblet-squat', 3, 12, 10)),
      ss(3, 60, ex('clock-lunges', 3, 4), ex('around-the-world', 3, 10, 4)),
      ss(3, 60, ex('curl-trizeps', 3, 10, 4), ex('bizepscurl-seitlich', 3, 10, 4)),
      ss(3, 60, ex('trizeps-ueberkopf', 3, 12, 6), ex('seit-frontheben', 3, 10, 3)),
    ],
  },
  // ── Nach zwei Core-Videos von MadFit (YouTube, 2026-11-25) ──
  // Aufbau wie im Video: 2 Runden, 7 Übungen à 60 s (je Seite 30 s) und 30 s Abschluss, keine Pausen.
  {
    id: 'tpl-video-total-core', name: 'Total Core 15 Min',
    note: 'Nach dem Video „15 Min Total Core/Ab Workout“ von MadFit. Zwei Runden ohne Pause, ohne Geräte. Wenn du sie brauchst, stell im Plan eine Pause nach der Runde ein.',
    items: [
      ss(2, 0, ex('situp-in-out-twist', 2, '60s'), ex('beinsenken-kreuzen', 2, '60s'), ex('crunch-seitlich', 2, '60s'), ex('beinscheren-unterarm', 2, '60s'),
        ex('reverse-crunch-gestreckt', 2, '60s'), ex('crunch-knie-ziehen', 2, '60s'), ex('bergsteiger-kreuz-seite', 2, '60s'), ex('sitz-pulse', 2, '30s')),
    ],
  },
  {
    id: 'tpl-video-six-pack', name: 'Six Pack Core',
    note: 'Nach dem Video „15 Min Intense Six Pack Workout“ von MadFit. Zwei Runden ohne Pause, ohne Geräte. Den Unterarmstütz am Ende der Runde kannst du auch als Pause nutzen.',
    items: [
      ss(2, 0, ex('scheren-crunch', 2, '60s'), ex('seitstuetz-hueftsenken', 2, '30s'), ex('crunch-beinsenken', 2, '60s'), ex('bicycle-zehen', 2, '30s'),
        ex('reverse-crunch-gestreckt', 2, '60s'), ex('bicycle-sitzend', 2, '60s'), ex('crunch-seitlich', 2, '60s'), ex('unterarmstuetz', 2, '30s')),
    ],
  },
  // ── Nach dem Video „Yoga Ganzkörper Flow“ von Mady Morrison (YouTube, 2026-12-01) ──
  // Pläne sind Kraft oder Dehnen, nie gemischt: der kräftige erste Teil hier, der ruhige zweite Teil unten als Dehnplan.
  {
    id: 'tpl-video-yoga-flow-kraft', name: 'Yoga Flow Kraft',
    note: 'Erster Teil des Videos „Yoga Ganzkörper Flow für Kraft, Energie und Beweglichkeit“ von Mady Morrison. Fließend, ohne Geräte. Danach passt „Yoga Flow Dehnen“.',
    items: [
      ex('yoga-vinyasa', 1, 3, null, 15), ex('stuhl-zehenspitzen', 1, '45s', null, 15), ex('knie-zur-nase', 1, 3, null, 0),
      ex('krieger-zwei-umgekehrt', 1, '45s', null, 15), ex('yoga-vinyasa', 1, 1, null, 15), ex('unterarmstuetz-knie', 1, 3, null, 0),
    ],
  },
  // ── Dehnen (kind: 'stretch') ──
  {
    id: 'tpl-dehnen-ganz', name: 'Ganzkörper dehnen', kind: 'stretch',
    note: 'Von Kopf bis Fuß, ruhig und ohne Geräte. Gut an freien Tagen oder am Abend.',
    items: [st('nacken-dehnung'), st('schulter-dehnung'), st('quadrizeps-dehnung'), st('vorbeuge-stehend'),
      st('katze-kuh', 45), st('kindhaltung', 45), st('figur-vier'), st('rotation-liegend')],
  },
  {
    id: 'tpl-dehnen-huefte', name: 'Hüfte & Beine lösen', kind: 'stretch',
    note: 'Für Tage mit viel Sitzen oder nach Beintraining. Langsam in jede Dehnung hineinatmen.',
    items: [st('waden-dehnung'), st('hueftbeuger-dehnung', 40), st('herabschauender-hund'), st('schmetterling', 45),
      st('sitzende-vorbeuge', 40), st('figur-vier', 40), st('hamstring-liegend')],
  },
  {
    id: 'tpl-dehnen-schultern', name: 'Schultern & Nacken entspannen', kind: 'stretch',
    note: 'Gegen lange Bildschirmtage. Schultern bleiben tief, Kiefer locker.',
    items: [st('nacken-dehnung', 40), st('rundruecken-dehnung'), st('schulter-dehnung'), st('brust-dehnung-wand'),
      st('trizeps-dehnung'), st('lat-dehnung'), st('kindhaltung', 45)],
  },
  // ── Nach sechs Videos von Mady Morrison (YouTube, 2026-12-01) ──
  // Haltezeiten wie im Video (je Seite). Fließende Übergänge (Sonnengruß-Elemente) sind weggelassen.
  {
    id: 'tpl-video-fullbody-stretch', name: 'Ganzkörper Stretch 20 Min', kind: 'stretch',
    note: 'Nach dem Video „20 Min. Full Body Stretch“ von Mady Morrison. Langsam vom Liegen über den Sitz in den Vierfüßler und zurück. Ohne Geräte, gut am Morgen oder am Abend.',
    items: [st('knie-kreisen', 50), st('knie-umarmen', 50), st('drehung-liegend-einbein', 50), st('katze-kuh-sitz', 50), st('nacken-seitlich', 25),
      st('kopf-knie', 50), st('sitzende-vorbeuge', 50), st('seitdehnung-sitz', 50), st('welpe', 50), st('halber-frosch', 50),
      st('katzenschwanz', 50), st('happy-baby', 50), st('endentspannung', 60)],
  },
  {
    id: 'tpl-video-nacken-schultern', name: 'Nacken & Schultern 10 Min', kind: 'stretch',
    note: 'Nach dem Video „Stretches for Neck, Shoulder & Upper Back Pain Relief“ von Mady Morrison. Alles im Sitz, auch auf einem Stuhl möglich. Gut als Pause am Schreibtisch.',
    items: [st('katze-kuh-sitz', 40), st('drehsitz', 30), st('seitdehnung-sitz', 30), st('adlerarme', 30), st('nacken-dehnung', 30),
      st('sufi-kreise', 30), st('nacken-seitlich', 30), st('schulteroeffner-sitz', 30)],
  },
  {
    id: 'tpl-video-vielsitzer', name: 'Yoga für Vielsitzer 15 Min', kind: 'stretch',
    note: 'Nach dem Video „Yoga für Vielsitzer Express“ von Mady Morrison. Löst Rücken, Schultern und Hüfte nach langem Sitzen, ohne Hilfsmittel.',
    items: [st('ankommen-sitz', 60), st('sufi-kreise', 60), st('seitdehnung-sitz', 30), st('fersensitz-zehen', 30), st('herabschauender-hund', 30),
      st('ausfallschritt-armkreis', 30), st('heuschrecke', 30), st('nacken-seitlich', 30), st('vorbeuge-stehend', 30), st('hocke-drehung', 30),
      st('schulteroeffner-sitz', 40), st('drehung-liegend-einbein', 30), st('endentspannung', 60)],
  },
  {
    id: 'tpl-video-ruecken-huefte', name: 'Rücken & Hüfte 25 Min', kind: 'stretch',
    note: 'Nach dem Video „Yoga für einen gesunden Rücken und geschmeidige Hüften“ von Mady Morrison. Tiefe Hüftöffner und Rückenmobilisation. Ein Block oder festes Kissen hilft bei der Eidechse.',
    items: [st('kindhaltung', 60), st('faden-einfaedeln', 30), st('katze-kuh', 45), st('herabschauender-hund', 60), st('ausfallschritt-armkreis', 30),
      st('eidechse', 60), st('bauchlage-drehung', 60), st('knie-zur-brust', 30), st('happy-baby', 60), st('endentspannung', 120)],
  },
  {
    id: 'tpl-video-ruecken-anfaenger', name: 'Rücken Yoga Anfänger', kind: 'stretch',
    note: 'Nach dem Video „Yoga Rücken Anfänger Programm“ von Mady Morrison. Sanfte Mobilisation gegen Verspannungen im oberen und unteren Rücken. Eine Decke zum Sitzen hilft.',
    items: [st('ankommen-sitz', 60), st('sufi-kreise', 120), st('drehsitz', 45), st('seitdehnung-sitz', 30), st('katze-kuh', 60), st('faden-einfaedeln', 45),
      st('knie-kreisen', 45), st('schulterbruecke', 60), st('rotation-liegend', 60), st('endentspannung', 120)],
  },
  {
    id: 'tpl-video-yoga-flow-dehnen', name: 'Yoga Flow Dehnen', kind: 'stretch',
    note: 'Zweiter Teil des Videos „Yoga Ganzkörper Flow für Kraft, Energie und Beweglichkeit“ von Mady Morrison: Dehnungen und Endentspannung. Allein oder nach „Yoga Flow Kraft“.',
    items: [st('katze-kuh-sitz', 45), st('herabschauender-hund', 45), st('bauchlage-drehung', 45), st('kindhaltung', 45), st('kopf-knie', 45),
      st('schulterbruecke', 45), st('drehung-liegend-einbein', 30), st('knie-zur-brust', 20), st('endentspannung', 120)],
  },
  // ── Intervalle (Wunsch 2026-12-18): Abläufe für Übungen ohne Anleitung – die App gibt nur Takt und Töne vor ──
  {
    id: 'tpl-iv-tabata', name: 'Tabata Ganzkörper', kind: 'timer',
    note: 'Vier Tabata-Blöcke: je 8 × 20 s Vollgas, 10 s Pause, danach eine Minute durchatmen. Übungen frei wählbar – die Namen sind nur ein Vorschlag.',
    items: [iv('Sprungkniebeugen', 20, 10, 8), rest(60), iv('Bergsteiger', 20, 10, 8), rest(60), iv('Liegestütz', 20, 10, 8), rest(60), iv('Hampelmann', 20, 10, 8)],
  },
  {
    id: 'tpl-iv-hiit', name: 'HIIT 40/20 Zirkel', kind: 'timer',
    note: 'Fünf Übungen je 40 s, dazwischen 20 s Wechsel, drei Runden mit einer Minute Pause. Tempo so wählen, dass die Technik sauber bleibt.',
    items: [zk(3, 60, iv('Burpees', 40, 20), iv('Bergsteiger', 40, 20), iv('Ausfallschrittsprünge', 40, 20), iv('Schultertippen im Stütz', 40, 20), iv('Hampelmann', 40, 20))],
  },
  {
    id: 'tpl-iv-repeaters', name: 'Hangboard Repeaters', kind: 'timer', equip: ['hangboard'],
    note: 'Klassische Repeaters: 7 s hängen, 3 s lösen, sechsmal, dann 3 Minuten Pause. Nur mit aufgewärmten Fingern und ohne Schmerzen – Leiste und Griff so wählen, dass der letzte Hang gerade noch sauber gelingt.',
    items: [iv('Halbcrimp, offene Hand', 7, 3, 6, 3, 180, 'Leiste, auf der du gut 10 s hängen kannst.'), rest(180), iv('Aufgestellt (Halbcrimp)', 7, 3, 6, 3, 180, 'Daumen nicht einhaken.')],
  },
  {
    id: 'tpl-iv-maxhangs', name: 'Hangboard Max Hangs', kind: 'timer', equip: ['hangboard'],
    note: '10 s hängen mit hoher Last (Zusatzgewicht oder kleine Leiste), 3 Minuten Pause, fünf Sätze. Für Erfahrene nach gründlichem Aufwärmen; bei Schmerzen in Fingern oder Ellbogen aufhören.',
    items: [iv('Hang 10 s', 10, 0, 1, 5, 180, 'Schultern aktiv, Arme fast gestreckt.')],
  },
  {
    id: 'tpl-iv-sonnengruss', name: 'Yoga Flow Sonnengruß A', kind: 'timer',
    note: 'Fünf Runden Sonnengruß im Atemtakt: jede Haltung ein Atemzug, im herabschauenden Hund fünf. Der Ton sagt dir, wann es weitergeht.',
    items: [zk(5, 0, iv('Berghaltung, einatmen', 5), iv('Arme heben', 5), iv('Vorbeuge, ausatmen', 5), iv('Halbe Vorbeuge, einatmen', 5),
      iv('Planke, ausatmen', 5), iv('Chaturanga', 5), iv('Heraufschauender Hund, einatmen', 5), iv('Herabschauender Hund, 5 Atemzüge', 25),
      iv('Nach vorn kommen, Vorbeuge', 5), iv('Arme heben, zurück in die Berghaltung', 5))],
  },
];
