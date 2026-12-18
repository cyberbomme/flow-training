// Übungskatalog. Posen siehe figure.js (Winkel: 0° = oben, 90° = vorn/rechts, 180° = unten).

export const EQUIPMENT = [
  { id: 'kh', name: 'Kurzhanteln' },
  { id: 'lh', name: 'Langhantel' },
  { id: 'kb', name: 'Kettlebell' },
  { id: 'bank', name: 'Bank' },
  { id: 'stange', name: 'Klimmzugstange' },
  { id: 'band', name: 'Widerstandsband' },
  { id: 'trx', name: 'Schlingentrainer' },
  { id: 'rope', name: 'Battle Rope' },
  { id: 'ruder', name: 'Rudergerät' },
  { id: 'hangboard', name: 'Hangboard' },
];

const STAND = { hp: [50, 50], tr: 0, th: 180, sh: 180, ua: 180, fa: 180 };
const PUSH_UP = { hp: [50.7, 74.1], tr: 67, a: [14, 90], w: [76, 90] };
const OVERHEAD = '0 -8 100 100';
// Bausteine für Ansichten „von vorn“ / „von oben“ (siehe figure.js)
const F_LEGS = { pL: [46, 50], pR: [54, 50], kL: [45.5, 70], kR: [54.5, 70], aL: [45, 90], aR: [55, 90] };
const F_STAND = { h: [50, 12], sL: [42, 23], sR: [58, 23], ...F_LEGS };
const F_DOWN = { eL: [41, 37], wL: [40.5, 50], eR: [59, 37], wR: [59.5, 50] };
const F_WIDE = { h: [50, 17], sL: [42, 28], sR: [58, 28], pL: [46, 55], pR: [54, 55], kL: [35.5, 72], kR: [64.5, 72], aL: [25, 90], aR: [75, 90], eL: [40, 41], wL: [48, 37], eR: [60, 41], wR: [52, 37] };
const F_COSSACK = { h: [33, 37], sL: [25, 47], sR: [41, 47], pL: [28, 72], pR: [36, 72], kL: [17, 75], kR: [55, 81], aL: [25, 90], aR: [75, 90], eL: [23, 60], wL: [31, 55], eR: [44, 60], wR: [35, 55] };
// An der Bildmitte spiegeln (links ↔ rechts)
const flipLR = (P) => Object.fromEntries(Object.entries(P).map(([k, v]) => (Array.isArray(v) ? [k.replace(/[LR]$/, (c) => (c === 'L' ? 'R' : 'L')), [100 - v[0], v[1]]] : [k, v])));
const F_BENT = { h: [50, 50], sL: [41, 46], sR: [59, 46] };
const F_HANG = { eL: [40, 60], wL: [41, 73], eR: [60, 60], wR: [59, 73] };
const T_LIE = { h: [50, 15], sL: [42, 28], sR: [58, 28], pL: [45, 54], pR: [55, 54] };
const T_ARMS = { eL: [29, 28], wL: [17, 28], eR: [71, 28], wR: [83, 28] };
const rotPt = (p, c, deg) => { const r = (deg * Math.PI) / 180, x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + x * Math.cos(r) - y * Math.sin(r), c[1] + x * Math.sin(r) + y * Math.cos(r)]; };
const turned = (P, keys, c, deg) => ({ ...P, ...Object.fromEntries(keys.map((k) => [k, rotPt(P[k], c, deg)])) });
const T_ROT = { h: [50, 52], sL: [38, 52], sR: [62, 52], pL: [43, 52], pR: [57, 52], eL: [43, 39], wL: [49, 27], eR: [57, 39], wR: [51, 27], nose: 0 };
const rotTop = (deg) => ({ ...turned(T_ROT, ['sL', 'sR', 'eL', 'eR', 'wL', 'wR'], [50, 52], deg), nose: deg });
const T_LEGUP = { ...T_LIE, ...T_ARMS, kL: [47, 60], kR: [53, 60], aL: [48, 64], aR: [52, 64] };
const T_KNEES = { ...T_LIE, ...T_ARMS, kL: [47, 65], kR: [53, 65], aL: [47, 76], aR: [53, 76], nose: 180 };
const T_WALL = { h: [50, 54], sL: [39, 54], sR: [61, 54], pL: [44, 54], pR: [56, 54], eL: [27, 52], wL: [27, 39], eR: [63, 60], wR: [61, 66], nose: 0 };
const T_WALL2 = { ...turned({ ...T_WALL, h: [51, 50], sL: [40, 50], sR: [62, 50], pL: [45, 50], pR: [57, 50], eR: [64, 56], wR: [62, 62] }, ['sL', 'sR', 'pL', 'pR', 'eR', 'wR'], [51, 50], 38), nose: 38 };
const T_PLANK = { h: [50, 14], sL: [42, 27], sR: [58, 27], pL: [45, 54], pR: [55, 54], kL: [45, 73], kR: [55, 73], aL: [45, 92], aR: [55, 92], eL: [38, 27], wL: [36, 22], eR: [62, 27], wR: [64, 22], nose: 0 };
const T_CRUNCH = { ...T_LIE, h: [50, 21], sL: [42, 32], sR: [58, 32], kL: [47, 65], kR: [53, 65], aL: [47, 76], aR: [53, 76], eL: [38, 42], wL: [47, 41], eR: [62, 42], wR: [53, 41] };
const T_CRUNCH_R = { ...T_CRUNCH, h: [54, 27], sL: [46, 35], sR: [60, 40], eL: [56, 46], wL: [64, 57], eR: [67, 50], wR: [70, 62] };
// Sitz und Liegen für die Yoga-Dehnungen (Videos von Mady Morrison, 2026-12-01)
const SIT = { hp: [46, 86], tr: 0, hd: 0, th: 80, sh: 262, th2: 84, sh2: 268, w: [64, 80], wb: 1, w2: [62, 81], wb2: 1 };
const F_SIT = { h: [50, 33], sL: [42, 46], sR: [58, 46], pL: [45, 75], pR: [55, 75], kL: [29, 78], kR: [71, 78], aL: [56, 85], aR: [44, 85],
  eL: [36, 60], wL: [31, 74], eR: [64, 60], wR: [69, 74] };
const T_SIT = { h: [50, 52], sL: [38, 52], sR: [62, 52], pL: [44, 53], pR: [56, 53], kL: [31, 36], kR: [69, 36], aL: [56, 44], aR: [44, 44],
  eL: [34, 41], wL: [32, 34], eR: [66, 41], wR: [68, 34], nose: 0 };
const T_FLAT = { ...T_LIE, ...T_ARMS, kL: [47, 73], kR: [53, 73], aL: [47, 92], aR: [53, 92] };
const ALL4 = { hp: [40, 70], tr: 82, hd: 90, th: 180, sh: 270, w: [66, 90], w2: [65, 90] };
const LIE = { hp: [56, 85], tr: 270, hd: 270, th: 90, sh: 90, ua: 90, fa: 90 };
// Side Shuffle von vorn: c = Körpermitte, l/r = Füße, yl/yr = Höhe der Füße
const shuffle = (c, l, r, yl = 90, yr = 90, via = true) => ({ via, h: [c, 25], sL: [c - 8, 36], sR: [c + 8, 36], pL: [c - 4, 62], pR: [c + 4, 62],
  kL: [(l + c - 4) / 2 - 5, (yl + 62) / 2], kR: [(r + c + 4) / 2 + 5, (yr + 62) / 2], aL: [l, yl], aR: [r, yr], eL: [c - 14, 47], wL: [c - 5, 42], eR: [c + 14, 47], wR: [c + 5, 42] });

// how = „So geht’s“: vollständiger Ablauf (Ausgangsposition, Bewegung, Rückweg, Zählweise/Seitenwechsel).
// cues = „Worauf ich achte“: nur Stil, Technik, Varianten – optional, ohne Inhalt fällt der Bereich weg.
export const EXERCISES = [
  // ── Körpergewicht ──────────────────────────────────────────
  {
    id: 'liegestuetz', name: 'Liegestütz', equip: [], muscles: 'Brust · Trizeps · Schultern', mode: 'reps',
    how: 'Hände etwas breiter als schulterbreit aufsetzen, Füße zusammen, Körper vom Kopf bis zu den Fersen in einer Linie. Brust kontrolliert bis knapp über den Boden senken und kräftig wieder hochdrücken, bis die Arme gestreckt sind.',
    cues: ['Ellbogen etwa 45° vom Körper, nicht weit nach außen.', 'Hüfte weder durchhängen lassen noch hochschieben.', 'Leichter: Knie am Boden.'],
    poses: [PUSH_UP, { hp: [53.7, 85.3], tr: 83, a: [14, 90], w: [76, 90] }],
  },
  {
    id: 'kniebeuge', name: 'Kniebeuge', equip: [], muscles: 'Oberschenkel · Gesäß', mode: 'reps',
    how: 'Füße schulterbreit, Zehen leicht nach außen. Hüfte nach hinten und unten schieben, bis die Oberschenkel etwa waagerecht sind. Über die ganze Fußsohle wieder in den Stand drücken.',
    cues: ['Fersen bleiben am Boden.', 'Knie folgen der Richtung der Zehen.', 'Oberkörper aufrecht, Blick nach vorn.'],
    poses: [
      { hp: [50, 50], tr: 0, a: [50, 90], ua: 90, fa: 90 },
      { hp: [37, 68], tr: 40, a: [50, 90], ua: 90, fa: 90 },
    ],
  },
  {
    id: 'ausfallschritt', name: 'Ausfallschritt', equip: [], muscles: 'Oberschenkel · Gesäß', mode: 'reps',
    how: 'Aus dem Stand einen großen Schritt nach vorn machen. Senkrecht absenken, bis das hintere Knie knapp über dem Boden ist. Über den vorderen Fuß abdrücken und zurück in den Stand. Seiten abwechseln.',
    cues: ['Oberkörper aufrecht.', 'Vorderes Knie bleibt über dem Fuß, nicht nach innen.'],
    seq: [0, 1, 2, 3, 2, 1], key: 3, alt: true,
    poses: [
      { hp: [38, 50], tr: 0, a: [38, 90], a2: [38, 90], ua: 180, fa: 180 },
      { via: true, hp: [42, 51], tr: 0, a: [50, 83], a2: [38, 90], ua: 180, fa: 180 },
      { via: true, hp: [52, 54], tr: 0, a: [70, 90], a2: [38, 90], ua: 180, fa: 180 },
      { hp: [54, 70], tr: 0, a: [70, 90], a2: [38, 90], ua: 180, fa: 180 },
    ],
  },
  {
    id: 'unterarmstuetz', name: 'Unterarmstütz (Plank)', equip: [], muscles: 'Rumpf', mode: 'time',
    how: 'Auf Unterarme und Zehenspitzen stützen, Ellbogen unter den Schultern. Körper vom Kopf bis zu den Fersen gerade halten und die Position für die vorgegebene Zeit halten.',
    cues: ['Bauch und Gesäß anspannen.', 'Kein Hohlkreuz, Hüfte nicht nach oben schieben.', 'Ruhig weiteratmen.'],
    poses: [{ hp: [46.8, 80.6], tr: 76.4, a: [8, 90], ua: 180, fa: 90 }],
  },
  {
    id: 'seitstuetz', name: 'Seitstütz', equip: [], muscles: 'Seitliche Rumpfmuskulatur', mode: 'time', side: true,
    how: 'Seitlich auf einen Unterarm stützen, Ellbogen unter der Schulter, Füße übereinander. Hüfte anheben, bis der Körper eine Linie bildet, freien Arm nach oben strecken und halten. Danach die Seite wechseln.',
    cues: ['Hüfte nicht absinken lassen.', 'Leichter: unteres Knie am Boden.'],
    poses: [{ hp: [46.8, 80.6], tr: 76.4, a: [8, 90], ua: 180, fa: 90, ua2: 0, fa2: 0 }],
  },
  {
    id: 'hueftheben', name: 'Hüftheben (Glute Bridge)', equip: [], muscles: 'Gesäß · hintere Oberschenkel', mode: 'reps',
    how: 'Rückenlage, Füße hüftbreit aufgestellt, Arme neben dem Körper. Hüfte heben, bis Knie, Hüfte und Schultern eine Linie bilden. Oben kurz halten und langsam wieder absenken.',
    cues: ['Oben das Gesäß bewusst anspannen.', 'Über die Fersen drücken, nicht ins Hohlkreuz.'],
    poses: [
      { hp: [50, 84], tr: 270, hd: 270, a: [72, 90], ua: 100, fa: 95 },
      { hp: [48, 73.6], tr: 248, hd: 270, a: [72, 90], ua: 100, fa: 95 },
    ],
  },
  {
    id: 'bergsteiger', name: 'Bergsteiger (Mountain Climber)', equip: [], muscles: 'Rumpf · Hüftbeuger · Ausdauer', mode: 'time',
    how: 'Hoher Liegestütz, Hände unter den Schultern. Abwechselnd ein Knie zügig zur Brust ziehen und zurücksetzen, im Wechsel wie beim Laufen.',
    cues: ['Hüfte tief und ruhig halten.', 'Schultern bleiben über den Händen.'],
    poses: [
      { ...PUSH_UP, a2: [52, 86] },
      { ...PUSH_UP, a: [52, 86], a2: [14, 90] },
    ],
  },
  {
    id: 'wandsitzen', name: 'Wandsitzen', equip: [], muscles: 'Oberschenkel', mode: 'time',
    how: 'Mit dem Rücken an die Wand lehnen und herunterrutschen, bis die Oberschenkel waagerecht sind und die Knie über den Fersen stehen. Position für die vorgegebene Zeit halten.',
    cues: ['Gleichmäßig atmen.', 'Ganzer Rücken bleibt an der Wand.'],
    props: [{ t: 'wall', x: 26 }],
    poses: [{ hp: [31, 66], tr: 0, a: [53, 90], ua: 90, fa: 90 }],
  },
  {
    id: 'superman', name: 'Superman', equip: [], muscles: 'Unterer Rücken · Gesäß', mode: 'reps',
    how: 'Bauchlage, Arme nach vorn gestreckt. Arme, Brust und Beine gleichzeitig leicht anheben, kurz halten und kontrolliert wieder ablegen.',
    cues: ['Blick bleibt zum Boden, Nacken lang.', 'Lieber niedrig und kontrolliert als hoch mit Schwung.'],
    poses: [
      { hp: [40, 85], tr: 91, hd: 89, th: 268, sh: 268, ua: 95, fa: 95 },
      { hp: [40, 85], tr: 77, hd: 73, th: 280, sh: 280, ua: 74, fa: 74 },
    ],
  },
  {
    id: 'crunch', name: 'Crunch', equip: [], muscles: 'Gerade Bauchmuskulatur', mode: 'reps',
    how: 'Rückenlage, Beine aufgestellt, Hände locker an den Schläfen. Oberkörper einrollen, bis die Schulterblätter abheben, und langsam wieder ablegen.',
    cues: ['Unterer Rücken bleibt am Boden.', 'Nacken locker, nicht am Kopf ziehen.'],
    poses: [
      { hp: [56, 84], tr: 270, hd: 270, a: [80, 90], w: [19, 80], wb: 1 },
      { hp: [56, 84], tr: 300, hd: 305, a: [80, 90], w: [25, 61], wb: 1 },
    ],
  },
  {
    id: 'hollow-hold', name: 'Hollow Hold', equip: [], muscles: 'Rumpf', mode: 'time',
    how: 'Rückenlage, unteren Rücken fest in den Boden drücken. Schultern und gestreckte Beine leicht anheben, Arme neben den Ohren nach hinten strecken und die Spannung halten.',
    cues: ['Der untere Rücken darf nicht abheben.', 'Je flacher Arme und Beine, desto schwerer.', 'Leichter: Knie anwinkeln.'],
    poses: [{ hp: [54, 82], tr: 285, hd: 285, th: 75, sh: 75, ua: 290, fa: 290 }],
  },
  {
    id: 'bank-dips', name: 'Dips an der Bank', equip: ['bank'], muscles: 'Trizeps · Brust', mode: 'reps',
    how: 'Hände schulterbreit hinter dir auf die Bankkante, Finger zeigen nach vorn, Beine gestreckt. Ellbogen nach hinten beugen und den Körper absenken, bis die Oberarme etwa waagerecht sind. Wieder hochdrücken, bis die Arme gestreckt sind.',
    cues: ['Rücken bleibt nah an der Bank.', 'Schultern weg von den Ohren.', 'Leichter: Knie gebeugt.'],
    props: [{ t: 'bench', x: 12, y: 66, w: 32 }],
    poses: [
      { hp: [50.6, 68], tr: 356, w: [42, 66], a: [84, 90] },
      { hp: [45.3, 80], tr: 356, w: [42, 66], a: [84, 90] },
    ],
  },
  {
    id: 'klimmzug', name: 'Klimmzug', equip: ['stange'], muscles: 'Rücken · Bizeps', mode: 'reps',
    how: 'Stange im Obergriff etwas breiter als schulterbreit greifen und gestreckt hängen. Schulterblätter nach unten ziehen und den Körper hochziehen, bis das Kinn über der Stange ist. Kontrolliert ablassen, bis die Arme wieder gestreckt sind.',
    cues: ['Ohne Schwung aus den Beinen.', 'Leichter: mit Band oder nur langsam ablassen.'],
    noGround: true, view: '-6 -8 112 112', props: [{ t: 'bar', x: 56, y: 12 }],
    poses: [
      { hp: [51, 67], tr: 0, w: [56, 12], th: 185, sh: 245 },
      { hp: [48, 42], tr: 0, hd: 6, w: [56, 12], th: 185, sh: 245 },
    ],
  },
  {
    id: 'beinheben-haengend', name: 'Hängendes Beinheben', equip: ['stange'], muscles: 'Bauch · Hüftbeuger', mode: 'reps',
    how: 'An der Stange hängen, Schultern aktiv nach unten gezogen. Gestreckte Beine bis zur Waagerechten oder höher heben und langsam wieder senken.',
    cues: ['Ohne Schwung arbeiten.', 'Leichter: Knie anziehen statt gestreckter Beine.'],
    noGround: true, view: '0 0 100 106', props: [{ t: 'bar', x: 56, y: 8 }],
    poses: [
      { hp: [51, 63], tr: 0, w: [56, 8], th: 180, sh: 180 },
      { hp: [50, 63], tr: 354, w: [56, 8], th: 95, sh: 95 },
    ],
  },

  // ── Kurzhanteln ───────────────────────────────────────────
  {
    id: 'bizepscurl', name: 'Bizepscurl', equip: ['kh'], muscles: 'Bizeps', mode: 'reps',
    how: 'Aufrecht stehen, Hanteln im Untergriff neben dem Körper. Hanteln zur Schulter beugen und langsam wieder ablassen, bis die Arme gestreckt sind.',
    cues: ['Ellbogen bleiben fest am Körper.', 'Kein Schwung aus dem Rücken.'],
    props: [{ t: 'db' }],
    poses: [{ ...STAND, ua: 172 }, { ...STAND, ua: 165, fa: 20 }],
  },
  {
    id: 'schulterdruecken-kh', name: 'Schulterdrücken', equip: ['kh'], muscles: 'Schultern · Trizeps', mode: 'reps',
    how: 'Aufrecht stehen, Hanteln auf Schulterhöhe, Handflächen nach vorn. Hanteln senkrecht über den Kopf drücken, bis die Arme gestreckt sind, und kontrolliert zurück auf Schulterhöhe senken.',
    cues: ['Kein Hohlkreuz, Bauch fest.', 'Hanteln oben nicht zusammenschlagen.'],
    view: OVERHEAD, props: [{ t: 'db' }],
    poses: [{ ...STAND, ua: 160, fa: 5 }, { ...STAND, ua: 2, fa: 0 }],
  },
  {
    id: 'rudern-kh', name: 'Vorgebeugtes Rudern', equip: ['kh'], muscles: 'Oberer Rücken · Bizeps', mode: 'reps',
    how: 'Knie leicht gebeugt, Oberkörper mit geradem Rücken weit vorbeugen, Hanteln hängen unter den Schultern. Hanteln zur Hüfte ziehen und langsam wieder ablassen.',
    cues: ['Schulterblätter beim Ziehen zusammen.', 'Rücken bleibt gerade, kein Rundrücken.'],
    props: [{ t: 'db' }],
    poses: [
      { hp: [44, 52], tr: 68, a: [50, 90], ua: 180, fa: 180 },
      { hp: [44, 52], tr: 68, a: [50, 90], ua: 240, fa: 180 },
    ],
  },
  {
    id: 'goblet-squat', name: 'Goblet Squat', equip: ['kh'], muscles: 'Oberschenkel · Gesäß · Rumpf', mode: 'reps',
    how: 'Eine Hantel senkrecht vor der Brust halten, Füße etwas breiter als schulterbreit. Tief in die Hocke gehen, bis die Ellbogen zwischen den Knien sind. Über die Fersen wieder in den Stand drücken.',
    cues: ['Oberkörper aufrecht.', 'Knie folgen den Zehen.', 'Geht auch mit Kettlebell.'],
    props: [{ t: 'db', both: false }],
    poses: [
      { hp: [50, 50], tr: 0, a: [50, 90], w: [61, 30] },
      { hp: [37, 68], tr: 35, a: [50, 90], w: [63, 44] },
    ],
  },
  {
    id: 'rumaenisches-kreuzheben', name: 'Rumänisches Kreuzheben', equip: ['kh'], muscles: 'Hintere Oberschenkel · Gesäß · Rücken', mode: 'reps',
    how: 'Aufrecht stehen, Hanteln vor den Oberschenkeln, Knie leicht gebeugt. Hüfte nach hinten schieben und die Hanteln nah an den Beinen bis unter die Knie führen. Hüfte nach vorn bringen und aufrichten.',
    cues: ['Rücken bleibt gerade.', 'Die Bewegung kommt aus der Hüfte, die Knie bleiben fast gleich gebeugt.'],
    props: [{ t: 'db' }],
    poses: [STAND, { hp: [41, 52], tr: 80, a: [50, 90], ua: 180, fa: 180 }],
  },
  {
    id: 'bankdruecken-kh', name: 'Bankdrücken (Kurzhantel)', equip: ['kh', 'bank'], muscles: 'Brust · Trizeps · Schultern', mode: 'reps',
    how: 'Rückenlage auf der Bank, Füße fest am Boden, Hanteln über der Brust. Hanteln seitlich bis auf Brusthöhe absenken und wieder nach oben drücken, bis sie über der Brust zusammenkommen.',
    cues: ['Schulterblätter zusammen und auf die Bank drücken.', 'Kontrolliert absenken, nicht fallen lassen.'],
    props: [{ t: 'bench', x: 8, y: 72, w: 56 }, { t: 'db', both: false }],
    poses: [
      { hp: [52, 67], tr: 270, hd: 270, a: [76, 90], w: [30, 56] },
      { hp: [52, 67], tr: 270, hd: 270, a: [76, 90], w: [25, 40] },
    ],
  },
  {
    id: 'frontheben', name: 'Frontheben', equip: ['kh'], muscles: 'Vordere Schulter', mode: 'reps',
    how: 'Aufrecht stehen, Hanteln vor den Oberschenkeln. Mit fast gestreckten Armen nach vorn bis auf Schulterhöhe heben und langsam wieder senken.',
    cues: ['Leichtes Gewicht wählen.', 'Kein Schwung aus dem Oberkörper.'],
    props: [{ t: 'db' }],
    poses: [STAND, { ...STAND, ua: 90, fa: 88 }],
  },

  // ── Langhantel ────────────────────────────────────────────
  {
    id: 'kniebeuge-lh', name: 'Kniebeuge (Langhantel)', equip: ['lh'], muscles: 'Oberschenkel · Gesäß · Rücken', mode: 'reps',
    how: 'Hantel auf den oberen Rücken legen, nicht auf den Nacken, Füße schulterbreit. Hüfte nach hinten und unten schieben, bis die Oberschenkel mindestens waagerecht sind. Kraftvoll wieder aufstehen.',
    cues: ['Brust raus, Rumpf fest.', 'Fersen bleiben am Boden.', 'Am besten im Rack mit Sicherung.'],
    props: [{ t: 'bb', at: 'n', back: 4 }],
    poses: [
      { hp: [50, 50], tr: 0, a: [50, 90], ua: 195, fa: 15 },
      { hp: [37, 68], tr: 35, a: [50, 90], ua: 230, fa: 50 },
    ],
  },
  {
    id: 'kreuzheben', name: 'Kreuzheben', equip: ['lh'], muscles: 'Rücken · Gesäß · hintere Oberschenkel', mode: 'reps',
    how: 'Füße hüftbreit, Stange über dem Mittelfuß, schulterbreit greifen. Mit geradem Rücken die Hantel nah am Körper vom Boden drücken, bis du aufrecht stehst. Kontrolliert auf demselben Weg ablegen.',
    cues: ['Rücken gerade, Brust raus.', 'Stange bleibt nah an den Beinen.', 'Oben nicht nach hinten lehnen.'],
    props: [{ t: 'bb' }],
    poses: [
      { hp: [40, 68], tr: 65, a: [55, 90], w: [56, 83] },
      { hp: [55, 50], tr: 0, a: [55, 90], ua: 180, fa: 180 },
    ],
  },
  {
    id: 'bankdruecken-lh', name: 'Bankdrücken (Langhantel)', equip: ['lh', 'bank'], muscles: 'Brust · Trizeps · Schultern', mode: 'reps',
    how: 'Rückenlage auf der Bank, Füße fest am Boden, Stange etwas breiter als schulterbreit greifen und aus der Ablage heben. Kontrolliert zur unteren Brust senken und senkrecht wieder nach oben drücken.',
    cues: ['Schulterblätter zusammen.', 'Am besten mit Ablage und Sicherung.'],
    props: [{ t: 'bench', x: 8, y: 72, w: 56 }, { t: 'bb' }],
    poses: [
      { hp: [52, 67], tr: 270, hd: 270, a: [76, 90], w: [30, 59] },
      { hp: [52, 67], tr: 270, hd: 270, a: [76, 90], w: [26, 40] },
    ],
  },
  {
    id: 'rudern-lh', name: 'Langhantelrudern', equip: ['lh'], muscles: 'Oberer Rücken · Bizeps', mode: 'reps',
    how: 'Stange schulterbreit greifen, Knie leicht gebeugt, Oberkörper mit geradem Rücken vorbeugen. Stange zum Bauchnabel ziehen und langsam wieder ablassen.',
    cues: ['Ellbogen nah am Körper.', 'Schulterblätter beim Ziehen zusammen.', 'Rücken bleibt gerade.'],
    props: [{ t: 'bb' }],
    poses: [
      { hp: [44, 52], tr: 68, a: [50, 90], ua: 180, fa: 180 },
      { hp: [44, 52], tr: 68, a: [50, 90], ua: 240, fa: 180 },
    ],
  },

  // ── Kettlebell ────────────────────────────────────────────
  {
    id: 'kb-swing', name: 'Kettlebell Swing', equip: ['kb'], muscles: 'Gesäß · hintere Oberschenkel · Rumpf', mode: 'reps',
    how: 'Füße etwas breiter als schulterbreit, Kettlebell mit beiden Händen. Kettlebell zwischen den Beinen nach hinten schwingen und dabei die Hüfte beugen. Mit einem kräftigen Hüftstoß nach vorn bis auf Brusthöhe schwingen und wieder zurückfallen lassen.',
    cues: ['Die Kraft kommt aus der Hüfte, nicht aus den Armen.', 'Rücken gerade, oben Gesäß anspannen.'],
    props: [{ t: 'kb' }],
    poses: [
      { hp: [40, 53], tr: 80, a: [52, 90], ua: 240, fa: 240 },
      { hp: [51, 50], tr: 0, a: [52, 90], ua: 90, fa: 90 },
    ],
  },

  // ── Widerstandsband ───────────────────────────────────────
  {
    id: 'band-rudern', name: 'Rudern mit Band', equip: ['band'], muscles: 'Oberer Rücken · Bizeps', mode: 'reps',
    how: 'Band vorn auf Brusthöhe befestigen, Enden greifen und mit gestreckten Armen zurückgehen, bis es leicht spannt. Ellbogen nach hinten ziehen und langsam wieder nachgeben.',
    cues: ['Schulterblätter zusammendrücken.', 'Aufrecht stehen, nicht zurücklehnen.'],
    props: [{ t: 'band', from: [97, 34] }],
    poses: [{ ...STAND, ua: 98, fa: 95 }, { ...STAND, ua: 205, fa: 85 }],
  },
  {
    id: 'band-brustpresse', name: 'Brustpresse mit Band', equip: ['band'], muscles: 'Brust · Trizeps', mode: 'reps',
    how: 'Band hinter dir auf Brusthöhe befestigen, Enden greifen, Hände vor der Brust. Nach vorn drücken, bis die Arme gestreckt sind, und kontrolliert zurückführen.',
    cues: ['Rumpf fest, nicht ins Hohlkreuz.'],
    props: [{ t: 'band', from: [3, 34] }],
    poses: [{ ...STAND, ua: 205, fa: 85 }, { ...STAND, ua: 95, fa: 92 }],
  },
  // ── Aus den Studio-Workouts (2026-11-19) ──────────────────
  // side: true = Wiederholungen je Seite
  // Aufwärmen / Ausdauer
  {
    id: 'rudergeraet', name: 'Rudergerät', equip: ['ruder'], muscles: 'Rücken · Oberschenkel · Ausdauer', mode: 'time',
    how: 'Auf den Sitz setzen, Füße festschnallen, Griff mit gestreckten Armen fassen. Zuerst mit den Beinen abdrücken, dann den Oberkörper leicht zurücklehnen und zuletzt den Griff zur unteren Brust ziehen. Zurück in umgekehrter Reihenfolge: Arme strecken, Oberkörper vor, Knie beugen.',
    cues: ['Rücken lang, Griff locker.', 'Zum Aufwärmen ruhiges, gleichmäßiges Tempo.'],
    props: [{ t: 'bench', x: 10, y: 82, w: 62 }, { t: 'band', from: [78, 70] }],
    poses: [
      { hp: [38, 79], tr: 22, a: [66, 80], ab: -1, ua: 70, fa: 75 },
      { hp: [20, 79], tr: 345, a: [60, 80], w: [34, 62] },
    ],
  },
  {
    id: 'crawling', name: 'Bärengang (Crawling)', equip: [], muscles: 'Rumpf · Schultern · Oberschenkel', mode: 'reps',
    how: 'Vierfüßlerstand, Hände unter den Schultern, Knie unter der Hüfte, Knie eine Handbreit vom Boden abheben. Gegengleich eine Hand und den anderen Fuß ein kleines Stück nach vorn setzen, dann die andere Seite. Jeder Schritt zählt als Wiederholung.',
    cues: ['Rücken flach, Hüfte ruhig.', 'Langsam ist schwerer als schnell.'],
    key: 0, alt: true,
    poses: [
      { hp: [45, 64], tr: 86, a: [41, 90], a2: [33, 90], w: [69, 90], w2: [79, 90] },
      { via: true, hp: [45, 63.5], tr: 86, a: [37, 90], a2: [37, 85], w: [74, 84], w2: [74, 90] },
    ],
  },
  {
    id: 'schattenboxen', name: 'Schattenboxen', equip: [], muscles: 'Schultern · Arme · Ausdauer', mode: 'time',
    how: 'Lockere Schrittstellung, Knie leicht gebeugt, Fäuste vor dem Kinn. Abwechselnd mit links und rechts gerade nach vorn schlagen und die Faust sofort wieder vors Kinn zurückholen.',
    cues: ['Aus der Hüfte drehen.', 'Leicht auf den Fußballen federn.'],
    poses: [
      { hp: [48, 52], tr: 4, a: [60, 90], a2: [38, 90], ua: 160, fa: 25, ua2: 165, fa2: 20 },
      { hp: [50, 52], tr: 8, a: [60, 90], a2: [38, 90], ua: 88, fa: 88, ua2: 165, fa2: 20 },
    ],
  },
  {
    id: 'seitsprints', name: 'Seitliche Sprints (Side Shuffle)', equip: [], muscles: 'Oberschenkel · Gesäß · Ausdauer', mode: 'time',
    how: 'Breite, tiefe Grundstellung, Knie gebeugt. Mit schnellen, kurzen Schritten seitlich laufen und nach ein paar Schritten die Richtung wechseln.',
    cues: ['Füße nicht überkreuzen.', 'Tief bleiben, nicht aufrichten.'],
    cam: 'front', seq: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 8, 7, 6, 5, 4, 3, 2, 1], key: 4,
    poses: [
      shuffle(32, 18, 46, 90, 90, false),
      shuffle(38, 18, 58, 90, 85),
      shuffle(42, 30, 58, 85, 90),
      shuffle(44, 30, 58),
      shuffle(50, 30, 70, 90, 85),
      shuffle(54, 42, 70, 85, 90),
      shuffle(56, 42, 70),
      shuffle(62, 42, 82, 90, 85),
      shuffle(66, 54, 82, 85, 90),
      shuffle(68, 54, 82, 90, 90, false),
    ],
  },
  {
    id: 'sprints', name: 'Sprint auf der Stelle', equip: [], muscles: 'Oberschenkel · Hüftbeuger · Ausdauer', mode: 'time',
    how: 'Auf der Stelle laufen, die Knie zügig bis etwa auf Hüfthöhe ziehen und auf den Fußballen landen. Arme gegengleich mitschwingen.',
    cues: ['Arme kräftig mitnehmen.', 'Oberkörper aufrecht.'],
    poses: [
      { hp: [50, 49], tr: 5, th: 85, sh: 175, th2: 182, sh2: 182, ua: 210, fa: 120, ua2: 130, fa2: 40 },
      { hp: [50, 49], tr: 5, th: 182, sh: 182, th2: 85, sh2: 175, ua: 130, fa: 40, ua2: 210, fa2: 120 },
    ],
  },
  {
    id: 'crossleg-jumps', name: 'Hampelmann mit Überkreuzen', equip: [], muscles: 'Oberschenkel · Schultern · Ausdauer', mode: 'time',
    how: 'Aufrecht stehen. Abspringen, die Beine in der Luft grätschen und die Arme über den Kopf schwingen. Beim nächsten Sprung mit überkreuzten Beinen landen und die Arme vor dem Körper zusammenführen. Bei jedem Kreuzen das vordere Bein wechseln.',
    cues: ['Leicht und federnd auf den Fußballen landen.'],
    cam: 'front', view: '-7 -14 114 114',
    poses: [
      { ...F_STAND, kL: [50.5, 70], kR: [49.5, 70], aL: [57, 90], aR: [43, 90], eL: [41, 36], wL: [51, 44], eR: [59, 36], wR: [49, 44] },
      { h: [50, 6], sL: [42, 17], sR: [58, 17], pL: [46, 44], pR: [54, 44], kL: [38, 63], kR: [62, 63], aL: [29, 82], aR: [71, 82], eL: [33, 6], wL: [30, -7], eR: [67, 6], wR: [70, -7] },
    ],
  },
  {
    id: 'walkout', name: 'Walkout', equip: [], muscles: 'Rumpf · Schultern · hintere Oberschenkel', mode: 'reps',
    how: 'Aus dem Stand mit möglichst gestreckten Beinen nach vorn beugen und die Hände vor den Füßen aufsetzen. Mit den Händen nach vorn laufen, bis du im hohen Liegestütz bist. Kurz halten, mit den Händen zurücklaufen und aufrichten.',
    cues: ['Im Stütz Körper gerade, Hüfte nicht durchhängen lassen.', 'Knie dürfen beim Aufsetzen leicht gebeugt sein.'],
    seq: [0, 1, 2, 3, 2, 1], key: 3, dur: [2.2, 1, 1, 1, 1, 2.2],
    poses: [
      { hp: [18, 50], tr: 0, a: [18, 90] },
      { hp: [16, 51], tr: 130, a: [18, 90], w: [44, 90] },
      { via: true, hp: [33, 58], tr: 100, a: [18, 90], w: [64, 90] },
      { hp: [54.7, 74.1], tr: 67, a: [18, 90], w: [80, 90] },
    ],
  },
  {
    id: 'wand-liegestuetz', name: 'Liegestütz an der Wand', equip: [], muscles: 'Brust · Trizeps · Schultern', mode: 'reps',
    how: 'Hände schulterbreit auf Brusthöhe an die Wand, Füße ein Stück zurück. Brust zur Wand senken und wieder wegdrücken, bis die Arme gestreckt sind.',
    cues: ['Körper bleibt eine gerade Linie.', 'Leichter Einstieg oder zum Aufwärmen.'],
    props: [{ t: 'wall', x: 86 }],
    poses: [
      { hp: [52, 54], tr: 18, a: [40, 90], w: [86, 33] },
      { hp: [58, 55], tr: 27, a: [40, 90], w: [86, 33] },
    ],
  },

  // Beine & Gesäß
  {
    id: 'jump-squat', name: 'Sprungkniebeuge (Jump Squat)', equip: [], muscles: 'Oberschenkel · Gesäß · Ausdauer', mode: 'reps',
    how: 'Füße schulterbreit, in die Kniebeuge gehen. Explosiv nach oben springen, die Arme schwingen mit. Weich über die Fußballen landen und direkt in die nächste Kniebeuge abfedern.',
    cues: ['Leise landen, Knie nicht nach innen.', 'Lieber weniger hoch und sauber.'],
    view: OVERHEAD,
    poses: [
      { hp: [37, 68], tr: 40, a: [50, 90], ua: 215, fa: 215 },
      { hp: [50, 42], tr: 2, th: 182, sh: 176, ua: 20, fa: 15 },
    ],
  },
  {
    id: 'jump-lunge', name: 'Ausfallschrittsprung (Jump Lunge)', equip: [], muscles: 'Oberschenkel · Gesäß · Ausdauer', mode: 'reps',
    how: 'Ausfallschritt, beide Knie gebeugt. Hochspringen, in der Luft die Beine wechseln und im Ausfallschritt mit dem anderen Bein vorn landen. Jede Landung ist eine Wiederholung.',
    cues: ['Weich landen, hinteres Knie knapp über dem Boden.', 'Oberkörper aufrecht.'],
    view: '-4 -14 108 108', key: 2, alt: true, dur: [1.3, 1, 0.8, 1, 1.3],
    poses: [
      { hp: [46, 70], tr: 0, a: [62, 90], a2: [30, 90], ua: 200, fa: 140, ua2: 150, fa2: 60 },
      { via: true, hp: [46, 50], tr: 2, a: [58, 88], a2: [34, 88], ua: 190, fa: 115, ua2: 140, fa2: 50 },
      { via: true, hp: [46, 37], tr: 0, a: [54, 74], a2: [38, 74], ua: 150, fa: 70, ua2: 130, fa2: 45 },
      { via: true, hp: [46, 37], tr: 0, a: [38, 74], a2: [54, 74], ua: 130, fa: 45, ua2: 150, fa2: 70 },
      { via: true, hp: [46, 50], tr: 2, a: [34, 88], a2: [58, 88], ua: 140, fa: 50, ua2: 190, fa2: 115 },
    ],
  },
  {
    id: 'einbeinsprung', name: 'Einbeinige Sprünge', equip: [], muscles: 'Oberschenkel · Wade · Gesäß', mode: 'reps', side: true,
    how: 'Auf einem Bein stehen, Knie leicht gebeugt, das andere Bein angewinkelt. Kleine Sprünge nach oben machen und auf demselben Bein landen. Erst alle Wiederholungen auf einer Seite, dann wechseln.',
    cues: ['Weich und leise über den Fußballen landen.', 'Knie bleibt über dem Fuß.'],
    poses: [
      { hp: [48, 56], tr: 10, a: [50, 90], th2: 160, sh2: 230, ua: 200, fa: 200 },
      { hp: [50, 46], tr: 4, th: 182, sh: 178, th2: 160, sh2: 230, ua: 30, fa: 30 },
    ],
  },
  {
    id: 'reverse-lunge-knee', name: 'Ausfallschritt rückwärts + Knieheben', equip: [], muscles: 'Oberschenkel · Gesäß · Hüftbeuger', mode: 'reps', side: true,
    how: 'Aus dem Stand einen großen Schritt zurück machen und absenken, bis das hintere Knie fast den Boden berührt. Kraftvoll über das vordere Bein aufstehen und das hintere Knie dabei bis auf Hüfthöhe nach vorn ziehen. Erst alle Wiederholungen auf einer Seite, dann wechseln.',
    cues: ['Oberkörper aufrecht.', 'Arme gegengleich mitnehmen.'],
    poses: [
      { hp: [50, 70], tr: 5, a2: [64, 90], a: [32, 90], ua: 150, fa: 60, ua2: 200, fa2: 160 },
      { hp: [50, 50], tr: 0, th2: 180, sh2: 180, th: 85, sh: 180, ua: 200, fa: 160, ua2: 150, fa2: 60 },
    ],
  },
  {
    id: 'seitlicher-ausfallschritt', name: 'Seitlicher Ausfallschritt', equip: [], muscles: 'Oberschenkel · Gesäß · Adduktoren', mode: 'reps', side: true,
    how: 'Aus dem Stand einen breiten Schritt zur Seite machen. Hüfte nach hinten schieben und ins Knie des Schrittbeins sinken, das andere Bein bleibt gestreckt. Über das Schrittbein zurück in den Stand drücken. Erst alle Wiederholungen auf einer Seite.',
    cues: ['Beide Fersen bleiben am Boden.', 'Knie zeigt in Richtung Zehen.'],
    cam: 'front', seq: [0, 1, 2, 1], key: 2,
    poses: [
      { h: [65, 12], sL: [57, 23], sR: [73, 23], pL: [61, 50], pR: [69, 50], kL: [60.5, 70], kR: [69.5, 70], aL: [60, 90], aR: [70, 90], eL: [55, 36], wL: [63, 30], eR: [75, 36], wR: [67, 30] },
      { via: true, h: [57, 15], sL: [49, 26], sR: [65, 26], pL: [53, 53], pR: [61, 53], kL: [45, 67], kR: [65, 71], aL: [44, 84], aR: [70, 90], eL: [47, 39], wL: [55, 33], eR: [67, 39], wR: [59, 33] },
      { h: [38, 34], sL: [29, 43], sR: [45, 43], pL: [32, 66], pR: [40, 66], kL: [23, 73], kR: [55, 78], aL: [24, 90], aR: [70, 90], eL: [27, 55], wL: [35, 50], eR: [48, 55], wR: [39, 50] },
    ],
  },
  {
    id: 'cossack-squat', name: 'Kosakenkniebeuge (Cossack Squat)', equip: [], muscles: 'Oberschenkel · Gesäß · Adduktoren', mode: 'reps', side: true,
    how: 'Sehr breiter Stand, Zehen leicht nach außen. Gewicht auf eine Seite verlagern und tief in dieses Knie sinken, das andere Bein streckt sich, Zehen zeigen nach oben. Zur Mitte zurück und zur anderen Seite.',
    cues: ['Oberkörper aufrecht, Ferse des gebeugten Beins bleibt am Boden.', 'Variante: gehend, mit jedem Schritt die Seite wechseln.'],
    cam: 'front', seq: [0, 1, 0, 2],
    poses: [
      F_WIDE,
      F_COSSACK,
      flipLR(F_COSSACK),
    ],
  },
  {
    id: 'clock-lunges', name: 'Uhr-Ausfallschritte (Clock Lunges)', equip: [], muscles: 'Oberschenkel · Gesäß', mode: 'reps', side: true,
    how: 'Ein Bein bleibt in der Mitte stehen. Mit dem anderen nacheinander einen Ausfallschritt nach vorn, zur Seite und nach hinten machen, jeweils zurück zur Mitte – wie die Zeiger einer Uhr. Eine Runde ist eine Wiederholung, danach Seite wechseln.',
    cues: ['Standbein stabil, Knie über dem Fuß.', 'Oberkörper aufrecht.'],
    seq: [0, 1, 2, 1, 0, 3, 4, 3, 0, 5, 6, 5], key: 2,
    poses: [
      { hp: [50, 50], tr: 0, a: [50, 90], a2: [50, 90] },
      { via: true, hp: [56, 53], tr: 0, a: [64, 83], a2: [50, 90] },
      { hp: [66, 70], tr: 0, a: [82, 90], a2: [50, 90] },
      { via: true, hp: [49, 55], tr: 2, a: [53, 89], a2: [50, 90] },
      { hp: [44, 66], tr: 8, a: [57, 96], a2: [50, 90] },
      { via: true, hp: [46, 53], tr: 0, a: [35, 83], a2: [50, 90] },
      { hp: [35, 70], tr: 4, a: [18, 90], a2: [50, 90] },
    ],
  },
  {
    id: 'bulgarian-split-squat', name: 'Bulgarische Kniebeuge', equip: ['bank'], muscles: 'Oberschenkel · Gesäß', mode: 'reps', side: true,
    how: 'Rückwärts vor die Bank stellen und den hinteren Fußrücken auf die Bank legen, vorderer Fuß ein großes Stück vor der Bank. Senkrecht absenken, bis der vordere Oberschenkel fast waagerecht ist, und über den vorderen Fuß wieder hochdrücken. Erst alle Wiederholungen auf einer Seite.',
    cues: ['Vorderes Knie über dem Fuß.', 'Oberkörper leicht vorgeneigt.', 'Schwerer: mit Kurzhanteln.'],
    props: [{ t: 'bench', x: 6, y: 70, w: 24 }],
    poses: [
      { hp: [50, 52], tr: 4, a: [64, 90], a2: [26, 70] },
      { hp: [46, 68], tr: 12, a: [64, 90], a2: [26, 70] },
    ],
  },
  {
    id: 'einbeiniges-kreuzheben', name: 'Einbeiniges Kreuzheben', equip: ['kh'], muscles: 'Hintere Oberschenkel · Gesäß · Rumpf', mode: 'reps', side: true,
    how: 'Auf einem Bein stehen, Hanteln vor den Oberschenkeln, Knie des Standbeins leicht gebeugt. Oberkörper nach vorn kippen, das freie Bein streckt sich nach hinten, bis Rumpf und Bein fast waagerecht sind. Auf demselben Weg aufrichten. Erst alle Wiederholungen auf einer Seite.',
    cues: ['Hüfte bleibt gerade, nicht aufdrehen.', 'Hanteln nah am Standbein.'],
    props: [{ t: 'db' }],
    poses: [
      { ...STAND, th2: 182, sh2: 182 },
      { hp: [46, 51], tr: 84, a: [48, 90], th2: 268, sh2: 268, ua: 180, fa: 180 },
    ],
  },
  {
    id: 'hip-thrust', name: 'Hip Thrust', equip: ['bank'], muscles: 'Gesäß · hintere Oberschenkel', mode: 'reps',
    how: 'Mit dem oberen Rücken an die Bankkante lehnen, Füße hüftbreit aufgestellt. Hüfte heben, bis Knie, Hüfte und Schultern eine Linie bilden, und wieder absenken, bis das Gesäß knapp über dem Boden ist.',
    cues: ['Oben das Gesäß fest anspannen.', 'Kinn zur Brust, kein Hohlkreuz.', 'Schwerer: Kurzhantel auf der Hüfte.'],
    props: [{ t: 'bench', x: 6, y: 62, w: 30 }],
    poses: [
      { hp: [50, 80], tr: 302, hd: 290, a: [72, 90], ua: 260, fa: 260 },
      { hp: [58, 64], tr: 272, hd: 290, a: [72, 90], ua: 260, fa: 260 },
    ],
  },
  {
    id: 'hip-thrust-einbeinig', name: 'Hip Thrust einbeinig', equip: ['bank'], muscles: 'Gesäß · hintere Oberschenkel', mode: 'reps', side: true,
    how: 'Mit dem oberen Rücken an die Bankkante lehnen, ein Fuß aufgestellt, das andere Bein angewinkelt angehoben. Über die Ferse des Standbeins die Hüfte heben, bis Knie, Hüfte und Schultern eine Linie bilden, und wieder absenken. Erst alle Wiederholungen auf einer Seite.',
    cues: ['Becken bleibt waagerecht.', 'Oben das Gesäß anspannen.'],
    props: [{ t: 'bench', x: 6, y: 62, w: 30 }],
    poses: [
      { hp: [50, 80], tr: 302, hd: 290, a: [72, 90], th2: 30, sh2: 110, ua: 260, fa: 260 },
      { hp: [58, 64], tr: 272, hd: 290, a: [72, 90], th2: 40, sh2: 120, ua: 260, fa: 260 },
    ],
  },
  {
    id: 'hamstring-bruecke', name: 'Hüftheben mit Füßen auf der Box', equip: ['bank'], muscles: 'Hintere Oberschenkel · Gesäß', mode: 'reps',
    how: 'Rückenlage, Fersen auf Box oder Bank, Knie leicht gebeugt. Über die Fersen drücken und die Hüfte heben, bis Schultern, Hüfte und Knie eine Linie bilden. Oben kurz halten und langsam absenken.',
    cues: ['Die Spannung liegt in den hinteren Oberschenkeln.', 'Schwerer: einbeinig.'],
    props: [{ t: 'bench', x: 62, y: 72, w: 24 }],
    poses: [
      { hp: [46, 85], tr: 270, hd: 270, a: [74, 72], ua: 90, fa: 90 },
      { hp: [44, 73], tr: 245, hd: 265, a: [74, 72], ua: 110, fa: 100 },
    ],
  },
  {
    id: 'good-morning', name: 'Good Morning', equip: [], muscles: 'Hintere Oberschenkel · Gesäß · Unterer Rücken', mode: 'reps',
    how: 'Aufrecht stehen, Hände an den Hinterkopf, Knie leicht gebeugt. Hüfte nach hinten schieben und den Oberkörper nach vorn kippen, bis er fast waagerecht ist. Über die Hüfte wieder aufrichten.',
    cues: ['Rücken bleibt gerade.', 'Schwerer: Hantel auf dem oberen Rücken.'],
    poses: [
      { ...STAND, ua: 30, fa: 230 },
      { hp: [42, 51], tr: 82, a: [50, 90], ua: 115, fa: 315 },
    ],
  },
  {
    id: 'kang-squat', name: 'Kang Squat', equip: [], muscles: 'Hintere Oberschenkel · Gesäß · Oberschenkel', mode: 'reps',
    how: 'Aufrecht stehen, Hände an den Hinterkopf. Hüfte nach hinten schieben und den Oberkörper waagerecht kippen wie beim Good Morning. Aus dieser Position in die tiefe Hocke sinken und dabei den Oberkörper aufrichten. Zurück in umgekehrter Reihenfolge: Hüfte hoch in die Vorbeuge, dann aufrichten.',
    cues: ['Rücken in jeder Phase gerade.', 'Langsam und kontrolliert.'],
    seq: [0, 1, 2, 1], key: 2,
    poses: [
      { ...STAND, a: [50, 90], ua: 30, fa: 230 },
      { hp: [42, 51], tr: 82, a: [50, 90], ua: 115, fa: 315 },
      { hp: [37, 70], tr: 35, a: [50, 90], ua: 60, fa: 260 },
    ],
  },
  {
    id: 'beincurl-kh', name: 'Beincurl liegend', equip: ['kh'], muscles: 'Hintere Oberschenkel', mode: 'reps',
    how: 'Bauchlage, eine Kurzhantel zwischen den Füßen einklemmen. Unterschenkel langsam bis senkrecht anbeugen und kontrolliert wieder absenken.',
    cues: ['Becken bleibt am Boden.', 'Alternative: Gleitpads in Rückenlage.'],
    props: [{ t: 'db', at: 'f' }],
    view: '-6 -8 108 108',
    poses: [
      { hp: [52, 87], tr: 269, hd: 297, th: 92, sh: 92, ua: 265, fa: 270 },
      { hp: [52, 87], tr: 269, hd: 297, th: 92, sh: 10, ua: 265, fa: 270 },
    ],
  },
  {
    id: 'diagonal-ausfallschritt-band', name: 'Diagonaler Ausfallschritt mit Band', equip: ['band'], muscles: 'Oberschenkel · Gesäß', mode: 'reps', side: true,
    how: 'Mini-Band über den Knien. Schräg nach vorn in den Ausfallschritt gehen, unten zweimal leicht nachfedern und zurück in den Stand. Erst alle Wiederholungen auf einer Seite.',
    cues: ['Knie gegen das Band nach außen drücken.', 'Oberkörper aufrecht.'],
    seq: [0, 1, 2, 3, 4, 3, 4, 3, 2, 1], key: 3, props: [{ t: 'band', from: 'k', to: 'k2' }],
    poses: [
      { hp: [38, 50], tr: 0, a: [38, 90], a2: [38, 90], ua: 160, fa: 40 },
      { via: true, hp: [42, 51], tr: 2, a: [50, 83], a2: [38, 90], ua: 160, fa: 40 },
      { via: true, hp: [52, 54], tr: 4, a: [70, 90], a2: [38, 90], ua: 160, fa: 40 },
      { hp: [54, 69], tr: 8, a: [70, 90], a2: [38, 90], ua: 160, fa: 40 },
      { via: true, hp: [54, 64], tr: 8, a: [70, 90], a2: [38, 90], ua: 160, fa: 40 },
    ],
  },

  // Ganzkörper mit Kurzhanteln
  {
    id: 'thruster', name: 'Thruster', equip: ['kh'], muscles: 'Oberschenkel · Gesäß · Schultern', mode: 'reps',
    how: 'Hanteln auf Schulterhöhe, Füße schulterbreit. In die Kniebeuge gehen, kraftvoll aufstehen und den Schwung direkt nutzen, um die Hanteln über den Kopf zu drücken. Hanteln zurück auf die Schultern und in die nächste Kniebeuge.',
    cues: ['Eine flüssige Bewegung ohne Pause.', 'Rumpf fest, kein Hohlkreuz oben.'],
    view: OVERHEAD, props: [{ t: 'db' }],
    poses: [
      { hp: [37, 68], tr: 35, a: [50, 90], ua: 190, fa: 25 },
      { ...STAND, ua: 2, fa: 0 },
    ],
  },
  {
    id: 'snatch-einarmig', name: 'Snatch einarmig', equip: ['kh'], muscles: 'Gesäß · hintere Oberschenkel · Schultern', mode: 'reps', side: true,
    how: 'Füße schulterbreit, in die Hocke gehen und die Hantel zwischen den Füßen greifen. Aus Hüfte und Beinen explosiv strecken, die Hantel nah am Körper hochziehen und in einem Zug über den Kopf führen, bis der Arm gestreckt ist. Kontrolliert zurück zwischen die Füße. Erst alle Wiederholungen auf einer Seite.',
    cues: ['Hantel nah am Körper führen.', 'Rücken gerade beim Absenken.'],
    view: OVERHEAD, props: [{ t: 'db', both: false }],
    seq: [0, 1, 2, 1], key: 2,
    poses: [
      { hp: [38, 70], tr: 60, a: [52, 90], w: [54, 81], ua2: 170, fa2: 170 },
      { via: true, hp: [48, 53], tr: 10, a: [52, 90], ua: 168, fa: 20, ua2: 180, fa2: 180 },
      { hp: [52, 50], tr: 0, a: [52, 90], ua: 2, fa: 0, ua2: 182, fa2: 182 },
    ],
  },
  {
    id: 'snatch-beidarmig', name: 'Snatch beidarmig (Double Snatch)', equip: ['kh'], muscles: 'Gesäß · hintere Oberschenkel · Schultern', mode: 'reps',
    how: 'Füße schulterbreit, in die Hocke gehen, in jeder Hand eine Hantel zwischen den Füßen. Explosiv aus Hüfte und Beinen strecken und beide Hanteln in einem Zug über den Kopf bringen. Kontrolliert zurück zwischen die Füße.',
    cues: ['Rumpf fest, kein Hohlkreuz.', 'Rücken gerade beim Absenken.'],
    view: OVERHEAD, props: [{ t: 'db' }],
    seq: [0, 1, 2, 1], key: 2,
    poses: [
      { hp: [38, 70], tr: 60, a: [52, 90], w: [54, 81] },
      { via: true, hp: [48, 53], tr: 10, a: [52, 90], ua: 168, fa: 20 },
      { hp: [52, 50], tr: 0, a: [52, 90], ua: 2, fa: 0 },
    ],
  },
  {
    id: 'high-pull', name: 'Sumo High Pull', equip: ['kh'], muscles: 'Schultern · Oberer Rücken · Gesäß', mode: 'reps',
    how: 'Breiter Stand, Zehen nach außen, eine Hantel oder Kettlebell mit beiden Händen vor dem Körper. In die Hocke gehen, kraftvoll aufstehen und das Gewicht nah am Körper bis unters Kinn ziehen. Kontrolliert zurück in die Hocke.',
    cues: ['Ellbogen ziehen hoch und nach außen.', 'Schultern nicht zu den Ohren hochziehen.'],
    props: [{ t: 'db', both: false }],
    poses: [
      { hp: [44, 63], tr: 18, a: [54, 90], ua: 178, fa: 178 },
      { ...STAND, ua: 75, fa: 255 },
    ],
  },
  {
    id: 'kreuzheben-push-press', name: 'Kreuzheben mit Push Press', equip: ['kh'], muscles: 'Gesäß · hintere Oberschenkel · Schultern', mode: 'reps',
    how: 'Hanteln vor den Oberschenkeln. Hüfte nach hinten schieben und die Hanteln bis unter die Knie führen, aufrichten und die Hanteln auf die Schultern bringen. Leicht in die Knie federn und mit Schwung aus den Beinen über den Kopf drücken. Kontrolliert zurück auf die Schultern und vor die Oberschenkel.',
    cues: ['Rücken gerade beim Kreuzheben.', 'Oben Rumpf fest, kein Hohlkreuz.'],
    view: OVERHEAD, props: [{ t: 'db' }],
    seq: [0, 1, 0, 2, 3, 4, 2], key: 4, dur: [1.4, 1.4, 1, 0.6, 0.6, 1, 1],
    poses: [
      { ...STAND, a: [50, 90] },
      { hp: [41, 52], tr: 80, a: [50, 90], ua: 208, fa: 208 },
      { ...STAND, a: [50, 90], ua: 160, fa: 5 },
      { via: true, hp: [46, 54], tr: 6, a: [50, 90], ua: 166, fa: 11 },
      { ...STAND, a: [50, 90], ua: 2, fa: 0 },
    ],
  },
  {
    id: 'rdl-rudern', name: 'Rumänisches Kreuzheben mit Rudern', equip: ['kh'], muscles: 'Hintere Oberschenkel · Gesäß · Rücken', mode: 'reps',
    how: 'Hanteln vor den Oberschenkeln, Knie leicht gebeugt. Hüfte nach hinten schieben und die Hanteln an den Beinen bis unter die Knie führen. In der Vorbeuge einmal zur Hüfte rudern, Hanteln absenken und aufrichten.',
    cues: ['Rücken bleibt gerade.', 'Schulterblätter beim Rudern zusammen.'],
    props: [{ t: 'db' }],
    seq: [0, 1, 2, 1], key: 2,
    poses: [
      STAND,
      { hp: [41, 52], tr: 78, a: [50, 90], ua: 206, fa: 206 },
      { hp: [41, 52], tr: 78, a: [50, 90], ua: 240, fa: 180 },
    ],
  },
  {
    id: 'burpee', name: 'Burpee', equip: [], muscles: 'Oberschenkel · Brust · Rumpf · Ausdauer', mode: 'reps',
    how: 'Aufrecht stehen. In die Hocke gehen und die Hände vor den Füßen aufsetzen. Mit den Füßen in den Liegestütz springen, dann wieder nach vorn zu den Händen. Aufrichten und mit den Armen über dem Kopf nach oben springen. Weich landen und von vorn.',
    cues: ['Im Stütz Körper gerade, Hüfte nicht durchhängen lassen.', 'Leichter: Füße einzeln zurücksetzen und ohne Sprung aufrichten.', 'Schwerer: unten ein Liegestütz.'],
    view: '-4 -16 108 108', seq: [0, 1, 2, 3, 2, 1, 4], key: 4, dur: [1.3, 0.8, 0.8, 0.8, 0.8, 1.2, 1.3],
    poses: [
      { hp: [66, 50], tr: 0, a: [66, 90], ua: 180, fa: 180 },
      { via: true, hp: [52, 70], tr: 70, a: [66, 90], w: [76, 90] },
      { via: true, hp: [49, 64], tr: 80, a: [40, 84], w: [76, 90] },
      { ...PUSH_UP },
      { hp: [66, 41], tr: 0, a: [66, 80], ua: 10, fa: 5 },
    ],
  },
  {
    id: 'burpee-kh', name: 'Burpee mit Kurzhanteln', equip: ['kh'], muscles: 'Oberschenkel · Brust · Rumpf · Ausdauer', mode: 'reps',
    how: 'Hanteln neben den Füßen. In die Hocke, Hände auf die Hanteln und mit den Füßen in den Liegestütz springen. Füße wieder heranspringen, mit den Hanteln aufstehen und sie über den Kopf drücken. Hanteln absetzen und von vorn.',
    cues: ['Im Stütz Körper gerade.', 'Schwerer: unten ein Liegestütz.'],
    view: OVERHEAD, props: [{ t: 'db', both: false }],
    seq: [0, 1, 2, 1, 0, 3, 4, 5, 4, 3], key: 5,
    poses: [
      { hp: [52, 70], tr: 70, a: [66, 90], w: [76, 88] },
      { via: true, hp: [49, 64], tr: 80, a: [40, 84], w: [76, 88] },
      { ...PUSH_UP, w: [76, 88] },
      { via: true, hp: [66, 50], tr: 0, a: [66, 90], ua: 180, fa: 180 },
      { via: true, hp: [66, 50], tr: 0, a: [66, 90], ua: 160, fa: 5 },
      { hp: [66, 50], tr: 0, a: [66, 90], ua: 2, fa: 0 },
    ],
  },
  {
    id: 'goblet-reverse-lunge', name: 'Goblet Squat + Ausfallschritt rückwärts', equip: ['kh'], muscles: 'Oberschenkel · Gesäß', mode: 'reps',
    how: 'Hantel senkrecht vor der Brust. Eine Goblet-Kniebeuge machen, aufstehen, dann je einen Ausfallschritt rückwärts links und rechts. Diese Folge ist eine Wiederholung.',
    cues: ['Oberkörper aufrecht.', 'Hantel bleibt eng an der Brust.'],
    props: [{ t: 'db', both: false }],
    seq: [0, 1, 0, 2, 3, 2, 0, 4, 5, 4], key: 3,
    poses: [
      { hp: [50, 50], tr: 0, a: [50, 90], a2: [50, 90], w: [61, 30] },
      { hp: [37, 68], tr: 35, a: [50, 90], a2: [50, 90], w: [63, 44] },
      { via: true, hp: [46, 53], tr: 1, a: [50, 90], a2: [36, 84], w: [57, 31] },
      { hp: [38, 70], tr: 2, a: [50, 90], a2: [20, 90], w: [50, 46] },
      { via: true, hp: [46, 53], tr: 1, a: [36, 84], a2: [50, 90], w: [57, 31] },
      { hp: [38, 70], tr: 2, a: [20, 90], a2: [50, 90], w: [50, 46] },
    ],
  },
  {
    id: 'sumo-jump-squat', name: 'Sumo-Sprungkniebeuge mit Kurzhantel', equip: ['kh'], muscles: 'Oberschenkel · Gesäß · Adduktoren', mode: 'reps',
    how: 'Breiter Stand, Zehen nach außen, eine Hantel senkrecht mit beiden Händen zwischen den Beinen. Tief in die Sumo-Hocke gehen, explosiv abspringen und weich wieder in der Hocke landen.',
    cues: ['Leichtes Gewicht wählen.', 'Knie zeigen nach außen.'],
    cam: 'front', props: [{ t: 'db', mid: true }], view: '-10 -20 120 120', seq: [0, 1, 2, 1], key: 2, dur: [1.2, 0.8, 0.8, 1.2],
    poses: [
      { h: [50, 30], sL: [42, 41], sR: [58, 41], pL: [46, 68], pR: [54, 68], kL: [30, 70], kR: [70, 70], aL: [30, 90], aR: [70, 90], eL: [44, 54], wL: [49, 67], eR: [56, 54], wR: [51, 67] },
      { via: true, h: [50, 12], sL: [42, 23], sR: [58, 23], pL: [46, 50], pR: [54, 50], kL: [37, 69], kR: [63, 69], aL: [31, 89], aR: [69, 89], eL: [44, 36], wL: [49, 49], eR: [56, 36], wR: [51, 49] },
      { h: [50, -7], sL: [42, 4], sR: [58, 4], pL: [46, 31], pR: [54, 31], kL: [40, 51], kR: [60, 51], aL: [36, 70], aR: [64, 70], eL: [44, 17], wL: [49, 30], eR: [56, 17], wR: [51, 30] },
    ],
  },
  {
    id: 'einbein-rotation', name: 'Rumpfrotation auf einem Bein', equip: ['kh'], muscles: 'Rumpf · Gesäß · Schultern', mode: 'reps', side: true,
    how: 'Auf einem Bein stehen, Hantel mit beiden Händen und gestreckten Armen vor der Brust. Oberkörper und Arme langsam zu einer Seite drehen und zurück zur Mitte, dann zur anderen Seite. Erst alle Wiederholungen auf einem Bein, dann wechseln.',
    cues: ['Becken bleibt ruhig nach vorn gerichtet.', 'Gleichgewicht vor Tempo.'],
    cam: 'top', props: [{ t: 'db', mid: true }], seq: [0, 1, 0, 2],
    poses: [
      T_ROT,
      rotTop(48),
      rotTop(-48),
    ],
  },

  // Oberkörper
  {
    id: 'seitheben', name: 'Seitheben', equip: ['kh'], muscles: 'Seitliche Schulter', mode: 'reps',
    how: 'Aufrecht stehen, Hanteln seitlich neben dem Körper. Mit leicht gebeugten Ellbogen seitlich bis auf Schulterhöhe heben, kurz halten und langsam senken.',
    cues: ['Leichtes Gewicht, kein Schwung.', 'Schultern nicht hochziehen.'],
    cam: 'front', props: [{ t: 'db' }],
    poses: [
      { ...F_STAND, ...F_DOWN },
      { ...F_STAND, eL: [28.5, 25], wL: [16, 27], eR: [71.5, 25], wR: [84, 27] },
    ],
  },
  {
    id: 'seit-frontheben', name: 'Seitheben zum Frontheben', equip: ['kh'], muscles: 'Schultern', mode: 'reps',
    how: 'Aufrecht stehen, Hanteln neben dem Körper. Seitlich bis auf Schulterhöhe heben, oben vor dem Körper zusammenführen und nach vorn absenken. Die nächste Wiederholung umgekehrt: nach vorn heben, oben zur Seite öffnen, seitlich absenken.',
    cues: ['Leichtes Gewicht.', 'Arme leicht gebeugt, kein Schwung.'],
    cam: 'front', props: [{ t: 'db' }], seq: [0, 1, 2], key: 1, rev: true,
    poses: [
      { ...F_STAND, ...F_DOWN },
      { lin: true, ...F_STAND, eL: [28.5, 25], wL: [16, 27], eR: [71.5, 25], wR: [84, 27] },
      { lin: true, ...F_STAND, eL: [44, 25], wL: [46, 25], eR: [56, 25], wR: [54, 25] },
    ],
  },
  {
    id: 'reverse-flys', name: 'Reverse Flys vorgebeugt', equip: ['kh'], muscles: 'Hintere Schulter · Oberer Rücken', mode: 'reps',
    how: 'Knie leicht gebeugt, Oberkörper mit geradem Rücken weit vorbeugen, Arme hängen leicht gebeugt unter den Schultern. Hanteln seitlich nach außen heben, bis die Arme auf Schulterhöhe sind, und langsam senken.',
    cues: ['Schulterblätter zusammen.', 'Leichtes Gewicht, kein Schwung.'],
    cam: 'front', props: [{ t: 'db' }],
    poses: [
      { ...F_BENT, ...F_HANG, pL: [45, 52], pR: [55, 52], kL: [44, 71], kR: [56, 71], aL: [44, 90], aR: [56, 90] },
      { ...F_BENT, eL: [28, 47], wL: [15, 48], eR: [72, 47], wR: [85, 48], pL: [45, 52], pR: [55, 52], kL: [44, 71], kR: [56, 71], aL: [44, 90], aR: [56, 90] },
    ],
  },
  {
    id: 'rudern-breit', name: 'Rudern im breiten Stand', equip: ['kh'], muscles: 'Oberer Rücken · Hintere Schulter · Bizeps', mode: 'reps',
    how: 'Breiter Stand, Knie gebeugt, Oberkörper weit vorgeneigt, Hanteln hängen unter den Schultern. Hanteln mit weit abgespreizten Ellbogen seitlich hochziehen und langsam ablassen.',
    cues: ['Schulterblätter zusammen.', 'Rücken gerade.'],
    cam: 'front', props: [{ t: 'db' }],
    poses: [
      { ...F_BENT, ...F_HANG, pL: [44, 55], pR: [56, 55], kL: [30, 71], kR: [70, 71], aL: [28, 90], aR: [72, 90] },
      { ...F_BENT, eL: [27, 47], wL: [28, 60], eR: [73, 47], wR: [72, 60], pL: [44, 55], pR: [56, 55], kL: [30, 71], kR: [70, 71], aL: [28, 90], aR: [72, 90] },
    ],
  },
  {
    id: 'rudern-einarmig', name: 'Einarmiges Rudern', equip: ['kh'], muscles: 'Oberer Rücken · Bizeps', mode: 'reps', side: true,
    how: 'Schrittstellung, freie Hand auf Bank oder Oberschenkel, Oberkörper vorgeneigt, Hantel hängt unter der Schulter. Hantel zur Hüfte ziehen und langsam wieder ablassen. Erst alle Wiederholungen auf einer Seite.',
    cues: ['Rücken gerade.', 'Ellbogen nah am Körper.'],
    props: [{ t: 'bench', x: 60, y: 66, w: 30 }, { t: 'db', both: false }],
    poses: [
      { hp: [40, 50], tr: 74, a: [46, 90], a2: [30, 90], w2: [72, 66], ua: 180, fa: 180 },
      { hp: [40, 50], tr: 74, a: [46, 90], a2: [30, 90], w2: [72, 66], ua: 245, fa: 180 },
    ],
  },
  {
    id: 'vierfuessler-rudern', name: 'Rudern im Vierfüßlerstand', equip: ['kh'], muscles: 'Oberer Rücken · Rumpf · Bizeps', mode: 'reps', side: true,
    how: 'Vierfüßlerstand, eine Hand stützt, die andere hält die Hantel unter der Schulter. Hantel zur Hüfte rudern und langsam wieder absenken. Erst alle Wiederholungen auf einer Seite.',
    cues: ['Becken und Schultern verdrehen sich nicht.', 'Rumpf fest.'],
    props: [{ t: 'db', both: false }],
    poses: [
      { hp: [40, 70], tr: 82, th: 180, sh: 270, w2: [68, 90], w: [67, 87] },
      { hp: [40, 70], tr: 82, th: 180, sh: 270, w2: [68, 90], ua: 250, fa: 175 },
    ],
  },
  {
    id: 'renegade-row', name: 'Rudern im Stütz (Renegade Row)', equip: ['kh'], muscles: 'Rücken · Rumpf · Bizeps', mode: 'reps', side: true,
    how: 'Hoher Liegestütz, Hände auf den Hanteln, Füße etwas breiter als hüftbreit. Eine Hantel zur Hüfte ziehen, wieder abstellen und mit der anderen Seite rudern.',
    cues: ['Hüfte nicht aufdrehen.', 'Leichter: Knie am Boden.'],
    props: [{ t: 'db' }],
    poses: [
      { ...PUSH_UP, w2: [76, 90] },
      { ...PUSH_UP, w2: [76, 90], w: undefined, ua: 245, fa: 175 },
    ],
  },
  {
    id: 'floor-press', name: 'Floor Press', equip: ['kh'], muscles: 'Brust · Trizeps', mode: 'reps',
    how: 'Rückenlage am Boden, Knie aufgestellt, Hanteln über der Brust. Hanteln absenken, bis die Oberarme den Boden berühren, und wieder nach oben drücken.',
    cues: ['Ellbogen etwa 45° vom Körper.', 'Schont die Schultern, weil der Boden die Bewegung begrenzt.'],
    props: [{ t: 'db', both: false }],
    poses: [
      { hp: [56, 84], tr: 270, hd: 270, a: [74, 90], ua: 90, fa: 0 },
      { hp: [56, 84], tr: 270, hd: 270, a: [74, 90], ua: 2, fa: 0 },
    ],
  },
  {
    id: 'flys', name: 'Fliegende (Flys)', equip: ['kh'], muscles: 'Brust', mode: 'reps',
    how: 'Rückenlage am Boden oder auf der Bank, Hanteln über der Brust, Ellbogen leicht gebeugt. Arme in einem weiten Bogen zur Seite öffnen und auf demselben Weg wieder über der Brust zusammenführen.',
    cues: ['Ellbogen-Winkel bleibt gleich.', 'Nur so weit öffnen, wie es sich angenehm anfühlt.'],
    cam: 'top', props: [{ t: 'db' }],
    poses: [
      { ...T_LIE, eL: [41, 34], wL: [47, 28], eR: [59, 34], wR: [53, 28], kL: [45, 66], kR: [55, 66], aL: [45, 78], aR: [55, 78] },
      { ...T_LIE, eL: [29, 31], wL: [17, 28], eR: [71, 31], wR: [83, 28], kL: [45, 66], kR: [55, 66], aL: [45, 78], aR: [55, 78] },
    ],
  },
  {
    id: 'skull-crusher', name: 'Trizepsdrücken liegend (Skull Crusher)', equip: ['kh'], muscles: 'Trizeps', mode: 'reps',
    how: 'Rückenlage auf Boden, Bank oder Schrägbank, Hanteln mit gestreckten Armen über den Schultern. Nur die Unterarme beugen, bis die Hanteln neben dem Kopf sind, und wieder strecken.',
    cues: ['Oberarme bleiben ruhig.', 'Langsam absenken.'],
    props: [{ t: 'db', both: false }],
    poses: [
      { hp: [56, 84], tr: 270, hd: 270, a: [74, 90], ua: 2, fa: 0 },
      { hp: [56, 84], tr: 270, hd: 270, a: [74, 90], ua: 350, fa: 250 },
    ],
  },
  {
    id: 'trizeps-ueberkopf', name: 'Trizepsdrücken über Kopf', equip: ['kh'], muscles: 'Trizeps', mode: 'reps',
    how: 'Aufrecht stehen, eine Hantel mit beiden Händen über den Kopf strecken. Unterarme hinter den Kopf senken und wieder strecken.',
    cues: ['Ellbogen zeigen nach oben und bleiben eng.', 'Rumpf fest, kein Hohlkreuz.'],
    view: OVERHEAD, props: [{ t: 'db', both: false }],
    poses: [
      { ...STAND, ua: 2, fa: 0 },
      { ...STAND, ua: 352, fa: 190 },
    ],
  },
  {
    id: 'trizeps-plank', name: 'Trizeps-Stütz (Push Plank)', equip: [], muscles: 'Trizeps · Rumpf', mode: 'reps',
    how: 'Unterarmstütz, Handflächen flach am Boden. Nur durch Strecken der Ellbogen in den hohen Stütz drücken, die Hände bleiben, wo sie sind. Langsam zurück auf die Unterarme.',
    cues: ['Körper bleibt eine Linie.', 'Leichter: Knie am Boden.'],
    poses: [
      { hp: [46.8, 80.6], tr: 76.4, a: [8, 90], ua: 180, fa: 90 },
      { hp: [52, 72], tr: 68, a: [14, 90], w: [87, 90] },
    ],
  },
  {
    id: 'push-plank', name: 'Push Plank (Up-Down)', equip: [], muscles: 'Rumpf · Schultern · Trizeps', mode: 'reps',
    how: 'Unterarmstütz. Erst eine, dann die andere Hand aufsetzen und in den hohen Stütz drücken. Arm für Arm zurück auf die Unterarme. Die Startseite bei jeder Wiederholung wechseln.',
    cues: ['Hüfte ruhig halten, nicht schaukeln.', 'Füße etwas breiter für mehr Stabilität.'],
    seq: [0, 1, 2, 1], key: 2, alt: true,
    poses: [
      { hp: [46.8, 80.6], tr: 76.4, a: [8, 90], ua: 180, fa: 90, ua2: 180, fa2: 90 },
      { hp: [46.4, 77.3], tr: 72, a: [8, 90], w: [72, 90], w2: [86, 89] },
      { ...PUSH_UP, a: [8, 90], hp: [46, 74], w: [72, 90], w2: [72, 90] },
    ],
  },
  {
    id: 'schulter-tippen', name: 'Schultertippen im Stütz', equip: [], muscles: 'Rumpf · Schultern', mode: 'reps',
    how: 'Hoher Liegestütz, Füße etwas breiter als hüftbreit. Abwechselnd mit einer Hand die gegenüberliegende Schulter antippen und zurück aufsetzen.',
    cues: ['Hüfte bleibt ruhig.', 'Je langsamer, desto stabiler.'],
    poses: [
      { ...PUSH_UP, w2: [76, 90] },
      { ...PUSH_UP, w2: [76, 90], w: [74, 68] },
    ],
  },
  {
    id: 'plank-pull-through', name: 'Plank Pull-Through', equip: ['kh'], muscles: 'Rumpf · Schultern · Rücken', mode: 'reps', side: true,
    how: 'Hoher Stütz, Hantel neben einer Hand. Mit der anderen Hand unter dem Körper durchgreifen und die Hantel auf die andere Seite ziehen. Hand zurücksetzen und die Hantel mit der anderen Hand zurückholen.',
    cues: ['Hüfte bleibt ruhig und tief.', 'Leichter: Füße breiter.'],
    props: [{ t: 'db', both: false }],
    poses: [
      { ...PUSH_UP, w2: [76, 90], w: [58, 88] },
      { ...PUSH_UP, w2: [76, 90], w: [88, 88] },
    ],
  },
  {
    id: 'hollow-brustpresse', name: 'Brustpresse im Hollow Hold', equip: ['kh'], muscles: 'Rumpf · Brust · Trizeps', mode: 'reps',
    how: 'Rückenlage, Hanteln über der Brust. In die Hollow-Position gehen: unteren Rücken in den Boden drücken, Schultern und Beine leicht anheben. In dieser Haltung die Hanteln senken, bis die Oberarme den Boden berühren, und wieder nach oben drücken.',
    cues: ['Der Rücken hebt nicht ab.', 'Leichter: Knie angewinkelt.'],
    props: [{ t: 'db', both: false }],
    poses: [
      { hp: [54, 82], tr: 285, hd: 285, th: 75, sh: 75, ua: 110, fa: 15 },
      { hp: [54, 82], tr: 285, hd: 285, th: 75, sh: 75, ua: 10, fa: 10 },
    ],
  },
  {
    id: 'schulterdruecken-kniend', name: 'Schulterdrücken kniend', equip: ['kh'], muscles: 'Schultern · Trizeps · Rumpf', mode: 'reps', side: true,
    how: 'Halbkniestand: ein Knie am Boden, der andere Fuß vorn aufgestellt. Hantel auf der Seite des hinteren Beins auf Schulterhöhe. Senkrecht nach oben drücken und wieder auf Schulterhöhe senken. Erst alle Wiederholungen auf einer Seite.',
    cues: ['Gesäß angespannt, Rumpf aufrecht.', 'Nicht zur Seite lehnen.'],
    view: OVERHEAD, props: [{ t: 'db', both: false }],
    poses: [
      { hp: [46, 69], tr: 0, th: 182, sh: 268, a2: [62, 90], ua: 160, fa: 5, ua2: 180, fa2: 170 },
      { hp: [46, 69], tr: 0, th: 182, sh: 268, a2: [62, 90], ua: 2, fa: 0, ua2: 180, fa2: 170 },
    ],
  },
  {
    id: 'v-sit-schulterdruecken', name: 'Schulterdrücken im V-Sitz', equip: ['kh'], muscles: 'Schultern · Rumpf', mode: 'reps',
    how: 'Sitzen, Oberkörper leicht zurückgelehnt, Füße vom Boden angehoben, Hanteln auf Schulterhöhe. In dieser Balance die Hanteln nach oben drücken und wieder auf Schulterhöhe senken.',
    cues: ['Rücken lang, Bauch fest.', 'Leichter: Fersen am Boden.'],
    props: [{ t: 'db' }],
    poses: [
      { hp: [44, 86], tr: 340, th: 55, sh: 105, ua: 150, fa: 345 },
      { hp: [44, 86], tr: 340, th: 55, sh: 105, ua: 345, fa: 345 },
    ],
  },
  {
    id: 'around-the-world', name: 'Around the World über Kopf', equip: ['kh'], muscles: 'Schultern · Rumpf', mode: 'reps',
    how: 'Aufrecht stehen, eine Hantel mit beiden Händen vor dem Gesicht. In einem Kreis um den Kopf führen: über die eine Schulter, hinter dem Kopf entlang, über die andere Schulter zurück nach vorn. Ein Kreis ist eine Wiederholung, Richtung abwechseln.',
    cues: ['Kopf bleibt ruhig.', 'Rumpf fest, Hüfte bewegt sich nicht mit.'],
    view: OVERHEAD, props: [{ t: 'db', both: false }],
    poses: [
      { ...STAND, ua: 50, fa: 330 },
      { ...STAND, ua: 345, fa: 200 },
    ],
  },
  {
    id: 'curl-arnold', name: 'Curl zum Arnold Press', equip: ['kh'], muscles: 'Bizeps · Schultern', mode: 'reps',
    how: 'Aufrecht stehen, Hanteln im Untergriff neben dem Körper. Bizepscurl bis zur Schulter, dann die Hanteln eindrehen und in einer drehenden Bewegung über den Kopf drücken. Auf demselben Weg zurück: herabdrehen auf Schulterhöhe, dann ablassen.',
    cues: ['Kein Schwung aus dem Rücken.', 'Oben kein Hohlkreuz.'],
    view: OVERHEAD, props: [{ t: 'db' }],
    seq: [0, 1, 2, 1], key: 2,
    poses: [
      { ...STAND, ua: 172 },
      { ...STAND, ua: 165, fa: 20 },
      { ...STAND, ua: 2, fa: 0 },
    ],
  },
  {
    id: 'zottman-curl', name: 'Zottman Curl', equip: ['kh'], muscles: 'Bizeps · Unterarm', mode: 'reps',
    how: 'Aufrecht stehen, Hanteln im Untergriff neben dem Körper. Zur Schulter beugen, oben die Hände umdrehen und im Obergriff langsam absenken. Unten wieder in den Untergriff drehen.',
    cues: ['Ellbogen bleiben am Körper.', 'Absenken bewusst langsam.'],
    props: [{ t: 'db' }],
    poses: [{ ...STAND, ua: 172 }, { ...STAND, ua: 165, fa: 20 }],
  },
  {
    id: 'bizepscurl-seitlich', name: 'Bizepscurl seitlich', equip: ['kh'], muscles: 'Bizeps', mode: 'reps',
    how: 'Aufrecht stehen, Arme leicht vom Körper abgespreizt, Handflächen zeigen nach vorn. Hanteln seitlich zur Schulter beugen und langsam ablassen.',
    cues: ['Ellbogen bleiben auf derselben Höhe.', 'Kein Schwung.'],
    cam: 'front', props: [{ t: 'db' }],
    poses: [
      { ...F_STAND, eL: [38, 36], wL: [34, 48], eR: [62, 36], wR: [66, 48] },
      { ...F_STAND, eL: [38, 36], wL: [33, 24], eR: [62, 36], wR: [67, 24] },
    ],
  },
  {
    id: 'curl-trizeps', name: 'Bizepscurl zur Trizepsstreckung', equip: ['kh'], muscles: 'Bizeps · Trizeps', mode: 'reps',
    how: 'Aufrecht stehen, Hanteln im Untergriff. Bizepscurl zur Schulter, Hanteln über den Kopf strecken und hinter dem Kopf absenken. Wieder strecken, zur Schulter zurückführen und ablassen.',
    cues: ['Beim Trizepsteil Ellbogen eng.', 'Rumpf fest, kein Hohlkreuz.'],
    view: OVERHEAD, props: [{ t: 'db' }],
    seq: [0, 1, 2, 3, 2, 1], key: 3,
    poses: [
      { ...STAND, ua: 172 },
      { ...STAND, ua: 165, fa: 20 },
      { ...STAND, ua: 2, fa: 0 },
      { ...STAND, ua: 352, fa: 190 },
    ],
  },

  // Rumpf
  {
    id: 'dead-bug', name: 'Dead Bug', equip: [], muscles: 'Rumpf', mode: 'reps',
    how: 'Rückenlage, Arme senkrecht nach oben, Knie über der Hüfte im rechten Winkel. Gegengleich einen Arm hinter den Kopf und das andere Bein gestreckt knapp über den Boden senken. Zurück zur Mitte und Seite wechseln.',
    cues: ['Unterer Rücken bleibt am Boden.', 'Langsam ausatmen beim Senken.'],
    alt: true,
    poses: [
      { hp: [52, 84], tr: 270, hd: 270, th: 0, sh: 90, th2: 0, sh2: 90, ua: 0, fa: 0, ua2: 0, fa2: 0 },
      { hp: [52, 84], tr: 270, hd: 270, th: 0, sh: 90, th2: 82, sh2: 82, ua: 275, fa: 275, ua2: 0, fa2: 0 },
    ],
  },
  {
    id: 'crunch-gestreckt', name: 'Crunch mit gestreckten Beinen', equip: [], muscles: 'Gerade Bauchmuskulatur', mode: 'reps',
    how: 'Rückenlage, Beine senkrecht nach oben gestreckt. Oberkörper einrollen und mit den Händen Richtung Füße greifen. Langsam wieder abrollen.',
    cues: ['Beine bleiben ruhig.', 'Nacken locker.'],
    poses: [
      { hp: [56, 85], tr: 270, hd: 270, th: 5, sh: 5, ua: 300, fa: 300 },
      { hp: [56, 85], tr: 300, hd: 310, th: 5, sh: 5, ua: 25, fa: 25 },
    ],
  },
  {
    id: 'beinheben-seitlich', name: 'Beinheben seitlich (Scheibenwischer)', equip: [], muscles: 'Bauch · Seitliche Rumpfmuskulatur', mode: 'reps', side: true,
    how: 'Rückenlage, Arme seitlich am Boden, gestreckte Beine senkrecht anheben. Beine langsam zu einer Seite absenken, ohne den Boden zu berühren, zurück zur Mitte und zur anderen Seite.',
    cues: ['Schultern bleiben am Boden.', 'Leichter: Knie angewinkelt.'],
    cam: 'top', seq: [0, 1, 0, 2],
    poses: [
      T_LEGUP,
      { ...T_LEGUP, pL: [46, 53], pR: [55, 55], kL: [65, 58], kR: [73, 61], aL: [84, 60], aR: [92, 63] },
      { ...T_LEGUP, pL: [45, 55], pR: [54, 53], kL: [27, 61], kR: [35, 58], aL: [8, 63], aR: [16, 60] },
    ],
  },
  {
    id: 'v-up', name: 'V-Up', equip: [], muscles: 'Bauch · Hüftbeuger', mode: 'reps',
    how: 'Rückenlage gestreckt, Arme über dem Kopf. Gleichzeitig Oberkörper und gestreckte Beine anheben und mit den Händen Richtung Füße greifen. Langsam wieder ablegen.',
    cues: ['Mit Kontrolle, nicht mit Schwung.', 'Leichter: Knie anziehen.'],
    poses: [
      { hp: [50, 86], tr: 268, hd: 268, th: 92, sh: 92, ua: 268, fa: 268 },
      { hp: [50, 86], tr: 320, hd: 330, th: 40, sh: 40, ua: 35, fa: 35 },
    ],
  },

  // Geräte: Schlingentrainer, Battle Rope
  {
    id: 'trx-rudern', name: 'Rudern am Schlingentrainer', equip: ['trx'], muscles: 'Rücken · Bizeps · Rumpf', mode: 'reps',
    how: 'Griffe fassen, Arme gestreckt, Füße vor dem Ankerpunkt, Körper gerade nach hinten lehnen. Brust zu den Händen ziehen und langsam wieder zurücklehnen, bis die Arme gestreckt sind.',
    cues: ['Körper bleibt eine Linie.', 'Schulterblätter zusammen.', 'Je steiler du stehst, desto leichter.'],
    props: [{ t: 'band', from: [84, 4] }],
    poses: [
      { hp: [46, 52.5], tr: 340, a: [60, 90], w: [84, 4] },
      { hp: [53, 51], tr: 352, a: [60, 90], w: [60, 26] },
    ],
  },
  {
    id: 'trx-overhead-squat', name: 'Überkopf-Kniebeuge am Schlingentrainer', equip: ['trx'], muscles: 'Oberschenkel · Gesäß · Schultern', mode: 'reps',
    how: 'Mit Blick zum Ankerpunkt stehen, Griffe mit gestreckten Armen über dem Kopf, leicht nach hinten lehnen. Tief in die Kniebeuge sitzen und über die Fersen wieder aufstehen.',
    cues: ['Arme bleiben gestreckt, Brust offen.', 'Knie folgen den Zehen.'],
    props: [{ t: 'band', from: [84, 4] }],
    poses: [
      { ...STAND, w: [84, 4] },
      { hp: [36, 68], tr: 25, a: [50, 90], w: [84, 4] },
    ],
  },
  {
    id: 'trx-curtsy', name: 'Curtsy Squat am Schlingentrainer', equip: ['trx'], muscles: 'Oberschenkel · Gesäß · Adduktoren', mode: 'reps', side: true,
    how: 'Mit Blick zum Ankerpunkt stehen, Griffe vor dem Körper. Ein Bein diagonal hinter das andere setzen und tief absenken wie bei einem Knicks. Über das vordere Bein aufstehen. Erst alle Wiederholungen auf einer Seite.',
    cues: ['Vorderes Knie bleibt über dem Fuß.', 'Hüfte bleibt nach vorn gerichtet.'],
    props: [{ t: 'band', from: [92, 20] }],
    seq: [0, 1, 2, 1], key: 2,
    poses: [
      { hp: [56, 50], tr: 0, a: [56, 90], a2: [56, 90], w: [92, 20] },
      { via: true, hp: [51, 54], tr: 4, a: [56, 90], a2: [42, 84], w: [92, 20] },
      { hp: [42, 68], tr: 10, a: [56, 90], a2: [28, 90], w: [92, 20] },
    ],
  },
  {
    id: 'battle-rope', name: 'Battle Rope Wellen', equip: ['rope'], muscles: 'Schultern · Arme · Rumpf · Ausdauer', mode: 'time',
    how: 'Halbe Hocke, Füße schulterbreit, je ein Seilende in einer Hand. Arme abwechselnd oder gleichzeitig schnell auf und ab bewegen, sodass Wellen bis zum Anker laufen.',
    cues: ['Rumpf fest, Knie weich.', 'Gleichmäßige Wellen statt großer Ausholbewegung.'],
    props: [{ t: 'band', from: [99, 89] }],
    poses: [
      { hp: [42, 62], tr: 15, a: [54, 90], a2: [34, 90], ua: 130, fa: 110 },
      { hp: [42, 62], tr: 15, a: [54, 90], a2: [34, 90], ua: 85, fa: 75 },
    ],
  },

  // ── Aus zwei Core-Videos von MadFit (2026-11-25) ──────────
  {
    id: 'situp-in-out-twist', name: 'Sit-up, In & Out, Twist', equip: [], muscles: 'Bauch · Seitliche Rumpfmuskulatur · Hüftbeuger', mode: 'time',
    how: 'Rückenlage, Füße aufgestellt, Hände an den Schläfen. Ganz aufrollen bis zum Sitz, Hände neben der Hüfte aufsetzen und die Füße abheben. Zweimal die Knie zur Brust ziehen und die Beine wieder nach vorn strecken. Dann die Hände lösen und viermal zur Seite drehen, im Wechsel rechts und links. Füße aufstellen und langsam abrollen.',
    cues: ['Beim Drehen den Brustkorb mitnehmen, nicht nur die Arme.', 'Rücken lang, Schultern tief.', 'Leichter: Füße beim Drehen am Boden lassen.'],
    seq: [0, 1, 2, 3, 2, 3, 4, 5, 4, 5, 1], key: 3, dur: [1.6, 1, 1, 1, 1, 1, 0.8, 0.8, 0.8, 1, 1.6],
    poses: [
      { hp: [50, 85], tr: 270, hd: 270, a: [78, 90], w: [13, 80], wb: 1 },
      { hp: [50, 85], tr: 345, a: [78, 90], w: [42, 49], wb: 1 },
      { hp: [50, 85], tr: 332, th: 25, sh: 120, w: [33, 88], wb: -1 },
      { hp: [50, 85], tr: 320, th: 66, sh: 78, w: [31, 88], wb: -1 },
      { hp: [50, 85], tr: 325, th: 50, sh: 108, w: [44, 80], wb: -1, w2: [49, 78], wb2: -1 },
      { hp: [50, 85], tr: 325, th: 50, sh: 108, w: [57, 72], wb: -1, w2: [53, 77], wb2: -1 },
    ],
  },
  {
    id: 'beinsenken-kreuzen', name: 'Beinsenken mit Überkreuzen', equip: [], muscles: 'Bauch · Hüftbeuger', mode: 'time',
    how: 'Rückenlage, Arme neben dem Körper, Beine senkrecht nach oben gestreckt. Die Beine langsam senken und dabei mehrmals überkreuzen, bis sie knapp über dem Boden sind. Auf dem Rückweg nach oben weiter überkreuzen. Das vordere Bein wechselt jedes Mal.',
    cues: ['Unterer Rücken bleibt fest am Boden.', 'Nur so tief senken, wie der Rücken liegen bleibt.'],
    seq: [0, 1, 2, 3, 4, 3, 2, 1], key: 4,
    poses: [
      { hp: [50, 85], tr: 270, hd: 270, th: 4, sh: 4, th2: 4, sh2: 4, ua: 95, fa: 92 },
      { via: true, hp: [50, 85], tr: 270, hd: 270, th: 16, sh: 16, th2: 30, sh2: 30, ua: 95, fa: 92 },
      { via: true, hp: [50, 85], tr: 270, hd: 270, th: 50, sh: 50, th2: 36, sh2: 36, ua: 95, fa: 92 },
      { via: true, hp: [50, 85], tr: 270, hd: 270, th: 56, sh: 56, th2: 70, sh2: 70, ua: 95, fa: 92 },
      { hp: [50, 85], tr: 270, hd: 270, th: 81, sh: 81, th2: 81, sh2: 81, ua: 95, fa: 92 },
    ],
  },
  {
    id: 'crunch-seitlich', name: 'Crunch im Seitenwechsel', equip: [], muscles: 'Bauch · Seitliche Rumpfmuskulatur', mode: 'time',
    how: 'Rückenlage, Knie über der Hüfte gebeugt, Hände vor der Brust. Oberkörper einrollen und mit beiden Armen rechts an den Beinen vorbeigreifen. Zur Mitte zurücklösen und links vorbeigreifen, im Wechsel.',
    cues: ['Beine bleiben ruhig über der Hüfte.', 'Unterer Rücken bleibt am Boden, Nacken locker.', 'Schwerer: Schulterblätter in der Mitte nicht ablegen.'],
    cam: 'top', seq: [0, 1, 0, 2],
    poses: [T_CRUNCH, T_CRUNCH_R, flipLR(T_CRUNCH_R)],
  },
  {
    id: 'beinscheren-unterarm', name: 'Beinscheren gestützt', equip: [], muscles: 'Bauch · Hüftbeuger', mode: 'time',
    how: 'Im Sitz nach hinten auf die Unterarme stützen. Ein Bein senkrecht nach oben strecken, das andere knapp über dem Boden halten. Die gestreckten Beine im Wechsel tauschen, ohne sie abzulegen.',
    cues: ['Becken leicht einrollen, Bauch fest.', 'Brust offen, nicht in die Schultern sinken.'],
    poses: [
      { hp: [46, 85], tr: 300, hd: 330, th: 4, sh: 4, th2: 78, sh2: 78, ua: 182, fa: 92 },
      { hp: [46, 85], tr: 300, hd: 330, th: 78, sh: 78, th2: 4, sh2: 4, ua: 182, fa: 92 },
    ],
  },
  {
    id: 'reverse-crunch-gestreckt', name: 'Reverse Crunch mit Strecken', equip: [], muscles: 'Bauch · Hüftbeuger', mode: 'time',
    how: 'Rückenlage, Arme über dem Kopf, Beine gestreckt knapp über dem Boden. Knie zur Brust ziehen, dabei die Arme nach vorn neben den Körper führen und die Hüfte leicht vom Boden lösen. Langsam wieder lang werden, ohne die Füße abzulegen.',
    cues: ['Unterer Rücken bleibt beim Strecken am Boden.', 'Hüfte mit dem Bauch einrollen, nicht mit Schwung.', 'Leichter: Beine beim Strecken höher halten.'],
    view: '-6 -6 112 112',
    poses: [
      { hp: [58, 85], tr: 270, hd: 270, th: 83, sh: 83, ua: 276, fa: 276 },
      { hp: [57, 79], tr: 258, hd: 270, th: 325, sh: 62, ua: 92, fa: 88 },
    ],
  },
  {
    id: 'crunch-knie-ziehen', name: 'Crunch mit Knie zur Brust', equip: [], muscles: 'Bauch · Hüftbeuger', mode: 'time',
    how: 'Rückenlage, Oberkörper eingerollt, beide Knie angezogen. Ein Knie mit den Händen fassen, das andere Bein knapp über dem Boden strecken und den Oberkörper zweimal kurz zum Knie ziehen. Seite wechseln.',
    cues: ['Schulterblätter bleiben vom Boden gelöst.', 'Aus dem Bauch einrollen, die Hände helfen nur.'],
    seq: [0, 1, 2, 1], key: 1, alt: true,
    poses: [
      { hp: [52, 85], tr: 296, hd: 306, th: 2, sh: 100, th2: 2, sh2: 100, w: [51, 68], wb: -1, w2: [51, 68], wb2: -1 },
      { hp: [52, 85], tr: 303, hd: 315, th: 336, sh: 100, th2: 82, sh2: 82, w: [47, 67], wb: -1, w2: [47, 67], wb2: -1 },
      { via: true, hp: [52, 85], tr: 293, hd: 303, th: 346, sh: 100, th2: 82, sh2: 82, w: [49, 67], wb: -1, w2: [49, 67], wb2: -1 },
    ],
  },
  {
    id: 'bergsteiger-kreuz-seite', name: 'Bergsteiger Kreuz & Seite', equip: [], muscles: 'Rumpf · Seitliche Rumpfmuskulatur · Hüftbeuger', mode: 'time',
    how: 'Hoher Liegestütz, Hände unter den Schultern. Rechtes Knie unter dem Körper zum linken Ellbogen ziehen und zurücksetzen, dann außen zum rechten Ellbogen. Danach das linke Knie zum rechten und zum linken Ellbogen, im Wechsel.',
    cues: ['Schultern bleiben über den Händen.', 'Hüfte ruhig und tief, Bauch fest.'],
    cam: 'top', seq: [0, 1, 0, 2, 0, 3, 0, 4], key: 2,
    poses: [
      T_PLANK,
      { ...T_PLANK, kR: [42, 38], aR: [53, 51] },
      { ...T_PLANK, kR: [67, 43], aR: [66, 59] },
      { ...T_PLANK, kL: [58, 38], aL: [47, 51] },
      { ...T_PLANK, kL: [33, 43], aL: [34, 59] },
    ],
  },
  {
    id: 'sitz-pulse', name: 'Bauch-Pulse im Sitz', equip: [], muscles: 'Bauch', mode: 'time',
    how: 'Im Sitz Füße aufstellen, Arme nach vorn strecken. Oberkörper so weit zurücklehnen, bis der Bauch deutlich arbeitet. Dort in kleinen, schnellen Bewegungen vor und zurück pulsen.',
    cues: ['Brust offen, Schultern tief.', 'Kleine Bewegung, die Spannung bleibt durchgehend.'],
    poses: [
      { hp: [42, 85], tr: 320, hd: 330, a: [76, 90], ua: 108, fa: 105 },
      { hp: [42, 85], tr: 332, hd: 340, a: [76, 90], ua: 108, fa: 105 },
    ],
  },
  {
    id: 'scheren-crunch', name: 'Scheren-Crunch', equip: [], muscles: 'Bauch · Seitliche Rumpfmuskulatur · Hüftbeuger', mode: 'time',
    how: 'Rückenlage, Oberkörper eingerollt, Hände an den Schläfen. Ein Bein senkrecht nach oben strecken, das andere knapp über dem Boden halten. Den gegenüberliegenden Ellbogen zum oberen Bein drehen. Beine und Drehung im Wechsel tauschen.',
    cues: ['Unteres Bein so tief, wie der untere Rücken am Boden bleibt.', 'Nicht am Kopf ziehen.'],
    poses: [
      { hp: [52, 85], tr: 300, hd: 312, th: 2, sh: 2, th2: 81, sh2: 81, w: [20, 62], wb: 1, w2: [24, 62], wb2: 1 },
      { hp: [52, 85], tr: 300, hd: 312, th: 81, sh: 81, th2: 2, sh2: 2, w: [24, 62], wb: 1, w2: [20, 62], wb2: 1 },
    ],
  },
  {
    id: 'seitstuetz-hueftsenken', name: 'Seitstütz mit Hüftsenken', equip: [], muscles: 'Seitliche Rumpfmuskulatur · Schultern', mode: 'time', side: true,
    how: 'Seitlich auf eine Hand stützen, Hand unter der Schulter, freie Hand an den Hinterkopf. Hüfte langsam Richtung Boden senken und wieder anheben, bis der Körper eine Linie bildet. Nach der Zeit die Seite wechseln.',
    cues: ['Schulter aktiv vom Ohr wegschieben.', 'Leichter: auf den Unterarm stützen oder den oberen Fuß vorn aufsetzen.'],
    poses: [
      { hp: [46.7, 74.1], tr: 66.6, a: [10, 90], a2: [10, 90], fd: 265, fd2: 265, w: [72.4, 90], ua2: 345, fa2: 123 },
      { hp: [49.4, 85.5], tr: 39, a: [10, 90], a2: [10, 90], fd: 265, fd2: 265, w: [72.4, 90], ua2: 320, fa2: 98 },
    ],
  },
  {
    id: 'crunch-beinsenken', name: 'Crunch mit Beinsenken', equip: [], muscles: 'Bauch · Hüftbeuger', mode: 'time',
    how: 'Rückenlage, Beine senkrecht nach oben gestreckt, Hände an den Schläfen, Schulterblätter leicht gelöst. Zweimal einrollen, dann die gestreckten Beine langsam senken und wieder nach oben führen.',
    cues: ['Unterer Rücken bleibt am Boden, Bauchnabel nach innen.', 'Nur so tief senken, wie du die Spannung hältst.'],
    seq: [0, 1, 0, 1, 0, 2], key: 2, dur: [0.6, 0.6, 0.6, 0.6, 1.4, 1.4],
    poses: [
      { hp: [54, 85], tr: 288, hd: 298, th: 3, sh: 3, w: [19, 70], wb: 1 },
      { hp: [54, 85], tr: 305, hd: 318, th: 3, sh: 3, w: [24, 61], wb: 1 },
      { hp: [54, 85], tr: 288, hd: 298, th: 72, sh: 72, w: [19, 70], wb: 1 },
    ],
  },
  {
    id: 'bicycle-zehen', name: 'Bicycle mit Zehen-Touch', equip: [], muscles: 'Bauch · Seitliche Rumpfmuskulatur · Hüftbeuger', mode: 'time', side: true,
    how: 'Rückenlage, Hände an den Schläfen, ein Bein gestreckt knapp über dem Boden, das andere gebeugt. Knie anziehen und den gegenüberliegenden Ellbogen dazu drehen. Zurück, dann dasselbe Bein nach oben strecken und mit der gegenüberliegenden Hand zu den Zehen greifen. Beides im Wechsel, nach der Zeit die Seite wechseln.',
    cues: ['Unterer Rücken bleibt am Boden.', 'Gestrecktes Bein ruhig halten.'],
    seq: [0, 1, 0, 2], key: 2,
    poses: [
      { hp: [52, 85], tr: 280, hd: 285, th: 50, sh: 122, th2: 84, sh2: 84, w: [15, 76], wb: 1, w2: [15, 76], wb2: 1 },
      { hp: [52, 85], tr: 304, hd: 318, th: 345, sh: 98, th2: 84, sh2: 84, w: [21, 61], wb: 1, w2: [25, 62], wb2: 1 },
      { hp: [52, 85], tr: 306, hd: 318, th: 12, sh: 12, th2: 84, sh2: 84, w: [21, 61], wb: 1, ua2: 55, fa2: 52 },
    ],
  },
  {
    id: 'bicycle-sitzend', name: 'Bicycle im Sitz', equip: [], muscles: 'Bauch · Seitliche Rumpfmuskulatur · Hüftbeuger', mode: 'time',
    how: 'Im Sitz zurücklehnen, Hände an den Schläfen, Füße knapp über dem Boden. Ein Knie anheben und den gegenüberliegenden Ellbogen dazu drehen. Absenken und die Seite wechseln.',
    cues: ['Brust offen, Ellbogen nicht vor das Gesicht ziehen.', 'Zurückgelehnt bleiben, damit der Bauch durchgehend arbeitet.', 'Leichter: Füße kurz aufsetzen.'],
    alt: true,
    poses: [
      { hp: [44, 85], tr: 325, hd: 335, th: 55, sh: 108, th2: 55, sh2: 108, w: [24, 53], wb: 1, w2: [24, 53], wb2: 1 },
      { hp: [44, 85], tr: 334, hd: 345, th: 18, sh: 105, th2: 62, sh2: 104, w: [30, 51], wb: 1, w2: [34, 52], wb2: 1 },
    ],
  },

  // ── Aus dem Yoga-Ganzkörper-Flow von Mady Morrison (2026-12-01) ──
  {
    id: 'yoga-vinyasa', name: 'Vinyasa (Planke bis Hund)', equip: [], muscles: 'Brust · Trizeps · Schultern · Rumpf', mode: 'reps',
    how: 'Herabschauender Hund. Nach vorn in die Planke rollen, Schultern über den Händen. Körper als Brett langsam absenken, Ellbogen eng am Körper, Knie dürfen dabei am Boden sein. Die Arme strecken, Brust nach vorn und oben in den aufschauenden Hund oder die Kobra. Zehen umstellen und das Gesäß zurück in den herabschauenden Hund schieben.',
    cues: ['Bauch fest, die Hüfte hängt in der Planke nicht durch.', 'Im aufschauenden Hund die Schultern weg von den Ohren.', 'Leichter: über die Knie ablegen und die kleine Kobra nehmen.'],
    seq: [0, 1, 2, 3], key: 2, dur: [1, 1.2, 1, 1.4],
    poses: [
      { hp: [36, 53], tr: 128, hd: 150, a: [18, 90], w: [76, 90], w2: [76, 90] },
      { hp: [50.7, 74.1], tr: 67, a: [18, 90], w: [76, 90], w2: [76, 90] },
      { hp: [53, 85], tr: 82, hd: 85, a: [18, 90], w: [76, 90], w2: [76, 90] },
      { hp: [54, 84], tr: 40, hd: 20, a: [18, 90], w: [76, 90], w2: [76, 90] },
    ],
  },
  {
    id: 'stuhl-zehenspitzen', name: 'Stuhl mit Zehenspitzen', equip: [], muscles: 'Oberschenkel · Gesäß · Wade · Schultern', mode: 'time',
    how: 'Füße hüftbreit, Knie beugen und das Gesäß nach hinten setzen wie auf einen Stuhl, Arme neben den Ohren nach oben. Mit dem Ausatmen auf die Zehenspitzen kommen und die Arme lang nach hinten ziehen. Mit dem Einatmen die Fersen senken und die Arme wieder heben. Zum Schluss auf den Zehen bleiben, Arme oben, und halten.',
    cues: ['Knie bleiben hinter den Zehen.', 'Bauch leicht fest, kein Hohlkreuz.', 'Leichter: Fersen am Boden lassen.'],
    poses: [
      { hp: [42, 64], tr: 25, hd: 15, a: [52, 90], ua: 20, fa: 20 },
      { hp: [46, 61], tr: 15, hd: 5, a: [54, 87], fd: 125, ua: 238, fa: 245 },
    ],
  },
  {
    id: 'knie-zur-nase', name: 'Dreibeiniger Hund, Knie zur Nase', equip: [], muscles: 'Rumpf · Schultern · Hüftbeuger', mode: 'reps', side: true,
    how: 'Herabschauender Hund. Ein Bein lang nach hinten und oben heben. Mit dem Ausatmen nach vorn in die Planke kommen und das Knie Richtung Nase ziehen, mit dem Einatmen das Bein wieder nach hinten oben strecken. Im Wechsel das Knie auch zum gleichen und zum gegenüberliegenden Oberarm führen. Danach die Seite wechseln.',
    cues: ['Schultern über die Hände schieben, wenn das Knie kommt.', 'Rücken rund machen und den Bauch einziehen.'],
    view: '-10 -8 112 112',
    poses: [
      { hp: [37, 53], tr: 128, hd: 150, th: 292, sh: 288, a2: [18, 90], w: [76, 90], w2: [76, 90] },
      { hp: [50.7, 72], tr: 70, hd: 100, th: 95, sh: 245, a2: [18, 90], w: [76, 90], w2: [76, 90] },
    ],
  },
  {
    id: 'krieger-zwei-umgekehrt', name: 'Krieger II & umgekehrter Krieger', equip: [], muscles: 'Oberschenkel · Gesäß · Seitliche Rumpfmuskulatur · Schultern', mode: 'time', side: true,
    how: 'Weiter Schritt, vorderer Fuß zeigt nach vorn, hinterer Fuß quer. Vorderes Knie über dem Fußgelenk beugen, Arme auf Schulterhöhe ausbreiten, Blick über die vordere Hand: Krieger II. Mit dem Ausatmen den vorderen Arm nach oben und hinten führen und den Oberkörper zurücklehnen, die hintere Hand gleitet am hinteren Bein hinab. Mit dem Einatmen zurück in den Krieger II. Das vordere Knie bleibt die ganze Zeit gebeugt. Danach die Seite wechseln.',
    cues: ['Vorderes Knie zeigt in Richtung der Zehen.', 'Schultern locker, Brustkorb lang.'],
    cam: 'front',
    poses: [
      { h: [50, 21], sL: [42, 33], sR: [58, 33], pL: [46, 60], pR: [54, 60], kL: [36, 75], kR: [70, 67], aL: [26, 90], aR: [74, 90], eL: [29, 33], wL: [16, 33], eR: [71, 33], wR: [84, 33] },
      { h: [36.3, 22.4], sL: [33.3, 37.3], sR: [48.3, 31.9], pL: [46, 60], pR: [54, 60], kL: [36, 75], kR: [70, 67], aL: [26, 90], aR: [74, 90], eL: [28, 50], wL: [38, 62], eR: [46, 18], wR: [40, 6] },
    ],
  },
  {
    id: 'unterarmstuetz-knie', name: 'Unterarmstütz, Knie zur Nase', equip: [], muscles: 'Rumpf · Hüftbeuger · Schultern', mode: 'reps', side: true,
    how: 'Unterarmstütz, Ellbogen unter den Schultern, Körper parallel zum Boden. Einen Fuß etwas anheben, mit dem Ausatmen das Knie Richtung Nase ziehen und mit dem Einatmen das Bein wieder strecken. Im Wechsel das Knie auch zum gleichen und zum gegenüberliegenden Oberarm führen. Danach die Seite wechseln.',
    cues: ['Rücken beim Knieziehen rund machen.', 'Leichter: nur den Unterarmstütz halten.'],
    poses: [
      { hp: [46.8, 80.6], tr: 76.4, th: 262, sh: 262, a2: [8, 90], ua: 180, fa: 90 },
      { hp: [47.5, 77], tr: 72, hd: 100, th: 92, sh: 240, a2: [8, 90], ua: 180, fa: 90 },
    ],
  },

  // ── Dehnen ─────────────────────────────────────────────────
  // kind: 'stretch' = Dehnübung (gehalten, ohne Verlauf). pos = Ausgangslage für eine ruhige Reihenfolge
  // (stand → knie → bauch → sitz → ruecken). t = Zielmuskeln mit Gewicht, Schlüssel siehe STRETCH_TARGETS.
  {
    id: 'trizeps-dehnung', name: 'Trizeps-Dehnung über Kopf', kind: 'stretch', pos: 'stand', equip: [], muscles: 'Trizeps · Schultern', mode: 'time', side: true,
    t: { trizeps: 1, schulter: 0.4 },
    how: 'Aufrecht stehen, einen Arm nach oben strecken, Ellbogen beugen und die Hand zwischen die Schulterblätter sinken lassen. Mit der anderen Hand den Ellbogen sanft nach hinten ziehen und halten. Danach die Seite wechseln.',
    cues: ['Kopf bleibt aufrecht.', 'Kein Hohlkreuz, Bauch leicht anspannen.'],
    view: OVERHEAD,
    from: { hd: 0, ua: 180, fa: 180, w2: null, ua2: 180, fa2: 180 },
    poses: [{ ...STAND, hd: 345, ua: 28, fa: 200, w2: [56, 11] }],
  },
  {
    id: 'brust-dehnung-wand', name: 'Brustdehnung an der Wand', kind: 'stretch', pos: 'stand', equip: [], muscles: 'Brust · Schultern · Bizeps', mode: 'time', side: true,
    t: { brust: 1, schulter: 0.4, bizeps: 0.3 },
    how: 'Seitlich neben eine Wand oder einen Türrahmen stellen, Hand und Unterarm auf Schulterhöhe anlegen. Den Oberkörper langsam von der Wand wegdrehen, bis ein Zug in der Brust entsteht, und halten. Danach die Seite wechseln.',
    cues: ['Schulter bleibt tief.', 'Aus dem ganzen Oberkörper drehen, nicht ins Hohlkreuz gehen.'],
    cam: 'top', props: [{ t: 'wall', x: 24 }],
    poses: [
      T_WALL,
      T_WALL2,
    ],
  },
  {
    id: 'schulter-dehnung', name: 'Schulterdehnung vor der Brust', kind: 'stretch', pos: 'stand', equip: [], muscles: 'Schultern · Oberer Rücken', mode: 'time', side: true,
    t: { schulter: 1, oruecken: 0.5 },
    how: 'Aufrecht stehen und einen Arm gestreckt quer vor die Brust führen. Mit der anderen Hand oberhalb des Ellbogens sanft heranziehen und halten. Danach die Seite wechseln.',
    cues: ['Schultern locker und tief lassen.', 'Oberkörper nicht mitdrehen.'],
    cam: 'front',
    poses: [
      { ...F_STAND, ...F_DOWN },
      { ...F_STAND, eL: [33, 35], wL: [44, 27], eR: [44.5, 25], wR: [31.5, 26] },
    ],
  },
  {
    id: 'bizeps-dehnung', name: 'Bizeps- und Unterarmdehnung', kind: 'stretch', pos: 'stand', equip: [], muscles: 'Bizeps · Unterarm', mode: 'time', side: true,
    t: { bizeps: 1, unterarm: 1 },
    how: 'Aufrecht stehen, einen Arm gestreckt nach vorn heben, Handfläche zeigt nach vorn, Finger nach unten. Mit der anderen Hand die Finger sanft zum Körper ziehen und halten. Danach die Seite wechseln.',
    cues: ['Ellbogen bleibt gestreckt, nicht durchdrücken.', 'Schulter tief lassen.'],
    from: { ua: 180, fa: 180, w2: null, ua2: 180, fa2: 180 },
    poses: [{ ...STAND, ua: 98, fa: 98, w2: [71, 28] }],
  },
  {
    id: 'nacken-dehnung', name: 'Nackendehnung', kind: 'stretch', pos: 'stand', equip: [], muscles: 'Nacken · Oberer Rücken', mode: 'time',
    t: { schulter: 0.4, oruecken: 0.4 },
    how: 'Aufrecht stehen, Hände locker an den Hinterkopf legen. Kinn langsam Richtung Brust sinken lassen und halten. Zum Lösen den Kopf langsam wieder aufrichten.',
    cues: ['Die Hände geben nur ihr Gewicht dazu, nicht ziehen.', 'Ruhig weiteratmen.'],
    from: { hd: 0 },
    poses: [{ ...STAND, hd: 35, w: [49, 9], w2: [49, 9], wb: -1, wb2: -1 }],
  },
  {
    id: 'rundruecken-dehnung', name: 'Rundrücken im Stand', kind: 'stretch', pos: 'stand', equip: [], muscles: 'Oberer Rücken · Schultern', mode: 'time',
    t: { oruecken: 1, schulter: 0.5, ruecken: 0.4 },
    how: 'Aufrecht stehen, Hände vor dem Körper verschränken und die Arme nach vorn schieben. Den oberen Rücken rund machen, den Kopf zwischen die Arme sinken lassen und halten. Langsam wieder aufrichten.',
    cues: ['Zwischen die Schulterblätter atmen.', 'Knie locker lassen.'],
    from: { tr: 0, hd: 0 },
    poses: [{ hp: [46, 51], tr: 12, hd: 40, th: 178, sh: 180, ua: 90, fa: 90 }],
  },
  {
    id: 'lat-dehnung', name: 'Latissimus-Dehnung an der Wand', kind: 'stretch', pos: 'stand', equip: [], muscles: 'Rücken · Schultern · Trizeps', mode: 'time',
    t: { ruecken: 1, oruecken: 0.6, schulter: 0.5, trizeps: 0.3 },
    how: 'Hände schulterbreit auf Hüfthöhe an eine Wand oder Stuhllehne legen. Mit dem Gesäß nach hinten gehen und den Oberkörper vorbeugen, bis Oberkörper und Arme eine Linie bilden. Brust sanft Richtung Boden sinken lassen und halten. Zum Lösen einen Schritt nach vorn gehen und aufrichten.',
    cues: ['Nacken lang, Kopf zwischen den Armen.', 'Knie dürfen leicht gebeugt sein.'],
    props: [{ t: 'wall', x: 88 }],
    from: { hp: [46, 51], tr: 35, hd: 35 },
    poses: [{ hp: [36, 52], tr: 88, hd: 95, a: [40, 90], w: [87, 50] }],
  },
  {
    id: 'quadrizeps-dehnung', name: 'Oberschenkel vorn im Stand', kind: 'stretch', pos: 'stand', equip: [], muscles: 'Oberschenkel · Hüftbeuger', mode: 'time', side: true,
    t: { quad: 1, hueftbeuger: 0.6 },
    how: 'Auf einem Bein stehen, die Ferse des anderen Beins zum Gesäß führen, den Fuß festhalten und die Position halten. Danach die Seite wechseln.',
    cues: ['Knie zeigen nach unten und bleiben nebeneinander.', 'Becken aufrichten, kein Hohlkreuz.', 'Bei Bedarf an der Wand abstützen.'],
    from: { th2: 188, sh2: 235, w: null, ua: 180, fa: 180 },
    poses: [{ ...STAND, th2: 215, sh2: 15, w: [43, 48], ua2: 175, fa2: 175 }],
  },
  {
    id: 'waden-dehnung', name: 'Wadendehnung an der Wand', kind: 'stretch', pos: 'stand', equip: [], muscles: 'Wade · Hintere Oberschenkel', mode: 'time', side: true,
    t: { wade: 1, hamstring: 0.3 },
    how: 'Mit den Händen an der Wand abstützen und ein Bein weit nach hinten stellen. Hintere Ferse in den Boden drücken, das hintere Bein bleibt gestreckt. Das vordere Knie beugen, bis die hintere Wade zieht, und halten. Danach die Seite wechseln.',
    cues: ['Beide Füße zeigen gerade nach vorn.', 'Hintere Ferse bleibt am Boden.'],
    props: [{ t: 'wall', x: 82 }],
    from: { hp: [41, 52], tr: 18 },
    poses: [{ hp: [46, 54], tr: 32, a: [54, 90], a2: [28, 90], w: [81, 30], w2: [81, 34] }],
  },
  {
    id: 'vorbeuge-stehend', name: 'Vorbeuge im Stand', kind: 'stretch', pos: 'stand', equip: [], muscles: 'Hintere Oberschenkel · Unterer Rücken · Wade', mode: 'time',
    t: { hamstring: 1, uruecken: 0.6, wade: 0.3 },
    how: 'Füße hüftbreit, Knie leicht gebeugt. Aus der Hüfte nach vorn sinken, den Oberkörper locker hängen lassen, Hände Richtung Boden oder Schienbeine, und halten. Danach langsam Wirbel für Wirbel aufrollen.',
    cues: ['Kopf und Nacken locker hängen lassen.', 'Nicht wippen.'],
    from: { tr: 0, hd: 0, w: null, w2: null },
    poses: [{ hp: [44, 50], tr: 150, hd: 165, a: [46, 90], w: [56, 88], w2: [58, 88] }],
  },
  {
    id: 'hueftbeuger-dehnung', name: 'Hüftbeuger im Kniestand', kind: 'stretch', pos: 'knie', equip: [], muscles: 'Hüftbeuger · Oberschenkel', mode: 'time', side: true,
    t: { hueftbeuger: 1, quad: 0.6 },
    how: 'Aus dem Ausfallschritt das hintere Knie auf den Boden setzen, Hände auf den vorderen Oberschenkel. Die Hüfte langsam nach vorn schieben, bis es vorn an der Hüfte des hinteren Beins zieht, und halten. Danach die Seite wechseln.',
    cues: ['Gesäß anspannen, Oberkörper aufrecht.', 'Vorderes Knie bleibt über dem Fuß.', 'Angenehmer: Kissen unter das hintere Knie.'],
    from: { hp: [39, 70], tr: 2 },
    poses: [{ hp: [44, 71], tr: 355, a: [66, 90], th2: 200, sh2: 268, w: [61, 71], w2: [61, 72] }],
  },
  {
    id: 'herabschauender-hund', name: 'Herabschauender Hund', kind: 'stretch', pos: 'knie', equip: [], muscles: 'Wade · Hintere Oberschenkel · Schultern · Rücken', mode: 'time',
    t: { wade: 0.8, hamstring: 0.8, schulter: 0.5, ruecken: 0.3 },
    how: 'Aus dem Vierfüßlerstand das Gesäß nach oben und hinten schieben, bis der Körper ein umgedrehtes V bildet. Arme lang, Kopf zwischen den Armen, Fersen Richtung Boden, und halten. Zum Lösen die Knie wieder zum Boden senken.',
    cues: ['Rücken lang lassen, dafür dürfen die Knie gebeugt bleiben.', 'Schultern weg von den Ohren.'],
    from: { hp: [46, 68], tr: 98, hd: 105 },
    poses: [{ hp: [44, 52], tr: 132, hd: 150, a: [30, 90], w: [82, 90], w2: [80, 90] }],
  },
  {
    id: 'katze-kuh', name: 'Katze-Kuh', kind: 'stretch', dynamic: true, pos: 'knie', equip: [], muscles: 'Rücken · Rumpf', mode: 'time',
    t: { ruecken: 0.7, uruecken: 0.7, rumpf: 0.5 },
    how: 'Vierfüßlerstand, Hände unter den Schultern, Knie unter der Hüfte. Mit dem Ausatmen den Rücken rund machen, Kinn zur Brust. Mit dem Einatmen das Brustbein nach vorn schieben, Blick leicht nach vorn. Langsam im Atemrhythmus wechseln.',
    cues: ['Arme bleiben gestreckt.', 'Bewegung klein und fließend halten.'],
    poses: [
      { hp: [40, 69], tr: 80, hd: 125, th: 180, sh: 270, w: [68, 90], w2: [67, 90] },
      { hp: [40, 71], tr: 86, hd: 55, th: 180, sh: 270, w: [68, 90], w2: [67, 90] },
    ],
  },
  {
    id: 'kindhaltung', name: 'Kindhaltung', kind: 'stretch', pos: 'knie', equip: [], muscles: 'Rücken · Schultern · Gesäß', mode: 'time',
    t: { ruecken: 0.8, uruecken: 0.6, schulter: 0.3, gesaess: 0.3 },
    how: 'Aus dem Vierfüßlerstand das Gesäß auf die Fersen sinken lassen. Arme lang nach vorn ablegen, Stirn Richtung Boden, und halten. Zum Lösen die Hände heranholen und aufrichten.',
    cues: ['In den Rücken atmen und loslassen.', 'Knie dürfen auseinander.'],
    from: { hp: [40, 70], tr: 82, hd: 90, th: 180, sh: 270, w: [68, 90], w2: [67, 90] },
    poses: [{ hp: [34, 76], tr: 98, hd: 115, th: 112, sh: 262, w: [88, 89], w2: [86, 89] }],
  },
  {
    id: 'kobra', name: 'Kobra', kind: 'stretch', pos: 'bauch', equip: [], muscles: 'Bauch · Hüftbeuger', mode: 'time',
    t: { rumpf: 1, hueftbeuger: 0.5 },
    how: 'Bauchlage, Beine gestreckt, Hände unter die Schultern setzen. Den Oberkörper langsam aufrichten, das Becken bleibt am Boden, und halten. Langsam wieder ablegen.',
    cues: ['Nur so weit, wie es sich im unteren Rücken gut anfühlt.', 'Schultern weg von den Ohren.'],
    from: { tr: 86, hd: 88 },
    poses: [{ hp: [46, 87], tr: 52, hd: 30, th: 270, sh: 270, w: [70, 90], w2: [69, 90] }],
  },
  {
    id: 'sitzende-vorbeuge', name: 'Vorbeuge im Sitzen', kind: 'stretch', pos: 'sitz', equip: [], muscles: 'Hintere Oberschenkel · Rücken', mode: 'time',
    t: { hamstring: 1, uruecken: 0.6, ruecken: 0.3 },
    how: 'Mit gestreckten Beinen aufrecht sitzen. Aus der Hüfte nach vorn neigen, Hände Richtung Füße, und halten. Langsam wieder aufrichten.',
    cues: ['Rücken möglichst lang lassen.', 'Knie dürfen leicht gebeugt sein.'],
    from: { tr: 8, hd: 5, w: [50, 85], w2: [51, 85] },
    poses: [{ hp: [32, 86], tr: 55, hd: 70, th: 90, sh: 90, w: [64, 82], w2: [66, 82] }],
  },
  {
    id: 'schmetterling', name: 'Schmetterling', kind: 'stretch', pos: 'sitz', equip: [], muscles: 'Adduktoren · Gesäß', mode: 'time',
    t: { adduktoren: 1, gesaess: 0.3 },
    how: 'Aufrecht sitzen, Fußsohlen aneinander, Knie nach außen fallen lassen. Füße mit den Händen halten und die Fersen nah zum Körper ziehen. Knie sanft sinken lassen und halten.',
    cues: ['Knie nicht nach unten drücken.', 'Rücken lang lassen.'],
    cam: 'front',
    poses: [
      { h: [50, 33], sL: [42, 46], sR: [58, 46], pL: [45, 75], pR: [55, 75], kL: [31, 64], kR: [69, 64], aL: [48, 85], aR: [52, 85], eL: [38, 60], wL: [47, 83], eR: [62, 60], wR: [53, 83] },
      { h: [50, 35], sL: [42, 48], sR: [58, 48], pL: [45, 75], pR: [55, 75], kL: [26, 78], kR: [74, 78], aL: [48, 85], aR: [52, 85], eL: [37, 62], wL: [47, 83], eR: [63, 62], wR: [53, 83] },
    ],
  },
  {
    id: 'figur-vier', name: 'Gesäßdehnung liegend (Figur 4)', kind: 'stretch', pos: 'ruecken', equip: [], muscles: 'Gesäß · Unterer Rücken', mode: 'time', side: true,
    t: { gesaess: 1, uruecken: 0.3 },
    how: 'Rückenlage, einen Fuß auf das andere Knie legen. Das untere Bein anheben, den Oberschenkel mit beiden Händen zur Brust ziehen und halten. Danach die Seite wechseln.',
    cues: ['Kopf und Schultern bleiben entspannt am Boden.', 'Knie des oberen Beins sanft nach außen öffnen.'],
    from: { th2: 45, sh2: 150, a: [66, 69], ab: 1, w: null, w2: null, ua: 90, fa: 90, ua2: 90, fa2: 90 },
    poses: [{ hp: [52, 84], tr: 270, hd: 270, a: [46, 64], ab: 1, ff: -1, ff2: 1, th2: 340, sh2: 75, w: [47, 73], w2: [48, 74] }],
  },
  {
    id: 'hamstring-liegend', name: 'Oberschenkel hinten liegend', kind: 'stretch', pos: 'ruecken', equip: [], muscles: 'Hintere Oberschenkel · Wade', mode: 'time', side: true,
    t: { hamstring: 1, wade: 0.3 },
    how: 'Rückenlage, ein Bein gestreckt nach oben heben und ein Handtuch oder Band um die Fußsohle legen. Das Bein sanft zu dir ziehen und halten, das andere Bein bleibt lang am Boden. Danach die Seite wechseln.',
    cues: ['Becken bleibt am Boden.', 'Leichter: Knie leicht gebeugt.'],
    props: [{ t: 'band', from: 'a' }],
    from: { th: 55, sh: 55 },
    poses: [{ hp: [52, 84], tr: 270, hd: 270, th: 5, sh: 5, th2: 90, sh2: 90, w: [44, 62], w2: [45, 63] }],
  },
  {
    id: 'rotation-liegend', name: 'Rotation liegend', kind: 'stretch', pos: 'ruecken', equip: [], muscles: 'Seitliche Rumpfmuskulatur · Unterer Rücken · Gesäß', mode: 'time', side: true,
    t: { seitrumpf: 1, uruecken: 0.6, rumpf: 0.4, gesaess: 0.3 },
    how: 'Rückenlage, Arme seitlich ablegen, beide Knie anwinkeln. Die Knie langsam zu einer Seite sinken lassen, den Blick zur anderen Seite drehen und halten. Zur Mitte zurück und die Seite wechseln.',
    cues: ['Beide Schultern bleiben am Boden.', 'Knie nur so weit sinken lassen, wie es angenehm ist.'],
    cam: 'top',
    poses: [
      T_KNEES,
      { ...T_KNEES, pL: [47, 53], pR: [55, 56], kL: [66, 60], kR: [71, 66], aL: [64, 75], aR: [67, 83], nose: 270 },
    ],
  },
  {
    id: 'hueftbeuger-stehend', name: 'Hüftbeuger im Stand', kind: 'stretch', pos: 'stand', equip: [], muscles: 'Hüftbeuger · Oberschenkel', mode: 'time', side: true,
    t: { hueftbeuger: 1, quad: 0.5 },
    how: 'Aus dem Stand einen großen Schritt nach vorn machen, hinteres Bein lang, Ferse hoch, Hände an die Hüfte. Die Hüfte sanft nach vorn schieben, bis es vorn an der Hüfte des hinteren Beins zieht, und halten. Danach die Seite wechseln.',
    cues: ['Gesäß anspannen.', 'Oberkörper bleibt aufrecht, kein Hohlkreuz.'],
    from: { hp: [43, 54], tr: 0 },
    poses: [{ hp: [47, 56], tr: 355, a: [66, 90], a2: [25, 90], w: [49, 55], w2: [49, 55] }],
  },
  {
    id: 'brustoeffner', name: 'Brustöffner im Stand', kind: 'stretch', pos: 'stand', equip: [], muscles: 'Brust · Schultern', mode: 'time',
    t: { brust: 1, schulter: 0.5 },
    how: 'Aufrecht stehen, Hände hinter dem Rücken verschränken und die Arme lang machen. Schulterblätter zusammenziehen, die Hände sanft vom Gesäß weg nach hinten unten schieben und halten.',
    cues: ['Brustbein hebt sich, Blick geradeaus.', 'Kein Hohlkreuz.'],
    from: { tr: 0, hd: 0, ua: 180, fa: 180 },
    poses: [{ ...STAND, tr: 356, hd: 350, ua: 215, fa: 210 }],
  },
  {
    id: 'waden-stufe', name: 'Wadendehnung an der Stufe', kind: 'stretch', pos: 'stand', equip: [], muscles: 'Wade', mode: 'time', side: true,
    t: { wade: 1 },
    how: 'Mit dem Fußballen auf eine Stufe stellen, an Wand oder Geländer festhalten, das andere Bein locker anheben. Das Standbein gestreckt lassen, die Ferse langsam unter die Stufe sinken lassen und halten. Danach die Seite wechseln.',
    cues: ['Langsam absenken, nicht wippen.', 'Oberkörper aufrecht.'],
    view: '0 -8 100 100', props: [{ t: 'bench', x: 56, y: 81, w: 20 }, { t: 'wall', x: 76 }],
    from: { hp: [52, 41], a: [53, 81], fd: 90 },
    poses: [{ hp: [52.6, 44.6], tr: 0, a: [53.6, 84.6], fd: 51, th2: 172, sh2: 200, w: [75, 26], ua2: 180, fa2: 180 }],
  },
  {
    id: 'knie-zur-brust', name: 'Knie zur Brust', kind: 'stretch', pos: 'ruecken', equip: [], muscles: 'Unterer Rücken · Gesäß', mode: 'time',
    t: { uruecken: 1, ruecken: 0.5, gesaess: 0.4 },
    how: 'Rückenlage, beide Knie zur Brust ziehen, die Hände um die Schienbeine legen und halten. Danach die Füße wieder abstellen.',
    cues: ['Unteren Rücken lang in den Boden sinken lassen.', 'Kopf bleibt liegen.', 'Gern sanft hin und her wiegen.'],
    from: { th: 30, sh: 150, w: null, w2: null, ua: 90, fa: 90, ua2: 90, fa2: 90 },
    poses: [{ hp: [56, 84], tr: 270, hd: 270, th: 328, sh: 65, w: [45, 68], w2: [46, 69] }],
  },

  // ── Yoga-Dehnungen aus sechs Videos von Mady Morrison (2026-12-01) ──
  // t: {} = wird nie automatisch nach dem Krafttraining gewählt (Ankommen, Endentspannung).
  {
    id: 'ankommen-sitz', name: 'Ankommen im Sitz', kind: 'stretch', dynamic: true, pos: 'sitz', equip: [], muscles: 'Nacken · Schultern', mode: 'time',
    t: {},
    how: 'Im Schneidersitz aufrecht sitzen, gern erhöht auf einer gefalteten Decke, Hände auf den Knien. Augen schließen und ruhig durch die Nase atmen. Mit dem Einatmen die Schultern zu den Ohren ziehen, kurz halten und mit dem Ausatmen fallen lassen. Danach einfach weiteratmen und ankommen.',
    cues: ['Scheitel strebt nach oben, Steißbein nach unten.', 'Gesicht und Kiefer locker lassen.'],
    cam: 'front',
    poses: [F_SIT, { ...F_SIT, h: [50, 30], sL: [42, 42], sR: [58, 42], eL: [36, 57] , eR: [64, 57] }],
  },
  {
    id: 'sufi-kreise', name: 'Rumpfkreisen im Sitz', kind: 'stretch', dynamic: true, pos: 'sitz', equip: [], muscles: 'Rücken · Unterer Rücken · Seitliche Rumpfmuskulatur', mode: 'time',
    t: { ruecken: 0.6, uruecken: 0.7, seitrumpf: 0.3 },
    how: 'Im Schneidersitz, Hände auf den Knien. Den Oberkörper in großen Kreisen um die eigene Achse bewegen: vorn ins leichte Hohlkreuz, hinten in den runden Rücken. Kopf und Nacken dürfen mitgehen. Nach der Hälfte der Zeit die Richtung wechseln.',
    cues: ['Klein beginnen und die Kreise allmählich größer werden lassen.', 'Fließend und im eigenen Atemrhythmus bewegen.'],
    poses: [
      { ...SIT, tr: 22, hd: 15 },
      { ...SIT, tr: 342, hd: 25 },
    ],
  },
  {
    id: 'katze-kuh-sitz', name: 'Katze-Kuh im Sitz', kind: 'stretch', dynamic: true, pos: 'sitz', equip: [], muscles: 'Rücken · Oberer Rücken · Nacken', mode: 'time',
    t: { ruecken: 0.7, oruecken: 0.6 },
    how: 'Im Schneidersitz, Hände auf den Knien. Mit dem Einatmen das Brustbein nach vorn schieben und den Blick leicht heben. Mit dem Ausatmen den Rücken rund machen, Kinn zur Brust, die Arme ziehen dabei sanft an den Knien. Langsam im Atemrhythmus wechseln.',
    cues: ['Die Bewegung beginnt im Becken.', 'Schultern bleiben weg von den Ohren.'],
    poses: [
      { ...SIT, tr: 6, hd: 345 },
      { ...SIT, hp: [44, 86], tr: 345, hd: 50 },
    ],
  },
  {
    id: 'drehsitz', name: 'Drehung im Sitz', kind: 'stretch', pos: 'sitz', equip: [], muscles: 'Seitliche Rumpfmuskulatur · Rücken', mode: 'time', side: true,
    t: { seitrumpf: 1, ruecken: 0.5, oruecken: 0.3 },
    how: 'Im Schneidersitz aufrichten. Mit dem Ausatmen den Oberkörper zu einer Seite drehen, die gegenüberliegende Hand auf das Knie, die andere Hand hinter dem Gesäß aufstellen. Mit jedem Einatmen etwas größer werden, mit jedem Ausatmen ein wenig weiter drehen, und halten. Zur Mitte zurück und die Seite wechseln.',
    cues: ['Die Drehung kommt aus dem Brustkorb, der Kopf folgt zuletzt.', 'Beide Sitzbeinhöcker bleiben am Boden.'],
    cam: 'top',
    poses: [
      T_SIT,
      { ...T_SIT, sL: [42.3, 42.8], sR: [57.7, 61.2], eL: [55, 38], wL: [67, 37], eR: [62, 72], wR: [60, 82], nose: 50 },
    ],
  },
  {
    id: 'seitdehnung-sitz', name: 'Seitdehnung im Sitz', kind: 'stretch', pos: 'sitz', equip: [], muscles: 'Seitliche Rumpfmuskulatur · Rücken · Schultern', mode: 'time', side: true,
    t: { seitrumpf: 1, ruecken: 0.4, schulter: 0.3 },
    how: 'Im Schneidersitz oder in der Meerjungfrau sitzen, eine Hand seitlich neben dir aufsetzen. Den anderen Arm nach oben strecken und in einem Bogen über den Kopf zur Seite der aufgesetzten Hand sinken lassen, und halten. Langsam aufrichten und die Seite wechseln.',
    cues: ['Brust bleibt offen, nicht nach vorn einknicken.', 'Gegenüberliegende Gesäßhälfte bleibt am Boden.'],
    cam: 'front',
    poses: [
      { ...F_SIT, eL: [40, 32], wL: [40, 19] },
      { ...F_SIT, h: [64.4, 35.5], sL: [52.4, 45], sR: [67.4, 50.4], eL: [57, 32], wL: [67, 23], eR: [72, 63], wR: [76, 76] },
    ],
  },
  {
    id: 'adlerarme', name: 'Adlerarme', kind: 'stretch', pos: 'sitz', equip: [], muscles: 'Schultern · Oberer Rücken', mode: 'time', side: true,
    t: { schulter: 1, oruecken: 0.8 },
    how: 'Aufrecht sitzen, die Arme vor der Brust überkreuzen, ein Ellbogen liegt im anderen. Unterarme aufrichten und die Handflächen oder Handrücken aneinanderlegen. Ellbogen auf Schulterhöhe anheben, leicht nach vorn schieben und halten. Lösen und die Seite wechseln, der andere Arm liegt oben.',
    cues: ['Schultern sinken weg von den Ohren.', 'Zwischen die Schulterblätter atmen.', 'Leichter: die Hände auf die Schultern legen.'],
    cam: 'front',
    poses: [
      F_SIT,
      { ...F_SIT, eL: [48, 48], wL: [52, 36], eR: [52, 50], wR: [48, 37] },
    ],
  },
  {
    id: 'nacken-seitlich', name: 'Nacken seitlich', kind: 'stretch', pos: 'sitz', equip: [], muscles: 'Nacken · Schultern', mode: 'time', side: true,
    t: { schulter: 0.6, oruecken: 0.4 },
    how: 'Aufrecht sitzen oder stehen. Ein Ohr langsam zur Schulter sinken lassen. Die gegenüberliegende Hand hinter den Rücken legen, die andere Hand sanft auf den Kopf, und halten. Kopf langsam aufrichten und die Seite wechseln.',
    cues: ['Die Hand gibt nur ihr Gewicht dazu, nicht ziehen.', 'Die freie Schulter bleibt tief.'],
    cam: 'front',
    poses: [
      F_SIT,
      { ...F_SIT, h: [55.5, 34.2], eR: [68, 36], wR: [56, 28], eL: [40, 58], wL: [45, 67] },
    ],
  },
  {
    id: 'schulteroeffner-sitz', name: 'Schulteröffner im Sitz', kind: 'stretch', pos: 'sitz', equip: [], muscles: 'Brust · Schultern · Bizeps', mode: 'time',
    t: { brust: 1, schulter: 0.7, bizeps: 0.3 },
    how: 'Füße vor dir aufstellen, Hände hinter dem Gesäß aufsetzen, Finger zeigen zum Gesäß. Arme gestreckt lassen und das Gesäß langsam nach vorn Richtung Fersen schieben, bis Schultern und Brust sich öffnen, und halten. Zum Lösen das Gesäß wieder zu den Händen setzen.',
    cues: ['Brustbein hebt sich.', 'Ellbogen nicht durchdrücken.', 'Wer mag, lässt das Kinn Richtung Brust sinken.'],
    from: { hp: [50, 86], tr: 345 },
    poses: [{ hp: [57, 86], tr: 335, hd: 0, a: [77, 90], w: [36, 86], w2: [37, 86] }],
  },
  {
    id: 'kopf-knie', name: 'Vorbeuge über ein Bein', kind: 'stretch', pos: 'sitz', equip: [], muscles: 'Hintere Oberschenkel · Unterer Rücken', mode: 'time', side: true,
    t: { hamstring: 1, uruecken: 0.6, ruecken: 0.3 },
    how: 'Im Sitz ein Bein lang nach vorn strecken, den anderen Fuß an die Innenseite des Oberschenkels legen. Arme heben, aus der Hüfte über das gestreckte Bein nach vorn neigen, Hände Richtung Fuß, und halten. Langsam aufrichten und die Seite wechseln.',
    cues: ['Rücken lang lassen, die Tiefe ist nebensächlich.', 'Fuß des gestreckten Beins zeigt nach oben.', 'Knie darf leicht gebeugt sein.'],
    from: { tr: 8, hd: 5, w: null, w2: null, ua: 20, fa: 15, ua2: 20, fa2: 15 },
    poses: [{ hp: [32, 86], tr: 55, hd: 70, th: 90, sh: 90, th2: 96, sh2: 264, w: [64, 82], w2: [65, 83] }],
  },
  {
    id: 'welpe', name: 'Welpenhaltung', kind: 'stretch', pos: 'knie', equip: [], muscles: 'Schultern · Rücken · Brust', mode: 'time',
    t: { schulter: 1, oruecken: 0.6, ruecken: 0.5, brust: 0.4 },
    how: 'Vierfüßlerstand, Hüfte bleibt über den Knien. Die Hände weit nach vorn wandern lassen und die Brust Richtung Boden sinken lassen, Stirn ablegen, und halten. Zum Lösen die Hände zurückholen.',
    cues: ['Arme lang, Ellbogen vom Boden lösen.', 'Kein starkes Hohlkreuz, Bauch leicht fest.'],
    from: ALL4,
    poses: [{ hp: [36, 70], tr: 105, hd: 125, th: 180, sh: 270, w: [88, 89], w2: [87, 89] }],
  },
  {
    id: 'faden-einfaedeln', name: 'Faden einfädeln', kind: 'stretch', pos: 'knie', equip: [], muscles: 'Oberer Rücken · Schultern', mode: 'time', side: true,
    t: { oruecken: 1, schulter: 0.8, ruecken: 0.4 },
    how: 'Vierfüßlerstand, Knie etwas weiter auseinander. Einen Arm nach oben öffnen, der Blick folgt. Den Arm unter dem Körper zur anderen Seite durchfädeln, dreimal im Atemrhythmus. Dann Schulter und Schläfe ablegen und für einige Atemzüge halten. Wieder öffnen und die Seite wechseln.',
    cues: ['Hüfte bleibt über den Knien.', 'Die aufgestellte Hand hilft, das Gewicht zu verteilen.'],
    poses: [
      { ...ALL4, w: null, ua: 0, fa: 0, hd: 30 },
      { hp: [40, 69], tr: 115, hd: 135, th: 180, sh: 270, ua: 180, fa: 175, w2: [70, 89] },
    ],
  },
  {
    id: 'ausfallschritt-armkreis', name: 'Tiefer Ausfallschritt mit Armkreisen', kind: 'stretch', dynamic: true, pos: 'knie', equip: [], muscles: 'Hüftbeuger · Oberschenkel · Brust · Schultern', mode: 'time', side: true,
    t: { hueftbeuger: 1, quad: 0.4, brust: 0.4, schulter: 0.3 },
    how: 'Aus dem herabschauenden Hund einen großen Schritt nach vorn zwischen die Hände, hinteres Knie und Fußrücken ablegen. Die Hand auf der Seite des vorderen Beins mit dem Einatmen über vorn nach oben kreisen und zur Seite öffnen, mit dem Ausatmen über hinten zurück zum Boden. Mehrmals im Atemrhythmus, danach die Seite wechseln.',
    cues: ['Hüfte sinkt nach vorn unten.', 'Blick folgt der Hand.', 'Angenehmer: Kissen unter das hintere Knie.'],
    poses: [
      { hp: [44, 73], tr: 65, hd: 80, a: [70, 90], th2: 215, sh2: 268, w: [64, 88], w2: [66, 88] },
      { hp: [44, 73], tr: 58, hd: 20, a: [70, 90], th2: 215, sh2: 268, ua: 0, fa: 0, w2: [66, 88] },
    ],
  },
  {
    id: 'eidechse', name: 'Eidechse', kind: 'stretch', pos: 'knie', equip: [], muscles: 'Hüftbeuger · Adduktoren · Gesäß · Oberschenkel', mode: 'time', side: true,
    t: { hueftbeuger: 1, adduktoren: 0.7, gesaess: 0.5, quad: 0.3 },
    how: 'Tiefer Ausfallschritt, hinteres Knie am Boden. Den vorderen Fuß zur Außenkante der Matte setzen, beide Hände innen neben den Fuß. Brustbein nach vorn schieben und halten. Wer mehr möchte, legt die Unterarme auf den Boden oder einen Block. Zum Lösen die Hände zurückwandern lassen und die Seite wechseln.',
    cues: ['Vorderes Knie bleibt über dem Fußgelenk.', 'Aktiv bleiben, nicht in die Haltung fallen lassen.'],
    from: { tr: 55, hd: 70, ua: 175, fa: 175 },
    poses: [{ hp: [42, 76], tr: 85, hd: 95, a: [74, 90], th2: 225, sh2: 268, ua: 180, fa: 90 }],
  },
  {
    id: 'fersensitz-zehen', name: 'Zehen und Handgelenke im Fersensitz', kind: 'stretch', pos: 'knie', equip: [], muscles: 'Unterarm · Wade', mode: 'time', side: true,
    t: { unterarm: 1, wade: 0.3 },
    how: 'Im Fersensitz alle Zehen aufstellen und auf die Fersen setzen. Einen Arm nach vorn strecken, Handfläche zeigt nach vorn, Finger nach unten. Mit der anderen Hand die Finger sanft zu dir ziehen und halten. Danach den Arm wechseln.',
    cues: ['Auch die kleinen Zehen sind umgestellt.', 'Wird es in den Zehen zu viel, kurz auf die Knie kommen.'],
    from: { ua: 180, fa: 180, w2: null, ua2: 180, fa2: 180 },
    poses: [{ hp: [44, 82], tr: 0, th: 100, sh: 272, fd: 180, ua: 90, fa: 92, w2: [70, 58] }],
  },
  {
    id: 'heuschrecke', name: 'Heuschrecke', kind: 'stretch', pos: 'bauch', equip: [], muscles: 'Brust · Schultern · Rücken', mode: 'time',
    t: { brust: 0.8, schulter: 0.6, rumpf: 0.3 },
    how: 'Bauchlage, Hände hinter dem unteren Rücken verschränken. Mit dem Einatmen den Oberkörper anheben und die verschränkten Hände nach hinten über das Gesäß ziehen, und halten. Mit dem Ausatmen lang ablegen, Stirn zum Boden.',
    cues: ['Nacken lang, Blick zum Boden.', 'Schambein und Fußrücken drücken in den Boden.'],
    from: { tr: 88, hd: 92, ua: 268, fa: 268 },
    poses: [{ hp: [40, 86], tr: 72, hd: 75, th: 270, sh: 270, ua: 282, fa: 286 }],
  },
  {
    id: 'halber-frosch', name: 'Halber Frosch in Bauchlage', kind: 'stretch', pos: 'bauch', equip: [], muscles: 'Adduktoren · Hüftbeuger · Gesäß', mode: 'time', side: true,
    t: { adduktoren: 1, hueftbeuger: 0.6, gesaess: 0.5 },
    how: 'Bauchlage, die Unterarme unter der Stirn übereinanderlegen. Ein Knie seitlich am Boden entlang bis auf Hüfthöhe heranziehen, das Bein bleibt angewinkelt, und halten. Bein lang machen und die Seite wechseln.',
    cues: ['Becken bleibt am Boden.', 'Nur so weit heranziehen, wie es in der Leiste angenehm ist.'],
    cam: 'top',
    from: { kR: [53, 73], aR: [53, 92] },
    poses: [{ ...T_LIE, eL: [33, 22], wL: [53, 14], eR: [67, 22], wR: [47, 14], kL: [47, 73], aL: [47, 92], kR: [72, 52], aR: [68, 72] }],
  },
  {
    id: 'bauchlage-drehung', name: 'Schulterdrehung in Bauchlage', kind: 'stretch', pos: 'bauch', equip: [], muscles: 'Brust · Schultern · Oberer Rücken', mode: 'time', side: true,
    t: { brust: 1, schulter: 0.8, oruecken: 0.3 },
    how: 'Bauchlage, einen Arm auf Schulterhöhe gestreckt zur Seite legen, Kopf auf diese Seite drehen. Die andere Hand neben der Brust aufsetzen und dich langsam auf die Seite des gestreckten Arms rollen. Den oberen Fuß hinter dir aufstellen, und halten. Zur Mitte zurück und die Seite wechseln.',
    cues: ['Nur so weit rollen, wie es in der Schulter angenehm ist.', 'Ruhig weiteratmen, Kiefer locker.'],
    cam: 'top',
    poses: [
      { ...T_FLAT, eR: [62, 36], wR: [61, 44] },
      { ...T_FLAT, sL: [44, 28], sR: [54, 30], pL: [46, 54], pR: [54, 56], eR: [64, 38], wR: [62, 46], kR: [66, 62], aR: [62, 79], nose: 270 },
    ],
  },
  {
    id: 'knie-kreisen', name: 'Knie kreisen in Rückenlage', kind: 'stretch', dynamic: true, pos: 'ruecken', equip: [], muscles: 'Unterer Rücken · Gesäß', mode: 'time',
    t: { uruecken: 1, gesaess: 0.3 },
    how: 'Rückenlage, beide Knie zur Brust ziehen, Hände auf den Knien. Mit den Knien langsam Kreise ziehen, der untere Rücken wird dabei sanft massiert. Nach der Hälfte der Zeit die Richtung wechseln.',
    cues: ['Kopf und Schultern bleiben entspannt am Boden.', 'Kleine, ruhige Kreise.'],
    poses: [
      { hp: [56, 84], tr: 270, hd: 270, th: 318, sh: 58, w: [44, 66], w2: [45, 67] },
      { hp: [56, 84], tr: 270, hd: 270, th: 348, sh: 80, w: [52, 63], w2: [53, 64] },
    ],
  },
  {
    id: 'knie-umarmen', name: 'Ein Knie zur Brust', kind: 'stretch', pos: 'ruecken', equip: [], muscles: 'Gesäß · Unterer Rücken · Hüftbeuger', mode: 'time', side: true,
    t: { gesaess: 0.8, uruecken: 0.8, hueftbeuger: 0.4 },
    how: 'Rückenlage, beide Beine lang. Ein Knie zur Brust ziehen und mit beiden Händen umfassen, das andere Bein bleibt lang am Boden, und halten. Bein ablegen und die Seite wechseln.',
    cues: ['Das lange Bein aktiv in den Boden schieben.', 'Schultern bleiben am Boden.'],
    from: { th: 60, sh: 150, w: null, w2: null, ua: 90, fa: 90, ua2: 90, fa2: 90 },
    poses: [{ hp: [52, 84], tr: 270, hd: 270, th: 330, sh: 68, th2: 90, sh2: 90, w: [43, 69], w2: [44, 70] }],
  },
  {
    id: 'drehung-liegend-einbein', name: 'Liegende Drehung mit einem Bein', kind: 'stretch', pos: 'ruecken', equip: [], muscles: 'Seitliche Rumpfmuskulatur · Unterer Rücken · Gesäß · Brust', mode: 'time', side: true,
    t: { seitrumpf: 1, uruecken: 0.6, gesaess: 0.5, brust: 0.3 },
    how: 'Rückenlage, ein Bein lang am Boden. Das andere Knie zur Brust ziehen und zur Seite über den Körper sinken lassen, die freie Hand darf es sanft halten. Den anderen Arm zur Gegenseite ausstrecken, Blick zu dieser Hand, und halten. Zur Mitte zurück und die Seite wechseln.',
    cues: ['Beide Schultern möglichst am Boden.', 'Ausatmung länger als die Einatmung.'],
    cam: 'top',
    poses: [
      { ...T_FLAT, kR: [56, 64], aR: [54, 80] },
      { ...T_FLAT, pL: [44, 54], pR: [54, 56], kL: [44, 73], aL: [44, 92], kR: [34, 63], aR: [40, 78], eL: [36, 46], wL: [36, 60], nose: 90 },
    ],
  },
  {
    id: 'katzenschwanz', name: 'Katzenschwanz-Drehung', kind: 'stretch', pos: 'ruecken', equip: [], muscles: 'Oberschenkel · Hüftbeuger · Seitliche Rumpfmuskulatur', mode: 'time', side: true,
    t: { quad: 1, hueftbeuger: 0.6, seitrumpf: 0.6 },
    how: 'Aus der Rückenlage beide Knie zu einer Seite sinken lassen. Das obere Knie bleibt vorn angewinkelt, das untere Bein nach hinten beugen. Mit der Hand der oberen Seite den Fuß des unteren Beins fassen, den anderen Arm zur Gegenseite ausstrecken, und halten. Lösen und die Seite wechseln.',
    cues: ['Schultern so gut es geht am Boden.', 'Fuß sanft halten, nicht reißen.', 'Leichter: ohne den Fuß zu greifen.'],
    cam: 'top',
    from: { pL: [47, 53], pR: [55, 56], kL: [66, 60], kR: [71, 66], aL: [64, 75], aR: [67, 83], eR: [71, 28], wR: [83, 28] },
    poses: [{ ...T_LIE, eL: [29, 28], wL: [17, 28], pL: [47, 53], pR: [55, 56], kL: [68, 58], aL: [64, 74], kR: [62, 76], aR: [72, 66], eR: [68, 40], wR: [72, 54], nose: 270 }],
  },
  {
    id: 'happy-baby', name: 'Happy Baby', kind: 'stretch', pos: 'ruecken', equip: [], muscles: 'Adduktoren · Gesäß · Unterer Rücken', mode: 'time',
    t: { adduktoren: 1, gesaess: 0.6, uruecken: 0.6 },
    how: 'Rückenlage, Knie zur Brust und weit auseinander Richtung Achseln ziehen. Die Außenkanten der Füße von innen greifen, Fußsohlen zeigen zur Decke, Fußgelenke über den Knien. Füße in die Hände drücken und halten, wer mag, wiegt sanft von Seite zu Seite.',
    cues: ['Unterer Rücken und Kreuzbein bleiben am Boden.', 'Leichter: an den Schienbeinen oder Kniekehlen fassen.'],
    from: { th: 328, sh: 65, w: [45, 68], w2: [46, 69], fd: null },
    poses: [{ hp: [52, 84], tr: 270, hd: 270, th: 300, sh: 350, fd: 85, w: [31, 58], w2: [32, 58] }],
  },
  {
    id: 'schulterbruecke', name: 'Schulterbrücke', kind: 'stretch', pos: 'ruecken', equip: [], muscles: 'Hüftbeuger · Brust · Bauch · Oberschenkel', mode: 'time',
    t: { hueftbeuger: 1, brust: 0.5, rumpf: 0.5, quad: 0.4 },
    how: 'Rückenlage, Füße hüftbreit nah am Gesäß aufstellen. Mit dem Einatmen das Becken Wirbel für Wirbel anheben. Die Hände unter dem Körper verschränken, die Schultern zueinander rücken und Fäuste und Schultern in den Boden drücken. Becken nach oben schieben und halten. Hände lösen und langsam Wirbel für Wirbel abrollen.',
    cues: ['Knie zeigen nach vorn und fallen nicht auseinander.', 'Druck über die Innenkanten der Füße.', 'Kopf nicht drehen.'],
    from: { hp: [50, 84], tr: 270 },
    poses: [{ hp: [48, 72], tr: 246, hd: 270, a: [72, 90], w: [44, 89], wb: -1 }],
  },
  {
    id: 'endentspannung', name: 'Endentspannung', kind: 'stretch', pos: 'ruecken', equip: [], muscles: 'Ganzkörper', mode: 'time',
    t: {},
    how: 'Flach auf den Rücken legen, Füße hüftbreit oder breiter, Arme etwas vom Körper weg, Handflächen zeigen nach oben. Augen schließen und den Atem einfach fließen lassen. Zum Schluss Finger und Zehen bewegen, strecken und über eine Seite zurück ins Sitzen kommen.',
    cues: ['Nichts mehr tun, nur beobachten.', 'Gern mit einer Decke zudecken.'],
    from: { th: 30, sh: 150 },
    poses: [LIE],
  },
  {
    id: 'hocke-drehung', name: 'Hocke auf den Zehen mit Drehung', kind: 'stretch', dynamic: true, pos: 'stand', equip: [], muscles: 'Seitliche Rumpfmuskulatur · Wade', mode: 'time',
    t: { seitrumpf: 0.8, wade: 0.5 },
    how: 'Auf die Zehenspitzen kommen, die Arme heben und langsam in eine tiefe Hocke sinken, Fersen bleiben oben, Knie zusammen, Hände vor der Brust. Mit dem Ausatmen den Oberkörper zu einer Seite drehen, mit dem Einatmen zur Mitte, dann zur anderen Seite. Im Atemrhythmus wechseln.',
    cues: ['Die Knie bleiben nebeneinander, nur der Oberkörper dreht.', 'Leichter: Fersen am Boden lassen.'],
    cam: 'top',
    poses: [
      rotTop(50),
      rotTop(-50),
    ],
  },
];

// Dehnungen: from = Ausgangspose als Abweichung von der Dehnpose (null = Wert entfernen).
// Daraus werden zwei Posen [Ausgang, Dehnung] – die Animation zeigt das Einnehmen, im Training wird die Dehnung gehalten.
for (const e of EXERCISES) {
  if (!e.from || e.poses.length !== 1) continue;
  const p0 = { ...e.poses[0], ...e.from };
  for (const k in p0) if (p0[k] === null) delete p0[k];
  e.poses = [p0, e.poses[0]];
}

export const byId = Object.fromEntries(EXERCISES.map((e) => [e.id, e]));

// Geschätztes Tempo in Sekunden pro Wiederholung (eine kontrollierte Ab- und Aufwärtsbewegung).
// Grundlage für Autopilot und Zeitschätzung; in den Einstellungen pro Übung anpassbar.
export const TEMPO = {
  liegestuetz: 2.5, kniebeuge: 3, ausfallschritt: 3.5, hueftheben: 2.5, superman: 3, crunch: 2.5,
  'bank-dips': 2.5, klimmzug: 3.5, 'beinheben-haengend': 3, bergsteiger: 1, seitstuetz: 3, unterarmstuetz: 3,
  wandsitzen: 3, 'hollow-hold': 3,
  bizepscurl: 3, 'schulterdruecken-kh': 3, 'rudern-kh': 3, 'goblet-squat': 3.5, 'rumaenisches-kreuzheben': 4,
  'bankdruecken-kh': 3, frontheben: 3,
  'kniebeuge-lh': 4, kreuzheben: 4.5, 'bankdruecken-lh': 3.5, 'rudern-lh': 3,
  'kb-swing': 2, 'band-rudern': 2.5, 'band-brustpresse': 2.5,
  crawling: 2.5, 'reverse-lunge-knee': 3, 'seitlicher-ausfallschritt': 3, 'cossack-squat': 3.5, 'clock-lunges': 8,
  'bulgarian-split-squat': 3.5, 'einbeiniges-kreuzheben': 4, 'hip-thrust': 3, 'hip-thrust-einbeinig': 3, 'hamstring-bruecke': 3,
  'good-morning': 3, 'kang-squat': 4.5, 'beincurl-kh': 3, 'diagonal-ausfallschritt-band': 3.5, 'jump-squat': 2, 'jump-lunge': 1.8,
  einbeinsprung: 1, walkout: 8, 'wand-liegestuetz': 2.5, thruster: 3, 'snatch-einarmig': 2.5, 'snatch-beidarmig': 3, 'high-pull': 2.5,
  'kreuzheben-push-press': 7, 'rdl-rudern': 5, 'burpee-kh': 5, burpee: 5, 'goblet-reverse-lunge': 9, 'sumo-jump-squat': 2.5, 'einbein-rotation': 3,
  seitheben: 3, 'seit-frontheben': 4, seitsprints: 4, 'reverse-flys': 3, 'rudern-breit': 3, 'rudern-einarmig': 3, 'vierfuessler-rudern': 3,
  'renegade-row': 3, 'floor-press': 3, flys: 3, 'skull-crusher': 3, 'trizeps-ueberkopf': 3, 'trizeps-plank': 3, 'push-plank': 4,
  'schulter-tippen': 1.5, 'plank-pull-through': 3, 'hollow-brustpresse': 2.5, 'schulterdruecken-kniend': 3, 'v-sit-schulterdruecken': 3,
  'around-the-world': 4, 'curl-arnold': 5, 'zottman-curl': 4, 'bizepscurl-seitlich': 3, 'curl-trizeps': 6, 'dead-bug': 3,
  'crunch-gestreckt': 2.5, 'beinheben-seitlich': 4, 'katze-kuh': 6, 'v-up': 3, 'trx-rudern': 3, 'trx-overhead-squat': 3.5, 'trx-curtsy': 3.5,
  'situp-in-out-twist': 8, 'beinsenken-kreuzen': 5, 'crunch-seitlich': 3, 'beinscheren-unterarm': 2, 'reverse-crunch-gestreckt': 3.5, 'crunch-knie-ziehen': 2.5,
  'bergsteiger-kreuz-seite': 6, 'sitz-pulse': 1, 'scheren-crunch': 2.5, 'seitstuetz-hueftsenken': 2.5, 'crunch-beinsenken': 5, 'bicycle-zehen': 4, 'bicycle-sitzend': 2,
  'yoga-vinyasa': 8, 'stuhl-zehenspitzen': 4, 'knie-zur-nase': 4, 'krieger-zwei-umgekehrt': 6, 'unterarmstuetz-knie': 3,
  'ankommen-sitz': 8, 'sufi-kreise': 6, 'katze-kuh-sitz': 6, 'ausfallschritt-armkreis': 8, 'knie-kreisen': 6, 'hocke-drehung': 8,
};

// Muskelgruppen für Filter und Plan-Icons – automatisch aus der Muskel-Beschreibung abgeleitet,
// damit neue Übungen ohne Zusatzangabe einsortiert werden.
export const MUSCLE_GROUPS = [
  { id: 'beine', name: 'Beine', match: /oberschenkel|hüftbeuger|wade|adduktor/i },
  { id: 'gesaess', name: 'Gesäß', match: /gesäß/i },
  { id: 'brust', name: 'Brust', match: /brust/i },
  { id: 'ruecken', name: 'Rücken', match: /rücken/i },
  { id: 'schultern', name: 'Schultern', match: /schulter|nacken/i },
  { id: 'arme', name: 'Arme', match: /bizeps|trizeps|unterarm/i },
  { id: 'rumpf', name: 'Rumpf', match: /rumpf|bauch/i },
];
for (const e of EXERCISES) e.groups = MUSCLE_GROUPS.filter((g) => g.match.test(e.muscles)).map((g) => g.id);

// ── Dehnen ────────────────────────────────────────────────
export const isStretch = (ex) => ex?.kind === 'stretch';
export const STRETCHES = EXERCISES.filter(isStretch);
export const STRENGTH = EXERCISES.filter((e) => !isStretch(e));
export const STRETCH_POS = ['stand', 'knie', 'bauch', 'sitz', 'ruecken'];

// Zielmuskeln der Dehnungen ← Muskel-Beschreibung der Kraftübungen.
// „Oberschenkel“ allein = vorn, „hintere Oberschenkel“ = hinten.
export const STRETCH_TARGETS = {
  brust: /brust/, trizeps: /trizeps|arme/, bizeps: /bizeps|arme/, unterarm: /unterarm/, schulter: /schulter/,
  oruecken: /oberer rücken/, ruecken: /rücken/, uruecken: /unterer rücken/,
  quad: (m) => /oberschenkel/.test(m.replace(/hintere oberschenkel/g, '')), hamstring: /hintere oberschenkel/,
  gesaess: /gesäß/, hueftbeuger: /hüftbeuger/, adduktoren: /adduktor/, wade: /wade/,
  rumpf: /rumpf|bauch/, seitrumpf: /seitliche rumpf/,
};
export function targetsOf(ex) {
  const m = ex.muscles.toLowerCase();
  return Object.keys(STRETCH_TARGETS).filter((k) => { const t = STRETCH_TARGETS[k]; return typeof t === 'function' ? t(m) : t.test(m); });
}
