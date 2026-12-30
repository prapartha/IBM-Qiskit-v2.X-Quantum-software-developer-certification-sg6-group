(function () {
  "use strict";

  // Adaptive practice and the mistake register. Questions come only from the
  // drills and from forms already submitted, so an untouched or unfinished
  // mock is never shown here.
  const L = window.CERT_PRACTICE_LOGIC;
  const DATA = window.CERT_DATA;
  const KEY = "qiskit-cert-c1000-179-practice-v1";
  const PACE = Math.floor((DATA.exam.minutes * 60) / DATA.exam.questions);
  const REASONS = ["Didn't know the concept", "Wrong API detail", "Bit order", "Array shape", "Misread the question", "Ran out of time", "Guessed"];
  const app = document.getElementById("app");
  let hooks = null;
  let run = null;

  const esc = (v) => String(v).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
  const text = (v) => esc(v).replace(/`([^`]+)`/g, "<code>$1</code>");
  const domainName = (id) => DATA.domains.find((d) => d.id === id).name;
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

  function load() {
    try {
      return { ...L.EMPTY(), ...L.validatePractice(JSON.parse(localStorage.getItem(KEY) || "null") || L.EMPTY()) };
    } catch (_error) {
      // Keep an unreadable copy rather than overwrite it.
      localStorage.setItem(`${KEY}-unreadable`, localStorage.getItem(KEY) || "");
      return L.EMPTY();
    }
  }
  const save = (store) => localStorage.setItem(KEY, JSON.stringify(store));

  function fromForm(question) {
    return {
      id: question.id, domain: question.domain, prompt: question.prompt, code: question.code || "", choose: 1,
      explanation: question.explanation, source: question.source,
      keepOrder: question.options.some((o) => /above|none of/i.test(o)),
      options: question.options.map((o, i) => ({ text: o, correct: i === question.answer, reason: "" }))
    };
  }

  function pool() {
    return [...window.CERT_PRACTICE_BANK, ...hooks.submittedQuestions().map(fromForm)];
  }

  // Put one submitted form into the register. Flagged but correct counts as unsure.
  function ingest(store, id, date, questions, answers, flagged) {
    if (store.ingested.includes(id)) return;
    questions.forEach((q, i) => {
      const correct = answers[i] === q.answer;
      store.items[q.id] = L.applyAnswer(store.items[q.id], { correct, sure: !flagged.has(i), now: date });
      if (answers[i] === null) store.items[q.id].reason = "Ran out of time";
    });
    store.ingested.push(id);
  }

  function recordForm(record, questions, answers, flagged) {
    const store = load();
    ingest(store, record.id, Date.parse(record.date), questions, answers, flagged);
    save(store);
  }

  function sync() {
    const store = load();
    const before = store.ingested.length;
    hooks.getHistory().slice().sort((a, b) => Date.parse(a.date) - Date.parse(b.date)).forEach((record) => {
      const form = record.abandoned ? null : hooks.recordedForm(record);
      if (form) ingest(store, record.id, Date.parse(record.date), form.questions, form.answers, new Set());
    });
    if (store.ingested.length !== before) save(store);
    return store;
  }

  const openEntries = (store, questions) => questions.filter((q) => L.isOpen(store.items[q.id]));

  function daysLeft(store) {
    if (!store.examDate) return null;
    const [y, m, d] = store.examDate.split("-").map(Number);
    const today = new Date();
    return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())) / 86400000);
  }

  function dashboard() {
    const store = sync();
    const questions = pool();
    const open = openEntries(store, questions);
    const due = L.dueQuestions(questions, store.items, Date.now()).length;
    const left = daysLeft(store);
    const when = left === null ? "Exam date not set (set it in Adaptive practice)." : left > 0 ? `${plural(left, "day")} until your exam.` : left === 0 ? "Your exam is today." : "Your saved exam date has passed.";
    return {
      notice: `<div class="notice"><strong>Next step:</strong> ${esc(L.nextStep(hooks.getHistory(), window.CERT_LOGIC.firstAttemptRecord))} <span class="when">${when}</span></div>`,
      cards: `
        <button class="mode-card" data-view="practice"><span class="mode-code">ADAPTIVE</span><strong>Adaptive practice</strong><span>Short sets, answers shown at once</span><span>Your due mistakes first, then your weakest high-weight domains. Never uses an untouched mock.</span><span class="status">${plural(questions.length, "question")} available</span></button>
        <button class="mode-card" data-view="mistakes"><span class="mode-code">MISTAKES</span><strong>Mistake register</strong><span>Every miss and every guess</span><span>An entry closes after ${L.DAYS_TO_FIX} sure, correct answers on different days.</span><span class="status">${open.length} open / ${due} due now</span></button>`
    };
  }

  function domainTable(store) {
    const stats = L.domainStats(DATA.domains, hooks.getHistory(), store.log);
    const need = L.domainNeed(DATA.domains, stats);
    const rows = DATA.domains.slice().sort((a, b) => need[b.id] - need[a.id]);
    return `<table class="review-table"><thead><tr><th>Domain, most useful first</th><th>Exam weight</th><th>First attempts so far</th></tr></thead><tbody>${rows.map((d) => {
      const s = stats[d.id];
      return `<tr><td>${esc(d.name)}</td><td>${d.weight}%</td><td>${s.total ? `${s.correct} of ${s.total} correct` : "No evidence yet"}</td></tr>`;
    }).join("")}</tbody></table>`;
  }

  function renderHome() {
    run = null;
    const store = sync();
    const questions = pool();
    const due = L.dueQuestions(questions, store.items, Date.now()).length;
    const noDiagnostic = !hooks.getHistory().some((r) => r.mode === "diagnostic" && !r.abandoned);
    app.innerHTML = `<section class="shell"><p class="eyebrow">Learn, not measure</p><h1>Adaptive practice</h1>
      <p class="lead">You get the answer and the reason straight after each question. These scores don't count toward your readiness gates: only first attempts at the timed mocks do.</p>
      ${noDiagnostic ? `<div class="notice"><strong>Take the diagnostic first if you can.</strong> Practising beforehand makes its result look better than your real starting point.</div>` : ""}
      <div class="toolbar"><button class="btn primary" data-count="10">Start 10 questions</button><button class="btn" data-count="5">Quick 5</button><button class="btn" data-count="20">Long 20</button></div>
      <p class="practice-note">${due} due from the mistake register. ${questions.length} questions available: ${window.CERT_PRACTICE_BANK.length} drills${questions.length > window.CERT_PRACTICE_BANK.length ? " plus the forms you have submitted" : ". Forms join after you submit them"}.</p>
      <h2>Where practice helps most</h2>
      <p>Order = exam weight × estimated chance of a miss. Repeats don't raise these scores.</p>
      ${domainTable(store)}
      <p class="exam-date"><label>Exam date <input type="date" data-role="exam-date" value="${esc(store.examDate || "")}"></label></p>
      <div class="toolbar"><button class="btn" data-action="mistakes">Mistake register</button><button class="btn" data-action="home">Return home</button></div></section>`;
    app.querySelectorAll("[data-count]").forEach((b) => b.addEventListener("click", () => start(Number(b.dataset.count))));
    app.querySelector('[data-action="mistakes"]').addEventListener("click", renderMistakes);
    app.querySelector('[data-action="home"]').addEventListener("click", hooks.home);
    app.querySelector('[data-role="exam-date"]').addEventListener("change", (event) => {
      const latest = load();
      latest.examDate = event.target.value;
      save(latest);
    });
    window.scrollTo(0, 0);
  }

  function start(count, only) {
    const store = sync();
    const questions = pool();
    const need = L.domainNeed(DATA.domains, L.domainStats(DATA.domains, hooks.getHistory(), store.log));
    const set = only ? only.slice(0, count) : L.pickSet(questions, store.items, need, count, Date.now(), Math.random);
    if (!set.length) {
      window.alert("Nothing is due, and you have already seen every available question today. Come back tomorrow, or take the next form.");
      return;
    }
    run = { set, index: 0, results: [] };
    renderQuestion();
  }

  function renderQuestion() {
    const q = run.set[run.index];
    if (!q) return renderSummary();
    const options = q.options.slice();
    if (!q.keepOrder) {
      for (let i = options.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [options[i], options[j]] = [options[j], options[i]];
      }
    }
    const started = Date.now();
    const words = ["", "ONE", "TWO", "THREE"];
    app.innerHTML = `<section class="shell practice">
      <div class="question-meta"><span>Practice ${run.index + 1} of ${run.set.length}</span><span>Exam pace: ${PACE} seconds</span></div>
      <div class="progress-line"><span style="width:${((run.index + 1) / run.set.length) * 100}%"></span></div>
      <p class="domain-label">${esc(domainName(q.domain))}</p>
      <h1 class="question-text">${text(q.prompt)}</h1>
      ${q.code ? `<pre><code>${esc(q.code)}</code></pre>` : ""}
      <p><strong>Choose ${words[q.choose]}.</strong></p>
      <div class="options">${options.map((o, i) => `<label class="option"><input type="${q.choose > 1 ? "checkbox" : "radio"}" name="practice-answer" value="${i}"><span><strong>${String.fromCharCode(65 + i)}.</strong> ${text(o.text)}</span></label>`).join("")}</div>
      <div class="question-actions"><div class="action-group"><button class="btn" data-action="stop">Stop here</button></div>
        <div class="action-group"><button class="btn" data-sure="no" disabled>Not sure: check</button><button class="btn primary" data-sure="yes" disabled>I'm sure: check</button></div></div>
      <div id="feedback" aria-live="polite"></div></section>`;
    const inputs = [...app.querySelectorAll('input[name="practice-answer"]')];
    const checks = [...app.querySelectorAll("[data-sure]")];
    inputs.forEach((input) => input.addEventListener("change", () => {
      const chosen = inputs.filter((i) => i.checked);
      if (chosen.length > q.choose) input.checked = false;
      inputs.forEach((i) => i.closest(".option").classList.toggle("selected", i.checked));
      checks.forEach((b) => { b.disabled = inputs.filter((i) => i.checked).length !== q.choose; });
    }));
    checks.forEach((b) => b.addEventListener("click", () => {
      const chosen = new Set(inputs.filter((i) => i.checked).map((i) => Number(i.value)));
      check(q, options, chosen, b.dataset.sure === "yes", Math.round((Date.now() - started) / 1000), inputs, checks);
    }));
    app.querySelector('[data-action="stop"]').addEventListener("click", renderSummary);
    window.scrollTo(0, 0);
  }

  function check(q, options, chosen, sure, seconds, inputs, checks) {
    const correct = options.every((o, i) => o.correct === chosen.has(i));
    const store = load();
    const first = !store.items[q.id];
    const now = Date.now();
    store.items[q.id] = L.applyAnswer(store.items[q.id], { correct, sure, now });
    store.log.push({ id: q.id, domain: q.domain, correct, sure, seconds, first, at: now });
    save(store);
    run.results.push({ q, correct, sure, seconds });
    inputs.forEach((i) => { i.disabled = true; });
    checks.forEach((b) => { b.disabled = true; });
    options.forEach((o, i) => {
      const label = inputs[i].closest(".option");
      if (o.correct) label.classList.add("is-right");
      else if (chosen.has(i)) label.classList.add("is-wrong");
      const mark = document.createElement("span");
      mark.className = "option-why";
      mark.innerHTML = `<strong>${o.correct ? "✓ Correct" : chosen.has(i) ? "✗ Not correct" : "Not correct"}</strong>${o.reason ? ` ${text(o.reason)}` : ""}`;
      label.append(mark);
    });
    const entry = store.items[q.id];
    const status = !L.isOpen(entry)
      ? entry.fixed ? "Closed in your mistake register." : ""
      : !correct ? "Added to your mistake register." : !sure ? "Correct, but you weren't sure, so it stays in the register." : `Good. One more sure, correct answer on another day closes it.`;
    const box = document.getElementById("feedback");
    box.innerHTML = `<div class="explanation ${correct ? "correct" : "incorrect"}">
      <h2>${correct ? "Correct" : "Not correct"}</h2>
      <p>${seconds} seconds${seconds > PACE ? `, slower than the ${PACE}-second exam pace` : ""}. ${status}</p>
      ${q.explanation ? `<p>${text(q.explanation)}</p>` : ""}
      ${q.source ? `<p><a href="${esc(q.source)}" target="_blank" rel="noreferrer">Open the documentation</a></p>` : ""}
      ${L.isOpen(entry) && !(correct && sure) ? noteForm(q.id, entry) : ""}</div>
      <div class="toolbar"><button class="btn primary" data-action="next">${run.index === run.set.length - 1 ? "See summary" : "Next question"}</button></div>`;
    bindNotes(box);
    const next = box.querySelector('[data-action="next"]');
    next.addEventListener("click", () => { run.index += 1; renderQuestion(); });
    next.focus({ preventScroll: true });
    box.scrollIntoView({ block: "nearest" });
  }

  function noteForm(id, entry) {
    return `<div class="note-form" data-note="${esc(id)}">
      <label>What went wrong? <select data-field="reason"><option value="">Choose…</option>${REASONS.map((r) => `<option${entry.reason === r ? " selected" : ""}>${esc(r)}</option>`).join("")}</select></label>
      <label>The rule, in your own words <textarea data-field="note" rows="2" maxlength="500">${esc(entry.note)}</textarea></label></div>`;
  }

  function bindNotes(container) {
    container.querySelectorAll("[data-note]").forEach((form) => form.querySelectorAll("[data-field]").forEach((field) => field.addEventListener("change", () => {
      const store = load();
      if (!store.items[form.dataset.note]) return;
      store.items[form.dataset.note][field.dataset.field] = field.value;
      save(store);
    })));
  }

  function renderSummary() {
    const results = run ? run.results : [];
    run = null;
    if (!results.length) return renderHome();
    const right = results.filter((r) => r.correct).length;
    const sureWrong = results.filter((r) => r.sure && !r.correct);
    const slow = results.filter((r) => r.seconds > PACE).length;
    app.innerHTML = `<section class="shell"><p class="eyebrow">Practice summary</p><h1>${right} of ${results.length} correct</h1>
      <p class="lead">${sureWrong.length ? `${plural(sureWrong.length, "answer")} you were sure about ${sureWrong.length === 1 ? "was" : "were"} wrong. Start with ${sureWrong.length === 1 ? "that" : "those"}: confident mistakes cost the most.` : "No confident mistakes."} ${slow ? `${plural(slow, "answer")} took longer than exam pace.` : "Every answer was within exam pace."}</p>
      <table class="review-table"><thead><tr><th>Question</th><th>Domain</th><th>Result</th><th>Time</th></tr></thead><tbody>${results.map((r) => `<tr><td>${text(r.q.prompt)}</td><td>${esc(domainName(r.q.domain))}</td><td>${r.correct ? "Correct" : "Not correct"}${r.sure ? "" : ", unsure"}</td><td>${r.seconds} s</td></tr>`).join("")}</tbody></table>
      <div class="toolbar"><button class="btn primary" data-action="again">Another set</button><button class="btn" data-action="mistakes">Mistake register</button><button class="btn" data-action="home">Return home</button></div></section>`;
    app.querySelector('[data-action="again"]').addEventListener("click", renderHome);
    app.querySelector('[data-action="mistakes"]').addEventListener("click", renderMistakes);
    app.querySelector('[data-action="home"]').addEventListener("click", hooks.home);
    window.scrollTo(0, 0);
  }

  function renderMistakes() {
    run = null;
    const store = sync();
    const questions = pool();
    const now = Date.now();
    const open = openEntries(store, questions).sort((a, b) => store.items[b.id].wrong - store.items[a.id].wrong || store.items[a.id].due - store.items[b.id].due);
    const due = open.filter((q) => store.items[q.id].due <= now);
    const closed = questions.filter((q) => store.items[q.id]?.fixed).length;
    const counts = REASONS.map((r) => [r, open.filter((q) => store.items[q.id].reason === r).length]).filter(([, n]) => n).sort((a, b) => b[1] - a[1]);
    app.innerHTML = `<section class="shell"><p class="eyebrow">What to repair</p><h1>Mistake register</h1>
      <p class="lead">${open.length} open, ${due.length} due now, ${closed} closed. An entry closes after ${L.DAYS_TO_FIX} sure, correct answers on different days.</p>
      ${counts.length ? `<p><strong>Why you miss them:</strong> ${counts.map(([r, n]) => `${esc(r)} (${n})`).join(", ")}.</p>` : ""}
      <div class="toolbar"><button class="btn primary" data-action="due" ${due.length ? "" : "disabled"}>Practise the ${due.length} due now</button><button class="btn" data-action="practice">Adaptive practice</button><button class="btn" data-action="home">Return home</button></div>
      ${open.length ? `<div class="explanation-list">${open.map((q) => {
        const e = store.items[q.id];
        return `<article class="explanation incorrect"><p class="domain-label">${esc(domainName(q.domain))}</p><h3>${text(q.prompt)}</h3>
          <p>${e.wrong ? `Missed ${plural(e.wrong, "time")}.` : "Correct, but unsure."} ${e.streak ? "One sure, correct answer so far. " : ""}${e.due <= now ? "Due now." : "Due tomorrow."}</p>${noteForm(q.id, e)}</article>`;
      }).join("")}</div>` : `<div class="history-empty">Nothing here yet. Misses and unsure answers appear after practice or a submitted form.</div>`}</section>`;
    bindNotes(app);
    app.querySelector('[data-action="due"]').addEventListener("click", () => start(20, due));
    app.querySelector('[data-action="practice"]').addEventListener("click", renderHome);
    app.querySelector('[data-action="home"]').addEventListener("click", hooks.home);
    window.scrollTo(0, 0);
  }

  window.CERT_PRACTICE = {
    init: (h) => { hooks = h; },
    dashboard, recordForm,
    open: (view) => (view === "mistakes" ? renderMistakes() : renderHome()),
    exportData: load,
    importData: (data) => save(L.mergePractice(load(), L.validatePractice(data)))
  };
})();
