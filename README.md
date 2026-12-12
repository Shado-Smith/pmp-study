# PMP Coach

A daily study coach for the PMI **PMP** exam, built on the **2026 Exam Content Outline** (in effect from July 2026). You press one button and it picks what you study. It works like Security+ Coach (`secplus-study`).

- **Today button:** a 60-second lesson for each new task, then review of old mistakes, then new questions.
- **Spaced repetition:** a missed question comes back after 1 day, then 3, 7, 14, 30 and 60 days.
- **Weekly fresh check:** 10 questions you have never seen. Only these make your **practice score**, weighted like the real exam (People 33 / Process 41 / Business Environment 26).
- **Streak:** a 3-question "Just 2 minutes" check-in keeps your streak. One missed day per week is covered by a freeze.
- **Pace bar:** 150 hours from 14 Dec 2026 to the exam on 30 Jun 2027 (about 5.3 h a week). Change the date and hours in Settings.
- **Prep course hours:** PMI asks for 35 contact hours of project management education before you apply. Log prep course time and the app counts it.
- **Sync:** your computers share progress through the private `pmp-progress` repo.
- Works offline, and installs as an app. **Cost: $0.** No paid services, no build step, no external scripts.

## Use it

1. Open the GitHub Pages link: `https://shado-smith.github.io/pmp-study/`
2. Install it. In Chrome or Edge, click the install icon at the right end of the address bar.
3. On each computer, go to **Settings > Sync between your computers** and follow the 5 steps there. You need one fine-grained token with access to `pmp-progress` only, and only **Contents: Read and write**.

## Privacy and security

- The token is never in this code. You paste it on your own computer, and it stays in that browser's storage. **Settings > Remove token** deletes it.
- The page's Content-Security-Policy lets it connect only to itself and `api.github.com`. It loads no third-party scripts, fonts or CDNs.
- Each computer writes only its own file, `devices/<id>.json`, in the progress repo, and merges all files by event id, so a sync can never delete study history.
- **Settings > Backup** saves and loads a JSON file. This always works, even without sync.

## Questions

Question files are in `data/questions/bank-*.json`: all 26 tasks of the 2026 outline, 16 questions each (8 practice + 8 vault, 416 in total), and one lesson card each. Most questions are situational ("What should the project manager do FIRST?"), with a mix of predictive, agile and hybrid settings, and some math (earned value, PERT, critical path, communication channels, EMV). Each answer explains why every option is right or wrong, and links a trusted source (PMI, Scrum Guide, Agile Manifesto, Agile Alliance). The format and quality rules are in `tools/QUESTION_SPEC.md`.

The real exam also has multiple-response, matching, hot-spot and graphic questions. This app uses single-answer questions, like Security+ Coach.

To add a batch:
1. Add `data/questions/bank-N.json`.
2. Add it to `banks` in `js/config.js` and to `SHELL` in `sw.js`.
3. Change `VERSION` in `sw.js`.
4. Run the tests.

Found a wrong question? Use **Report this question** in the app. **Settings > Copy all reports** copies them for a fix.

## Files

| Path | What it is |
|---|---|
| `index.html`, `css/app.css` | Page shell and style |
| `js/config.js` | Exam date, domain weights, task names, study order, prep course hours |
| `js/core.js` | Event log, spaced repetition, streak, pace, score, session builder (no DOM code) |
| `js/sync.js` | GitHub sync (per-device files, merge by id, retry on 409) |
| `js/app.js` | Screens: Today, session, Progress, Settings |
| `sw.js`, `manifest.webmanifest`, `icons/` | Offline support and install |
| `tools/` | Question spec, validator and tests |

## Tests

```
node tools/test-core.mjs      # spaced repetition, streak, levels, score, pace, sessions, merge
node tools/test-sync.mjs      # sync against a fake GitHub API (conflicts, bad token, offline)
python3 -I tools/validate.py data/questions/*.json
```

To try it locally: `python3 -m http.server 8000`, then open http://localhost:8000.
