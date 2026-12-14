/* Skill tests, part 6: DevOps, Cloud (Senior to Principal), Hibernate and Computer Science foundations. */
(function(){
const Q=(q,ok,...bad)=>({type:'pick',q,opts:[{t:ok,ok:1}].concat(bad.map(b=>({t:b[0],fb:b[1]})))});
const T=(title,who,...steps)=>({title,who,steps});
window.CSKT=window.CSKT||{};window.CSKKEY=window.CSKKEY||{};
const add=(name,slug,test)=>{window.CSKT[slug]=test;window.CSKKEY[name]=slug};

/* ---------- DevOps ---------- */
add('DevOps: Git workflows, branching, tags and releases','dev-git',T('Git workflows','DevOps engineer',
Q('Trunk-based development means?','Everyone merges small changes into main often (at least daily), behind feature flags if unfinished.',['Each feature lives on its own branch for weeks.','That is long-lived branching.'],['Nobody uses branches.','Short-lived branches are normal.']),
Q('A bad commit is already pushed to shared main. How do you undo it?','git revert <sha>: a new commit that undoes it, so history stays intact for everyone.',['git reset --hard and force-push.','Rewrites shared history and breaks teammates.'],['Delete the repository.','No.']),
Q('Why protect the main branch?','Require pull requests, reviews and green checks before merging; block force-pushes.',['To make it faster.','No.'],['So nobody can read it.','Not access control.']),
Q('Semantic versioning 2.4.1 → what does a breaking API change become?','3.0.0',['2.5.0','Minor = new features, compatible.'],['2.4.2','Patch = fixes.']),
Q('What is a release tag for?','A fixed name (e.g. v2.4.1) for the exact commit that was released, so you can rebuild or roll back to it.',['A branch for new work.','Tags do not move.'],['Decoration.','No.'])));

add('DevOps: Docker in depth (layers, multi-stage, security)','dev-docker',T('Docker in depth','DevOps engineer',
Q('Why copy pom.xml and download dependencies before copying the source?','Docker caches layers: dependencies are only downloaded again when pom.xml changes.',['It is required by Maven.','No.'],['Smaller image.','Speed of rebuilds is the point.']),
Q('What does a multi-stage build give you?','Build with the full JDK and Maven, then copy only the jar into a small runtime image.',['Two containers running.','No.'],['Faster CPUs.','No.']),
Q('Why run as a non-root user in the container?','If the app is hacked, the attacker has fewer rights in the container and on the host.',['Root is slower.','Security, not speed.'],['Docker requires it.','It does not, which is why you must set it.']),
Q('Why pin the base image (version or digest) instead of :latest?','Builds are repeatable and a base image change cannot surprise you.',['latest is not allowed.','It is allowed, just risky.'],['Smaller image.','No.']),
Q('ENTRYPOINT vs CMD?','ENTRYPOINT is the program that always runs; CMD gives default arguments that can be overridden.',['Same thing.','No.'],['CMD runs at build time.','That is RUN.']),
Q('What should .dockerignore contain?','target/, .git, local env files and anything secret or large that the build does not need.',['The Dockerfile.','You need it.'],['src/','The build needs it.'])));

add('DevOps: CI/CD pipelines (build once, promote, approve)','dev-cicd',T('CI/CD pipelines','DevOps engineer',
Q('Continuous delivery vs continuous deployment?','Delivery: every change is ready to release, a person presses the button. Deployment: every passing change goes to production automatically.',['Same thing.','No.'],['Deployment means manual.','Reversed.']),
Q('Why build the artefact once and promote the same one to test, staging and prod?','What you tested is exactly what you release; rebuilding can change it.',['It is faster to rebuild.','Risky.'],['Each environment needs its own code.','Config differs, code should not.']),
Q('A test fails one run in ten with no code change. What is it, and what do you do?','A flaky test: quarantine it with a ticket, find the cause (timing, shared state, order), fix it.',['Re-run until green.','Hides real bugs.'],['Delete all tests.','No.']),
Q('Where do pipeline secrets go?','The CI secret store or, better, short-lived credentials via OIDC; never in the YAML or repo.',['In the YAML.','Leaks in Git.'],['In the job logs.','Never.']),
Q('Typical stage order?','Lint and unit tests → build → integration tests → security scans → deploy to staging → smoke tests → deploy to production.',['Deploy first, test later.','Backwards.'],['Only unit tests.','Too little.'])));

add('DevOps: Kubernetes (pods, deployments, services, probes)','dev-k8s',T('Kubernetes','DevOps engineer',
Q('What does a Deployment do?','Keeps the wanted number of pod replicas running and rolls out new versions step by step.',['Stores data.','No.'],['Exposes ports to the internet.','That is a Service/Ingress.']),
Q('Readiness vs liveness probe?','Readiness: send traffic only when ready. Liveness: restart the container if it is stuck.',['Same thing.','No.'],['Liveness controls traffic.','Reversed.']),
Q('What does a Service give pods?','A stable name and IP that load-balances to the matching pods.',['Disk storage.','That is a volume.'],['A new image.','No.']),
Q('Why set resource requests and limits?','Requests let the scheduler place pods; limits stop one pod starving the others.',['They make pods free.','No.'],['They are only labels.','They are enforced.']),
Q('A bad version is rolling out. Fastest safe fix?','kubectl rollout undo deployment/<name>',['Delete the cluster.','No.'],['Edit pods one by one.','The Deployment recreates them.']),
Q('Where should database passwords go?','A Secret (ideally synced from a secret manager), mounted or as env vars; not in the image or a ConfigMap.',['In the Dockerfile.','In the image forever.'],['In a ConfigMap.','Not meant for secrets.'])));

add('DevOps: Terraform and infrastructure as code','dev-iac',T('Terraform','DevOps engineer',
Q('What does terraform plan show?','What will be created, changed or destroyed before anything happens.',['It applies the changes.','That is apply.'],['The bill.','No.']),
Q('Why remote state with locking?','The team shares one source of truth and two people cannot apply at the same time and corrupt it.',['To make it public.','No.'],['It is faster.','Safety is the point.']),
Q('Someone changed a resource by hand in the console. What is this called and how do you see it?','Drift; terraform plan shows the difference from the code.',['A merge conflict.','No.'],['It cannot be detected.','Plan detects it.']),
Q('The state file contains what that makes it sensitive?','Resource attributes, which can include secrets: encrypt it and limit access.',['Only resource names.','Often more.'],['Nothing sensitive.','Wrong.']),
Q('Why use modules?','Reuse the same tested building block (e.g. a VPC) across environments with different inputs.',['To hide code from reviewers.','No.'],['Terraform needs them.','Optional.'])));

add('DevOps: observability, SLOs and on-call','dev-obs',T('Observability and SRE','SRE',
Q('The three pillars of observability?','Metrics, logs and traces.',['CPU, RAM and disk.','Those are some metrics.'],['Dev, test and prod.','Environments.']),
Q('SLI vs SLO?','SLI is the measurement (e.g. % of requests under 300 ms); SLO is the target (e.g. 99.5% over 30 days).',['Same thing.','No.'],['SLO is the contract with penalties.','That is an SLA.']),
Q('What is an error budget?','The amount of failure the SLO allows (e.g. 0.5%); when it is used up, the team slows releases and fixes reliability.',['Money for bugs.','No.'],['A list of errors.','No.']),
Q('What should page someone at 3am?','Symptoms users feel (error rate, latency, SLO burn rate), not every high-CPU warning.',['Every warning.','Alert fatigue.'],['Nothing; check in the morning.','Users suffer.']),
Q('A request is slow across five services. Which tool finds where?','Distributed tracing (e.g. OpenTelemetry), which shows time spent in each service.',['ping','No.'],['Reading every log by hand.','Slow.'])));

add('DevOps: releases (blue/green, canary, feature flags) and DORA metrics','dev-release',T('Safe releases','Senior DevOps',
Q('Blue/green deployment?','Run the new version beside the old, switch traffic at once, switch back if it fails.',['Deploy at night.','Not the pattern.'],['Two teams review.','No.']),
Q('Canary release?','Send a small % of traffic to the new version, watch metrics, then increase.',['Release to testers only.','That is a beta.'],['Release everything at once.','Opposite.']),
Q('Why feature flags?','Deploy code switched off, then turn it on for some users; separates deploy from release and allows instant off.',['They speed up code.','No.'],['They replace tests.','No.']),
Q('The four key DORA metrics?','Deployment frequency, lead time for changes, change failure rate, time to restore service.',['Lines of code, commits, tickets, hours.','Activity, not outcomes.'],['Uptime only.','One part.']),
Q('Change failure rate is 40%. Good first step?','Look at what failed: add tests and checks where failures come from, smaller changes, canaries.',['Deploy less often.','Usually makes changes bigger and riskier.'],['Blame people.','Blameless reviews work better.'])));

add('DevOps: DevSecOps (scanning, SBOM, supply chain)','dev-secops',T('DevSecOps','Senior DevOps',
Q('SAST vs DAST vs SCA?','SAST scans source code, DAST tests the running app, SCA checks third-party dependencies for known vulnerabilities.',['All the same.','No.'],['SCA scans containers only.','Dependencies.']),
Q('What is an SBOM?','A list of every component and version in your software, so you can find affected apps when a vulnerability appears.',['A build server.','No.'],['A test report.','No.']),
Q('A secret was found in a commit by the scanner. Order of actions?','Revoke and rotate it, remove it from code (and history if needed), add the scanner as a pre-commit/CI check.',['Delete the commit only.','Still valid and maybe copied.'],['Ignore if repo is private.','Private repos leak too.']),
Q('Why give the CI pipeline least privilege?','A compromised pipeline can deploy or read anything it has rights to.',['CI is always safe.','Supply-chain attacks target CI.'],['Faster builds.','No.']),
Q('Image scanning reports a critical CVE in the base image. Fix?','Update/rebuild on a patched base image and redeploy; track it until fixed.',['Hide the report.','No.'],['Turn off scanning.','No.'])));

add('DevOps: platform engineering and DevOps strategy (Staff/Principal)','dev-platform',T('Platform engineering','Staff engineer',
Q('What is an internal developer platform?','Self-service tools and golden paths (templates, pipelines, environments) so teams ship safely without filing tickets.',['A wiki page.','More than docs.'],['One team that deploys for everyone.','That is the bottleneck it removes.']),
Q('How do you know the platform is working?','Measure adoption, DORA metrics and developer satisfaction, not number of features built.',['Count Jira tickets closed.','Activity.'],['Ask the platform team.','Biased.']),
Q('Golden path?','The supported, recommended way to build and run a service; easy to follow, possible to leave with good reason.',['A mandatory rule.','Paths guide, they do not force.'],['A network route.','No.']),
Q('Build vs buy for CI/CD at a 200-engineer company?','Compare total cost (people to run it, not just licences), fit, risk and lock-in; usually buy commodity, build what is unique.',['Always build.','Expensive.'],['Always the cheapest licence.','Ignores running cost.'])));

/* ---------- Cloud: Senior to Principal ---------- */
add('Cloud: multi-account landing zone, Organizations and SCPs','cloud-org',T('Multi-account AWS','Senior cloud engineer',
Q('Why separate AWS accounts for prod, staging and dev?','A hard boundary: mistakes or breaches in dev cannot touch prod, and costs are clear.',['Accounts are free so why not.','Isolation is the reason.'],['AWS requires it.','No.']),
Q('What is a Service Control Policy?','A guardrail in AWS Organizations that sets the maximum permissions for accounts (e.g. deny leaving eu-west-1).',['A user password rule.','No.'],['A billing alarm.','No.']),
Q('Do SCPs grant permissions?','No: they only limit; IAM policies still have to allow the action.',['Yes, they replace IAM.','No.'],['Only to root.','No.']),
Q('Where should CloudTrail logs for all accounts go?','A central, locked-down log-archive account that workload teams cannot change.',['Each account deletes its own.','Attackers would too.'],['Nowhere, to save money.','Audits need them.']),
Q('How should people sign in across many accounts?','IAM Identity Center (single sign-on) with groups and short-lived role sessions.',['An IAM user per person per account.','Unmanageable and risky.'],['Shared root passwords.','Never.'])));

add('Cloud: disaster recovery strategies, RTO and RPO','cloud-dr',T('Disaster recovery','Senior cloud engineer',
Q('Order the AWS DR strategies from cheapest/slowest to most expensive/fastest.','Backup and restore → pilot light → warm standby → multi-site active/active.',['Active/active → backup.','Reversed.'],['They all cost the same.','No.']),
Q('Pilot light?','Core data replicated and minimal services ready in the second region; scale up during a disaster.',['Everything running at full size.','That is warm standby or active/active.'],['Only backups.','That is backup and restore.']),
Q('Nimbrel needs RTO 15 min, RPO near zero for payments. Which fits?','Warm standby or active/active with continuous replication.',['Nightly backups.','RPO up to 24 hours.'],['No DR.','Not acceptable.']),
Q('How do you prove the DR plan works?','Regular game days: fail over for real in a test, time it, fix what broke.',['Write it in a document.','Untested plans fail.'],['Ask AWS.','Your responsibility.']),
Q('Under the EU Digital Operational Resilience Act (DORA), why does this matter for an Irish bank?','Financial firms must manage ICT risk, test resilience and manage third-party (cloud) risk, so DR must be tested and documented.',['It only applies to US banks.','It is EU law.'],['It is about DevOps metrics.','Same acronym, different thing.'])));

add('Cloud: event-driven architecture (EventBridge, SQS, Step Functions)','cloud-events',T('Event-driven design','Senior cloud engineer',
Q('Why event-driven?','Services are decoupled: producers publish events and do not need to know or wait for consumers.',['It is always simpler.','Harder to trace.'],['It removes the need for databases.','No.']),
Q('Where does EventBridge fit?','An event bus that routes events by rules to many targets (Lambda, SQS, Step Functions).',['A database.','No.'],['A CDN.','No.']),
Q('Multi-step booking: reserve slot, take payment, send SMS, undo if payment fails. Tool?','Step Functions with compensating steps (saga).',['One giant Lambda.','Hard to retry and observe.'],['Cron.','No.']),
Q('Save to the DB and publish an event without losing either?','Transactional outbox: write the event to an outbox table in the same transaction; a relay publishes it.',['Publish first, then save.','Event without data if save fails.'],['Hope both succeed.','No.']),
Q('Consumers may get the same event twice. So?','Make them idempotent (store processed event ids).',['Use UDP.','No.'],['It never happens.','At-least-once delivery is normal.'])));

add('Cloud: FinOps and cost architecture (Staff)','cloud-finops',T('FinOps','Staff cloud engineer',
Q('What is unit cost?','Cloud cost per business unit (per booking, per customer), so you see if growth is efficient.',['The cost of one EC2.','Too narrow.'],['The monthly total.','No context.']),
Q('Showback vs chargeback?','Showback shows teams their cost; chargeback actually bills it to their budget.',['Same thing.','No.'],['Chargeback is a refund.','No.']),
Q('Quick, safe savings for steady compute?','Rightsizing, Savings Plans for the steady baseline, Graviton (ARM) where supported, turning off non-prod at night.',['Delete backups.','Dangerous.'],['Move to the biggest instance.','Costs more.']),
Q('Data transfer surprises. Common cause?','Traffic through NAT gateways or across AZs/regions; VPC endpoints and keeping chatty services in one AZ help.',['S3 storage size.','Usually cheap.'],['IAM.','Free.']),
Q('Who owns cloud cost in a FinOps culture?','Engineering teams own their spend, with finance and a central FinOps team giving data and guardrails.',['Only finance.','Engineers make the spending decisions.'],['Nobody.','No.'])));

add('Cloud: migration strategy (the 7 Rs) and governance (Principal)','cloud-strategy',T('Cloud strategy','Principal engineer',
Q('The 7 Rs of migration?','Retire, retain, rehost, relocate, replatform, repurchase, refactor.',['Rewrite everything.','Only one option.'],['Lift and shift only.','Only rehost.']),
Q('A legacy app must move in 3 months and works fine. Likely choice?','Rehost (lift and shift) now, modernise later where it pays off.',['Refactor to microservices first.','Too slow and risky for the deadline.'],['Retain forever.','Misses the goal.']),
Q('Guardrails vs gates?','Guardrails are automatic limits that let teams move fast safely; gates are manual approvals that slow every change.',['Same thing.','No.'],['Gates are always better.','They do not scale.']),
Q('How do you record big architecture decisions?','Architecture Decision Records: context, decision, options considered, consequences.',['In Slack.','Lost quickly.'],['Not at all.','People repeat old debates.']),
Q('Multi-cloud for an Irish fintech: when worth it?','Only with a clear driver (regulation, exit plan, a needed service); it adds cost and complexity.',['Always, for resilience.','Multi-region often gives that more cheaply.'],['Never.','Sometimes required.'])));

/* ---------- Hibernate / JPA ---------- */
add('Hibernate: entity mapping and relationships','hib-map',T('JPA/Hibernate mapping','Java engineer',
Q('Default fetch type of @ManyToOne?','EAGER (so set it to LAZY explicitly in most apps).',['LAZY','That is @OneToMany.'],['None','There is a default.']),
Q('In a bidirectional @OneToMany(mappedBy="account"), which side owns the foreign key?','The @ManyToOne side (Operation.account).',['The @OneToMany side.','mappedBy marks the inverse side.'],['Both.','Only one owns it.']),
Q('orphanRemoval=true does what?','Deletes a child row when it is removed from the parent\'s collection.',['Deletes the parent.','No.'],['Nothing in production.','It works.']),
Q('Why avoid CascadeType.ALL on @ManyToOne?','Deleting a child could delete the shared parent (e.g. the bank account).',['It is slow.','The danger is data loss.'],['It is not allowed.','It compiles; it is risky.']),
Q('Why not use entities as REST responses?','It exposes internal fields, triggers lazy loading and links API to schema; use DTOs.',['Entities cannot be JSON.','They can.'],['It is faster.','No.'])));

add('Hibernate: persistence context, entity states, dirty checking','hib-ctx',T('Persistence context','Java engineer',
Q('The four entity states?','Transient, managed (persistent), detached, removed.',['New, old, saved, deleted.','Not the JPA terms.'],['Open, closed.','No.']),
Q('You load an entity in a transaction and change a field, no save() call. What happens at commit?','Dirty checking: Hibernate sees the change and runs an UPDATE.',['Nothing.','Managed entities are tracked.'],['An exception.','No.']),
Q('LazyInitializationException means?','A lazy collection was used after the session closed (outside the transaction).',['The database is down.','No.'],['A typo in the entity.','No.']),
Q('What is the first-level cache?','The persistence context: within one transaction, the same id returns the same object without another query.',['A shared Redis cache.','That is a second-level cache idea.'],['The browser cache.','No.']),
Q('Why is spring.jpa.open-in-view often turned off?','It keeps the DB connection open during view rendering and hides lazy-loading queries.',['It is always required.','No.'],['It breaks JSON.','Not the reason.'])));

add('Hibernate: N+1 queries, JOIN FETCH, entity graphs, batch fetching','hib-n1',T('N+1 and fetching','Java engineer',
Q('What is the N+1 problem?','1 query for the list, then 1 more for each row\'s relation: 101 queries for 100 accounts.',['A query that returns N+1 rows.','No.'],['A pagination bug.','No.']),
Q('How do you see it?','Turn on SQL logging or Hibernate statistics and count queries per request (or assert the count in a test).',['Guess.','No.'],['Look at the UI.','No.']),
Q('Fix for "list accounts with their owner"?','JOIN FETCH in a JPQL query or @EntityGraph on the repository method.',['Make everything EAGER globally.','Loads too much everywhere.'],['Add a cache only.','Hides it.']),
Q('JOIN FETCH a collection with pagination: warning?','Hibernate may page in memory (loads all rows) — fetch ids first, then fetch the collections, or use batch fetching.',['It is always fine.','Not with collections.'],['Pagination is ignored by SQL.','The risk is memory.']),
Q('What does hibernate.default_batch_fetch_size do?','Loads lazy relations for many parents in one IN (...) query instead of one each.',['Batches inserts.','That is jdbc.batch_size.'],['Limits results.','No.'])));

add('Hibernate: transactions and @Transactional','hib-tx',T('Transactions','Java engineer',
Q('Default propagation of @Transactional?','REQUIRED: join the current transaction or start one.',['REQUIRES_NEW','Not default.'],['NEVER','No.']),
Q('By default Spring rolls back on?','Unchecked exceptions (RuntimeException, Error), not checked exceptions.',['Every exception.','Checked ones commit unless rollbackFor is set.'],['Nothing.','It does roll back.']),
Q('A @Transactional method called from another method in the same class does not start a transaction. Why?','Self-invocation bypasses the Spring proxy.',['Spring bug.','Proxy design.'],['Missing database.','No.']),
Q('Transfer money between two accounts. Why one transaction?','Both updates commit or neither does (atomicity), so money is never lost or created.',['Faster.','Correctness.'],['Hibernate needs it.','Business rule.']),
Q('Why @Transactional(readOnly = true) on reads?','Hibernate skips dirty checking and the database can optimise; it also documents intent.',['It blocks writes in other services.','No.'],['It caches results forever.','No.'])));

add('Hibernate: optimistic and pessimistic locking','hib-lock',T('Locking','Senior Java engineer',
Q('How does @Version optimistic locking work?','UPDATE ... WHERE id=? AND version=?; if another transaction changed it first, 0 rows → OptimisticLockException.',['It locks the row in the database.','That is pessimistic.'],['It versions the API.','No.']),
Q('What should the API return on an optimistic lock failure?','409 Conflict, so the client reloads and retries.',['500','It is expected, not a crash.'],['200','The change was not saved.']),
Q('When pessimistic locking (PESSIMISTIC_WRITE)?','High-contention rows where conflicts are common, e.g. decrementing a limited stock or balance; it uses SELECT ... FOR UPDATE.',['Always.','Hurts throughput.'],['Never.','Sometimes needed.']),
Q('Risk of pessimistic locks?','Waiting and deadlocks; keep transactions short and lock rows in a consistent order.',['None.','No.'],['Data loss.','Not the main risk.'])));

add('Hibernate: performance (batching, second-level cache, projections)','hib-perf',T('Hibernate performance','Senior Java engineer',
Q('Why do inserts not batch with GenerationType.IDENTITY?','Hibernate needs each id right after insert, so it cannot batch; SEQUENCE allows batching.',['Batching is impossible in Hibernate.','It is possible.'],['MySQL forbids batches.','No.']),
Q('Which setting turns on JDBC batching?','hibernate.jdbc.batch_size (plus order_inserts/order_updates).',['default_batch_fetch_size','That is for loading.'],['show_sql','Logging.']),
Q('When is a second-level cache a good idea?','For data read often and changed rarely (e.g. reference data like currencies).',['For bank balances.','Changes often; stale risk.'],['For everything.','Memory and staleness.']),
Q('A report needs 3 columns from 2 million rows. Best approach?','A DTO projection or native SQL, streamed/paged, not loading full entities.',['findAll() and map in Java.','Loads everything into memory.'],['Second-level cache.','Not the problem.'])));

/* ---------- Computer Science foundations ---------- */
add('CS: Big-O and complexity','cs-bigo',T('Complexity','Software engineer',
Q('Average time to look up a key in a HashMap?','O(1)',['O(n)','That is the worst case with many collisions.'],['O(log n)','That is a balanced tree (TreeMap).']),
Q('Binary search on a sorted array of n items?','O(log n)',['O(n)','Linear search.'],['O(1)','No.']),
Q('Two nested loops over the same list of n items?','O(n²)',['O(2n)','That is O(n), for loops one after another.'],['O(log n)','No.']),
Q('Good comparison sorts (merge sort, Timsort) take?','O(n log n)',['O(n)','Not for comparison sorts in general.'],['O(n²)','That is bubble/insertion sort worst case.']),
Q('Why does space complexity matter?','Memory is limited; an O(n) copy of a huge list can crash the service.',['It does not.','It does.'],['Only in C.','Every language.'])));

add('CS: data structures (lists, stacks, queues, trees, heaps, graphs)','cs-ds',T('Data structures','Software engineer',
Q('Best structure for "undo"?','A stack (last in, first out).',['A queue','First in, first out.'],['A set','No order.']),
Q('Get the smallest item fast, many times, while adding items?','A min-heap (PriorityQueue): O(log n) add/remove, O(1) peek.',['A sorted ArrayList.','O(n) inserts.'],['A HashSet.','No order.']),
Q('ArrayList vs LinkedList for get(i)?','ArrayList O(1); LinkedList O(n).',['Same.','No.'],['LinkedList faster.','Reversed.']),
Q('Shortest path in an unweighted graph?','Breadth-first search.',['Depth-first search.','Does not guarantee shortest.'],['Binary search.','Not for graphs.']),
Q('Autocomplete for words by prefix?','A trie.',['A stack.','No.'],['A queue.','No.'])));

add('CS: operating systems (processes, threads, memory, deadlock)','cs-os',T('Operating systems','Software engineer',
Q('Process vs thread?','A process has its own memory; threads inside one process share its memory.',['Same.','No.'],['Threads have separate memory.','Reversed.']),
Q('What is virtual memory?','Each process sees its own address space; the OS maps pages to RAM or disk.',['Memory in the cloud.','No.'],['GPU memory.','No.']),
Q('Stack vs heap (in Java)?','Stack: method calls and local primitives/references per thread; heap: objects, shared, garbage-collected.',['Same.','No.'],['Heap is per thread.','Stack is.']),
Q('Four conditions for deadlock?','Mutual exclusion, hold and wait, no preemption, circular wait.',['Slow CPU, low RAM, disk, network.','No.'],['Only two threads.','No.']),
Q('What is a context switch?','The CPU saves one thread\'s state and loads another; frequent switches cost time.',['Changing Git branch.','No.'],['Restarting the OS.','No.'])));

add('CS: concurrency in Java (races, locks, atomics, executors)','cs-conc',T('Concurrency','Software engineer',
Q('count++ from two threads gives wrong totals. Why?','It is read-modify-write, not atomic: a race condition.',['Java bug.','No.'],['int is too small.','No.']),
Q('Simplest correct fix for a shared counter?','AtomicInteger (incrementAndGet) or a synchronized method.',['volatile int','Visibility only, still not atomic.'],['Thread.sleep','No.']),
Q('What does volatile guarantee?','Visibility: other threads see the latest write (and ordering), not atomic compound actions.',['Atomic ++','No.'],['A lock','No.']),
Q('Avoid deadlock when locking two accounts in a transfer?','Always lock in the same order (e.g. by account id).',['Lock randomly.','Can deadlock.'],['Never lock.','Races.']),
Q('Why use an ExecutorService instead of new Thread() for each task?','Reuses a bounded pool of threads, so load cannot create thousands of threads.',['Threads are not allowed.','They are.'],['It is single-threaded.','Not necessarily.']),
Q('Thread-safe map for many readers and writers?','ConcurrentHashMap',['HashMap','Not thread-safe.'],['TreeMap','Not thread-safe.'])));

add('CS: networking (TCP/IP, HTTP, TLS, DNS)','cs-net',T('Networking','Software engineer',
Q('TCP vs UDP?','TCP: connection, ordered, reliable. UDP: no connection, may lose or reorder, lower overhead.',['Same.','No.'],['UDP is reliable.','No.']),
Q('TCP connection starts with?','A three-way handshake: SYN, SYN-ACK, ACK.',['A DNS lookup.','Before, not part of TCP.'],['A TLS certificate.','TLS comes after TCP.']),
Q('Which HTTP methods are idempotent?','GET, PUT, DELETE (and HEAD, OPTIONS); POST is not.',['POST','Repeating creates again.'],['None','No.']),
Q('What does TLS give HTTPS?','Encryption, integrity, and proof of the server\'s identity via its certificate.',['Faster pages.','No.'],['Hides the IP address.','No.']),
Q('You type a URL and press Enter. First network step?','DNS resolution of the host name to an IP (after browser/OS caches).',['HTTP GET.','Needs an IP and connection first.'],['TLS handshake.','After TCP.'])));

add('CS: databases (ACID, indexes, isolation levels, normalisation)','cs-db',T('Database foundations','Software engineer',
Q('ACID stands for?','Atomicity, consistency, isolation, durability.',['Availability, consistency, isolation, distribution.','No.'],['Accuracy, cache, index, data.','No.']),
Q('How does a B-tree index speed up WHERE email = ?','It finds the row in O(log n) steps instead of scanning the whole table.',['It caches the table in RAM.','Not what an index is.'],['It sorts the table every query.','No.']),
Q('Cost of adding many indexes?','Slower inserts/updates and more storage.',['None.','No.'],['Slower reads.','Usually faster reads.']),
Q('Non-repeatable read?','You read a row twice in one transaction and get different values because another transaction committed a change.',['Reading uncommitted data.','That is a dirty read.'],['New rows appear.','That is a phantom.']),
Q('Why normalise to 3NF?','Store each fact once, avoiding update anomalies and inconsistent copies.',['Faster reads always.','Joins can be slower.'],['Fewer tables.','Usually more.'])));

add('CS: computer architecture (memory hierarchy, caches, locality)','cs-arch',T('Computer architecture','Engineer II',
Q('Fastest to slowest?','CPU registers → L1/L2/L3 cache → RAM → SSD → network.',['RAM → cache → registers.','Reversed.'],['SSD faster than RAM.','No.']),
Q('Why is looping over an array often faster than a linked list, same O(n)?','Arrays are contiguous, so CPU caches load neighbours (spatial locality).',['Arrays use less CPU.','Cache behaviour is the reason.'],['Linked lists are O(n²).','No.']),
Q('What is a cache line?','The block of memory (often 64 bytes) moved between RAM and cache at once.',['A queue of requests.','No.'],['A browser cache entry.','No.']),
Q('False sharing?','Two threads write different variables on the same cache line, forcing constant cache invalidation.',['Sharing a password.','No.'],['A data race.','Different problem.'])));

add('CS: distributed systems (CAP, consistency, consensus, clocks)','cs-dist',T('Distributed systems','Senior engineer',
Q('CAP theorem, in practice?','When the network partitions, you choose consistency or availability.',['You can always have all three.','Not during a partition.'],['It is about CPU, RAM and disk.','No.']),
Q('Eventual consistency?','Replicas may differ for a while but converge if no new writes.',['Data is never consistent.','It converges.'],['Strong consistency.','Opposite.']),
Q('What does a consensus algorithm (Raft, Paxos) do?','Lets nodes agree on one value/leader despite failures, as long as a majority is up.',['Encrypts data.','No.'],['Balances load.','No.']),
Q('Why not order events by server wall-clock time?','Clocks drift; use logical clocks, sequence numbers or a single writer.',['Clocks are perfect.','No.'],['Time zones.','Not the core issue.']),
Q('A call to another service times out. Did it run?','Unknown: it may have succeeded, so retries must be idempotent.',['No, it failed.','Not necessarily.'],['Yes, always.','Not necessarily.'])));

add('CS: security foundations (hashing, encryption, OWASP)','cs-sec',T('Security foundations','Software engineer',
Q('Hashing vs encryption?','Hashing is one-way (verify, not reverse); encryption is reversible with a key.',['Same.','No.'],['Hashing is reversible.','No.']),
Q('How should passwords be stored?','A slow, salted password hash: bcrypt, scrypt or Argon2.',['SHA-256 alone.','Too fast to resist cracking.'],['AES-encrypted.','Reversible if the key leaks.']),
Q('Symmetric vs asymmetric?','Symmetric: one shared key (fast, e.g. AES). Asymmetric: public/private pair (e.g. RSA, ECDSA), used for key exchange and signatures.',['Same.','No.'],['Asymmetric is faster.','Slower.']),
Q('Best defence against SQL injection?','Parameterised queries / prepared statements.',['Escaping quotes by hand.','Error-prone.'],['Hiding error messages.','Does not fix it.']),
Q('IDOR (insecure direct object reference)?','A user changes an id in the URL and reads someone else\'s data because ownership is not checked.',['A slow query.','No.'],['A CSS bug.','No.'])));
})();
