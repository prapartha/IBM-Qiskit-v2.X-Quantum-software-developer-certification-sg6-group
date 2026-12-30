(function (root) {
  "use strict";

  // Scheduling for adaptive practice. Pure functions: no storage, no page.
  const DAYS_TO_FIX = 2; // sure and correct on this many different days

  const EMPTY = () => ({ version: 1, items: {}, ingested: [], log: [], examDate: "" });

  function dayKey(ms) {
    const d = new Date(ms);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function nextDay(ms) {
    const d = new Date(ms);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getTime();
  }

  const isOpen = (entry) => Boolean(entry && entry.inRegister && !entry.fixed);

  // A wrong answer or an unsure correct one opens a register entry. It closes
  // only after sure, correct answers on two different days.
  function applyAnswer(entry, { correct, sure, now }) {
    const next = { wrong: 0, right: 0, streak: 0, lastRightDay: "", due: now, inRegister: false, fixed: false, reason: "", note: "", ...entry, lastSeen: now };
    if (!correct) return { ...next, wrong: next.wrong + 1, streak: 0, lastRightDay: "", due: now, inRegister: true, fixed: false };
    next.right += 1;
    if (!sure) return { ...next, streak: 0, lastRightDay: "", due: nextDay(now), inRegister: true, fixed: false };
    if (isOpen(next) && next.lastRightDay !== dayKey(now)) {
      next.streak += 1;
      next.lastRightDay = dayKey(now);
      next.fixed = next.streak >= DAYS_TO_FIX;
    }
    return { ...next, due: nextDay(now) };
  }

  // Only first encounters count, so repeating a question cannot raise a score.
  function domainStats(domains, history, log) {
    const stats = Object.fromEntries(domains.map((d) => [d.id, { correct: 0, total: 0 }]));
    const modes = new Set();
    history.filter((r) => !r.abandoned).slice().sort((a, b) => Date.parse(a.date) - Date.parse(b.date)).forEach((record) => {
      if (modes.has(record.mode)) return;
      modes.add(record.mode);
      record.domainScores.forEach((score) => {
        if (!stats[score.id]) return;
        stats[score.id].correct += score.correct;
        stats[score.id].total += score.total;
      });
    });
    log.filter((e) => e.first && stats[e.domain]).forEach((e) => {
      stats[e.domain].correct += e.correct ? 1 : 0;
      stats[e.domain].total += 1;
    });
    return stats;
  }

  // Exam weight times estimated chance of a miss.
  function domainNeed(domains, stats) {
    return Object.fromEntries(domains.map((d) => {
      const s = stats[d.id];
      return [d.id, d.weight * (1 - (s.correct + 1) / (s.total + 2))];
    }));
  }

  function takeWeighted(questions, count, need, rng) {
    const left = questions.slice();
    const out = [];
    while (left.length && out.length < count) {
      const present = [...new Set(left.map((q) => q.domain))];
      let point = rng() * present.reduce((sum, id) => sum + need[id], 0);
      const domain = present.find((id) => (point -= need[id]) < 0) || present[present.length - 1];
      const candidates = left.filter((q) => q.domain === domain);
      const pick = candidates[Math.min(candidates.length - 1, Math.floor(rng() * candidates.length))];
      out.push(pick);
      left.splice(left.indexOf(pick), 1);
    }
    return out;
  }

  function dueQuestions(pool, items, now) {
    return pool.filter((q) => isOpen(items[q.id]) && items[q.id].due <= now);
  }

  // Up to 60% due mistakes, then unseen questions, then older ones.
  function pickSet(pool, items, need, count, now, rng) {
    const due = dueQuestions(pool, items, now)
      .sort((a, b) => need[b.domain] - need[a.domain] || items[b.id].wrong - items[a.id].wrong);
    const unseen = pool.filter((q) => !items[q.id]);
    const older = pool.filter((q) => items[q.id] && !isOpen(items[q.id]) && dayKey(items[q.id].lastSeen) !== dayKey(now));
    const set = due.slice(0, Math.ceil(count * 0.6));
    set.push(...takeWeighted(unseen, count - set.length, need, rng));
    set.push(...takeWeighted(older, count - set.length, need, rng));
    set.push(...due.slice(Math.ceil(count * 0.6)).slice(0, count - set.length));
    for (let i = set.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1));
      [set[i], set[j]] = [set[j], set[i]];
    }
    return set;
  }

  // The score gates, in order.
  function nextStep(history, firstAttemptRecord) {
    const done = history.filter((r) => r.mode === "diagnostic" && !r.abandoned).sort((a, b) => Date.parse(a.date) - Date.parse(b.date))[0];
    if (!done) return "Take the 32-question diagnostic, closed book, before any practice here. It shows where your marks are.";
    const [a, b, c] = [0, 1, 2].map((form) => firstAttemptRecord(history, `mock-${form}`));
    const names = ["A", "B", "C"];
    const lost = [a, b, c].findLastIndex((r) => r && r.abandoned);
    if (lost >= 0 && ![a, b, c].slice(lost + 1).some(Boolean)) {
      return `Mock ${names[lost]} was exited before you submitted it, so it can't count as an untouched score. ${lost < 2 ? `Repair your weak domains before you open Mock ${names[lost + 1]}.` : "Use IBM's paid assessment as your independent check."}`;
    }
    if (!a) return done.percent < 75 ? `Diagnostic: ${done.percent}%. Your plan asks for 75% before Mock A, so practise your weakest domains first.` : "Take Mock A, timed and closed book.";
    if (!b) return a.percent < 85 ? `Mock A: ${a.percent}%, below your 85% gate. Clear the mistake register before Mock B.` : "Clear your Mock A mistakes, then take Mock B.";
    if (!c) return b.percent < 88 ? `Mock B: ${b.percent}%, below your 88% gate. Clear the mistake register before going further.` : "Take IBM's paid assessment once, repair what it shows, then take Mock C.";
    return c.percent < 90 ? `Mock C: ${c.percent}%, below your 90% gate. Clear the mistake register and review the weak domains.` : "All three mock scores are recorded. Review your weak sections, then sit the exam.";
  }

  function validatePractice(data) {
    const ok = data && typeof data === "object" && data.version === 1
      && data.items && typeof data.items === "object" && !Array.isArray(data.items)
      && Array.isArray(data.ingested) && Array.isArray(data.log)
      && Object.values(data.items).every((e) => e && typeof e === "object"
        && ["wrong", "right", "streak", "due", "lastSeen"].every((k) => Number.isFinite(e[k]))
        && typeof e.reason === "string" && typeof e.note === "string")
      && data.log.every((e) => e && typeof e.id === "string" && typeof e.domain === "string" && Number.isFinite(e.at));
    if (!ok) throw new Error("The practice data in this file is not valid.");
    return data;
  }

  // Keep whichever copy of a question was seen last; never lose a log line.
  function mergePractice(mine, theirs) {
    const items = { ...mine.items };
    Object.entries(theirs.items).forEach(([id, entry]) => {
      if (!items[id] || entry.lastSeen > items[id].lastSeen) items[id] = { ...entry };
    });
    const key = (e) => `${e.id}|${e.at}`;
    const have = new Set(mine.log.map(key));
    return {
      version: 1, items,
      ingested: [...new Set([...mine.ingested, ...theirs.ingested])],
      log: [...mine.log, ...theirs.log.filter((e) => !have.has(key(e)))].sort((a, b) => a.at - b.at),
      examDate: mine.examDate || theirs.examDate || ""
    };
  }

  root.CERT_PRACTICE_LOGIC = { DAYS_TO_FIX, EMPTY, dayKey, nextDay, isOpen, applyAnswer, domainStats, domainNeed, dueQuestions, pickSet, nextStep, validatePractice, mergePractice };
})(typeof window !== "undefined" ? window : globalThis);
