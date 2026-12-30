# How I would prepare, looking back

I passed the Qiskit v2.X exam (C1000-179) in December 2026. These are my own suggestions, shared here so that everyone can find them in one place.

I can't share anything about the actual exam questions or the assessment exam questions. IBM treats the exam content as confidential.

## 1) Booking

- Book the exam first, as I'm not sure how many slots may be available. I took it offline at a test centre to avoid any issues with technicalities.
- At a test centre, you can reschedule free of charge at least 48 hrs in advance.
- If you don't pass, you can retake it without any waiting period, but only 2 attempts are allowed within 30 days, and you pay for each attempt.
- Once you pass, you cannot retake the exam to improve your score.

Rules can change, so please check the [IBM certification FAQ](https://www.ibm.com/training/credentials/faq/) and the [Pearson test centre FAQ](https://www.pearsonvue.com/us/en/ibm/faqs-for-ibm-exams-delivered-in-test-centers.html) before booking. I last checked them on 30 December 2026.

## 2) Preparation

My initial intention was more towards learning and understanding everything in detail for my own work, using Gemini to fill the gaps in my understanding. In hindsight, if you're short on time and the exam is your main goal:

1. Go through the official sample exam questions first (linked from the [certification page](https://www.ibm.com/training/certification/ibm-certified-quantum-computation-using-qiskit-v2x-developer-associate-C9008400)), followed by relevant mock exams. I used the [community one by clausia](https://github.com/clausia/qiskit-v2.x-cert-practice-exam/blob/main/practice-exam-1.md).
2. Work backwards from these to understand the concepts being tested and the types of questions asked.
3. Use IBM's official study guide and the latest Qiskit Advocate syllabus PDF to go through the relevant topics. Prioritise topics based on their weightage if you're short on time.
4. Take the Pearson assessment exam (A1000-179) when you're reasonably well prepared. It helps to identify the remaining gaps. Buy it only when you're ready to sit for it, as you have limited time to complete it ([Pearson's FAQ](https://www.pearsonvue.com/us/en/ibm/faqs-non-proctored.html) says 72 hours; check what is shown when you buy it). If you buy it again, you get the same questions in a different order.
5. If you're using AI tools, cross-check with the official documentation, as they sometimes give you older versions of Qiskit syntax.

## 3) A few things worth keeping in memory

- Common trigonometric values
- Basic gates and their matrices. Each column of a gate matrix is the output for the corresponding computational basis state.
- Order of composition, tensor products, qubit ordering etc.

These two lessons are good for this:

- [Single systems](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information)
- [Multiple systems](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information)

All this helps with time management, which can be quite tight even if you know the concepts pretty well.

## 4) Practice app

There is a diagnostic, three mock exams and a few short quizzes in [practice-app](practice-app/). See its README for how to run it.
