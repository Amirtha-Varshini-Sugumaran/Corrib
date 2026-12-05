# Corrib Career Simulator

A browser-only work simulator and interview trainer for early-career **Software Engineer** and **AI/ML Engineer** roles in Ireland, with **Technical Support** and **Business Systems & Data Analyst** tracks alongside.

You live through realistic workdays at fictional Dublin companies (startup → scale-up → MNC). The work earns the claims on your CV, and each claim unlocks an interview test that you must pass at **95%** before it counts as interview-ready.

**Live version:** https://claude.ai/artifact/Fe8FivifM6mYP1ycVCFBjR
**GitHub Pages (once switched on):** https://amirtha-varshini-sugumaran.github.io/Corrib/

## What's inside

| Part | What it does |
|---|---|
| Work | 13 weeks, 261 tasks. A rotation grid gives all four roles (SWE, AI/ML, Technical Support, BSDA) at a startup, a scale-up and an MNC, after a common Week 1. Earlier weeks: Intern at Meridian Payments (fintech), Liffey Labs (startup), Docklands Data (scale-up) and Atlantic Card Services (MNC, with real GitHub, GitHub Actions, Hoppscotch and Linux tasks), then Graduate Week 1 (mentoring an intern, Spring layers, REST design, schemas, Mockito, on-call) |
| Interview | Claim tests (95% pass mark) plus full interview loops: 19 rounds for big tech, fintech, Irish scale-ups and AI-first companies, with a hiring debrief and voice-practice prompts |
| Practice | 31 DSA problems by pattern (each linked to LeetCode) and 18 SQL problems (linked to HackerRank and LeetCode), with live tests, plain-English hints and Big-O |
| Skills | 148-item checklist from arrays to presenting. Items tick themselves when you finish the work that teaches them |
| My CV | Claim status, STAR story bank, progress backup code |
| Guide | When things update, changelog, roadmap, troubleshooting |

## Live work

Tasks marked **LIVE** are done in the separate [corrib-workspace](https://github.com/Amirtha-Varshini-Sugumaran/corrib-workspace) repository in GitHub Codespaces. See REQUIREMENTS.md for what Corrib must do and docs/REQUIREMENT-CHANGES.md for every change requested.

## How it runs

- Plain HTML, CSS and JavaScript. No build step, no install, no login.
- Python and SQL exercises run in your browser with [Pyodide](https://pyodide.org); JavaScript exercises run in a browser worker.
- Java exercises use a free online compiler (Programiz, OneCompiler, JDoodle); you paste the output back.
- Progress is saved in your browser (`localStorage`). Use **My CV → Back up progress** on shared computers.

## Files

```
index.html        page, styles and layout
app.js            the engine (screens, scoring, checks)
data/week1.js     Intern Week 1 (Meridian Payments), CV claims, claim tests
data/week2.js     Intern Week 2 (Liffey Labs) + ML2 test
data/week3.js     Intern Week 3 (Docklands Data) + SE8 test
data/week4.js     Intern Week 4 (Atlantic Card Services, real tools)
data/week5.js     Graduate Week 1 + SE1–SE4 tests
data/roles-startup.js  Startup role weeks (SWE, Support, BSDA)
data/roles-scaleup.js  Scale-up role weeks (AI/ML, Support, BSDA)
data/roles-mnc.js      MNC role weeks (AI/ML, Support, BSA)
data/tests-roles.js    Claim tests for the role claims and past-work claims
data/rounds-roles.js   Support and BSDA interview loops
data/practice.js  DSA and SQL practice with LeetCode/HackerRank links
data/rounds.js    interview rounds and loops
data/skills.js    skills checklist and story bank themes
data/guide.js     version, changelog, roadmap, help text
GUIDE.md          when and how this site is updated
CHANGELOG.md      release history
```

## Run it locally

Open `index.html` in a browser. (For Python checks, serve it over http, for example `python3 -m http.server`, because some browsers block web workers on `file://`.)

## Honesty note

The companies and people are fictional; the code, tools, regulations and interview questions are real. The simulation is training, not employment: it can go on a CV as a project, never as work experience.
