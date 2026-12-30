(function (root) {
  "use strict";

  function firstAttemptRecord(history, mode) {
    const records = history.filter((record) => record.mode === mode);
    const explicit = records
      .filter((record) => record.firstAttempt === true)
      .sort((a, b) => String(a.date).localeCompare(String(b.date)))[0];
    if (explicit) return explicit;
    return records.slice().sort((a, b) => String(a.date).localeCompare(String(b.date)))[0] || null;
  }

  function readiness(history) {
    const qualifying = [0, 1, 2].map((form) => {
      const record = firstAttemptRecord(history, `mock-${form}`);
      return record ? record.percent : null;
    });
    return { qualifying, ready: qualifying.every((score) => score !== null && score >= 85) };
  }

  function isExpired(endAt, now = Date.now()) {
    return Number.isFinite(endAt) && endAt <= now;
  }

  function canStartMode(active, requestedMode) {
    return !active || active.mode === requestedMode;
  }

  function assertImport(condition, message) {
    if (!condition) throw new Error(message);
  }

  function validInteger(value, minimum, maximum) {
    return Number.isInteger(value) && value >= minimum && value <= maximum;
  }

  function validateHistoryExport(payload, appId, modeDefinitions) {
    assertImport(payload && typeof payload === "object" && !Array.isArray(payload), "The export must be a JSON object.");
    assertImport(payload.app === appId, "This file belongs to a different application.");
    assertImport(payload.version === 1, "This export version is not supported.");
    assertImport(Array.isArray(payload.history), "The export has no valid history array.");
    assertImport(Array.isArray(payload.seen), "The export has no valid untouched-form tracking array.");

    const modes = Object.keys(modeDefinitions);
    const mockModes = modes.filter((mode) => mode.startsWith("mock-"));
    payload.seen.forEach((mode) => assertImport(mockModes.includes(mode), `Unknown seen form: ${String(mode)}.`));
    assertImport(new Set(payload.seen).size === payload.seen.length, "The seen-form list contains duplicates.");

    const ids = new Set();
    payload.history.forEach((record, recordIndex) => {
      const label = `Attempt ${recordIndex + 1}`;
      assertImport(record && typeof record === "object" && !Array.isArray(record), `${label} is not an object.`);
      assertImport(typeof record.id === "string" && record.id.trim().length > 0, `${label} has no valid ID.`);
      assertImport(!ids.has(record.id), `${label} duplicates attempt ID ${record.id}.`);
      ids.add(record.id);
      assertImport(modes.includes(record.mode), `${label} has an unknown mode.`);
      assertImport(typeof record.title === "string" && record.title.trim().length > 0, `${label} has no title.`);
      assertImport(typeof record.date === "string" && Number.isFinite(Date.parse(record.date)), `${label} has an invalid date.`);

      const definition = modeDefinitions[record.mode];
      assertImport(record.total === definition.total, `${label} has the wrong question total.`);
      assertImport(validInteger(record.correct, 0, record.total), `${label} has an invalid correct-answer count.`);
      assertImport(record.percent === Math.round((record.correct / record.total) * 100), `${label} has an inconsistent percentage.`);
      assertImport(validInteger(record.elapsedSeconds, 0, Number.MAX_SAFE_INTEGER), `${label} has an invalid elapsed time.`);
      assertImport(typeof record.timedOut === "boolean", `${label} has an invalid timeout flag.`);
      assertImport(typeof record.abandoned === "boolean", `${label} has an invalid abandonment flag.`);
      assertImport(typeof record.firstAttempt === "boolean", `${label} has an invalid first-attempt flag.`);
      assertImport(Array.isArray(record.domainScores), `${label} has no domain scores.`);
      assertImport(record.domainScores.length === Object.keys(definition.domainTotals).length, `${label} has the wrong number of domain scores.`);

      const domainIds = new Set();
      record.domainScores.forEach((score) => {
        assertImport(score && typeof score === "object" && !Array.isArray(score), `${label} has an invalid domain score.`);
        assertImport(Object.hasOwn(definition.domainTotals, score.id), `${label} has an unknown domain.`);
        assertImport(!domainIds.has(score.id), `${label} repeats domain ${score.id}.`);
        domainIds.add(score.id);
        const expectedTotal = definition.domainTotals[score.id];
        assertImport(score.total === expectedTotal, `${label} has the wrong total for domain ${score.id}.`);
        assertImport(validInteger(score.correct, 0, score.total), `${label} has an invalid score for domain ${score.id}.`);
        assertImport(score.percent === Math.round((score.correct / score.total) * 100), `${label} has an inconsistent percentage for domain ${score.id}.`);
      });
      assertImport(record.domainScores.reduce((sum, score) => sum + score.correct, 0) === record.correct, `${label}'s domain scores do not match its total score.`);
    });

    return {
      history: payload.history.map((record) => ({ ...record, domainScores: record.domainScores.map((score) => ({ ...score })) })),
      seen: [...payload.seen]
    };
  }

  function mergeHistory(existingHistory, incomingHistory) {
    const merged = existingHistory.map((record) => ({ ...record }));
    const existingIds = new Set(merged.map((record) => record.id));
    let added = 0;
    for (const record of incomingHistory) {
      if (!existingIds.has(record.id)) {
        merged.push({ ...record, domainScores: record.domainScores.map((score) => ({ ...score })) });
        existingIds.add(record.id);
        added += 1;
      }
    }
    merged.sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
    return { history: merged, added, duplicates: incomingHistory.length - added };
  }

  const logic = { firstAttemptRecord, readiness, isExpired, canStartMode, validateHistoryExport, mergeHistory };
  root.CERT_LOGIC = logic;
  if (typeof module !== "undefined" && module.exports) module.exports = logic;
})(typeof window !== "undefined" ? window : globalThis);
