# Seravyn

A work simulator and interview trainer for engineering careers in Ireland, built around three CVs: **Software Engineer** (Java), **AI/ML Engineer** (Python) and **Technical Support**.

You work through realistic weeks at fictional Dublin companies (a startup, a scale-up and an MNC), from Intern to Principal. The work builds the claims on your CV; each claim and each skill is ticked only after a test passed at **95%**.

- **Live version (Claude):** https://claude.ai/artifact/Fe8FivifM6mYP1ycVCFBjR
- **Public website:** https://amirtha-varshini-sugumaran.github.io/Corrib/ (sign in with Google or email to sync progress across devices)

Seravyn is a training tool. The companies and people are fictional; it is not employment and it cannot guarantee a job offer.

## What's inside (version 0.29.0)

| Part | What it does |
|---|---|
| Learn | Every Work task and GitHub ticket starts with **Learn first**: the lessons for exactly what it uses (188 topic lessons from Intern to Principal, plus notes for the site lessons), then a quick check; the task opens when they are learned. The Learn tab shows the next tasks and what you learn in each, and extra study by level from Intern up. Behind it is a study guide of 13 topics (computers, OS and Linux, DSA, SQL, networks and the web, security, system design, Git and DevOps, AWS, machine learning, deep learning and LLMs, IT support), each from basics to production level. It links only to ten chosen learning sites, tracks what you have studied, and points to the Seravyn work that proves it. Five moving Seravyn lessons cover the gaps: Git, Linux shell and logs, Docker and CI/CD, Spring Boot and Hibernate, the support ticket. |
| Labs | A Linux terminal lab (find why bank transfers failed in the logs) and a Git branch lab with a live commit graph. Browser only. |
| Work | 32 weeks, 407 tasks, seven levels (Intern, Graduate, Engineer I, Engineer II, Senior, Staff, Principal) for all three roles. Each level opens when every claim of the level below is at 95%. Every task shows its prerequisites first. Software Engineer work is in Java and Spring Boot, AI/ML work in Python. Code tasks run in the browser (Python, SQL, JavaScript) or in an online Java compiler; LIVE tickets run in real repositories in GitHub Codespaces. |
| Interview | Claim tests (95%), 123 skill tests (cloud, Linux, DevOps, Hibernate, CS foundations and more), and a GitHub tickets list with all 97 repository tickets, and interview loops for eight company types at two levels: current level (about 2 years) and Senior and above, with a hiring debrief. |
| Daily plan | 66 days of DSA and SQL practice solved on LeetCode and HackerRank (136 and 105 problems), concepts first. |
| Skills | 254 skills from your CVs and the levels above; each ticks only after its test at 95% (DSA and SQL: accepted solutions). |
| My CV | Experience level, claims by level, 34 STAR+L story themes with spoken practice, and a 165-question CV bank with readiness per CV. |
| Repositories | Five private GitHub repositories with real code and tickets: `corrib-workspace` (Java live work), `nimbrel-online-banking` (Spring Boot + React banking), `quilvane-recommendations` (Python AI/ML), `talvessa-booking` (support) and `glenmore-cloud-lab` (AWS in LocalStack: €0, no card). |
| Guide | Saving progress, troubleshooting and links. |

## How it runs

- Plain HTML, CSS and JavaScript. No build step.
- Python and SQL exercises run in the browser with [Pyodide](https://pyodide.org); JavaScript runs in a browser worker; Java runs in a free online compiler and you paste the output back.
- Progress saves in the browser. On the public website, signing in (Firebase) syncs it across devices; "keep me signed in" is chosen at sign-in. On the Claude link it syncs to your Claude account.
- Spoken practice uses the browser's speech recognition (Chrome or Edge).

## Files

```
index.html            page, styles and layout
app.js                the engine (screens, scoring, sync)
learn.js, learn.css   the Learn tab (study guide and Seravyn lessons)
labs.js               the Labs tab (Linux terminal and Git labs)
data/learn-guide.js   the ten learning sites and the 13 study topics
data/learn-gaps.js    Seravyn's own lessons for gaps the sites do not cover
data/learn-use.js     which task uses each lesson on the sites
tasklearn.js          Learn first inside each task, and the Learn tab
data/les-1.js … les-5.js  topic lessons for every task (Intern to Principal)
data/notes-1.js, notes-2.js  notes for the lessons on the ten sites
data/sktests-4.js     Cloud (AWS) skill tests
data/sktests-5.js     Linux, AI-assisted development and Lucidchart skill tests
data/sktests-6.js     DevOps, Cloud (Senior+), Hibernate and CS foundations skill tests
data/repo-tickets.js  the GitHub tickets list (generated)
data/week1.js         Intern Week 1, CV claims, claim tests
data/week2-5.js       Intern and Graduate weeks
data/roles-*.js       Intern weeks by company size and role
data/eng*.js          Engineer I to Principal weeks and claims
data/deep-*.js        Full five-day weeks at the higher levels
data/grad-*.js        Graduate weeks for AI/ML, Support and startup SWE
data/swe-java.js      Startup SWE week in Java/Spring Boot (replaces the Python tasks)
data/week4-java.js    Week 4 practice repository in Java, Maven and JUnit
data/rounds*.js       Interview rounds and loops (including senior loops)
data/tests-roles.js   Claim tests
data/sktests-*.js     Skill tests
data/skills.js        Skills list and story bank base
data/stories.js       STAR+L story themes
data/cvbank*.js       CV question bank
data/plan.js          Daily LeetCode and HackerRank plan
data/prereq.js        Tool notes for "Before you start"
data/guide.js         Version and latest note
REQUIREMENTS.md       What Seravyn must do
docs/REQUIREMENT-CHANGES.md  Every requested change and its status
CHANGELOG.md          Release history
```
