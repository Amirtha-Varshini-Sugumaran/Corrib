# Seravyn: update and maintenance guide

The essentials are also on the **Guide** page inside the app.

## Saving your progress

| Where you use it | How progress is kept |
|---|---|
| Public website, signed in | Synced to your account; works on any device |
| Claude link | Synced to your Claude account |
| Either, not signed in | Saved in this browser only; use My CV → Back up progress on shared computers |

## When updates happen

| Trigger | What gets updated |
|---|---|
| New content (a week, a level, tests, rounds) | Data files, `data/guide.js` version and note, `CHANGELOG.md` (minor version) |
| A fix | The affected files and a patch version |
| A new or changed requirement | `REQUIREMENTS.md` and `docs/REQUIREMENT-CHANGES.md` |
| Your CV changes | Claims, skills and the CV question bank |

## How a release is published

1. Claude builds the change and runs the checks: every code task's reference solution against its tests, every week rendered, every interview loop played through, phone (390 px) and desktop screenshots.
2. The Claude version is republished.
3. The same files are uploaded to this repository, which updates the public website.

Version numbers are major.minor.patch: minor for new content, patch for fixes.

## If something is wrong

Tell Claude the tab, the task or test name, and what you saw (a screenshot helps).
