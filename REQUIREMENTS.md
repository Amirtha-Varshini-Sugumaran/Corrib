# Corrib requirements

The source of truth for what Corrib must do. The live tracker with statuses is the [Corrib requirements tracker](https://claude.ai/artifact/CPeozo1jPgA6M47CiznfwV); this file is updated with every release. Changes to requirements are logged in [docs/REQUIREMENT-CHANGES.md](docs/REQUIREMENT-CHANGES.md).

## R1 Work simulator
- R1.1 Day-to-day work like a real company, starting as an intern, with every needed day (5 per week), nothing cut short.
- R1.2 Levels from Intern upwards with no cap (Intern → Graduate → Engineer I → Engineer II → …).
- R1.3 Startup, scale-up and MNC companies, like real Irish companies.
- R1.4 All four roles at every company size: Software Engineer, AI/ML Engineer, Technical Support, Business Systems & Data Analyst.
- R1.5 Real code with real details; requirement documents, tickets, messages and changes like a real team.
- R1.6 Changing requirements, pressure, mistakes and recovery, recognition.
- R1.7 Meetings and agile: standups, refinement, planning, estimation, demos, retros, 1:1s.
- R1.8 Presentations and Power BI.
- R1.9 Use every skill on both CVs, and learn extra skills where needed.

## R2 Live and production-level (5 Dec 2026)
- R2.1 Everything is practical and done live in real tools: no lesson-only or review-only tasks.
- R2.2 Reference material appears only inside a task, on demand.
- R2.3 Real tools: GitHub + Codespaces, Docker, GitHub Actions, LocalStack (AWS), Postgres, Jira + Confluence, ServiceNow developer instance, Postman, Power BI Desktop (own Windows laptop).
- R2.4 Every live task is verifiable: acceptance tests (`./corrib verify`), exported files, or numbers from the real tool.
- R2.5 Production-level standards: tests, CI, code review, security, GDPR/PCI DSS, observability, documentation.

## R3 Team, soft skills, culture, AI
- R3.1 Work under someone, alongside someone, and over someone (mentor interns from Graduate level); train others.
- R3.2 Irish workplace culture.
- R3.3 AI world: the engineer specifies, reviews, verifies and tests AI output; expectations grow at each level.
- R3.4 Understand logic, debug, code, solve problems, and know what to use when (e.g. JDBC `?` placeholders).

## R4 CV claims
- R4.1 Every CV line is a claim, earned through work, unlocking an interview test.
- R4.2 A claim is interview-ready only at 95% or more.
- R4.3 A checklist of every topic needed for each level and week.
- R4.4 A story bank built from real experience.
- R4.5 "Tell me about yourself" and "Walk me through your CV" answered differently.

## R5 Interview preparation
- R5.1 All rounds for SWE and AI/ML (about 2 years' experience), from screening to pair programming; also Support and BSDA.
- R5.2 DSA rounds; DSA practice on LeetCode; SQL practice on HackerRank.
- R5.3 Speaking practice: choose answers, get evaluated, timer, voice-mode prompts.

## R6 Platform
- R6.1 Phone friendly; works on a shared computer (browser only, backup code).
- R6.2 Code, requirements and changes published on GitHub and updated whenever needed.
- R6.3 A page explaining when updates happen and everything about the site (Guide).
- R6.4 A requirements tracker to tick off completed work.

## R7 Scope and learning style (added 5 Dec 2026 after a full check of all requests)
- R7.1 Not time-dependent: self-paced, no real-time deadlines or clocks; simulated days are done whenever she studies.
- R7.2 Target roles: Software Engineer and AI/ML Engineer first; Technical Support and BSDA also covered at every size.
- R7.3 Work and interviews modelled on real companies in Ireland, from startups to MNCs like Google, Amazon and Mastercard (fintech, big tech, Irish scale-ups, AI-first).
- R7.4 Make both CVs true at Intern and Graduate level, using every skill and CV artifact (SWE/AI/ML CV and Technical Support CV).
- R7.5 Corrib work and interview practice are linked both ways: completing work unlocks matching interview tests, and interview tests point back to the work that teaches them.
- R7.6 Learning style: exercises before solutions; progressive hints (plain-English logic → pseudocode → solution); beginner-level explanation of each keyword; tables and visuals over long text; cheat-sheet format (what to use when, differences, syntax, Big-O, interview line).
- R7.7 Any programming language that works is fine; Java and Python first.
- R7.8 A user manual describing how everything works, kept up to date (the in-app Guide covers updates).

## R8. Full specification (5 Dec 2026, from Amirtha's brief)
**General**
- R8.1 Professional language throughout; no casual status words.
- R8.2 Nothing left half-built: tasks, documents and code complete.
- R8.3 App name: Seravyn. Companies: Orivane Payments, Talvessa, Quilvane, Nimbrel Financial.

**Work**
- R8.4 Roles: Software Engineer (Java), AI/ML Engineer (Python), Technical Support. Each role uses the skills, tools and techniques on its CV, then adds what each higher level needs.
- R8.5 Levels: Intern, Graduate, Engineer I, Engineer II, Senior, Staff, Principal for every role. All built now; each opens only when the level below is passed at 95%.
- R8.6 Intern and Graduate cover every CV line at the depth an interviewer would probe.
- R8.7 Tasks mirror real industrial work in Ireland today: workflow, culture, production, product knowledge.
- R8.8 Prerequisites (topics, skills, tools, technologies) shown before each task.
- R8.9 Many tasks; code, documents and tickets live in private GitHub repositories in Amirtha's account.
- R8.10 Real-company change: changed and dropped requirements, deadlines, incidents.
- R8.11 Meetings, chats, calls and follow-ups; people reporting to her at higher levels.
- R8.12 Every task feeds STAR+L stories across all behavioural themes (leadership, managing, time management, conflict, failure, ownership…).
- R8.13 Technical depth: speak, perform, debug, write, think and test under realistic conditions.
- R8.14 A task is complete only when she has shown production-level competence for that level.

**Interview**
- R8.15 Every round type and pattern, for every kind of company (startup, scale-up, MNC, consultancy, product, bank), including random and curveball questions with model answers.

**Daily plan**
- R8.16 Cover all DSA and SQL patterns so any question can be solved without AI; prerequisites listed before each day.

**Skills**
- R8.17 List every skill, tool and technique the simulator teaches.
- R8.18 Tick a skill only after a test from basic to production level scored at 95%+.

**My CV**
- R8.19 Interview readiness for every word on the three CVs: direct, indirect and follow-up questions.

**End goal**
- R8.20 Show experience level as progress grows; build fluency and confidence so she answers without freezing.

**Added 6 Dec 2026**
- R8.21 Each role uses exactly the stack on its CV: Software Engineer in Java (Spring Boot, JPA/Hibernate, React, REST + JWT, PostgreSQL/MySQL, Maven, JUnit + Mockito, Docker, GitHub Actions, AWS); AI/ML in Python (PyTorch, scikit-learn, pandas, NumPy, RAG, embeddings, FAISS, tool calling, structured outputs, agents, LLM evaluation, Flask, FastAPI).
- R8.22 Work happens in the tools companies use: IntelliJ IDEA, VS Code, PyCharm, Jupyter, Postman, DBeaver, Docker, GitHub pull requests and Actions, Jira-style tickets.
- R8.23 Cloud (AWS) is learnt and proved hands-on at €0: everything runs in LocalStack in a Codespace or in AWS's free no-card sandboxes; never a paid account, a card or real keys.
- R8.24 Every line of the three CVs has at least one ticket in a repository that proves it (schema, React, production support, classification metrics, churn/revenue models, Airflow/Kafka/dbt, model deployment on AWS, support tooling).
- R8.25 DevOps, Cloud, Hibernate and Computer Science foundations each go from the basics to the senior levels, with hands-on tickets and skill tests.
- R8.26 Work done in the GitHub repositories counts in Seravyn: each repository ticket is listed with its level and is verified by a code (auto-checked) or by acceptance points plus a pull request link (reviewed).
- R8.27 Learn tab: for each topic from basics to production, link only to the learning sites Amirtha chose (no other sites), track what is studied, and point to the Seravyn work that proves it. Seravyn writes its own moving lessons only for gaps the sites do not cover, and labs only where hands-on practice is essential and missing.
- R8.28 Study leads to work: every lesson links to the real tasks where it is used, and counts as done only after one of those tasks is finished. Work tasks show what to study first. A beginner path goes from Git to production in order.
- R8.29 Learn first, inside the task: each task starts with full lessons for everything it uses (from good sites or written by Seravyn), then a quick check, and the task opens only after that. Lessons that no task uses stay in the Learn tab, ordered by level from Intern.
