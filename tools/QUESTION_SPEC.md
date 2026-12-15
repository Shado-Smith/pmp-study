# Question bank spec (PMP, 2026 Exam Content Outline)

The learner comes from sales/marketing and is also studying for CompTIA Security+. English is not their first language. They take the **PMP** exam (the version that started in July 2026). They use these questions every day in a study app.

## The exam (PMI PMP Examination Content Outline, 2026)

- 3 domains: **I. People 33%**, **II. Process 41%**, **III. Business Environment 26%**. 26 tasks.
- About 40% of questions use a **predictive** approach. About 60% use **agile/adaptive** or **hybrid** approaches.
- 180 questions (170 scored), 240 minutes. Most questions are situational: "What should the project manager do FIRST / NEXT / BEST?"
- Tasks (ids used in this app):
  - 1.1 Develop a common vision
  - 1.2 Manage conflicts
  - 1.3 Lead the project team
  - 1.4 Engage stakeholders
  - 1.5 Align stakeholder expectations
  - 1.6 Manage stakeholder expectations
  - 1.7 Help ensure knowledge transfer
  - 1.8 Plan and manage communication
  - 2.1 Develop an integrated project management plan and plan delivery
  - 2.2 Develop and manage project scope
  - 2.3 Help ensure value-based delivery
  - 2.4 Plan and manage resources
  - 2.5 Plan and manage procurement
  - 2.6 Plan and manage finance
  - 2.7 Plan and optimize quality
  - 2.8 Plan and manage schedule
  - 2.9 Evaluate project status
  - 2.10 Manage project closure
  - 3.1 Define and establish project governance
  - 3.2 Plan and manage project compliance
  - 3.3 Manage and control changes
  - 3.4 Remove impediments and manage issues
  - 3.5 Plan and manage risk
  - 3.6 Continuous improvement
  - 3.7 Support organizational change
  - 3.8 Evaluate external business environment changes

You may WebFetch the outline PDF to read the enablers under each task:
https://www.pmi.org/-/media/pmi/documents/public/pdf/certifications/new-pmp-examination-content-outline-2026.pdf

## File format (one JSON file, UTF-8)

```json
{
  "domain": "Process",
  "concepts": [
    {
      "obj": "2.8",
      "title": "Build and control the schedule",
      "points": [
        "The **critical path** is the longest path through the network. It sets the **shortest** project duration.",
        "... 3 to 5 points, one or two short sentences each, key terms in **bold** ..."
      ],
      "example": "One short real-world style example in 1-2 sentences.",
      "terms": [["SPI", "Schedule performance index (EV / PV)"], ["...", "..."]]
    }
  ],
  "questions": [
    {
      "id": "2.8-p01",
      "obj": "2.8",
      "set": "practice",
      "q": "Question stem.",
      "options": ["A", "B", "C", "D"],
      "answer": 2,
      "why": ["why option 0 is wrong", "why option 1 is wrong", "why option 2 is RIGHT", "why option 3 is wrong"],
      "source": {"title": "PMI Lexicon of Project Management Terms: critical path", "url": "https://www.pmi.org/pmbok-guide-standards/lexicon"}
    }
  ]
}
```

- `id`: `<obj>-p<NN>` for practice, `<obj>-v<NN>` for vault (e.g. `2.8-p01`, `2.10-v08`). Unique. 8 practice + 8 vault per task.
- `set`: `practice` (daily spaced repetition) or `vault` (never shown in daily review; used once each for an honest weekly score). Vault questions must test the same task with **different scenarios and wording** from the practice questions (not rephrased copies).
- `answer`: index 0-3 of the correct option. Spread positions evenly (each position about 25%).
- `why`: 4 entries, same order as `options`. Each wrong one says plainly why it is wrong *for this question* (often: "this is a good step, but not FIRST", or "this skips the change control process"). The right one says why it is right. 1-2 short sentences each, simple English (short sentences, common words, explain any acronym).
- `concepts`: exactly one card per task in your file. A 60-second read: 3-5 points + example, at most ~150 words total. `terms` optional (2-6 acronyms or key terms). Include the "PMI mindset" tip for that task when one exists.

## Quality rules (strict)

1. Exactly one option is clearly correct using **PMI's view** (2026 Exam Content Outline, PMBOK Guide 8th edition, Agile Practice Guide, Scrum Guide 2020, PMI Code of Ethics). If an expert could argue for two options, rewrite. In "FIRST/NEXT" questions, make the order of steps unambiguous.
2. At least **60%** of the questions are short situational scenarios ("A project manager...", "During sprint review...", "A key stakeholder..."), like the real exam. The rest are direct concept checks (including a few calculations where the task fits: EVM, critical path, float, PERT, communication channels, EMV, contract math). Stems 1-4 sentences.
3. Mix approaches: in each task about **40% predictive** and **60% agile or hybrid** settings, where the task fits.
4. Cover the enablers listed under each task broadly; do not write 5 questions on one term.
5. Distractors are real, plausible project management actions or terms, never silly. Typical PMP wrong answers: escalate to the sponsor too early, act without analysis, change the baseline without change control, let the PM decide alone where the team or product owner owns the decision, ignore the problem.
6. PMI mindset to follow: the PM is a **servant leader** and facilitator; **analyze/assess before acting**; talk to the person directly first; use the **plan** and **change control** in predictive work; in agile the **product owner** owns the backlog priority and the **team** self-manages; protect value and ethics; escalate only when it is outside the PM's authority.
7. The correct option must NOT usually be the longest. Keep options similar in length.
8. No "all of the above" / "none of the above". No trick negatives unless written as "Which ... is NOT ..." in capitals, and use these rarely (max 1 per task).
9. Math must be exactly right. Show the formula in the `why` of the right answer (e.g. "CPI = EV / AC = 80 / 100 = 0.8").
10. `source`: a trusted, stable public source that supports the correct answer. Use ONLY URLs from this list (the title can name the specific term or section):
    - PMI PMP Examination Content Outline 2026: https://www.pmi.org/-/media/pmi/documents/public/pdf/certifications/new-pmp-examination-content-outline-2026.pdf  (title like "PMP Exam Content Outline 2026: Domain II, Task 8")
    - PMI Lexicon of Project Management Terms: https://www.pmi.org/pmbok-guide-standards/lexicon  (title like "PMI Lexicon: earned value")
    - PMI PMBOK Guide (8th edition) page: https://www.pmi.org/standards/pmbok
    - PMI Code of Ethics and Professional Conduct: https://www.pmi.org/about/ethics/code
    - PMI: What's new in the PMP exam: https://www.pmi.org/certifications/project-management-pmp/new-exam
    - The 2020 Scrum Guide: https://scrumguides.org/scrum-guide.html
    - The Kanban Guide: https://kanbanguides.org/english/
    - Agile Manifesto: https://agilemanifesto.org/ ; Agile principles: https://agilemanifesto.org/principles.html
    - Agile Alliance Agile Glossary: https://www.agilealliance.org/agile101/agile-glossary/
    If nothing else fits, use the Exam Content Outline and name the task in the title.

## How to work

1. Write the file.
2. Run `python3 -I /home/claude/pmp-study/tools/validate.py <your file>` and fix every ERROR and WARN.
3. Self-audit as a strict exam reviewer: answer each question yourself without looking at `answer`, compare, and fix any mismatch or any question where two options could be right. Recompute every number. Check every `why` matches its option.
4. Write only your own file. Do not touch other files.
