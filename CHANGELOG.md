# Changelog

## 0.29.0 (25 Dec 2026)
- **Learn first, inside every task.** Every Work task (all 407) and every GitHub ticket starts with the lessons it needs, then a quick check; the task opens only when they are learned. Lessons are ordered: the task's topics first, then the Seravyn moving lessons, then notes for the site lessons.
- **188 topic lessons** written for the tasks, from Intern to Principal (Git, Java arrays to interfaces, java.time, JDBC, Spring Boot REST and layers, JUnit and Mockito, Docker, GitHub Actions, webhooks, JWT, tenant isolation, ITIL, networking, M365, pandas, scikit-learn, PyTorch, RAG and LLM guardrails, React, Power BI, incident command, hiring, strategy, DORA and more). Each has what to learn, a code example where it helps, what is important, an interview line, links to good sites and a quick check.
- **Notes for all 195 lessons on the ten chosen sites**: what to study, what is important, and a quick check, shown inside the tasks that use them with a link to practise on the site.
- **Learn tab** now shows how the flow works, your next tasks with the lessons in each, progress by level, and extra study (site lessons no task uses yet) by level, from Intern up.
- A lesson is done when it is learned and a task that uses it is finished. Quick-check answers are shuffled.

## 0.28.0 (25 Dec 2026)
- **Study, then use it.** Every lesson in Learn (all 202 site lessons and the 10 Seravyn lessons) now lists the real tasks where you use it: Work tasks, GitHub tickets, labs or skill tests. A lesson counts as done only when you have studied it **and** finished one of those tasks. Locked tasks say which day opens them.
- **Study first** on Work tasks and GitHub tickets: the lessons that the task needs, with a Mark studied / Open lesson button.
- **Start here: Git to production**: a 24-step path for complete beginners (Git, Linux, SQL, HTTP, Spring and Hibernate, Docker and CI/CD, production support, AWS). Each step is "learn it", then "use it in a real task".
- The Learn tab count now counts lessons done (studied and used), not just studied.

## 0.27.0 (24 Dec 2026)
- New **Learn** tab: a study guide of 13 topics from basics to production. It links only to the ten learning sites Amirtha chose (OS Visualized, Algo Lab, CS Visual Lab, Well-Structured Queries, Well-Kept Secrets, learnsystem.design, ML Visualizer, Neural Visualizer, Interactive Transformer, LabEx AWS): 202 exact lesson links, each with a "Mark studied" tick, and Practise buttons that lead to Work, Interview, Skills, lessons and labs.
- Five moving Seravyn lessons (10 lessons with quick checks) for topics the sites do not teach: Git and pull requests, Linux shell and logs, Docker and CI/CD, Spring Boot and Hibernate, the support ticket (ITSM).
- New **Labs** tab, only where no chosen site has hands-on practice: a Linux terminal lab (6 challenges, root cause of failed transfers) and a Git lab (5 challenges, live commit graph).
- Learn and Labs progress saves with the rest of your progress (and syncs when signed in).

## 0.26.0 (14 Dec 2026)
- **GitHub tickets in Seravyn:** Interview → GitHub tickets lists all 97 tickets from the five repositories by company and level. 46 are auto-checked: paste the code from `./corrib verify` or `./lab check`. The rest are reviewed: tick every acceptance point and link your pull request. Generated from the ticket files by `tools/build_repo_tickets.py`.
- **DevOps, Graduate to Principal:** DEV-501 to DEV-509 in `glenmore-cloud-lab` (Git workflow, production Dockerfile, CI/CD with build-once and approval, Kubernetes on minikube, Terraform with tflocal, Prometheus/Grafana with an SLO, blue/green and DORA metrics, DevSecOps with gitleaks/Trivy/SBOM, platform strategy). Automatic checks for DEV-501 to DEV-508.
- **Cloud, Senior to Principal:** CLD-414 landing zone and SCPs, CLD-415 DR game day, CLD-416 EventBridge + Step Functions saga, CLD-417 FinOps analysis, CLD-418 7 Rs migration plan and governance. Automatic checks for all five.
- **Hibernate in depth:** NIM-115 (N+1, persistence context, statement-count test), NIM-116 (@Transactional propagation, rollback rules, self-invocation), NIM-117 (proving locking under load), NIM-118 (batching, projections, second-level cache).
- **Computer Science foundations:** new `cs-foundations` module in `corrib-workspace` with CS-1 to CS-6 (Big-O, LRU cache, thread-safe ledger without deadlock, bounded buffer, index range queries, consistent hashing). `./corrib verify CS-n` runs JUnit acceptance tests, including speed and concurrency tests.
- **29 new skill tests:** 9 DevOps, 5 Cloud (Senior+), 6 Hibernate, 9 CS foundations. 254 skills and 123 skill tests in total.
- Checks: every new automatic check was run against reference answers (all pass) and against an empty or wrong start (all fail cleanly). The live parts that need Docker, minikube or Prometheus are only checked when those are running.

## 0.25.0 (14 Dec 2026)
- **Linux:** 7 tickets in `glenmore-cloud-lab` (LNX-101 to LNX-107, Intern to Engineer II) on a practice server built by `./lab linux-setup`: files and folders, permissions, reading logs with grep/awk/sort/uniq, a disk-full incident, processes and ports, a Bash script with cron, and users/groups/sudo/SSH keys. Every ticket has an automatic check (`./lab check LNX-1xx`), all verified against reference answers.
- **AI-assisted development:** LL-80 in `corrib-workspace`: an AI-written invoice calculator with green CI but wrong answers (double for money, wrong rounding, case-sensitive plans, no input checks, a weak test). You review it, write the review, fix it and write real tests; `./corrib verify LL-80` checks all of it. New team guide `docs/ai-assisted-development.md`.
- **Lucidchart:** TAL-314 (six Lucidchart support cases and a swimlane escalation flowchart), an ER diagram in NIM-109 and an AWS architecture diagram in CLD-413: exactly three documents, so it fits the free plan. diagrams.net is the no-login alternative.
- 7 new skill tests (5 Linux, AI-assisted development, Lucidchart).

## 0.24.0 (14 Dec 2026)
- **Free AWS cloud lab:** new private repository `glenmore-cloud-lab` with 13 tickets (CLD-401 to CLD-413, Intern to Senior): CLI and regions, least-privilege IAM, S3 with versioning/encryption/presigned URLs, Lambda + DynamoDB, SNS/SQS with a dead-letter queue, CloudFormation, API Gateway, Secrets Manager/SSM, VPC networking, ECR/ECS Fargate, CloudWatch and cost, GitHub Actions OIDC, and a Well-Architected review. It runs in LocalStack inside a Codespace: **€0, no AWS account, no card**. `./lab check CLD-xxx` prints a code for Seravyn.
- **14 cloud skill tests** (pass at 95%) in the Skills checklist, each linked to its lab ticket.
- **Nimbrel (Java):** NIM-109 database schema (JDL, Liquibase, constraints, EXPLAIN), NIM-110 React payees page with Vitest, NIM-111 statement page and CSV, NIM-112 multi-tenant branches and roles, NIM-113 production incidents (find the root cause in real logs on branch `release/2.1`), NIM-114 code review of a pull request with planted security and design problems.
- **Quilvane (Python):** QUI-213 classification with precision, recall and F1 on medical data, QUI-214 churn and revenue models with scikit-learn, QUI-215 Kafka → Postgres → dbt → Airflow, QUI-216 deploying a model to S3/Lambda/API Gateway in the cloud lab, QUI-217 pipeline components and MLflow.
- **Talvessa (Support):** TAL-307 to TAL-313 with real data files: ServiceNow, Windows event logs, Active Directory review, VPN/DHCP networking, M365 mail (SPF/DKIM/DMARC, bounces, headers), a broken Flask/Docker service, and hardware/remote support.
- Live workspace: `./corrib verify` now runs acceptance tests correctly (`-Dacceptance.exclude=none`); all seven Java reference answers pass in GitHub Actions.

## 0.23.0 (6 Dec 2026)
- **Each role now uses exactly the stack on its CV.** Software Engineer work is Java: the startup Intern week (Talvessa reminders API) moved from Python/FastAPI to **Java 21 and Spring Boot** — four new Java coding tasks (java.time quiet hours, HMAC-signed tokens, deny-by-default access rules, idempotent webhooks), a Spring Boot cheat sheet, a Spring Data IDOR review and a multi-stage Maven Dockerfile review. AI/ML work stays Python.
- **Live workspace rebuilt in Java.** The `corrib-workspace` reminders service is now a Spring Boot 3.5 / Maven project with Spring Data JPA (H2 locally, PostgreSQL with `./corrib up`), JUnit 5, Mockito, MockMvc and the AWS SDK for Java v2. Tickets LL-41 to LL-70 and their acceptance tests were rewritten for it.
- **Week 4 practice repository in Java:** Maven `pom.xml`, `StockService`, a JUnit 5 test and a Java GitHub Actions workflow; the CI-failure exercise now reads a real Maven error.
- **Company repositories:** Nimbrel moves to a Spring Boot + React + JWT + JPA/Hibernate + MySQL + Maven banking app (8 tickets, Intern to Senior); Quilvane gains 6 AI tickets for PyTorch, FAISS, RAG with structured outputs, tool-calling agents, LLM evaluation and Flask.
- **Company tools:** briefs and repositories now name the tools teams use — IntelliJ IDEA (via JetBrains Gateway), VS Code, PyCharm, Jupyter, Postman, DBeaver, Docker, GitHub pull requests and Actions.
- Guide: new table of the company repositories with each one's stack.

## 0.22.1 (6 Dec 2026)
- Full audit of every question and task in the app (1,140 items): all 265 code checks pass against their reference solutions (Python, SQL, JavaScript, Java), every multiple-choice question has exactly one best answer, and every model answer passes its own marking guide.
- Fixed: the Week 4 CI write-up marked down an answer that said “I changed it back”; that now counts as describing the fix.
- README and GUIDE rewritten for Seravyn.

## 0.22.0 (6 Dec 2026)
- **Senior and above interview loops.** Interview → Interview loops now has a Level choice: your current level (about two years) or Senior and above.
- Nine new rounds: system design at scale (a payments ledger with capacity maths, idempotency and consistency), project deep dive, code review (a refund endpoint with money, PCI and concurrency bugs), leadership and influence, people management, technical strategy (staff), ML system design for fraud, a major-incident simulation, and support operations and metrics.
- Senior loops for Software Engineer, AI/ML Engineer and Technical Support across seven company types, plus a Staff and principal loop for each role.

## 0.21.0 (6 Dec 2026)
- **CV question bank covers every term on the three CVs (R8.19)**: 165 questions in 60 groups (was 95 in 40), checked word by word against the CVs.
- New groups: Python, SQL, JavaScript, Linux, Maven and Postman, data structures and algorithms, SDLC and Agile, scikit-learn, deep learning, tool calling and structured outputs, Airflow, Kafka and dbt, ER diagrams and database design, requirements and specifications, Teams, OneDrive, Outlook and Lucidchart, remote desktop and hardware, audit logging and role-based access, technical documentation, the RapidMiner certification, the BCom, and your portfolio.
- Follow-up questions added to thin groups (hyperparameter tuning, Active Directory, Windows, SLAs, Decision Intelligence Copilot, RetailFlow, AI coding tools).
- The bank header now shows readiness for each CV separately, so you can check the CV you are about to send.

## 0.20.0 (6 Dec 2026)
- **Story bank expanded to 34 behavioural themes (R8.12)**, now STAR+L: Situation, Task, Action, Result and Learning. New themes: conflict, failure, working under pressure, prioritisation, influence without authority, receiving and giving feedback, leadership, initiative, data-driven decisions, difficult customers, doing the right thing, inclusion, remote work, learning fast, mentoring, proudest achievement, simplifying, acting without full information, saying no, missing a deadline, production incidents, long-term thinking, and motivation and fit.
- Each theme shows what the interviewer is assessing, other ways the question is asked, where to draw the story from in your real history, and a practice task from the simulator.
- When all five parts are written: quality checks (a number in the result, “I” in the action, a specific learning) and a **Say it out loud** button that compares your spoken answer with what you wrote, flagging fillers, “I don’t know” and missing points.

## 0.19.0 (6 Dec 2026)
- **Every skill now has a test (R8.18).** 75 new skill tests with 300 questions, each running from basics to production use (for example Java streams: what a pipeline returns, laziness, the right collector, then the thread-safety bug in a parallel stream). A skill ticks only at 95%.
- Covered: Java (streams, Optional, records and enums, concurrency, JVM memory, Java 17 and 21), Spring Security and OpenAPI, transactions, database objects, Flyway, query plans, Testcontainers, Docker, AWS (IAM, EC2/S3/RDS, CloudWatch), Python environments, scikit-learn pipelines, SHAP, PyTorch, model serving, AI-assisted coding specs, Power BI row-level security, networking, KCS, OWASP, the EU AI Act, caching, soft skills (stakeholder pushback, scope change, demos, feedback, Irish workplace culture, mentoring), and every Next level skill for SWE, AI/ML and Support up to Staff.
- Skills tab: a Take test button beside every skill that has a test and is not yet ticked; it opens the test directly.
- Interview tab: new **Skill tests** mode listing all skill tests by group with your score. Claim tests and the tab count are unchanged.

## 0.18.0 (6 Dec 2026)
- Staff and Principal now exist for all three roles (four new five-day weeks, 40 tasks, 5 of them code or SQL):
  - **Staff · ML Engineer at Quilvane**: feature store build vs buy, the ML platform strategy, a review of shared evaluation code, choosing an LLM by cost and quality (Python), an LLM gateway, a prompt-injection incident, risk tiers for model review, sponsoring a senior and the CEO's "why a platform?".
  - **Principal · ML Engineer at Nimbrel Financial**: choosing AI use cases, the generative AI investment memo, independent model validation, the AI register, setting the fraud threshold in euro (Python), LLM vendor contract terms under GDPR and DORA, "should we train our own model?", the board's "are we behind on AI?", an ML guild and AI principles.
  - **Staff · Support Engineer at Nimbrel Financial**: reopen rate by product (SQL), consolidating three ticketing tools, safe log access for support, a runbook standard, grouping recurring errors (Python), an AI triage proposal, a multi-product incident, enterprise SLA redesign, a support engineering career ladder and the case for engineering time.
  - **Principal · Support Engineer at Nimbrel Financial**: the right board measure, cutting avoidable contacts, outsourcing the first line, vendor KPIs, slow complaints (SQL), fixing a complaints pattern, a compliant customer chatbot, the board's question on complaints, follow-the-sun coverage and support principles.
- Work now totals about 410 tasks across 32 weeks.

## 0.17.0 (6 Dec 2026)
- Three new Graduate weeks, five days each (45 tasks, 15 of them code you write and run):
  - **Graduate · AI/ML Engineer at Quilvane** (16 tasks): an urgent-referral classifier from baseline to PyTorch (training loop, class imbalance, a training-code review), precision/recall/F1 and threshold selection in Python, request validation and a Flask app review for AWS, latency under load, RAG chunking and recall@k evaluation, a grounding failure, a customer-value mart and dbt-style data-quality tests in SQL, Airflow practices, and explaining the trade-off to clinicians.
  - **Graduate · Support Engineer at Talvessa** (15 tasks): queue order by SLA, an SLA-breach script, DNS caching after an IP change, a DHCP fault worked up the layers, VPN name resolution, Microsoft 365 mail tracing, 5xx counts from API logs, an expired API token, clinics that stopped syncing (SQL), a restarting Docker container, a full disk, a knowledge article, a recurring fault, an engineering escalation and a call with a frustrated clinic.
  - **Graduate · Software Engineer at Talvessa** (14 tasks): REST design, layered Spring Boot, double bookings in SQL, opening-hours rules in Java, a controller review, the JPA N+1 problem, two React data functions in JavaScript, a React component review, a daylight-saving bug, the overlap rule in Java, the bug-fix workflow, the PR description and explaining a slipped estimate.
- Every Graduate CV claim now has work, including React (SE6), the RevivNet classifier (ML1) and the RetailFlow data claims (DA1, DA2). The RapidMiner certificate (ML10) is covered by its interview test.
- All reference solutions are run against their tests before release (Python and SQL in Python 3, JavaScript in Node, Java compiled and run).

## 0.16.0 (6 Dec 2026)
- Every week from Engineer I to Principal now runs Monday to Friday, for all three roles: 141 tasks above Graduate (was 89 before this release, many weeks had one day).
- **Engineer II** (45 tasks): SWE leads the issuer-routing project from milestones to a canary that catches one issuer's declines, reviews the Java router, handles a scope change, writes the director's status and delegates to a graduate. AI/ML reviews leaking feature code, handles a late data dependency, cold start, A/B peeking, a failed guardrail, a GDPR consent change and a cost cut. Support runs incident communication, finds affected clinics in SQL, writes the customer summary, handles a 42-clinic group's credit demand on a call, calibrates QA and plans for no weekend shift.
- **Senior** (32 tasks): quarterly planning and saying no, a thread-safety review in Java, the definition of done, error budgets, technical debt cases, team conflict, a re-organisation announcement and hiring decisions; for AI/ML, EU AI Act high-risk credit scoring, team OKRs, a training-script review, LLM vendor choice and a fairness incident; for Support, staffing maths, escalation policy, CSAT analysis, a GDPR access request and the CEO review.
- **Staff** (10 tasks): a 23-service platform upgrade, a public API review (versioning, idempotency, card data), settling an events-vs-calls dispute, delivery metrics, DORA evidence and sponsoring a senior.
- **Principal** (10 tasks): the cost of not acting, cloud concentration risk, a board paper on AI, technical due diligence, platform team design, DORA major-incident reporting to the Central Bank of Ireland, the CEO's question and engineering principles.
- **Engineer I** AI/ML and Support weeks completed to five days.

## 0.15.0 (6 Dec 2026)
- Professional interface: IBM Plex Sans throughout (Plex Mono only for code), a white app bar with a teal top rule, cool grey canvas, white working panels, one teal colour for actions and focus, and green, amber and red kept for status only.
- New Seravyn mark (a three-step ladder for the seven levels).
- The level grid folds each locked level into one line: how many weeks it holds and which level opens it.
- "Before you start" is now a two-column list on desktop and stacks cleanly on phones.
- Daily plan rows lose the doubled border; links use the accent colour; level cards use calmer headings.
- Tab counts shortened so they fit on a 390px phone.

## 0.14.0 (5 Dec 2026)
- Every level of the ladder now has work for every role:
  - **Engineer II**: lead a cross-team project (requirements, design, a slipping dependency), act as incident commander for a SEV-1, score a graduate interview; design real-time recommendations and plan an A/B test; lead customer communication in a major outage and open the problem record.
  - **Senior**: write an ADR, support a struggling report, write a mid-year review; choose where an ML team invests; set support priorities and give feedback to an agent.
  - **Staff**: build vs buy with total cost; a one-page technical strategy for five teams.
  - **Principal**: make the case for a €4m resilience programme to the executive committee.
- Nine new competencies with 95% tests across Engineer II, Senior, Staff and Principal.

## 0.13.0 (5 Dec 2026)
- **Engineer I · AI/ML Engineer at Quilvane** (8 tasks): diagnose concept drift in the churn model, plan the investigation, compare old and new models, review an LLM prompt change against evaluation gates, block guardrail gaps (redaction, logging, cost), explain the delay to the PM, read shadow-mode results and update the model card.
- **Engineer I · Support Engineer (L2) at Talvessa** (7 tasks): reproduce a Safari-only booking failure from browser evidence, write the bug for engineering, push back on priority with impact data, remove a 22% ticket driver at the source, write a help article and coach a first-line agent.
- Four more Engineer I competencies with 95% tests: models in production, LLM features in production, second-line escalations, and improving the support function.

## 0.12.0 (5 Dec 2026)
- The rotation grid shows the whole ladder: Intern, Graduate, Engineer I, Engineer II, Senior, Staff and Principal, with 🔒 on levels not open yet.
- **First Engineer I week: Software Engineer at Nimbrel Financial** (19 tasks). You own epic AUTH-2410 end to end: write the RFC, handle reviewers' comments, split and estimate the work, fix an idempotency bug in a Java retry, review and mentor an intern's PR, run a SEV-2 incident on call (stakeholder update and blameless review), handle a new requirement mid-sprint, make the go/no-go call at 25% rollout, and prepare a one-to-one.
- Four Engineer I competencies with 95% tests: feature ownership, on-call, mentoring and code review, and changing requirements.

## 0.11.0 (5 Dec 2026)
- Interview loops for four more company types: **Startup, Consultancy, Bank & insurance, Graduate programme**, for all three roles (eight company types in total).
- Eight new rounds: online aptitude test (numerical, verbal, logical, situational judgement), one-way video interview, assessment-centre group exercise, take-home review and presentation, consulting client case, values and culture, founder or CTO conversation, and a regulated-environment panel (change control, segregation of duties, DORA, audit trails).
- My CV shows your **experience level**: the level you are working at, the levels passed, and how many interview answers you rated strong or froze on.

## 0.10.0 (5 Dec 2026)
- **Before you start** panel on every task: the topics, the skills used, what you need to know about the tool, and the CV line the task builds (R8.8).
- **CV question bank** on My CV: 95 questions with model answers across every line and skill of the three CVs, plus common and curveball questions. Filter by CV, answer out loud, compare, and rate yourself (Strong, Shaky, Froze). "Check:" marks details only you can confirm (R8.19).
- **Speak my answer**: in Chrome or Edge with a microphone, your spoken answer is transcribed and checked for "I don't know", filler words, length and coverage of the key points.

## 0.9.0 (5 Dec 2026)
- App renamed **Seravyn**.
- Levels open in order: Intern now; Graduate once every Intern claim with work is at interview standard (95%+); the same rule all the way up the ladder (Engineer I, II, Senior, Staff, Principal).
- Skills tick only after a 95%+ test (or an accepted LeetCode/HackerRank solution); finishing work alone no longer ticks them.
- Professional wording for statuses ("Interview standard met", "Below standard").
- REQUIREMENTS.md: full specification R8.1–R8.20.

## 0.8.0 (5 Dec 2026)
- Skills and claims follow the three CVs (Software Engineer Java & AI, AI/ML Engineer, Technical Support, 3 Dec 2026): every skill named on a CV now has a checklist item (PostgreSQL/MySQL design, design patterns, FAISS and embeddings, tool calling, agents, LLM evaluation, Airflow, dbt, ServiceNow, Windows, remote and hardware support). Senior-level groups stay as the skills to learn from Engineer I upwards.
- Roles offered: Software Engineer, AI/ML Engineer and Technical Support (the three CVs). The Business & Data Analyst weeks and interview loop are no longer offered; the Power BI claim, which is on no CV, is removed.
- Companies renamed: Orivane Payments, Talvessa, Quilvane and Nimbrel Financial (invented names, checked not to match real companies).

## 0.7.0 (5 Dec 2026)
- Sign in with Google or email (Firebase) on the public site; progress saves to your account and follows you to any device. "Keep me signed in" is chosen at sign-in. Inside Claude, progress saves to the Claude account.
- Practice replaced by a **Daily plan**: 66 days of LeetCode (136 problems, NeetCode-style pattern order) and SQL (HackerRank basics to LeetCode SQL 50, 105 problems). Each day lists the exact problems, target minutes, prerequisites, re-solve-from-memory reviews and a weekly timed mock. Solve on the real sites, tick here. In-app solving removed.
- Every week in the rotation is open.
- Guide cut down to what's needed; full history stays in this file.

## 0.6.0 (5 Dec 2026)
- Lessons removed from the flow: 48 lessons became on-demand reference cards inside hands-on tasks.
- New LIVE task type: tickets done in the real corrib-workspace repository in GitHub Codespaces, verified with `./corrib verify` codes.
- First 7 LIVE tickets (Liffey Labs reminders API: quiet hours, signed tokens, tenant isolation, webhooks, Dockerfile, CI, S3 export via LocalStack).
- REQUIREMENTS.md and docs/REQUIREMENT-CHANGES.md added.

## 0.5.0 (5 Dec 2026)
- All four roles at every company size (Intern): 9 new role-weeks (startup SWE, Support, BSDA; scale-up AI/ML, Support, BSDA; MNC AI/ML, Support, BSA), chosen from a rotation grid.
- Claim tests for all 41 CV claims (19 role claims; 4 past-work claims open from the start).
- Interview loops for Technical Support and BSDA (8 new rounds across 4 company styles).
- Weekly skills checklist and AI expectations per level; Graduate week adds sprint planning, estimation, spec-first AI prompting and training interns.

## 0.4.0 (4 Dec 2026)
- Intern Week 2 (Liffey Labs startup): Python collections, functions, pandas loading/cleaning/groupby, NumPy, leakage, reviewing AI code, a leaked-secret incident, GDPR health data. ML2 claim test.
- Intern Week 3 (Docklands Data scale-up): JavaScript, React state and review, fetch error handling, responsive CSS, Power BI model and DAX, demo, scope change, retro, Irish workplace culture. SE8 claim test.
- Intern Week 4 (Atlantic Card Services MNC): PCI DSS, real GitHub repo and PR, GitHub Actions CI, Hoppscotch API calls, JDBC `?` placeholders and SQL injection, Linux in WebVM, change requests, internship review.
- Graduate Week 1: mentoring an intern, Spring Boot layers, Strategy pattern in Java, REST design, schema and index design, N+1, BigDecimal root cause, Mockito, on-call, design doc. SE1–SE4 claim tests.
- Practice tab: 31 DSA (LeetCode) and 18 SQL (HackerRank/LeetCode) problems with live tests; tick when accepted on the real site.
- Engine: JavaScript runner, levels in the header, Intern and Graduate gates, markdown links.

## 0.3.0 (4 Dec 2026)
- Interview Room merged into Corrib: 19 rounds, loops by role (SWE, AI/ML) and company style, hiring debrief, voice-practice prompts.
- New Skills tab: 147-item checklist that ticks itself from your work and tests.
- Story bank on My CV (STAR fields, real experiences).
- Guide page: updates, changelog, roadmap, troubleshooting.
- Code split into `app.js` + `data/*.js`; fixed saving of answers inside interview loops.

## 0.2.1 (4 Dec 2026)
- Phone layout fixed: tabs no longer overlap; the day plan folds into one line.

## 0.2.0 (4 Dec 2026)
- Intern Week 1 at Meridian Payments (36 tasks), claim tests with the 95% gate, My CV, backup code.

## 0.1.0 (4 Dec 2026)
- First prototypes: Corrib simulator and separate Interview Room.
