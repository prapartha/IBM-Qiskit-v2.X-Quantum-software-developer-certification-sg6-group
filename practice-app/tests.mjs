import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const source = fs.readFileSync(new URL("./questions.js", import.meta.url), "utf8");
const context = { globalThis: {} };
vm.createContext(context);
vm.runInContext(source, context, { filename: "questions.js" });
const data = context.globalThis.CERT_DATA;
const logicSource = fs.readFileSync(new URL("./logic.js", import.meta.url), "utf8");
vm.runInContext(logicSource, context, { filename: "logic.js" });
const logic = context.globalThis.CERT_LOGIC;

assert.ok(data, "Question data must export CERT_DATA");
assert.equal(data.exam.code, "C1000-179");
assert.equal(data.exam.questions, 68);
assert.equal(data.exam.minutes, 90);
assert.equal(data.exam.passingCorrect, 47);
assert.equal(data.domains.reduce((sum, domain) => sum + domain.weight, 0), 100);
assert.equal(data.domains.reduce((sum, domain) => sum + domain.count, 0), 68);
assert.equal(data.diagnostic.length, 32);
assert.equal(data.mocks.length, 3);

const allPrompts = new Set();
const allIds = new Set();
const forbidden = /real exam|actual exam question|brain dump|exam dump/i;
const codeAnswerPositions = [0, 0, 0, 0];
let codeQuestionCount = 0;
let uniquelyLongestAnswerCount = 0;

data.mocks.forEach((mock, form) => {
  assert.equal(mock.length, 68, `Mock ${form} must contain 68 questions`);
  const counts = Object.fromEntries(data.domains.map((domain) => [domain.id, 0]));
  const answerPositions = [0, 0, 0, 0];
  let formCodeQuestionCount = 0;
  let formRuntimeRestQuestionCount = 0;
  mock.forEach((question) => {
    counts[question.domain] += 1;
    answerPositions[question.answer] += 1;
    assert.equal(question.options.length, 4, `${question.id} must have four options`);
    assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < 4, `${question.id} answer must be valid`);
    assert.ok(question.prompt.length >= 18, `${question.id} prompt is too short`);
    assert.ok(question.explanation.length >= 20, `${question.id} explanation is too short`);
    assert.match(question.source, /^https:\/\//, `${question.id} needs an HTTPS source`);
    assert.ok(!forbidden.test(question.prompt), `${question.id} contains prohibited wording`);
    assert.ok(!allIds.has(question.id), `Duplicate ID ${question.id}`);
    allIds.add(question.id);
    const normalized = question.prompt.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    assert.ok(!allPrompts.has(normalized), `Duplicate prompt: ${question.prompt}`);
    allPrompts.add(normalized);
    if (question.code?.trim()) {
      formCodeQuestionCount += 1;
      codeQuestionCount += 1;
      codeAnswerPositions[question.answer] += 1;
    }
    if (question.source.includes("qiskit-runtime-rest")) {
      formRuntimeRestQuestionCount += 1;
    }
    const answerLength = question.options[question.answer].length;
    if (question.options.every((option, index) => index === question.answer || answerLength > option.length)) {
      uniquelyLongestAnswerCount += 1;
    }
  });
  data.domains.forEach((domain) => assert.equal(counts[domain.id], domain.count, `Mock ${form} ${domain.id} allocation`));
  answerPositions.forEach((count, index) => assert.ok(count >= 10, `Mock ${form} answer ${index} appears only ${count} times`));
  assert.equal(formCodeQuestionCount, 17, `Mock ${form} must contain 17 code-reading questions`);
  assert.ok(formRuntimeRestQuestionCount >= 1, `Mock ${form} must cover the Runtime REST API`);
});

assert.equal(codeQuestionCount, 51);
codeAnswerPositions.forEach((count, index) => {
  assert.ok(count >= 12 && count <= 13, `Code-question answer ${index} appears ${count} times`);
});
assert.ok(
  uniquelyLongestAnswerCount / 204 <= 0.45,
  "The correct answer is uniquely longest too often"
);

const diagnosticIds = new Set();
const diagnosticCounts = Object.fromEntries(data.domains.map((domain) => [domain.id, 0]));
data.diagnostic.forEach((question) => {
  diagnosticCounts[question.domain] += 1;
  assert.equal(question.options.length, 4);
  assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < 4);
  assert.ok(question.prompt.length >= 18);
  assert.ok(question.explanation.length >= 20);
  assert.ok(question.source.startsWith("https://"));
  assert.ok(!diagnosticIds.has(question.id), `Duplicate diagnostic ID ${question.id}`);
  diagnosticIds.add(question.id);
});
data.domains.forEach((domain) => assert.equal(diagnosticCounts[domain.id], 4, `Diagnostic ${domain.id} allocation`));
assert.ok(
  data.diagnostic.some((question) => question.source.includes("qiskit-runtime-rest")),
  "Diagnostic must cover the Runtime REST API"
);

assert.equal(allIds.size, 204);
assert.equal(allPrompts.size, 204);
assert.equal(diagnosticIds.size, 32);

const otherFirstPasses = [
  { mode: "mock-1", percent: 90, firstAttempt: true, date: "2026-01-01" },
  { mode: "mock-2", percent: 88, firstAttempt: true, date: "2026-01-01" }
];
const failedFirstThenPassed = [
  { mode: "mock-0", percent: 92, firstAttempt: false, date: "2026-01-02" },
  { mode: "mock-0", percent: 70, firstAttempt: true, date: "2026-01-01" },
  ...otherFirstPasses
];
assert.equal(logic.readiness(failedFirstThenPassed).ready, false, "A passing retake must not replace a failed first attempt");
const passedFirstThenFailed = [
  { mode: "mock-0", percent: 60, firstAttempt: false, date: "2026-01-02" },
  { mode: "mock-0", percent: 90, firstAttempt: true, date: "2026-01-01" },
  ...otherFirstPasses
];
assert.equal(logic.readiness(passedFirstThenFailed).ready, true, "A later retake must not revoke a passing first attempt");
assert.equal(logic.isExpired(1000, 1000), true);
assert.equal(logic.isExpired(1001, 1000), false);
assert.equal(logic.canStartMode(null, "mock-0"), true);
assert.equal(logic.canStartMode({ mode: "mock-0" }, "mock-0"), true);
assert.equal(logic.canStartMode({ mode: "mock-0" }, "mock-1"), false);

const modeDefinitions = {
  diagnostic: {
    total: data.diagnostic.length,
    domainTotals: Object.fromEntries(data.domains.map((domain) => [domain.id, 4]))
  },
  ...Object.fromEntries(data.mocks.map((mock, form) => [
    `mock-${form}`,
    {
      total: mock.length,
      domainTotals: Object.fromEntries(data.domains.map((domain) => [domain.id, domain.count]))
    }
  ]))
};
const makeRecord = (id, mode, date) => {
  const definition = modeDefinitions[mode];
  return {
    id,
    mode,
    title: mode === "diagnostic" ? "Domain diagnostic" : `Timed Mock ${mode.slice(-1)}`,
    date,
    correct: 0,
    total: definition.total,
    percent: 0,
    elapsedSeconds: 30,
    timedOut: false,
    abandoned: false,
    firstAttempt: mode.startsWith("mock-"),
    domainScores: Object.entries(definition.domainTotals).map(([domainId, total]) => ({
      id: domainId,
      correct: 0,
      total,
      percent: 0
    }))
  };
};
const validPayload = {
  app: "qiskit-cert-c1000-179",
  version: 1,
  history: [makeRecord("attempt-a", "mock-0", "2026-01-01T00:00:00.000Z")],
  seen: ["mock-0"]
};
assert.doesNotThrow(() => logic.validateHistoryExport(validPayload, validPayload.app, modeDefinitions));
const invalidCases = [
  [{ ...validPayload, app: "another-app" }, /different application/],
  [{ ...validPayload, version: 2 }, /version/],
  [{ ...validPayload, history: "not-an-array" }, /history array/],
  [{ ...validPayload, seen: ["mock-9"] }, /Unknown seen form/],
  [{ ...validPayload, history: [{ ...validPayload.history[0], mode: "mock-9" }] }, /unknown mode/],
  [{ ...validPayload, history: [{ ...validPayload.history[0], date: "not-a-date" }] }, /invalid date/],
  [{ ...validPayload, history: [{ ...validPayload.history[0], correct: 69 }] }, /correct-answer count/],
  [{ ...validPayload, history: [{ ...validPayload.history[0], percent: 100 }] }, /inconsistent percentage/],
  [{ ...validPayload, history: [{ ...validPayload.history[0], domainScores: validPayload.history[0].domainScores.slice(1) }] }, /number of domain scores/]
];
invalidCases.forEach(([payload, pattern]) => {
  assert.throws(() => logic.validateHistoryExport(payload, validPayload.app, modeDefinitions), pattern);
});

const existingRecord = makeRecord("attempt-a", "mock-0", "2026-01-01T00:00:00.000Z");
const newerRecord = makeRecord("attempt-b", "mock-1", "2026-01-02T00:00:00.000Z");
const mergeResult = logic.mergeHistory([existingRecord], [existingRecord, newerRecord]);
assert.equal(mergeResult.added, 1);
assert.equal(mergeResult.duplicates, 1);
assert.deepEqual(Array.from(mergeResult.history, (record) => record.id), ["attempt-b", "attempt-a"]);
assert.notEqual(mergeResult.history[1], existingRecord, "Merge must not reuse the existing record object");

const duplicateFirstAttempts = [
  { mode: "mock-0", percent: 95, firstAttempt: true, date: "2026-01-02" },
  { mode: "mock-0", percent: 60, firstAttempt: true, date: "2026-01-01" }
];
assert.equal(logic.firstAttemptRecord(duplicateFirstAttempts, "mock-0").percent, 60, "Merged first-attempt conflicts must use the earliest record");
console.log("Question-bank checks passed");
console.log(`- ${allIds.size} unique timed questions`);
console.log(`- ${data.diagnostic.length} diagnostic questions`);
console.log("- 3 forms x 68 questions, exact blueprint allocation");
console.log("- 17 code-reading questions per mock, with balanced answer positions");
console.log("- Runtime REST API covered in the diagnostic and every mock");
console.log("- answer positions balanced, sources present, no duplicate prompts");

