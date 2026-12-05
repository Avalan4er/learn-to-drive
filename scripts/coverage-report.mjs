/**
 * Counts how much of the source ПДД is taught by src/content/lessons.
 * `npm run coverage:content` — needs the gitignored literature/extract/ locally.
 * shortcut: appendix line ranges are fixed for the current pdd-fingers.txt extract;
 * re-check them if the extract is regenerated.
 */
import fs from "node:fs";

const extract = fs
  .readFileSync("literature/extract/pdd-fingers.txt", "utf8")
  .split(/\r?\n/);

// --- ПДД chapters 1..26: lines 75..4976 ---
const chap = [];
for (let i = 74; i <= 4975; i++) {
  const m = extract[i].match(/^\s*(\d{1,2})\.\s*[А-ЯЁ]/);
  if (m) chap.push({ n: Number(m[1]), from: i });
}
const clauseRe =
  /(?<![\d.])\b(\d{1,2})\.(\d{1,2}(?:\.\d{1,2})?)\s*(\(\d+\))?\.[\sА-ЯЁ]/g;
const srcClauses = {};
for (let c = 0; c < chap.length; c++) {
  const to = c + 1 < chap.length ? chap[c + 1].from - 1 : 4975;
  for (let i = chap[c].from; i <= to; i++) {
    for (const m of extract[i].matchAll(clauseRe)) {
      if (Number(m[1]) !== chap[c].n) continue;
      // отменённый пункт не содержание ПДД: не входит в знаменатель (см. docs/content/reviews/deferrals.md)
      if (
        /\u0423\u0442\u0440\u0430\u0442\u0438\u043b \u0441\u0438\u043b\u0443|\u0418\u0441\u043a\u043b\u044e\u0447\u0435\u043d/.test(
          extract[i].slice(m.index),
        )
      )
        continue;
      srcClauses[`${m[1]}.${m[2]}${m[3] ?? ""}`] = chap[c].n;
    }
  }
}

// numbers + only ranges written explicitly as "a-b" in the same family
const NUM_RE = /(?<![\d."])\b(\d{1,2}\.\d{1,2}(?:\.\d{1,2})?)\b/g;
const RANGE_RE =
  /(?<![\d."])\b(\d{1,2}\.\d{1,2}(?:\.\d{1,2})?)\s*[\u2013-]\s*(\d{1,2}\.\d{1,2}(?:\.\d{1,2})?)\b/g;
function expandRange(a, b) {
  const x = a.split(".");
  const y = b.split(".");
  if (
    x.length !== y.length ||
    x.slice(0, -1).join(".") !== y.slice(0, -1).join(".")
  )
    return [a, b];
  const ids = [];
  for (let k = Number(x[x.length - 1]); k <= Number(y[y.length - 1]); k++)
    ids.push(`${x.slice(0, -1).join(".")}.${k}`);
  return ids;
}

// --- sign appendix: lines 4977..7017 ---
// A sign number counts when it heads a titled entry: "N <Title>" (or "N, N <Title>",
// or an explicit range "N-M" whose right side heads an entry).
const signSet = new Set();
for (let i = 4976; i <= 7016; i++) {
  const line = extract[i];
  if (!line.includes("\u00AB")) continue;
  const anchored = (before) =>
    before === "" || /[-\u2013,]$/.test(before) || /\b\u0438$/.test(before);
  for (const m of line.matchAll(RANGE_RE)) {
    if (anchored(line.slice(0, m.index).trimEnd()))
      for (const id of expandRange(m[1], m[2])) signSet.add(id);
  }
  const re = /(?<![\d."])\b(\d{1,2}\.\d{1,2}(?:\.\d{1,2})?)/g;
  for (const m of line.matchAll(re)) {
    if (
      anchored(line.slice(0, m.index).trimEnd()) ||
      /^\s*\u00AB/.test(line.slice(m.index + m[0].length))
    )
      signSet.add(m[1]);
  }
}
const plates = [...signSet].filter((s) => s.startsWith("8."));
const mainSigns = [...signSet].filter((s) => !s.startsWith("8."));

// --- markings appendix: lines 7018..7283 ---
const markRaw = [];
for (let i = 7017; i <= 7282; i++) {
  const m = extract[i].match(/^\s*(\d{1,2}\.\d{1,2}(?:\.\d{1,2})?)/);
  if (m) markRaw.push(m[1]);
}
const fam = (id) => id.split(".").slice(0, 2).join(".");
const markFams = new Set(
  markRaw.map(fam).filter((f) => f.startsWith("1.") || f.startsWith("2.")),
);

// --- taught ids from lesson files ---
const files = fs
  .readdirSync("src/content/lessons")
  .filter((f) => f.endsWith(".ts"));
const taughtSigns = new Set();
const taughtMarking = new Set();
const isSignCtx = (before, id) =>
  /\u0437\u043d\u0430\u043a|\u0442\u0430\u0431\u043b\u0438\u0447\u043a/.test(
    before,
  ) || !id.startsWith("1.");
for (const f of files) {
  const text = fs.readFileSync(`src/content/lessons/${f}`, "utf8");
  for (const m of text.matchAll(/kind:\s*"(\w+)",\s*id:\s*"([\d.]+)"/g)) {
    if (m[1] === "sign") taughtSigns.add(m[2]);
    if (m[1] === "marking") taughtMarking.add(m[2]);
  }
  const covered = [];
  for (const m of text.matchAll(RANGE_RE)) {
    const before = text.slice(Math.max(0, m.index - 40), m.index);
    const ids = expandRange(m[1], m[2]);
    if (isSignCtx(before, ids[0])) for (const id of ids) taughtSigns.add(id);
    else for (const id of ids) taughtMarking.add(id);
    covered.push([m.index, m.index + m[0].length]);
  }
  for (const m of text.matchAll(NUM_RE)) {
    if (covered.some(([a, b]) => m.index >= a && m.index < b)) continue;
    const before = text.slice(Math.max(0, m.index - 40), m.index);
    if (isSignCtx(before, m[1])) taughtSigns.add(m[1]);
    else taughtMarking.add(m[1]);
  }
}
const taughtPlates = [...taughtSigns].filter((s) => s.startsWith("8."));
const taughtMainSigns = [...taughtSigns].filter((s) => !s.startsWith("8."));
const taughtMarkFams = new Set([...taughtMarking].map(fam));
const assetOnlySign = new Set();
const assetOnlyMark = new Set();
for (const f of files) {
  const text = fs.readFileSync(`src/content/lessons/${f}`, "utf8");
  for (const m of text.matchAll(/kind:\s*"(\w+)",\s*id:\s*"([\d.]+)"/g)) {
    if (m[1] === "sign") assetOnlySign.add(m[2]);
    if (m[1] === "marking") assetOnlyMark.add(m[2]);
  }
}
const mainSrc = mainSigns.length;
const platesSrc = plates.length;
const signOverlap = [...taughtMainSigns].filter((s) => signSet.has(s));
const plateOverlap = [...taughtPlates].filter((p) => plates.includes(p));
const markOverlap = [...taughtMarkFams].filter((f) => markFams.has(f));
const signPrefixes = [1, 2, 3, 4, 5, 6, 7].map(
  (p) =>
    `${p}.x src=${mainSigns.filter((s) => s.startsWith(`${p}.`)).length} taught=${taughtMainSigns.filter((s) => s.startsWith(`${p}.`)).length}`,
);

// --- taught clauses (item -> clause) ---
const taught = {
  1.1: "terms.what-rules-establish",
  1.2: "park.term-stop-stand; inter.yard-not-crossing; terms.stop-vs-park",
  1.3: "terms.participants-know",
  1.4: "terms.right-hand",
  1.5: "terms.no-danger",
  1.6: "terms.liability",
  2.1: "doc.registration-and-trailer",
  "2.1.1": "doc.licence-on-demand",
  "2.1.2": "doc.registration-and-trailer",
  2.2: "doc.belts-helmet",
  "2.3.1": "doc.faulty-brake",
  "2.3.2": "doc.med-exam",
  "2.3.3": "doc.provide-vehicle",
  "2.3.4": "doc.vest-night",
  "2.1.1(1)": "doc.osago-policy",
  "2.1.1(2)": "doc.transport-patrol",
  "2.2.1": "doc.customs-control",
  "2.2.2": "doc.international-patrol",
  2.3: "doc.duty-list",
  2.7: "doc.driving-bans",
  2.4: "insp.stop-signal; insp.who-can-stop; insp.introduce-and-reason; insp.search-witnesses",
  2.5: "acc.stop-immediately; acc-dont-move-objects",
  2.6: "acc-injured",
  "2.6.1": "acc-leave-scene",
  3.1: "special.priority-sound",
  3.2: "special.yield-clear-lane",
  3.3: "special.stopped-ahead",
  3.4: "special.orange-warning",
  3.5: "special.orange-deviation",
  3.6: "special.white-flash",
  4.1: "walk.edge-oncoming",
  4.2: "walk.column-flags",
  4.3: "walk.cross-at-crossing",
  4.4: "walk.ped-signal",
  4.5: "walk.behind-obstacle",
  4.6: "walk.island-stop",
  4.7: "walk.special-refrain",
  4.8: "walk.wait-platform",
  5.1: "carry.belts-and-passenger-bans; carry.boarding-and-doors",
  5.2: "carry.belts-and-passenger-bans",
  6.1: "light.signal-colors",
  6.2: "light.green; light.yellow-blinking; light.red-combo",
  6.3: "light.arrow-left-uturn; light.arrow-off",
  6.4: "light.outline-arrow",
  6.5: "light.ped-info; light.ped-only",
  6.6: "light.sound-for-blind",
  6.7: "light.reversible",
  6.8: "light.tram-t-shape",
  6.9: "light.railway-blink-white",
  "6.10": "light.regulator-first; insp.who-can-stop",
  6.11: "insp.stop-signal",
  6.12: "light.whistle",
  6.13: "light.stop-line; mark.stop-line; sign.2.5",
  6.14: "light.yellow-exception",
  6.15: "light.regulator-first; insp.who-can-stop",
  6.16: "light.railway-sound-red",
  7.1: "acc-hazard-signal; maneuver.forced-stop-warning",
  7.2: "acc-warning-sign-distance; maneuver.forced-stop-warning",
  7.3: "tow.sign-on-towed",
  8.1: "maneuver.signal-hand",
  8.2: "maneuver.signal-timing",
  8.3: "inter.yard-not-crossing",
  8.4: "maneuver.lane-change-yield",
  8.5: "maneuver.extreme-position",
  8.6: "maneuver.turn-trajectory",
  8.7: "maneuver.extreme-position",
  8.8: "maneuver.turn-left-outside",
  8.9: "maneuver.lane-change-yield",
  "8.10": "maneuver.deceleration-lane",
  8.11: "maneuver.u-turn-reverse",
  8.12: "maneuver.u-turn-reverse",
  9.1: "position.lane-count",
  "9.1(1)": "position.lane-count",
  9.2: "position.multi-lane",
  9.3: "position.multi-lane",
  9.4: "position.keep-right",
  9.5: "position.slow-vehicles",
  9.6: "position.tram-tracks",
  9.7: "mark.solid-lines",
  9.8: "position.reversible-turn",
  9.9: "position.no-drive-where",
  "9.10": "position.distance-interval",
  9.11: "speed.distance-overtake",
  9.12: "position.lane-count",
  10.1: "speed.control",
  10.2: "speed.settlement-60",
  10.3: "speed.motorway-110",
  10.4: "speed.towing-50",
  10.5: "sign.3.24",
  11.1: "maneuver.overtake-start",
  11.3: "maneuver.overtake-not-hinder",
  11.4: "maneuver.overtake-forbidden; maneuver.overtake-crossing",
  11.2: "overtake.not-when-ahead",
  11.5: "overtake.kind-of-manuver",
  11.6: "overtake.slow-vehicle-yields",
  11.7: "overtake.oncoming-meeting",
  12.1: "maneuver.stop-shoulders",
  12.2: "park.one-row-parallel",
  12.3: "park.night-rest-outside",
  12.4: "park.three-meters-solid; park.five-m-before-crossing",
  12.5: "park.sidewalk-cars; park.five-m-before-crossing",
  12.6: "maneuver.forced-stop-warning",
  12.7: "park.door-obstacle",
  12.8: "park.leave-vehicle; park.child-under-7; park.secure-parking",
  13.1: "inter.turn-pedestrians",
  13.2: "mark.waffle; inter.jam-no-entry",
  13.3: "inter.yellow-blink-crossing; light.yellow-blinking",
  13.4: "inter.left-turn-green",
  13.5: "inter.arrow-direction",
  13.6: "inter.tram-signal",
  13.7: "inter.exit-on-green",
  13.8: "inter.start-on-green",
  13.9: "inter.main-road; sign.2.1",
  "13.10": "inter.main-changes-direction",
  13.11: "inter.right-hand; inter.tram-priority",
  "13.11(1)": "inter.roundabout-entry; inter.main-road",
  13.12: "inter.left-turn; inter.tram-left-turn",
  13.13: "inter.dont-know-priority",
  14.1: "ped.unregulated-yield",
  14.2: "ped.second-car-yield",
  14.3: "ped.regulated-finishing",
  14.4: "ped.jam-no-entry",
  14.5: "ped.blind-cane",
  14.6: "ped.marshrutka-door",
  14.7: "ped.children-transport",
  15.1: "rail.cross-only",
  15.2: "rail.approach",
  15.3: "rail.no-entry",
  15.4: "rail.stop-place",
  15.5: "rail.stranded",
  17.1: "speed.living-zone-20",
  17.2: "speed.no-through-traffic; speed.no-engine-parking; speed.heavy-vehicle-parking",
  17.3: "speed.exit-yield",
  17.4: "speed.living-zone-20",
  18.1: "route.tram-priority",
  18.2: "route.bus-lane",
  18.3: "route.bus-starts",
  19.1: "lamp.dark-time-lights",
  19.2: "lamp.highbeam-switch",
  19.3: "lamp.parked-night-lights",
  19.4: "lamp.fog-lamps",
  19.5: "lamp.daytime-marking",
  19.6: "lamp.searchlight",
  19.7: "lamp.rear-fog-lamp",
  "19.10": "lamp.overtake-signal",
  19.11: "lamp.overtake-signal",
  20.1: "tow.driver-and-experience",
  20.2: "tow.people-in-towed",
  "20.2(1)": "tow.driver-and-experience",
  20.3: "tow.coupling-distance",
  20.4: "tow.forbidden-cases",
  21.1: "edu.off-road-first",
  21.2: "edu.instructor-and-documents",
  21.3: "edu.instructor-and-documents",
  21.4: "edu.age-and-forbidden-roads",
  21.5: "edu.training-vehicle",
  21.6: "edu.age-and-forbidden-roads",
  22.1: "carry.truck-driver-years",
  22.2: "carry.truck-bed-equipment",
  "22.2(1)": "carry.two-wheeler-years",
  22.3: "carry.seats-limit",
  22.4: "carry.instruct-before-moving",
  22.5: "carry.truck-bed-equipment",
  22.6: "carry.children-group",
  22.7: "carry.boarding-and-doors",
  22.8: "carry.truck-bed-equipment",
  22.9: "doc.child-restraint",
  23.1: "cargo.mass-and-axes",
  23.2: "cargo.control-and-conditions",
  23.3: "cargo.control-and-conditions",
  23.4: "cargo.oversize-marks",
  23.5: "cargo.heavy-and-dangerous",
  24.1: "bike.over-14-places",
  24.2: "bike.road-edge-when",
  "24.2(1)": "sim.pedestrian-surfaces; sim.road-edge-conditions",
  24.3: "bike.age-7-to-14",
  24.4: "bike.age-under-7",
  24.5: "bike.single-row; bike.columns",
  24.6: "sim.speed-and-pedestrians",
  "24.6(1)": "bike.cross-outside-yield",
  24.7: "moped.lane-and-shoulder",
  24.8: "moped.helmet-and-hands; bike.turn-and-crossing-bans",
  24.9: "bike.towing",
  "24.10": "bike.dark-time",
  24.11: "bike.zone-priority",
  25.1: "horse.age-14",
  25.2: "horse.one-row; horse.columns",
  25.3: "horse.limited-visibility",
  25.4: "horse.daylight-right-edge",
  25.5: "horse.railway-crossing",
  25.6: "horse.bans",
  26.1: "hours.break-45",
  26.2: "hours.daily-limit; hours.week-and-fortnight",
  26.3: "hours.daily-rest; hours.weekly-rest",
  26.4: "hours.extension-and-scope",
  16.1: "hw.who-forbidden; hw.trucks-second-lane; hw.stopping-and-gaps; hw.reversing-and-training",
  16.2: "hw.forced-stop",
  16.3: "hw.road-for-cars",
};

const rows = [];
let srcTotal = 0;
let taughtTotal = 0;
const titles = {
  1: "\u041e\u0431\u0449\u0438\u0435 \u043f\u043e\u043b\u043e\u0436\u0435\u043d\u0438\u044f",
  2: "\u041e\u0431\u0449\u0438\u0435 \u043e\u0431\u044f\u0437\u0430\u043d\u043d\u043e\u0441\u0442\u0438 \u0432\u043e\u0434\u0438\u0442\u0435\u043b\u0435\u0439",
  3: "\u041f\u0440\u0438\u043c\u0435\u043d\u0435\u043d\u0438\u0435 \u0441\u043f\u0435\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0445 \u0441\u0438\u0433\u043d\u0430\u043b\u043e\u0432",
  4: "\u041e\u0431\u044f\u0437\u0430\u043d\u043d\u043e\u0441\u0442\u0438 \u043f\u0435\u0448\u0435\u0445\u043e\u0434\u043e\u0432",
  5: "\u041e\u0431\u044f\u0437\u0430\u043d\u043d\u043e\u0441\u0442\u0438 \u043f\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u043e\u0432",
  6: "\u0421\u0438\u0433\u043d\u0430\u043b\u044b \u0441\u0432\u0435\u0442\u043e\u0444\u043e\u0440\u0430 \u0438 \u0440\u0435\u0433\u0443\u043b\u0438\u0440\u043e\u0432\u0449\u0438\u043a\u0430",
  7: "\u041f\u0440\u0438\u043c\u0435\u043d\u0435\u043d\u0438\u0435 \u0430\u0432\u0430\u0440\u0438\u0439\u043d\u043e\u0439 \u0441\u0438\u0433\u043d\u0430\u043b\u0438\u0437\u0430\u0446\u0438\u0438",
  8: "\u041d\u0430\u0447\u0430\u043b\u043e \u0434\u0432\u0438\u0436\u0435\u043d\u0438\u044f, \u043c\u0430\u043d\u0435\u0432\u0440\u0438\u0440\u043e\u0432\u0430\u043d\u0438\u0435",
  9: "\u0420\u0430\u0441\u043f\u043e\u043b\u043e\u0436\u0435\u043d\u0438\u0435 \u0422\u0421 \u043d\u0430 \u0434\u043e\u0440\u043e\u0433\u0435",
  10: "\u0421\u043a\u043e\u0440\u043e\u0441\u0442\u044c \u0434\u0432\u0438\u0436\u0435\u043d\u0438\u044f",
  11: "\u041e\u0431\u0433\u043e\u043d, \u043e\u043f\u0435\u0440\u0435\u0436\u0435\u043d\u0438\u0435, \u0432\u0441\u0442\u0440\u0435\u0447\u043d\u044b\u0439 \u0440\u0430\u0437\u0435\u0437\u0434",
  12: "\u041e\u0441\u0442\u0430\u043d\u043e\u0432\u043a\u0430 \u0438 \u0441\u0442\u043e\u044f\u043d\u043a\u0430",
  13: "\u041f\u0440\u043e\u0435\u0437\u0434 \u043f\u0435\u0440\u0435\u043a\u0440\u0435\u0441\u0442\u043a\u043e\u0432",
  14: "\u041f\u0435\u0448\u0435\u0445\u043e\u0434\u043d\u044b\u0435 \u043f\u0435\u0440\u0435\u0445\u043e\u0434\u044b \u0438 \u043c\u0435\u0441\u0442\u0430 \u043e\u0441\u0442\u0430\u043d\u043e\u0432\u043e\u043a",
  15: "\u0414\u0432\u0438\u0436\u0435\u043d\u0438\u0435 \u0447\u0435\u0440\u0435\u0437 \u0436/\u0434 \u043f\u0443\u0442\u0438",
  16: "\u0414\u0432\u0438\u0436\u0435\u043d\u0438\u0435 \u043f\u043e \u0430\u0432\u0442\u043e\u043c\u0430\u0433\u0438\u0441\u0442\u0440\u0430\u043b\u044f\u043c",
  17: "\u0414\u0432\u0438\u0436\u0435\u043d\u0438\u0435 \u0432 \u0436\u0438\u043b\u044b\u0445 \u0437\u043e\u043d\u0430\u0445",
  18: "\u041f\u0440\u0438\u043e\u0440\u0438\u0442\u0435\u0442 \u043c\u0430\u0440\u0448\u0440\u0443\u0442\u043d\u044b\u0445 \u0422\u0421",
  19: "\u0412\u043d\u0435\u0448\u043d\u0438\u0435 \u0441\u0432\u0435\u0442\u043e\u0432\u044b\u0435 \u043f\u0440\u0438\u0431\u043e\u0440\u044b",
  20: "\u0411\u0443\u043a\u0441\u0438\u0440\u043e\u0432\u043a\u0430",
  21: "\u0423\u0447\u0435\u0431\u043d\u0430\u044f \u0435\u0437\u0434\u0430",
  22: "\u041f\u0435\u0440\u0435\u0432\u043e\u0437\u043a\u0430 \u043b\u044e\u0434\u0435\u0439",
  23: "\u041f\u0435\u0440\u0435\u0432\u043e\u0437\u043a\u0430 \u0433\u0440\u0443\u0437\u043e\u0432",
  24: "\u0412\u0435\u043b\u043e\u0441\u0438\u043f\u0435\u0434\u0438\u0441\u0442\u044b / \u043c\u043e\u043f\u0435\u0434\u044b / \u0421\u0418\u041c",
  25: "\u0413\u0443\u0436\u0435\u0432\u044b\u0435 \u043f\u043e\u0432\u043e\u0437\u043a\u0438",
  26: "\u041d\u043e\u0440\u043c\u044b \u0432\u0440\u0435\u043c\u0435\u043d\u0438 \u0443\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u0438\u044f",
};
for (const n of chap.map((c) => c.n)) {
  const ids = Object.keys(srcClauses).filter((id) => srcClauses[id] === n);
  const t = ids.filter((id) => taught[id]);
  srcTotal += ids.length;
  taughtTotal += t.length;
  rows.push(
    `${n}. ${titles[n]} | ${ids.length} | ${t.length} | ${Math.round((t.length / ids.length) * 100)}% | ${t.join(", ")}`,
  );
}
rows.push(
  `TOTAL | ${srcTotal} | ${taughtTotal} | ${Math.round((taughtTotal / srcTotal) * 100)}%`,
);

const mappingText = Object.values(taught).join(" ");
const itemIdList = [];
for (const f of files) {
  const text = fs.readFileSync(`src/content/lessons/${f}`, "utf8");
  const arr = text.match(/itemIds:\s*\[([\s\S]*?)\]/);
  if (arr)
    for (const m of arr[1].matchAll(/"([\w.-]+)"/g)) itemIdList.push(m[1]);
}
const mappedItems = itemIdList.filter((id) => mappingText.includes(id));
const notFound = Object.keys(taught).filter((id) => !srcClauses[id]);
const out = [
  ...rows,
  "",
  `asset-drawn signs=${assetOnlySign.size} [${[...assetOnlySign].sort((a, b) => a.localeCompare(b, "en")).join(" ")}] asset-drawn markings=${assetOnlyMark.size} [${[...assetOnlyMark].sort((a, b) => a.localeCompare(b, "en")).join(" ")}]`,
  `items mapped to >=1 \u041f\u0414\u0414 clause=${mappedItems.length} of ${itemIdList.length}; unmapped: ${itemIdList.filter((id) => !mappingText.includes(id)).join(" ")}`,
  `sign prefixes: ${signPrefixes.join("; ")}`,
  `signs 1.x-7.x: src=${mainSrc} taught=${taughtMainSigns.length} overlap=${signOverlap.length} (${Math.round((signOverlap.length / mainSrc) * 100)}%)`,
  `taught signs list: ${taughtMainSigns.sort((a, b) => a.localeCompare(b, "en")).join(" ")}`,
  `plates 8.x: src=${platesSrc} taught=${taughtPlates.length} overlap=${plateOverlap.length} (${Math.round((plateOverlap.length / platesSrc) * 100)}%)`,
  `taught plates list: ${taughtPlates.sort((a, b) => a.localeCompare(b, "en")).join(" ")}`,
  `marking families: src=${markFams.size} (horiz ${[...markFams].filter((m) => m.startsWith("1.")).length}, vert ${[...markFams].filter((m) => m.startsWith("2.")).length}) taught families=${taughtMarkFams.size} overlap=${markOverlap.length} (${Math.round((markOverlap.length / markFams.size) * 100)}%)`,
  `taught marking families: ${[...taughtMarkFams].sort((a, b) => a.localeCompare(b, "en")).join(" ")}`,
  `marking src: ${[...markFams].sort((a, b) => a.localeCompare(b, "en")).join(" ")}`,
  `sign src list: ${mainSigns.sort((a, b) => a.localeCompare(b, "en")).join(" ")}`,
  `plates src list: ${plates.sort((a, b) => a.localeCompare(b, "en")).join(" ")}`,
  `taught ids not found in source: ${[...taughtMainSigns].filter((s) => !signSet.has(s)).join(" ") || "none"} | markings: ${[...taughtMarkFams].filter((f) => !markFams.has(f)).join(" ") || "none"}`,
  `mapping ids not present in source clauses: ${notFound.join(" ") || "none"}`,
];
fs.mkdirSync(".scratch", { recursive: true });
fs.writeFileSync(".scratch/coverage-report.txt", out.join("\n"), "utf8");
console.log(out.slice(0, 32).join("\n"));
console.log(`full report: .scratch/coverage-report.txt`);
