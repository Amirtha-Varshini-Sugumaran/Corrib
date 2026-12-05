# Corrib: update and maintenance guide

The same information is on the **Guide** page inside the site.

## When updates happen

| Trigger | What gets updated |
|---|---|
| You finish a week | The next week's content (new `data/weekN.js`) |
| A batch on the roadmap is built | Site files, `data/guide.js` version + changelog, `CHANGELOG.md` |
| You report a wrong answer or a broken screen | A fix release (patch version, e.g. 0.3.1) |
| Your CV changes | `CLAIMS` in `data/week1.js` and the Claim Map doc |

## What you do

| When | Action |
|---|---|
| Before any big update | My CV → **Create backup code**, email it to yourself |
| After an update | Reload the page (Ctrl+Shift+R on a computer) |
| Progress lost (shared computer) | My CV → paste code → **Restore from code** |
| Something is wrong | Tell Claude the task name + what you saw (a screenshot helps) |

## How a release is published

1. Claude builds and tests the change (phone width 390px and desktop).
2. The live artifact is republished.
3. The same files are committed to this repository with a message saying what changed.
4. `data/guide.js` and `CHANGELOG.md` get a new version line.

Version numbers: **major.minor.patch**. Minor = new content (a week, a level, a track). Patch = fixes.

## Uploading an update to GitHub from a browser (no install)

1. Download the zip Claude sends and unzip it.
2. On GitHub, open the repository → **Add file → Upload files**.
3. Drag in all files and the `data` folder. Files with the same name are replaced.
4. Write the commit message (e.g. `0.3.0: interview loops, skills, guide`) → **Commit changes**.

## Switching on GitHub Pages (once)

Repository → **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → **Save**. After a minute the site is live at
https://amirtha-varshini-sugumaran.github.io/Corrib/

Note: progress saved on the artifact link and on GitHub Pages is separate (different websites). Use the backup code to move between them.

## Roadmap

| Batch | Content | Status |
|---|---|---|
| 1 | Interview Room inside Corrib, Skills checklist, story bank, Guide | Done |
| 2 | Intern Weeks 2 and 3 (startup, scale-up) | Done |
| 3 | Practice: DSA on LeetCode, SQL on HackerRank/LeetCode | Done |
| 4 | Intern Week 4: real GitHub, CI, API and Linux tasks | Done |
| 5 | Graduate Week 1: mentoring, design, root cause, on-call | Done |
| 6 | All four roles at startup, scale-up and MNC; tests for all 41 claims; Support and BSDA interview loops | Done |
| Next | Graduate level for every role and company size | Planned |
| Later | Engineer I and II | Planned |

## LeetCode and HackerRank

Each Practice problem links to the matching problem on LeetCode or HackerRank. Solve it in Corrib first (live tests and hints), then submit on the real site and tick “Accepted”. A free account is needed to submit; on a shared computer, log out afterwards. On HackerRank choose **MySQL** in the language menu.
