# Qiskit v2.X practice app

A small offline app to practise for the IBM Certified Quantum Computation using Qiskit v2.X Developer - Associate exam (C1000-179).

**Please read first**

- This is an independent study tool, not affiliated with or endorsed by IBM or Pearson VUE.
- It has no actual, recalled or copied exam or assessment questions. The questions were written from the public exam objectives and the official documentation.
- It was built with the help of AI tools. The code questions and drills were checked by running them on Qiskit 2.3.1, but mistakes are still possible. If an answer looks wrong, trust the official documentation and open an issue here.
- The questions are for revision. For the style of the questions, IBM's official sample is a better guide than these mocks.

## How to run it

1. On the main page of this repository, click **Code**, then **Download ZIP**, and extract it.
2. Open `practice-app/index.html` in your browser.

No server, IBM account or internet connection is needed. Your scores stay in your own browser.

## What is in it

- **Diagnostic:** 32 untimed questions, to find your weak sections. Start here.
- **Mock A, B and C:** 68 questions in 90 minutes each. Your first attempt at each one tells you the most.
- The app shows a strict "85% before booking" gate. That was my own target; the pass mark is 47 out of 68, and I would still book your date early.
- **Adaptive practice:** short sets with the answer and reason after each question.
- **Mistake register:** keeps track of what you got wrong.
- **Picture quiz:** open `picture-quiz.html` for circuit, plot and "choose two" questions.
- **Drills:** `drills/` has written question sets, with separate answer keys.
- **Notes:** `notes/OPENQASM_REST.md` covers OpenQASM and the Runtime REST API.

[SOURCES.md](SOURCES.md) lists the exam sections, their weights and the documentation used.

## Checking the app

```
node tests.mjs
node practice.tests.mjs
python verify_qiskit.py
```
