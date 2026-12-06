/* CV question bank, part 2: every remaining word on the three CVs (checked against the CVs of 3 Dec 2026).
   Adds new groups and follow-up questions to thin groups. "Check:" marks details only Amirtha can confirm. */
(function(){
const B=window.CCVB=window.CCVB||[];
const G=(t,cv,k,q)=>{const ex=B.find(g=>g.t===t);if(ex)ex.q.push(...q);else B.push({t,cv,k,q})};
const q=(q,a)=>({q,a});

G('Python',['swe','ai'],'term',[
q('How do you rate your Python, and what have you built with it?','Strong for data and ML work: the pandas and NumPy pipeline components at Reviv Health, the FastAPI service and scikit-learn models in Decision Intelligence Copilot, and the RetailFlow pipelines with Airflow. For backend services I am stronger in Java, which I use when I want strict typing and Spring’s ecosystem.'),
q('What is the difference between a list, a tuple, a set and a dict?','A list is ordered and mutable; a tuple is ordered and immutable, so it can be a dict key; a set holds unique items with fast membership tests; a dict maps keys to values with fast lookups by key.'),
q('What are generators and why use them?','Functions that yield values one at a time instead of building a whole list, so large files or streams are processed with little memory. I use them when reading large logs or batches.'),
q('How do you keep Python code production-ready?','Type hints with a checker, pytest tests, a formatter and linter in CI, pinned dependencies in a lock file, virtual environments, logging instead of print, and validation of inputs at the edges (Pydantic in FastAPI).')]);

G('SQL',['swe','ai','sup'],'term',[
q('What is the difference between WHERE and HAVING?','WHERE filters rows before grouping; HAVING filters groups after aggregation, for example HAVING COUNT(*) > 1 to find duplicates.'),
q('INNER JOIN vs LEFT JOIN?','An inner join keeps only rows that match in both tables; a left join keeps every row from the left table and fills NULLs where there is no match, which is how you find orphans or customers with no orders.'),
q('What is a window function? Give an example.','A calculation across related rows without collapsing them, such as ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY created_at DESC) to get each customer’s latest order.'),
q('Tell me about the 17 SQL queries you wrote as an analyst intern.','They validated finance data and fed reports: reconciliation checks between source and reporting tables, duplicate and missing-value checks, and totals by period for the business team. They were used in the 10 data quality reviews. Check: name one query you remember in detail.')]);

G('JavaScript',['swe'],'term',[
q('== vs === in JavaScript?','=== compares value and type without conversion; == converts types first, which causes surprises like "0" == 0. I always use ===.'),
q('What is a Promise, and what does async/await do?','A Promise represents a value that arrives later; async/await lets you write code that waits for it in a readable, top-to-bottom style, with try/catch for errors.'),
q('How did your React components get data from the REST APIs?','They called the backend with fetch or axios inside useEffect, stored the result in state, and showed loading and error states. Check: which library the team used.')]);

G('Linux',['swe','sup'],'term',[
q('Which Linux commands do you use for troubleshooting?','ls, cd, cat, less and tail -f for logs, grep to search, ps and top for processes, df -h and du for disk, systemctl and journalctl for services, ss or netstat for ports, and chmod and chown for permissions.'),
q('A service on a Linux server is down. What do you check?','systemctl status for the service and its recent logs (journalctl -u), disk space with df -h, memory with free -m, whether the port is listening with ss -tlnp, and recent changes; then restart only once I understand the cause.'),
q('What do file permissions like 755 mean?','Owner can read, write and execute (7); group and others can read and execute (5). Scripts usually need execute; secrets files should be 600.')]);

G('Maven and Postman',['swe'],'term',[
q('What does Maven do?','Builds Java projects from pom.xml: manages dependencies and versions, compiles, runs tests and packages the jar, through a standard lifecycle (validate, compile, test, package, verify, install, deploy).'),
q('A dependency conflict breaks your build. How do you investigate?','mvn dependency:tree to see which versions come from where, then pin the right version in dependencyManagement or exclude the unwanted transitive one.'),
q('How did you use Postman for API testing?','I built collections for each API with example requests, used environment variables for base URLs and tokens, and added tests on status codes and response fields so I could rerun them after changes.')]);

G('Data structures and algorithms',['swe','ai'],'term',[
q('When would you use a HashMap over a list?','When I need fast lookup by key: average O(1) instead of O(n) scanning a list.'),
q('What is Big-O notation?','A way to describe how running time or memory grows with input size, ignoring constants: O(1), O(log n), O(n), O(n log n), O(n²).'),
q('How do you approach a coding problem in an interview?','Restate it and confirm examples, give a simple solution and its complexity, improve it, then code it cleanly, test with normal and edge cases, and say the final complexity.'),
q('How are you keeping your DSA sharp?','A daily plan on LeetCode and HackerRank by pattern (arrays and hashing, two pointers, sliding window, stacks, trees, graphs, dynamic programming), solving in Java and reviewing mistakes. Check: give your current count honestly.')]);

G('SDLC and Agile',['swe','ai','sup'],'term',[
q('Walk me through the software development life cycle as you practised it.','Requirements with stakeholders, design (including ER diagrams), development in sprints, code review, unit and integration testing, UAT with business users, release, and post-release support and fixes.'),
q('What is the difference between Scrum and Kanban?','Scrum works in fixed sprints with planning, daily stand-ups, review and retrospective; Kanban is a continuous flow with work-in-progress limits and no fixed sprints.'),
q('What happens in a retrospective?','The team discusses what went well, what did not, and agrees a few concrete actions with owners for the next sprint.')]);

G('scikit-learn',['ai'],'term',[
q('Which scikit-learn models did you use in Decision Intelligence Copilot?','A classifier for churn and a regressor for revenue. Check: name the exact models (for example gradient boosting or random forest) and the metrics you reported.'),
q('How do you avoid leakage with scikit-learn?','Put preprocessing inside a Pipeline, fit only on training data, use cross-validation on the pipeline, and split by time when the data is time-ordered.'),
q('Classification vs regression?','Classification predicts a category (will this customer churn?), regression predicts a number (how much revenue next quarter?).')]);

G('Deep learning and neural networks',['ai'],'term',[
q('What is a neural network, simply?','Layers of weighted connections that transform inputs step by step; training adjusts the weights with backpropagation to reduce a loss.'),
q('What activation functions do you know, and why are they needed?','ReLU, sigmoid, tanh and softmax; without non-linear activations, stacked layers would collapse into one linear model.'),
q('What is the difference between batch size, epoch and learning rate?','Batch size is examples per update; an epoch is one pass over the training data; the learning rate is how big each weight update is.'),
q('When is deep learning not the right choice?','With small tabular datasets, gradient-boosted trees usually match or beat neural networks with less tuning and better explainability.')]);

G('Tool calling and structured outputs',['ai'],'term',[
q('What is tool calling?','The LLM returns a structured request to call a function you defined (with arguments as JSON), your code runs it, and the result goes back to the model.'),
q('How did you get consistent, EMR-ready responses?','By asking for structured output against a JSON schema, validating it in code, and retrying or falling back when it did not match. Check: the exact schema fields you used.'),
q('What was your fallback when the OpenAI API was unavailable in the Copilot?','A rule-based summary built from the model outputs and feature importances, so the user still got recommendations; the API call had a timeout and the failure was logged.')]);

G('Airflow, Kafka and dbt',['ai'],'term',[
q('What does Airflow do in RetailFlow?','Orchestrates the pipeline as a DAG: ingest, load, run dbt models, run data quality tests and publish, with schedules, retries and dependencies between tasks.'),
q('Why Kafka for order events?','To stream live order events from producers to consumers without coupling them, with durable, replayable topics.'),
q('What is dbt?','A tool that turns SQL SELECT models into tables and views in the warehouse, with tests (unique, not_null, relationships), documentation and lineage, all in version control.'),
q('What data quality checks ran in CI?','dbt tests for uniqueness, not-null keys and accepted values, plus checks on row counts; a failure stopped the pipeline. Check: list the exact tests in your repository.')]);

G('ER diagrams and database design',['swe'],'term',[
q('What did the 12 ER diagram components represent?','Entities and relationships for finance workflow data, such as transactions, accounts, approvals and users, with their keys and cardinalities. Check: confirm the entities.'),
q('What is normalisation?','Organising tables so each fact is stored once (for example up to third normal form), which avoids update anomalies; sometimes you denormalise deliberately for reporting speed.'),
q('One-to-many vs many-to-many?','One-to-many uses a foreign key on the “many” side; many-to-many needs a join table with two foreign keys.')]);

G('Requirements and functional specifications',['swe','ai','sup'],'term',[
q('How did you turn business needs into functional specifications?','Workshops with stakeholders to understand the goal, then written specs with user stories, acceptance criteria, data rules and examples, reviewed with the business and the developers.'),
q('What makes an acceptance criterion good?','It is testable and specific: “Given an approved invoice, when the report runs, then it appears in the monthly total.”'),
q('What do you do when stakeholders disagree on a requirement?','Bring them together with the options and their impact, and get a decision from the product owner, recorded in the spec.')]);

G('Microsoft 365 apps (Outlook, Teams, OneDrive) and Lucidchart',['sup'],'term',[
q('Teams calls keep dropping for one user. What do you check?','Their network (Wi-Fi strength, VPN), the Teams client version and cache, device audio settings, and the Teams admin call quality dashboard.'),
q('A user cannot see a file shared in OneDrive. What do you check?','The sharing permissions and link type, whether they are signed in with the right account, and whether the file was moved; then re-share correctly.'),
q('What support issues come up with Lucidchart?','Sign-in and licence issues through single sign-on, sharing permissions, and integration with Microsoft 365 or Teams. Check: name the most common issue you have handled.')]);

G('Remote desktop support, hardware and peripherals',['sup'],'term',[
q('How do you run a remote support session safely?','Verify the user’s identity, get their consent, use the company-approved remote tool, explain what you are doing, never ask for their password, and end the session properly.'),
q('A printer prints for everyone except one user. What do you check?','That user’s print queue and default printer, the driver, permissions on the printer, and whether they are on the right network or VPN.'),
q('A laptop dock’s monitors stopped working after an update. Next steps?','Check the cables and dock power, update the dock firmware and display drivers, and check display settings; if many users report it, escalate as a pattern.')]);

G('Audit logging and role-based access',['swe','sup'],'term',[
q('What did ComplyAI’s audit log record?','Who did what and when: user, tenant, action, target record, timestamp and result, stored so it could not be altered by normal users.'),
q('How does role-based access control work in ComplyAI?','Users have roles such as admin, reviewer and viewer; each endpoint checks the role and the tenant from the token, never from the request body.'),
q('Why is tenant isolation important for a GDPR tool?','Each customer’s personal data must never be visible to another customer; a leak would itself be a data breach.')]);

G('Technical documentation',['sup','swe'],'term',[
q('What documentation did you write at VNSRCM?','Technical documentation and implementation guides for the team. Check: name one guide and who used it.'),
q('What makes technical documentation useful?','It is written for a specific reader and task, is short and step-by-step, shows examples, and has an owner who keeps it current.')]);

G('Machine Learning Master Certification, Altair RapidMiner',['ai'],'edu',[
q('What did the RapidMiner certification cover?','Building ML workflows end to end in Altair RapidMiner: data preparation, model training, validation and deployment, in a visual tool. Check: confirm the modules you completed in 2025.'),
q('How does a visual tool like RapidMiner compare with Python?','It is faster for standard workflows and easier for business users to read, but Python gives more control, versioning and integration with production systems, which is why I build production work in Python.')]);

G('BCom Business Analytics',['swe','ai','sup'],'edu',[
q('What did your BCom give you that helps as an engineer?','A grounding in statistics, business processes and analytics, so I understand why a feature or a model matters to the business, not just how to build it. I finished with First Class with Distinction.')]);

G('Portfolio and GitHub',['swe','ai','sup'],'gen',[
q('Which GitHub project should I look at first?','ComplyAI for backend engineering (Java, Spring Boot, JWT, tenant isolation, CI) or Decision Intelligence Copilot for ML and LLM work. Each README explains the design and how to run it.'),
q('Are your projects personal or production?','Personal projects that I built end to end to practise production patterns; my production experience is at VNSRCM, Reviv Health and TP.')]);

/* follow-ups for thin groups */
G('Hyperparameter tuning',['ai'],'term',[q('Grid search vs random search?','Grid search tries every combination; random search samples combinations and usually finds good settings faster when only a few parameters matter. For larger spaces, Bayesian optimisation (for example Optuna) is more efficient.'),q('What do you tune against, and on which data?','A validation set (or cross-validation folds), never the test set, against the metric that matches the business goal, for example F1 or recall at a required precision.')]);
G('Active Directory',['sup'],'term',[q('A user is locked out repeatedly. What could cause it?','An old password saved on another device (a phone mail app, a mapped drive or a service), or a brute-force attempt; check the lockout source in the domain controller logs.'),q('What is a security group used for?','Granting access to resources (shares, apps) to many users at once, so access is managed by group membership instead of per user.')]);
G('Microsoft 365 and Windows',['sup'],'term',[q('A Windows PC is very slow. What do you check?','Task Manager for CPU, memory and disk use, startup programs, pending updates, disk space, and malware scans; then compare with when it started.')]);
G('SLA and escalation',['sup'],'term',[q('What is the difference between response time and resolution time?','Response is how fast someone acknowledges and starts work; resolution is how long until the service is restored. SLAs usually set targets for both by priority.')]);
G('Decision Intelligence Copilot',['swe','ai'],'project',[q('How did you explain the model’s drivers?','With feature importance from the trained models, translated into plain business language by the LLM prompt, so users saw which factors drive churn or revenue.'),q('What would you improve next?','Time-based validation, monitoring for drift, and SHAP values per customer so recommendations explain individual cases.')]);
G('RetailFlow DataOps Platform',['ai'],'project',[q('What were the marts and who uses them?','Revenue, customer lifetime value and inventory risk marts, built for analysts and dashboards, tested with dbt before publishing.')]);
G('Claude Code and OpenAI Codex',['swe','ai'],'term',[q('Give an example where an AI tool’s output was wrong.','Check: use a real example from Reviv Health, for example generated code that missed an edge case or logged sensitive data, how your review caught it, and the fix.')]);
})();
