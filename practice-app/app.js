(function () {
  "use strict";

  const DATA = window.CERT_DATA;
  const LOGIC = window.CERT_LOGIC;
  const app = document.getElementById("app");
  const clock = document.getElementById("exam-clock");
  const clockValue = document.getElementById("clock-value");
  const HISTORY_KEY = "qiskit-cert-c1000-179-history-v1";
  const ACTIVE_KEY = "qiskit-cert-c1000-179-active-v1";
  const SEEN_KEY = "qiskit-cert-c1000-179-seen-v1";
  let state = null;
  let timerId = null;

  const escapeHtml = (value) => String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

  const domainById = (id) => DATA.domains.find((domain) => domain.id === id);
  const getHistory = () => JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  const saveHistory = (history) => localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  const getSeen = () => JSON.parse(localStorage.getItem(SEEN_KEY) || "[]");
  const markSeen = (mode) => localStorage.setItem(SEEN_KEY, JSON.stringify([...new Set([...getSeen(), mode])]));

  function modeDefinition(mode) {
    if (mode === "diagnostic") {
      return { mode, title: "Domain diagnostic", questions: DATA.diagnostic, timed: false, minutes: null };
    }
    const form = Number(mode.replace("mock-", ""));
    return {
      mode,
      form,
      title: `Timed Mock ${["A", "B", "C"][form]}`,
      questions: DATA.mocks[form],
      timed: true,
      minutes: DATA.exam.minutes
    };
  }

  function persistActive() {
    if (!state || state.submitted) return;
    localStorage.setItem(ACTIVE_KEY, JSON.stringify({
      mode: state.mode,
      answers: state.answers,
      flagged: [...state.flagged],
      current: state.current,
      startedAt: state.startedAt,
      endAt: state.endAt,
      firstAttempt: state.firstAttempt
    }));
  }

  function clearActive() {
    localStorage.removeItem(ACTIVE_KEY);
  }

  function activeAttempt() {
    try {
      const saved = JSON.parse(localStorage.getItem(ACTIVE_KEY) || "null");
      if (!saved || !modeDefinition(saved.mode)) return null;
      return saved;
    } catch (_error) {
      return null;
    }
  }

  function stopTimer() {
    if (timerId) window.clearInterval(timerId);
    timerId = null;
    clock.hidden = true;
    clock.classList.remove("warning", "critical");
  }

  function updateClock() {
    if (!state || !state.timed || state.submitted) return;
    const remaining = Math.max(0, state.endAt - Date.now());
    const totalSeconds = Math.ceil(remaining / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    clockValue.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    clock.classList.toggle("warning", remaining <= 10 * 60 * 1000);
    clock.classList.toggle("critical", remaining <= 2 * 60 * 1000);
    if (remaining <= 0) submitExam(true);
  }

  function startTimer() {
    if (!state.timed) return;
    clock.hidden = false;
    updateClock();
    if (state && !state.submitted) timerId = window.setInterval(updateClock, 1000);
  }

  function readiness(history) {
    return LOGIC.readiness(history);
  }

  function latestFor(mode, history) {
    return history.find((item) => item.mode === mode) || null;
  }

  function renderDashboard() {
    stopTimer();
    state = null;
    const history = getHistory();
    const gate = readiness(history);
    const active = activeAttempt();
    const practice = window.CERT_PRACTICE.dashboard();
    const modes = [
      ["diagnostic", "DIAGNOSTIC", "Domain diagnostic", "32 questions", "Untimed baseline with section analysis."],
      ["mock-0", "FORM A", "Timed Mock A", "68 questions / 90 minutes", "First protected readiness form."],
      ["mock-1", "FORM B", "Timed Mock B", "68 questions / 90 minutes", "Second distinct blueprint-matched form."],
      ["mock-2", "FORM C", "Timed Mock C", "68 questions / 90 minutes", "Final untouched readiness form."]
    ];
    app.innerHTML = `
      <section class="shell">
        <p class="eyebrow">Verified C1000-179 preparation</p>
        <h1>Practice the knowledge and the pressure.</h1>
        <p class="lead">Original Qiskit v2.X questions in a test-center-style environment. The live blueprint is 68 questions in 90 minutes, with 47 correct required to pass.</p>
        ${practice.notice}
        <div class="notice"><strong>Readiness gate:</strong> ${gate.ready ? "Met. You scored at least 85% on the first attempt of all three mocks." : "Not yet met. Score at least 85% on the first attempt of each untouched timed mock before booking."}</div>
        ${active ? `<div class="notice"><strong>Unfinished attempt:</strong> ${escapeHtml(modeDefinition(active.mode).title)} is saved locally. <button class="review-link" data-action="resume">Resume it</button>.</div>` : ""}
        <div class="dashboard-grid">
          ${modes.map(([mode, code, title, facts, description]) => {
            const latest = latestFor(mode, history);
            return `<button class="mode-card" data-start="${mode}">
              <span class="mode-code">${code}</span>
              <strong>${title}</strong>
              <span>${facts}</span>
              <span>${description}</span>
              <span class="status">${latest ? latest.abandoned ? "Latest: abandoned" : `Latest: ${latest.correct}/${latest.total} (${latest.percent}%)` : "Not attempted"}</span>
            </button>`;
          }).join("")}
          ${practice.cards}
          <button class="mode-card" data-view="study"><span class="mode-code">BLUEPRINT</span><strong>Study map</strong><span>Eight official domains</span><span>Objectives, APIs, weights, and primary documentation.</span><span class="status">Verified ${DATA.verifiedOn}</span></button>
          <button class="mode-card" data-view="history"><span class="mode-code">LOCAL RECORD</span><strong>Attempt history</strong><span>Scores and domain trends</span><span>Stored only in this browser.</span><span class="status">${history.length} attempt${history.length === 1 ? "" : "s"}</span></button>
        </div>
      </section>`;
    bindDashboard();
  }

  function bindDashboard() {
    app.querySelectorAll("[data-start]").forEach((button) => button.addEventListener("click", () => requestMode(button.dataset.start)));
    app.querySelectorAll("[data-view]").forEach((button) => button.addEventListener("click", () => {
      const view = button.dataset.view;
      if (view === "study") return renderStudyMap();
      if (view === "history") return renderHistory();
      const active = activeAttempt();
      if (active) return window.alert(`Finish or exit ${modeDefinition(active.mode).title} before practising.`);
      return window.CERT_PRACTICE.open(view);
    }));
    const resume = app.querySelector('[data-action="resume"]');
    if (resume) resume.addEventListener("click", resumeAttempt);
  }

  function requestMode(mode) {
    const active = activeAttempt();
    if (!LOGIC.canStartMode(active, mode)) {
      window.alert(`Finish or exit ${modeDefinition(active.mode).title} before starting another assessment.`);
      return;
    }
    if (active) return resumeAttempt();
    renderInstructions(mode);
  }

  function renderInstructions(mode) {
    const definition = modeDefinition(mode);
    const firstAttempt = definition.timed ? !getSeen().includes(mode) : !getHistory().some((item) => item.mode === mode);
    app.innerHTML = `
      <section class="shell instructions">
        <div>
          <p class="eyebrow">Candidate instructions</p>
          <h1>${escapeHtml(definition.title)}</h1>
          <p class="lead">Read these instructions before beginning. Once a timed form starts, its clock continues until submission or expiration.</p>
          <div class="notice"><strong>${firstAttempt ? "Untouched form." : "Previously attempted form."}</strong> ${firstAttempt && definition.timed ? "This first score counts toward the readiness gate." : definition.timed ? "Use this retake for learning; it no longer counts as untouched." : "Use the result to decide what to study first."}</div>
          <h2>During the assessment</h2>
          <p>Choose one answer for each item. You can move backward and forward, flag items for review, and use the navigator. Anything still flagged when you submit joins your mistake register as unsure, even if it is correct. No answer explanations appear before final submission.</p>
          <p>At the review screen, check unanswered and flagged items. Submission is final. Timed forms submit automatically at zero.</p>
          <h2>Practice integrity</h2>
          <p>Do not inspect the question source or documentation during a timed attempt. The real test is closed-book. This simulator never contacts IBM Quantum and cannot consume QPU time.</p>
          <div class="toolbar">
            <button class="btn" data-action="back">Back</button>
            <button class="btn primary" data-action="begin">Begin ${definition.timed ? "timed exam" : "diagnostic"}</button>
          </div>
        </div>
        <aside class="facts" aria-label="Assessment facts">
          <h2>Assessment facts</h2>
          <div class="fact"><span>Questions</span><strong>${definition.questions.length}</strong></div>
          <div class="fact"><span>Time allowed</span><strong>${definition.timed ? `${definition.minutes} minutes` : "Untimed"}</strong></div>
          <div class="fact"><span>Official pass reference</span><strong>${definition.timed ? `${DATA.exam.passingCorrect} / ${DATA.exam.questions}` : "Diagnostic only"}</strong></div>
          <div class="fact"><span>Answers visible</span><strong>After submission</strong></div>
        </aside>
      </section>`;
    app.querySelector('[data-action="back"]').addEventListener("click", renderDashboard);
    app.querySelector('[data-action="begin"]').addEventListener("click", () => beginAttempt(mode));
  }

  function beginAttempt(mode, saved) {
    const definition = modeDefinition(mode);
    const startedAt = saved?.startedAt || Date.now();
    const firstAttempt = saved?.firstAttempt ?? (definition.timed && !getSeen().includes(mode));
    if (definition.timed && !saved) markSeen(mode);
    state = {
      ...definition,
      answers: saved?.answers || Array(definition.questions.length).fill(null),
      flagged: new Set(saved?.flagged || []),
      current: saved?.current || 0,
      startedAt,
      endAt: definition.timed ? (saved?.endAt || startedAt + definition.minutes * 60 * 1000) : null,
      firstAttempt,
      submitted: false
    };
    persistActive();
    if (definition.timed && LOGIC.isExpired(state.endAt)) {
      submitExam(true);
      return;
    }
    startTimer();
    renderQuestion();
  }

  function resumeAttempt() {
    const saved = activeAttempt();
    if (!saved) return renderDashboard();
    beginAttempt(saved.mode, saved);
  }

  function renderQuestion() {
    const question = state.questions[state.current];
    const domain = domainById(question.domain);
    const answered = state.answers.filter((answer) => answer !== null).length;
    app.innerHTML = `
      <section class="exam-layout">
        <article class="question-pane">
          <div class="question-meta"><span>Question ${state.current + 1} of ${state.questions.length}</span><span>${answered} answered</span></div>
          <div class="progress-line"><span style="width:${((state.current + 1) / state.questions.length) * 100}%"></span></div>
          <p class="domain-label">${escapeHtml(domain.name)}</p>
          <h1 class="question-text">${escapeHtml(question.prompt)}</h1>
          ${question.code ? `<pre><code>${escapeHtml(question.code)}</code></pre>` : ""}
          <div class="options" role="radiogroup" aria-label="Answer choices">
            ${question.options.map((option, index) => `<label class="option ${state.answers[state.current] === index ? "selected" : ""}">
              <input type="radio" name="answer" value="${index}" ${state.answers[state.current] === index ? "checked" : ""}>
              <span><strong>${String.fromCharCode(65 + index)}.</strong> ${escapeHtml(option)}</span>
            </label>`).join("")}
          </div>
          <div class="question-actions">
            <div class="action-group">
              <button class="btn" data-action="previous" ${state.current === 0 ? "disabled" : ""}>Previous</button>
              <button class="btn" data-action="flag">${state.flagged.has(state.current) ? "Remove flag" : "Flag for review"}</button>
            </div>
            <div class="action-group">
              <button class="btn" data-action="review">Review all</button>
              <button class="btn primary" data-action="next">${state.current === state.questions.length - 1 ? "Review" : "Next"}</button>
            </div>
          </div>
        </article>
        ${navigatorHtml()}
      </section>`;
    bindQuestion();
    app.focus();
  }

  function navigatorHtml() {
    return `<aside class="navigator">
      <h2>Question navigator</h2>
      <div class="nav-key"><span class="key-item"><i class="key-box answered"></i>Answered</span><span class="key-item"><i class="key-box flagged"></i>Flagged</span></div>
      <div class="question-grid">${state.questions.map((_question, index) => {
        const classes = ["qnav"];
        if (state.answers[index] !== null) classes.push("answered");
        if (state.flagged.has(index)) classes.push("flagged");
        if (state.current === index) classes.push("current");
        return `<button class="${classes.join(" ")}" data-question="${index}" aria-label="Question ${index + 1}">${index + 1}</button>`;
      }).join("")}</div>
      <button class="btn" data-action="review">Review all questions</button>
      <button class="btn danger" data-action="abandon">Exit attempt</button>
    </aside>`;
  }

  function bindQuestion() {
    app.querySelectorAll('input[name="answer"]').forEach((input) => input.addEventListener("change", () => {
      state.answers[state.current] = Number(input.value);
      persistActive();
      renderQuestion();
    }));
    app.querySelectorAll("[data-question]").forEach((button) => button.addEventListener("click", () => {
      state.current = Number(button.dataset.question);
      persistActive();
      renderQuestion();
    }));
    app.querySelectorAll('[data-action="review"]').forEach((button) => button.addEventListener("click", renderReview));
    app.querySelector('[data-action="abandon"]').addEventListener("click", abandonAttempt);
    app.querySelector('[data-action="previous"]').addEventListener("click", () => move(-1));
    app.querySelector('[data-action="flag"]').addEventListener("click", () => {
      if (state.flagged.has(state.current)) state.flagged.delete(state.current); else state.flagged.add(state.current);
      persistActive();
      renderQuestion();
    });
    app.querySelector('[data-action="next"]').addEventListener("click", () => state.current === state.questions.length - 1 ? renderReview() : move(1));
  }

  function move(offset) {
    state.current = Math.max(0, Math.min(state.questions.length - 1, state.current + offset));
    persistActive();
    renderQuestion();
  }

  function abandonAttempt() {
    if (!window.confirm("Exit this attempt? A timed form will be recorded as abandoned and will no longer be untouched.")) return;
    if (state.timed) {
      const total = state.questions.length;
      const record = {
        id: `${Date.now()}-${state.mode}`,
        mode: state.mode,
        title: state.title,
        date: new Date().toISOString(),
        correct: 0,
        total,
        percent: 0,
        elapsedSeconds: Math.round((Date.now() - state.startedAt) / 1000),
        timedOut: false,
        abandoned: true,
        firstAttempt: state.firstAttempt,
        domainScores: DATA.domains.map((domain) => ({
          id: domain.id,
          correct: 0,
          total: state.questions.filter((question) => question.domain === domain.id).length,
          percent: 0
        }))
      };
      const history = getHistory();
      history.unshift(record);
      saveHistory(history);
    }
    stopTimer();
    clearActive();
    state = null;
    renderDashboard();
  }

  function renderReview() {
    persistActive();
    const unanswered = state.answers.filter((answer) => answer === null).length;
    app.innerHTML = `
      <section class="shell">
        <p class="eyebrow">Assessment review</p>
        <h1>Review before submission</h1>
        <p class="lead">${unanswered} unanswered and ${state.flagged.size} flagged. Submission cannot be undone.</p>
        <table class="review-table">
          <thead><tr><th>Question</th><th>Domain</th><th>Status</th><th>Review</th></tr></thead>
          <tbody>${state.questions.map((question, index) => `<tr>
            <td>${index + 1}</td><td>${escapeHtml(domainById(question.domain).name)}</td>
            <td>${state.answers[index] === null ? "Unanswered" : "Answered"}${state.flagged.has(index) ? " / Flagged" : ""}</td>
            <td><button class="review-link" data-question="${index}">Open</button></td>
          </tr>`).join("")}</tbody>
        </table>
        <div class="toolbar">
          <button class="btn" data-action="return">Return to questions</button>
          <button class="btn" data-action="abandon">Exit attempt</button>
          <button class="btn danger" data-action="submit">Submit final answers</button>
        </div>
      </section>`;
    app.querySelectorAll("[data-question]").forEach((button) => button.addEventListener("click", () => {
      state.current = Number(button.dataset.question);
      renderQuestion();
    }));
    app.querySelector('[data-action="return"]').addEventListener("click", renderQuestion);
    app.querySelector('[data-action="abandon"]').addEventListener("click", abandonAttempt);
    app.querySelector('[data-action="submit"]').addEventListener("click", () => {
      if (window.confirm(`Submit ${state.title}? You will not be able to change your answers.`)) submitExam(false);
    });
  }

  // Don't apply old answer indices to a revised or reordered form.
  function formKey(questions) {
    let hash = 2166136261;
    for (const char of JSON.stringify(questions)) {
      hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
    }
    return hash >>> 0;
  }

  // The selections stored with an attempt, or null if absent or from another version.
  function recordedAnswers(item) {
    const { questions } = modeDefinition(item.mode);
    const valid = item.formKey === formKey(questions)
      && Array.isArray(item.answers) && item.answers.length === questions.length
      && item.answers.every((a, i) => a === null || (Number.isInteger(a) && a >= 0 && a < questions[i].options.length));
    return valid ? item.answers : null;
  }

  function submitExam(timedOut) {
    if (!state || state.submitted) return;
    state.submitted = true;
    stopTimer();
    clearActive();
    const correct = state.questions.reduce((sum, question, index) => sum + (state.answers[index] === question.answer ? 1 : 0), 0);
    const total = state.questions.length;
    const percent = Math.round((correct / total) * 100);
    const elapsedSeconds = Math.round((Date.now() - state.startedAt) / 1000);
    const domainScores = DATA.domains.map((domain) => {
      const indices = state.questions.map((question, index) => question.domain === domain.id ? index : -1).filter((index) => index >= 0);
      const domainCorrect = indices.filter((index) => state.answers[index] === state.questions[index].answer).length;
      return { id: domain.id, correct: domainCorrect, total: indices.length, percent: Math.round((domainCorrect / indices.length) * 100) };
    });
    const record = {
      id: `${Date.now()}-${state.mode}`,
      mode: state.mode,
      title: state.title,
      date: new Date().toISOString(),
      correct, total, percent, elapsedSeconds, timedOut,
      abandoned: false,
      firstAttempt: state.firstAttempt,
      answers: state.answers.slice(),
      formKey: formKey(state.questions),
      domainScores
    };
    const history = getHistory();
    history.unshift(record);
    saveHistory(history);
    window.CERT_PRACTICE.recordForm(record, state.questions, state.answers, state.flagged);
    renderScore(record);
  }

  function renderScore(record) {
    const officialPass = state.timed ? record.correct >= DATA.exam.passingCorrect : null;
    const minutes = Math.floor(record.elapsedSeconds / 60);
    const seconds = record.elapsedSeconds % 60;
    app.innerHTML = `
      <section class="shell">
        <p class="eyebrow">Score report</p>
        <h1>${escapeHtml(record.title)}</h1>
        <div class="score-hero">
          <div class="score-number ${officialPass === null ? "" : officialPass ? "pass" : "fail"}">${record.percent}%<span>${record.correct} of ${record.total} correct</span></div>
          <div><h2>${officialPass === null ? "Diagnostic complete" : officialPass ? "Passing practice result" : "Below the official pass reference"}</h2>
            <p>${record.timedOut ? "Time expired and the form was submitted automatically." : `Completed in ${minutes}:${String(seconds).padStart(2, "0")}.`} ${state.timed ? `The live exam requires ${DATA.exam.passingCorrect} correct; your stronger readiness target remains 85%.` : "Use the domain report to choose your next study block."}</p>
          </div>
        </div>
        <h2>Performance by domain</h2>
        <div class="domain-bars">${record.domainScores.map((score) => `<div class="domain-row"><span>${escapeHtml(domainById(score.id).name)}</span><div class="bar"><span style="width:${score.percent}%"></span></div><strong>${score.percent}%</strong></div>`).join("")}</div>
        <div class="toolbar"><button class="btn primary" data-action="answers">Review answers</button><button class="btn" data-action="home">Return home</button></div>
        <div id="answer-review"></div>
      </section>`;
    app.querySelector('[data-action="home"]').addEventListener("click", renderDashboard);
    const review = app.querySelector('[data-action="answers"]');
    if (!state.answers) {
      if (state.timed) review.remove();
      else review.textContent = "Review current diagnostic key";
      app.querySelector("#answer-review").textContent = "Individual selections unavailable for this attempt or form version.";
    }
    review.addEventListener("click", renderAnswerReview);
  }

  function renderAnswerReview() {
    const container = document.getElementById("answer-review");
    container.innerHTML = `<h2>Answer explanations</h2><div class="explanation-list">${state.questions.map((question, index) => {
      const selected = state.answers?.[index];
      const correct = selected === question.answer;
      return `<article class="explanation ${!state.answers ? "" : correct ? "correct" : "incorrect"}">
        <p class="domain-label">Question ${index + 1} / ${escapeHtml(domainById(question.domain).name)}</p>
        <h3>${escapeHtml(question.prompt)}</h3>
        ${question.code ? `<pre><code>${escapeHtml(question.code)}</code></pre>` : ""}
        <p><strong>Your answer:</strong> ${selected === undefined ? "Not recorded" : selected === null ? "No answer" : `${String.fromCharCode(65 + selected)}. ${escapeHtml(question.options[selected])}`}</p>
        <p><strong>Correct answer:</strong> ${String.fromCharCode(65 + question.answer)}. ${escapeHtml(question.options[question.answer])}</p>
        <p>${escapeHtml(question.explanation)}</p>
        <a href="${escapeHtml(question.source)}" target="_blank" rel="noreferrer">Open authoritative documentation</a>
      </article>`;
    }).join("")}</div>`;
    container.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderStudyMap() {
    stopTimer();
    app.innerHTML = `<section class="shell"><p class="eyebrow">Official objective map</p><h1>C1000-179 blueprint</h1>
      <p class="lead">IBM publishes percentage weights, not guaranteed integer question counts. The allocation below is the closest 68-question practice form.</p>
      <table class="study-table"><thead><tr><th>Domain</th><th>Weight / allocation</th><th>Objectives</th><th>Qiskit surface</th><th>Primary source</th></tr></thead>
      <tbody>${DATA.domains.map((domain) => `<tr><td><strong>${escapeHtml(domain.name)}</strong></td><td>${domain.weight}% / ${domain.count}</td><td><ul>${domain.objectives.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></td><td>${domain.apis.map(escapeHtml).join(", ")}</td><td><a href="${domain.source}" target="_blank" rel="noreferrer">IBM documentation</a></td></tr>`).join("")}</tbody></table>
      <div class="notice"><strong>Scope boundary:</strong> Advanced QGSS material such as probabilistic error cancellation, custom noise learning, tensor-network reconstruction, and research optimization workflows is valuable but is not named in this published associate blueprint.</div>
      <div class="notice"><strong>Calibration check:</strong> before trusting the 85% gate, also take IBM's official sample test (linked from the <a href="https://www.ibm.com/training/certification/ibm-certified-quantum-computation-using-qiskit-v2x-developer-associate-C9008400" target="_blank" rel="noreferrer">certification page</a>). If your official-sample score runs well below your mock scores here, treat the mocks as optimistic and keep studying — the live exam leans harder on code reading than definitional recall.</div>
      <div class="toolbar"><button class="btn" data-action="home">Return home</button></div></section>`;
    app.querySelector('[data-action="home"]').addEventListener("click", renderDashboard);
  }

  const EXPORT_APP_ID = "qiskit-cert-c1000-179";

  function historyModeDefinitions() {
    const definitionFor = (questions) => ({
      total: questions.length,
      domainTotals: Object.fromEntries(DATA.domains.map((domain) => [
        domain.id,
        questions.filter((question) => question.domain === domain.id).length
      ]))
    });
    return {
      diagnostic: definitionFor(DATA.diagnostic),
      ...Object.fromEntries(DATA.mocks.map((questions, form) => [`mock-${form}`, definitionFor(questions)]))
    };
  }

  function exportHistory() {
    const payload = {
      app: EXPORT_APP_ID,
      version: 1,
      exportedOn: new Date().toISOString(),
      history: getHistory(),
      seen: getSeen(),
      practice: window.CERT_PRACTICE.exportData()
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `qiskit-cert-history-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function importHistoryFile(file, onDone) {
    const reader = new FileReader();
    reader.onload = () => {
      let payload;
      try {
        payload = JSON.parse(String(reader.result));
      } catch (error) {
        window.alert("Import failed: the file is not valid JSON.");
        return;
      }
      let validated;
      try {
        validated = LOGIC.validateHistoryExport(payload, EXPORT_APP_ID, historyModeDefinitions());
        if (payload.practice) window.CERT_PRACTICE.importData(payload.practice);
      } catch (error) {
        window.alert(`Import failed: ${error.message}`);
        return;
      }
      const result = LOGIC.mergeHistory(getHistory(), validated.history);
      saveHistory(result.history);
      const seen = new Set([...getSeen(), ...validated.seen]);
      localStorage.setItem(SEEN_KEY, JSON.stringify([...seen]));
      window.alert(`Import complete: ${result.added} new attempt${result.added === 1 ? "" : "s"} merged (${result.duplicates} already present). Untouched-form tracking updated.`);
      onDone();
    };
    reader.readAsText(file);
  }

  function renderHistory() {
    stopTimer();
    const history = getHistory();
    const gate = readiness(history);
    app.innerHTML = `<section class="shell"><p class="eyebrow">Stored on this device</p><h1>Attempt history</h1>
      <div class="notice"><strong>Readiness:</strong> ${gate.ready ? "Ready by the 85% x 3 untouched-form rule." : `First-attempt mock scores: ${gate.qualifying.map((score) => score === null ? "not taken" : `${score}%`).join(" / ")}.`}</div>
      ${history.length ? `<div class="history-list">${history.map((item) => `<div class="history-item"><div><strong>${escapeHtml(item.title)}${item.abandoned ? " / Abandoned" : ""}</strong><br><span>${new Date(item.date).toLocaleString()}</span></div><strong>${item.percent}%</strong><span>${item.correct}/${item.total}</span><span>${Math.floor(item.elapsedSeconds / 60)}:${String(item.elapsedSeconds % 60).padStart(2, "0")}</span></div>`).join("")}</div>` : `<div class="history-empty">No completed attempts yet.</div>`}
      <div class="toolbar"><button class="btn" data-action="home">Return home</button><button class="btn" data-action="export">Export history</button><button class="btn" data-action="import">Import history</button>${history.length ? `<button class="btn danger" data-action="clear">Clear history</button>` : ""}</div>
      <input type="file" accept="application/json,.json" data-role="import-file" hidden></section>`;
    app.querySelector('[data-action="home"]').addEventListener("click", renderDashboard);
    app.querySelectorAll(".history-item").forEach((row, index) => {
      const item = history[index];
      if (item.abandoned) return;
      const button = document.createElement("button");
      button.className = "review-link";
      button.textContent = "View report";
      button.addEventListener("click", () => {
        state = { ...modeDefinition(item.mode), submitted: true, answers: recordedAnswers(item) };
        renderScore(item);
        window.scrollTo(0, 0);
      });
      row.firstElementChild.append(document.createElement("br"), button);
    });
    app.querySelector('[data-action="export"]').addEventListener("click", exportHistory);
    const importInput = app.querySelector('[data-role="import-file"]');
    app.querySelector('[data-action="import"]').addEventListener("click", () => importInput.click());
    importInput.addEventListener("change", () => {
      if (importInput.files && importInput.files[0]) importHistoryFile(importInput.files[0], renderHistory);
    });
    const clear = app.querySelector('[data-action="clear"]');
    if (clear) clear.addEventListener("click", () => {
      if (window.confirm("Clear all history and reset untouched-form tracking? This cannot be undone.")) { localStorage.removeItem(HISTORY_KEY); localStorage.removeItem(SEEN_KEY); renderHistory(); }
    });
  }

  window.CERT_PRACTICE.init({
    home: renderDashboard,
    getHistory,
    recordedForm: (record) => {
      const answers = recordedAnswers(record);
      return answers && { questions: modeDefinition(record.mode).questions, answers };
    },
    submittedQuestions: () => [...new Set(getHistory().filter((item) => !item.abandoned).map((item) => item.mode))]
      .flatMap((mode) => modeDefinition(mode).questions)
  });
  renderDashboard();
})();

