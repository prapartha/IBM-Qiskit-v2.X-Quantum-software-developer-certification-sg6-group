import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const store = new Map();
const window = {};
const context = {
  window, console, Date, Math, JSON,
  document: { getElementById: () => ({}) },
  localStorage: { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)) }
};
vm.createContext(context);
for (const file of ["questions.js", "logic.js", "practice-bank.js", "practice-logic.js", "practice.js"]) {
  vm.runInContext(fs.readFileSync(new URL(`./${file}`, import.meta.url), "utf8"), context, { filename: file });
}
const { CERT_DATA: data, CERT_PRACTICE_BANK: bank, CERT_PRACTICE_LOGIC: L, CERT_PRACTICE: practice, CERT_LOGIC: logic } = window;
const domains = data.domains;
const at = (day, hour = 12) => new Date(2026, 0, day, hour).getTime();
const seeded = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

// --- Bank: valid, all eight domains, and disjoint from every app form.
assert.equal(bank.length, 29);
assert.equal(new Set(bank.map((q) => q.id)).size, 29);
const formQuestions = [...data.diagnostic, ...data.mocks.flat()];
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const formPrompts = new Set(formQuestions.map((q) => norm(q.prompt + (q.code || ""))));
bank.forEach((q) => {
  assert.equal(q.options.filter((o) => o.correct).length, q.choose, q.id);
  assert.ok(q.options.every((o) => o.reason.length > 5), `${q.id} needs a reason per option`);
  assert.ok(!formPrompts.has(norm(q.prompt + q.code)), `${q.id} repeats a form question`);
});
domains.forEach((d) => assert.ok(bank.some((q) => q.domain === d.id), `no drill for ${d.id}`));

// --- Register: opens on a miss or a guess, closes on two separate days.
let e = L.applyAnswer(undefined, { correct: true, sure: true, now: at(1) });
assert.equal(L.isOpen(e), false, "a sure correct answer opens nothing");
e = L.applyAnswer(undefined, { correct: true, sure: false, now: at(1) });
assert.equal(L.isOpen(e), true, "an unsure correct answer opens an entry");
e = L.applyAnswer({ ...e, note: "keep me" }, { correct: false, sure: true, now: at(1) });
assert.equal(e.due, at(1), "a miss is due at once");
assert.equal(e.note, "keep me");
e = L.applyAnswer(e, { correct: true, sure: true, now: at(1, 13) });
e = L.applyAnswer(e, { correct: true, sure: true, now: at(1, 14) });
assert.equal(e.streak, 1, "two correct answers on one day count once");
assert.equal(e.due, new Date(2026, 0, 2).getTime());
e = L.applyAnswer(e, { correct: true, sure: true, now: at(2) });
assert.equal(e.fixed, true);
assert.equal(L.isOpen(L.applyAnswer(e, { correct: false, sure: true, now: at(3) })), true, "a later miss reopens it");

// --- Statistics: first encounters and first completed forms only.
const zero = domains.map((d) => ({ id: d.id, correct: 0, total: 4, percent: 0 }));
const full = domains.map((d) => ({ id: d.id, correct: 4, total: 4, percent: 100 }));
const rec = (id, mode, day, domainScores, extra = {}) => ({ id, mode, date: new Date(at(day)).toISOString(), domainScores, abandoned: false, percent: 0, ...extra });
const stats = L.domainStats(domains, [rec("b", "diagnostic", 5, full), rec("a", "diagnostic", 1, zero), rec("c", "mock-0", 6, full, { abandoned: true })],
  [{ id: "x", domain: "run", correct: true, first: true, at: 1 }, { id: "x", domain: "run", correct: true, first: false, at: 2 }]);
assert.deepEqual({ ...stats.run }, { correct: 1, total: 5 });
const need = L.domainNeed(domains, L.domainStats(domains, [], []));
assert.equal(Object.entries(need).sort((a, b) => b[1] - a[1])[0][0], "create", "with no evidence, exam weight decides");

// --- Sets: no repeats, at most 60% due mistakes while unseen ones remain, weighted by need.
const items = Object.fromEntries(bank.slice(0, 12).map((q) => [q.id, L.applyAnswer(undefined, { correct: false, sure: true, now: at(1) })]));
for (let seed = 1; seed <= 300; seed += 1) {
  const set = L.pickSet(bank, items, need, 10, at(2), seeded(seed));
  assert.equal(set.length, 10);
  assert.equal(new Set(set.map((q) => q.id)).size, 10);
  assert.equal(set.filter((q) => items[q.id]).length, 6);
}
const tally = {};
const flat = domains.flatMap((d) => Array.from({ length: 30 }, (_, i) => ({ id: `${d.id}${i}`, domain: d.id })));
for (let seed = 1; seed <= 2000; seed += 1) L.pickSet(flat, {}, need, 1, at(2), seeded(seed * 7919)).forEach((q) => { tally[q.domain] = (tally[q.domain] || 0) + 1; });
assert.ok(Math.abs(tally.create / 2000 - 0.18) < 0.04 && Math.abs(tally.qasm / 2000 - 0.06) < 0.03, `weights not followed: ${JSON.stringify(tally)}`);

// --- Next step follows the gates in the study plan.
const step = (...h) => L.nextStep(h, logic.firstAttemptRecord);
const mock = (form, percent) => rec(`m${form}`, `mock-${form}`, 10 + form, full, { percent, firstAttempt: true });
const diag = (percent) => rec("d", "diagnostic", 1, full, { percent });
assert.match(step(), /diagnostic/);
assert.match(step(diag(60)), /75%/);
assert.match(step(diag(80)), /Take Mock A/);
assert.match(step(diag(80), mock(0, 80)), /85% gate/);
assert.match(step(diag(80), mock(0, 90)), /take Mock B/);
assert.match(step(diag(80), mock(0, 90), mock(1, 80)), /88% gate/);
assert.match(step(diag(80), mock(0, 90), mock(1, 90)), /paid assessment/);
assert.match(step(diag(80), mock(0, 90), mock(1, 90), mock(2, 80)), /90% gate/);

assert.match(step(diag(80), rec("m0", "mock-0", 10, full, { firstAttempt: true, abandoned: true })), /Mock A was exited.*Mock B/);

// --- Protection: a mock joins practice only after it is submitted.
let history = [];
const formOf = (mode) => (mode === "diagnostic" ? data.diagnostic : data.mocks[Number(mode.slice(-1))]);
practice.init({
  home() {}, getHistory: () => history,
  recordedForm: (r) => (r.answers ? { questions: formOf(r.mode), answers: r.answers } : null),
  submittedQuestions: () => [...new Set(history.filter((r) => !r.abandoned).map((r) => r.mode))].flatMap(formOf)
});
const available = () => Number(practice.dashboard().cards.match(/(\d+) questions available/)[1]);
assert.equal(available(), 29);
history = [rec("x", "mock-0", 1, zero, { abandoned: true })];
assert.equal(available(), 29, "an abandoned mock must stay out");
history = [rec("y", "diagnostic", 1, zero, { answers: data.diagnostic.map((q, i) => (i === 0 ? (q.answer + 1) % 4 : i === 1 ? null : q.answer)) })];
assert.equal(available(), 61);
assert.match(practice.dashboard().cards, /2 open \/ 2 due now/);
assert.match(practice.dashboard().cards, /2 open/, "the same form is not counted twice");
assert.equal(practice.exportData().items[data.diagnostic[1].id].reason, "Ran out of time");
// app.js must apply the same rule when it supplies the submitted questions.
assert.match(fs.readFileSync(new URL("./app.js", import.meta.url), "utf8"), /submittedQuestions: \(\) => \[\.\.\.new Set\(getHistory\(\)\.filter\(\(item\) => !item\.abandoned\)/);

// --- Moving between computers.
const mine = { ...L.EMPTY(), items: { q: { ...e, lastSeen: 5, note: "old" } }, log: [{ id: "q", domain: "run", at: 5 }], ingested: ["a"] };
const theirs = { ...L.EMPTY(), items: { q: { ...e, lastSeen: 9, note: "new" } }, log: [{ id: "q", domain: "run", at: 5 }, { id: "q", domain: "run", at: 9 }], ingested: ["a", "b"] };
const merged = L.mergePractice(mine, theirs);
assert.equal(merged.items.q.note, "new");
assert.equal(merged.log.length, 2);
assert.equal(merged.ingested.length, 2);
assert.throws(() => L.validatePractice({ version: 1, items: { q: {} }, ingested: [], log: [] }));
assert.throws(() => L.validatePractice({ version: 2 }));

console.log("Practice checks passed");
console.log("- 29 drills, every domain covered, none repeating a form question");
console.log("- register, scheduling, exam-weight sampling, and strategy gates");
console.log("- untouched and abandoned mocks stay out of practice");
