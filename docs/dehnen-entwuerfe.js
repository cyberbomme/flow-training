// ENTWÜRFE (noch nicht in der App): Dehnübungen nach „Hips like Honey“ (Mady Morrison, youtu.be/Abv7M1sgNiU).
// Format wie in js/exercises.js; zum Übernehmen Einträge samt Bausteinen dort einfügen (Feld `at` weglassen).
// at = Zeitpunkte im Video (Sekunden, auf 10 s genau): erste Seite, ggf. zweite Seite.

const V_HANDS = { w: [76, 90], w2: [75.5, 90] };
const DOG = { hp: [44, 52], tr: 132, hd: 150, a2: [30, 90], w: [82, 90], w2: [80, 90] };
const LUNGE = { a: [68, 90], th2: 229.7, sh2: 270, fd2: 270 };
const PIGEON = { hp: [46, 82], th: 104, sh: 264, fd: 265, th2: 259, sh2: 259, fd2: 270 };
const SUPINE = { h: [50, 15], sL: [42, 28], sR: [58, 28], pL: [45, 54], pR: [55, 54], eL: [33, 41], wL: [44, 47], eR: [67, 41], wR: [56, 47] };
const LONG = { h: [50, 20], sL: [42, 32], sR: [58, 32], pL: [45, 58], pR: [55, 58], kL: [46, 74], kR: [54, 74], aL: [46, 90], aR: [54, 90] };
const GATE = { pL: [40, 66], pR: [48, 66], kL: [39, 87], aL: [39, 90], kR: [63, 78], aR: [78, 90] };
const KSIDE = { h: [14, 50], sL: [25, 64], sR: [29, 50], pL: [54, 70], pR: [52, 61], kL: [55, 89], aL: [74, 89], kR: [70, 75], aR: [88, 90], eL: [24, 77], wL: [23, 90] };
const LIZ_TOP = { pL: [45, 60], pR: [55, 60], kL: [44, 75], aL: [44, 89], aR: [66, 32] };

export const DRAFTS = [
  {
    at: [220, 470], id: 'vierfuessler-bein-lang', name: 'Vierfüßler mit langem Bein', kind: 'stretch', pos: 'knie', equip: [], muscles: 'Wade · Hintere Oberschenkel', mode: 'time', side: true,
    t: { wade: 1, hamstring: 0.4 },
    how: 'Vierfüßlerstand, Hände unter den Schultern. Ein Bein lang nach hinten strecken und die Zehen aufstellen. Die Ferse sanft nach hinten schieben, bis es in der Wade zieht, und halten. Danach die Seite wechseln.',
    cues: ['Rücken lang, Bauch leicht anspannen.', 'Becken bleibt parallel zum Boden.', 'Angenehmer: Decke unter das Knie.'],
    from: { th: 180, sh: 270, fd: 270 },
    poses: [{ hp: [48, 69], tr: 78, hd: 85, th2: 180, sh2: 270, fd2: 270, th: 246, sh: 246, fd: 165, ...V_HANDS }],
  },
  {
    at: [250, 510], id: 'kniender-seitstuetz', name: 'Seitöffnung kniend', kind: 'stretch', pos: 'knie', equip: [], muscles: 'Seitliche Rumpfmuskulatur · Brust · Schultern', mode: 'time', side: true,
    t: { seitrumpf: 0.8, brust: 0.5, schulter: 0.4 },
    how: 'Aus dem Vierfüßlerstand ein Bein lang nach hinten strecken und den Körper zur Seite öffnen, sodass du dich auf einer Hand und dem unteren Knie abstützt. Den oberen Arm zur Decke strecken, die Brust öffnen und halten. Danach die Seite wechseln.',
    cues: ['Schulter der Stützhand bleibt weg vom Ohr.', 'Hüfte nicht nach hinten ausweichen lassen.', 'Blick nach vorn oder zur oberen Hand.'],
    cam: 'front',
    poses: [{ ...KSIDE, eR: [42, 51], wR: [52, 58] }, { ...KSIDE, eR: [29, 36], wR: [28, 22] }],
  },
  {
    at: [270, 530], id: 'torhaltung', name: 'Torhaltung', kind: 'stretch', pos: 'knie', equip: [], muscles: 'Seitliche Rumpfmuskulatur · Adduktoren · Rücken', mode: 'time', side: true,
    t: { seitrumpf: 1, adduktoren: 0.5, ruecken: 0.4 },
    how: 'Kniestand, ein Bein zur Seite ausstrecken, Arme seitlich heben. Den Oberkörper zum gestreckten Bein neigen, die Hand gleitet am Bein entlang. Den anderen Arm lang über den Kopf strecken und halten. Langsam aufrichten und die Seite wechseln.',
    cues: ['Hüfte bleibt über dem Knie.', 'Zur Seite neigen, nicht nach vorn drehen.', 'Kein Gewicht auf dem Knie des gestreckten Beins.'],
    cam: 'front',
    poses: [
      { ...GATE, h: [44, 26], sL: [36, 38], sR: [52, 38], eL: [23, 36], wL: [11, 33], eR: [65, 36], wR: [77, 33] },
      { ...GATE, h: [69, 36.5], sL: [56, 40], sR: [68, 50], eL: [60, 25], wL: [72, 15.5], eR: [74.5, 65.5], wR: [71, 81] },
    ],
  },
  {
    at: [300, 570], id: 'dreibeiniger-hund', name: 'Dreibeiniger Hund', kind: 'stretch', pos: 'knie', equip: [], muscles: 'Hintere Oberschenkel · Wade · Schultern', mode: 'time', side: true,
    t: { hamstring: 1, wade: 0.7, schulter: 0.4 },
    how: 'Aus dem herabschauenden Hund ein Bein gestreckt nach hinten oben heben, bis es etwa eine Linie mit dem Rücken bildet, und halten. Das Bein langsam senken und die Seite wechseln.',
    cues: ['Beide Hände drücken gleich stark in den Boden.', 'Becken bleibt gerade.', 'Leichter: Standbein leicht beugen.'],
    from: { th: 200, sh: 200 },
    poses: [{ ...DOG, th: 312, sh: 312 }],
  },
  {
    at: [310, 580], id: 'hund-hueftoeffnung', name: 'Dreibeiniger Hund mit Hüftöffnung', kind: 'stretch', pos: 'knie', equip: [], muscles: 'Hüftbeuger · Seitliche Rumpfmuskulatur · Schultern', mode: 'time', side: true,
    t: { hueftbeuger: 0.8, seitrumpf: 0.5, schulter: 0.3 },
    how: 'Im dreibeinigen Hund das gehobene Knie beugen, die Ferse sinkt Richtung Gesäß. Das Knie nach oben ziehen, die Hüfte zur Seite öffnen und halten. Das Bein wieder strecken, senken und die Seite wechseln.',
    cues: ['Schultern bleiben parallel zum Boden.', 'Gewicht auf beide Hände verteilen.'],
    from: { th: 312, sh: 312 },
    poses: [{ ...DOG, th: 340, sh: 100 }],
  },
  {
    at: [330, 600], id: 'tiefer-ausfallschritt', name: 'Tiefer Ausfallschritt, Hände innen', kind: 'stretch', pos: 'knie', equip: [], muscles: 'Hüftbeuger · Adduktoren · Oberschenkel', mode: 'time', side: true,
    t: { hueftbeuger: 1, adduktoren: 0.5, quad: 0.4 },
    how: 'Aus dem Vierfüßlerstand einen Fuß außen neben die Hand setzen, das hintere Knie weit hinten ablegen. Beide Hände stützen innen neben dem vorderen Fuß. Die Hüfte nach vorn und unten sinken lassen und halten. Danach die Seite wechseln.',
    cues: ['Vorderes Knie folgt der Richtung der Zehen.', 'Brustbein nach vorn, Schultern tief.', 'Angenehmer: Decke unter das hintere Knie.'],
    from: { hp: [40, 70], tr: 82, hd: 85, th2: 205, sh2: 268 },
    poses: [{ ...LUNGE, hp: [46, 77], tr: 60, hd: 45, w: [74, 89.5], w2: [73, 89.5] }],
  },
  {
    at: [360, 620], id: 'eidechse', name: 'Eidechse', kind: 'stretch', pos: 'knie', equip: [], muscles: 'Hüftbeuger · Adduktoren · Gesäß', mode: 'time', side: true,
    t: { hueftbeuger: 1, adduktoren: 0.7, gesaess: 0.5 },
    how: 'Aus dem tiefen Ausfallschritt, beide Hände innen neben dem vorderen Fuß, die Unterarme nacheinander auf den Boden legen. Die Hüfte schwer werden lassen und halten. Zurück auf die Hände drücken und die Seite wechseln.',
    cues: ['Nacken lang, Blick zum Boden.', 'Vorderes Knie bleibt nah am Oberkörper.', 'Leichter: auf den Händen bleiben.'],
    from: { tr: 64, hd: 50, w: [76, 90], w2: [75, 90], ua: null, fa: null },
    poses: [{ hp: [47, 77], tr: 88, hd: 100, a: [66, 90], th2: 229.5, sh2: 270, fd2: 270, ua: 180, fa: 90 }],
  },
  {
    at: [410, 670], id: 'eidechse-drehung', name: 'Eidechse mit Drehung', kind: 'stretch', pos: 'knie', equip: [], muscles: 'Adduktoren · Hüftbeuger · Seitliche Rumpfmuskulatur', mode: 'time', side: true,
    t: { adduktoren: 1, hueftbeuger: 0.8, seitrumpf: 0.5 },
    how: 'Tiefer Ausfallschritt, das hintere Knie liegt auf, die Hand der hinteren Seite stützt am Boden. Die andere Hand auf das vordere Knie legen, das Knie sanft nach außen sinken lassen. Den Oberkörper zum vorderen Bein aufdrehen und halten. Danach die Seite wechseln.',
    cues: ['Das Knie nur begleiten, nicht drücken.', 'Fuß darf auf die Außenkante rollen.', 'Blick über die Schulter, Nacken locker.'],
    cam: 'top',
    poses: [
      { ...LIZ_TOP, h: [50, 29], sL: [42, 40], sR: [58, 40], kR: [65, 46], eL: [37, 31], wL: [38, 20], eR: [60, 29], wR: [57, 18], nose: 0 },
      { ...LIZ_TOP, h: [51, 28], sL: [44, 34], sR: [56, 46], kR: [76, 48], eL: [37, 29], wL: [38, 18], eR: [65, 53], wR: [75, 47], nose: 70 },
    ],
  },
  {
    at: [730, 760], id: 'halbes-kamel', name: 'Halbes Kamel', kind: 'stretch', pos: 'knie', equip: [], muscles: 'Hüftbeuger · Oberschenkel · Bauch · Brust', mode: 'time', side: true,
    t: { hueftbeuger: 1, quad: 0.6, rumpf: 0.6, brust: 0.4 },
    how: 'Kniestand, Knie hüftbreit, Zehen aufgestellt. Die Hüfte nach vorn schieben, eine Hand zur Ferse sinken lassen, den anderen Arm in einem Bogen nach oben und hinten führen und halten. Langsam über die Mitte aufrichten und die Seite wechseln.',
    cues: ['Brustbein heben, nicht in den unteren Rücken sinken.', 'Gesäß leicht anspannen.', 'Leichter: Hand an den unteren Rücken legen.'],
    from: { hp: [52, 70], tr: 0, hd: 0, th: 180, w: null, ua: 180, fa: 180, ua2: 180, fa2: 180 },
    poses: [{ hp: [54.5, 70.2], tr: 299, hd: 272, th: 187, sh: 287, fd: 180, w: [32, 84], wb: -1, ua2: 325, fa2: 290 }],
  },
  {
    at: [820, 1000], id: 'halbe-taube-aufrecht', name: 'Halbe Taube aufrecht', kind: 'stretch', pos: 'knie', equip: [], muscles: 'Gesäß · Hüftbeuger', mode: 'time', side: true,
    t: { gesaess: 0.9, hueftbeuger: 0.8 },
    how: 'Aus dem Vierfüßlerstand ein Knie hinter die gleichseitige Hand legen, der Unterschenkel liegt schräg unter dem Körper. Das andere Bein lang nach hinten strecken. Den Oberkörper aufrichten, die Hände stützen auf dem vorderen Oberschenkel, und halten. Danach die Seite wechseln.',
    cues: ['Hüfte möglichst gerade, eine Decke unter dem Gesäß hilft.', 'Vorderen Fuß anziehen.', 'Bei Druck im Knie die Dehnung lösen und stattdessen Figur 4 im Liegen machen.'],
    from: { tr: 58, hd: 60, w: [72, 90], w2: [71, 90] },
    poses: [{ ...PIGEON, tr: 16, hd: 12, w: [61, 79], w2: [60, 79] }],
  },
  {
    at: [850, 1010], id: 'halbe-taube', name: 'Halbe Taube', kind: 'stretch', pos: 'knie', equip: [], muscles: 'Gesäß · Unterer Rücken · Hüftbeuger', mode: 'time', side: true,
    t: { gesaess: 1, uruecken: 0.4, hueftbeuger: 0.5 },
    how: 'Aus der aufrechten halben Taube die Hände nach vorn wandern lassen und den Oberkörper über das vordere Bein ablegen. Arme lang nach vorn, Stirn Richtung Boden, und halten. Zum Lösen die Hände zurückwandern lassen, aufrichten und die Seite wechseln.',
    cues: ['In die Hüfte atmen und loslassen.', 'Eine Decke unter Gesäß oder Stirn macht es angenehmer.', 'Bei Druck im Knie die Dehnung lösen und stattdessen Figur 4 im Liegen machen.'],
    from: { tr: 16, hd: 12, w: [61, 79], w2: [60, 79] },
    poses: [{ ...PIGEON, tr: 84, hd: 100, w: [98, 89], w2: [96, 89] }],
  },
  {
    at: [1320], id: 'schmetterling-liegend', name: 'Liegender Schmetterling', kind: 'stretch', pos: 'ruecken', equip: [], muscles: 'Adduktoren · Hüftbeuger', mode: 'time',
    t: { adduktoren: 1, hueftbeuger: 0.3 },
    how: 'Rückenlage, Füße aufstellen und die Fußsohlen aneinanderlegen. Die Knie nach außen sinken lassen, Hände auf dem Bauch ablegen und halten. Zum Lösen die Knie mit den Händen wieder schließen.',
    cues: ['Schwerkraft arbeiten lassen, nicht drücken.', 'Unterer Rücken bleibt entspannt.', 'Angenehmer: Kissen unter die Knie.'],
    cam: 'top',
    poses: [
      { ...SUPINE, kL: [47, 66], kR: [53, 66], aL: [48, 76], aR: [52, 76] },
      { ...SUPINE, kL: [29, 66], kR: [71, 66], aL: [48, 77], aR: [52, 77] },
    ],
  },
  {
    at: [1510], id: 'ganzkoerper-streckung', name: 'Ganzkörperstreckung liegend', kind: 'stretch', pos: 'ruecken', equip: [], muscles: 'Schultern · Rücken · Bauch', mode: 'time',
    t: { schulter: 0.6, ruecken: 0.5, rumpf: 0.6 },
    how: 'Rückenlage, Beine lang, Arme neben dem Körper. Die Arme über den Kopf führen und am Boden ablegen. Fersen und Fingerspitzen weit auseinanderziehen und halten. Danach die Arme locker zurückführen.',
    cues: ['Lang werden, ohne ins Hohlkreuz zu gehen.', 'Ruhig weiteratmen.'],
    cam: 'top',
    poses: [
      { ...LONG, eL: [37, 45], wL: [36, 57], eR: [63, 45], wR: [64, 57] },
      { ...LONG, eL: [40, 18], wL: [42, 5], eR: [60, 18], wR: [58, 5] },
    ],
  },
];

// Wie js/exercises.js: from → zwei Posen [Ausgang, Dehnung]
for (const e of DRAFTS) {
  if (!e.from || e.poses.length !== 1) continue;
  const p0 = { ...e.poses[0], ...e.from };
  for (const k in p0) if (p0[k] === null) delete p0[k];
  e.poses = [p0, e.poses[0]];
}

// Dehnungen aus dem Video, die es schon gibt: [Sekunde, Übungs-ID]
export const VIDEO_EXISTING = [[70, 'kindhaltung'], [170, 'katze-kuh'], [780, 'herabschauender-hund'], [1180, 'knie-zur-brust'], [1200, 'rotation-liegend']];
