/* Master skills checklist and story bank.
   Each item: [skill, where it is taught, key]. key: 't:<topic>' ticks when that topic's work is done,
   'r:<round>' when that interview round scores 85+, 'x:<claim>' when that claim test is 95+, '' = not built yet. */
(function(){
window.CSK=[
{a:'Java core',items:[
['Variables, types, operators','W1','t:java-arrays'],['if, switch and loops','W1','t:java-arrays'],['Arrays','W1','t:java-arrays'],['Integer vs decimal division, casting','W1','t:java-ints'],
['Strings: equals vs ==, immutability, StringBuilder','W1','t:java-strings'],['Methods, parameters, return values','W1','t:java-arrays'],
['Classes, objects, constructors, this','W1','t:java-oop'],['Encapsulation: private fields, getters, validation','W1','t:java-oop'],['Inheritance and polymorphism','Graduate W1','t:java-oop2'],['Interfaces vs abstract classes','Graduate W1','t:java-oop2'],
['List, ArrayList vs LinkedList','W1','t:java-collections'],['Set, HashSet, TreeSet','W1','t:java-collections'],['Map, HashMap, TreeMap','W1','t:java-hashmap'],['How HashMap works: hashCode and equals','W1','x:SE7'],['Queue, Deque, PriorityQueue','Practice: DSA','p:Stack,Heap,Trees'],
['Generics','W1','t:java-collections'],['Exceptions: checked vs unchecked, try/catch, custom exceptions','W1','t:java-exceptions'],['Streams and lambdas','Graduate',''],['Optional','Graduate',''],['Records and enums','Graduate',''],
['Immutability and final','W1','t:java-oop'],['Threads and concurrency basics','Engineer I',''],['JVM memory and garbage collection','Engineer I',''],['Java 17 and 21 features','Graduate','']]},
{a:'Spring Boot and backend',items:[
['Layered architecture: controller, service, repository','Graduate W1','t:spring-layers'],['Dependency injection and beans','Graduate W1','t:spring-layers'],['REST design: methods, status codes, idempotency','Loops: Integration','r:integ'],
['@Transactional and Spring proxies','Loops: Java review','r:java'],['Validation and error handling','Graduate W1','t:rest-design'],['JPA/Hibernate, N+1 queries','Graduate W1','t:schema-design'],['Spring Security, JWT, roles','Graduate',''],
['Configuration, profiles, logging','W1','t:tech-writing'],['Maven: pom.xml and dependencies','W1','x:X6'],['OpenAPI / Swagger docs','Graduate','']]},
{a:'SQL and databases',items:[['Interview SQL: joins, grouping, HAVING, window functions','Practice: SQL','q:all'],
['SELECT, WHERE, ORDER BY','W1','t:sql-validation'],['JOINs: INNER vs LEFT, finding orphans','W1','t:sql-validation'],['GROUP BY, HAVING, aggregates','Loops: SQL','r:sql'],['Avoiding join fan-out (double counting)','Loops: SQL','r:sql'],
['Window functions: ROW_NUMBER, top N per group','Loops: SQL','r:sql'],['Indexes and composite indexes','Loops: SQL','r:sql'],['EXPLAIN and slow queries','Graduate W1','t:schema-design'],['Normalisation, keys, ER diagrams','Graduate W1','t:schema-design'],
['Transactions and isolation levels','Graduate',''],['JDBC PreparedStatement and ? placeholders','W4','t:jdbc'],['SQL injection and how to prevent it','Loops: AI-assisted coding','r:aicode'],['Views, stored procedures, triggers','Graduate',''],['Flyway migrations','Graduate','']]},
{a:'Testing and quality',items:[
['Unit vs integration vs end-to-end','W1','t:test-types'],['JUnit 5: @Test, assertEquals, assertThrows','W1','t:test-quality'],['Strong assertions and test names','W1','t:test-quality'],['Test-driven development','W1','t:tdd'],
['Mockito: when, thenReturn, verify','W1','x:SE9'],['Testcontainers','Graduate',''],['Debugging with breakpoints and stack traces','Loops: Bug squash','r:bug'],['Code review: giving and receiving','W1','t:code-review']]},
{a:'Git, CI/CD and DevOps',items:[
['Git: clone, branch, commit, push','W1','t:git-basics'],['Pull requests and descriptions','W1','t:pr-description'],['Merge vs rebase, conflicts','W1','x:SE5'],['GitHub Actions CI pipelines','W4','t:gh-actions'],
['Docker: images, containers, Dockerfile','Graduate W2',''],['Docker Compose','W1','t:tech-writing'],['Linux command line basics','W4','t:linux'],['Environments: dev, test, staging, prod','W1','t:postman']]},
{a:'Cloud (AWS)',items:[['IAM, users and roles','Graduate',''],['EC2, S3, RDS','Graduate',''],['CloudWatch logs and alarms','Graduate',''],['Secrets Manager (no secrets in code)','W2','t:secret-incident']]},
{a:'Python',items:[
['Lists, dicts, sets, tuples','W2','t:py-collections'],['Functions, loops, comprehensions','W2','t:py-functions'],['Files, CSV and JSON','W2','t:pandas-load'],['Error handling','W2','t:py-functions'],['Virtual environments and pip','Graduate W2','']]},
{a:'Data: pandas and NumPy',items:[
['Loading data with pandas','W2','t:pandas-load'],['Cleaning: missing values, types, duplicates','W2','t:pandas-clean'],['groupby and aggregation','W2','t:pandas-groupby'],['Merging DataFrames','Loops: pandas','r:pandas'],['Dates and time-based features','Loops: pandas','r:pandas'],['NumPy arrays and vectorisation','W2','t:numpy-arrays']]},
{a:'Machine learning',items:[
['Train/test split and cross-validation','W2','t:split-leakage'],['Data leakage','W2','t:split-leakage'],['Precision, recall, F1, ROC-AUC, PR-AUC','Loops: ML coding','r:mlcode'],['Class imbalance and thresholds','Loops: ML fundamentals','r:mlq'],
['Overfitting, regularisation, bias vs variance','Loops: ML fundamentals','r:mlq'],['scikit-learn Pipelines','Graduate',''],['Feature importance and SHAP','Graduate',''],['Neural networks and PyTorch basics','Graduate',''],
['Serving models with Flask/FastAPI','Graduate',''],['Monitoring, drift, training-serving skew','Loops: ML system design','r:mlsd'],['ML system design','Loops: ML system design','r:mlsd']]},
{a:'LLMs and AI-era engineering',items:[
['LLM APIs and prompt engineering','Loops: LLM design','r:llm'],['Structured JSON output with a fallback','Loops: LLM design','r:llm'],['RAG: retrieval, grounding, evaluation','Loops: LLM design','r:llm'],['Prompt injection and OWASP LLM risks','Loops: LLM design','r:llm'],
['Reviewing AI-written code','W2','t:ai-review'],['Company AI policy: no secrets or personal data in prompts','W2','t:ai-policy'],['Writing specs and acceptance tests before AI codes','Graduate',''],['Evaluating AI output with tests','W2','t:ai-review']]},
{a:'Frontend',items:[['JavaScript basics: arrays, map, filter, fetch','W3','t:js-basics'],['React components and props','W3','t:react-components'],['React state and hooks','W3','t:react-state'],['Responsive CSS','W3','t:css-responsive'],['Calling a REST API from React','W3','t:api-fetch']]},
{a:'Business analysis and BI',items:[
['Clarifying requirements with stakeholders','W1','t:stakeholder-clarify'],['Acceptance criteria (Given/When/Then)','W1','t:acceptance-criteria'],['UAT planning and sign-off','W1','t:uat-cases'],['Defect logging','W1','t:defect-logging'],
['Power BI data model and relationships','W3','t:powerbi-model'],['DAX measures','W3','t:powerbi-dax'],['Row-level security in Power BI','Graduate',''],['Data-quality dimensions','W1','x:DA4']]},
{a:'Technical support',items:[
['First-line triage','W1','t:first-triage'],['Microsoft 365: Outlook, OneDrive, Teams','W1','t:m365'],['Priority: impact × urgency, SLAs','W1','t:priority'],['Ticket notes and resolution notes','W1','t:resolution-note'],
['Active Directory: identity checks, groups, least privilege','W1','t:least-privilege'],['Explaining tech to non-technical users','W1','t:plain-language'],['IT support at a startup (no service desk)','W2','t:startup-it'],
['TCP/IP, DNS, DHCP, VPN','Graduate',''],['Knowledge articles (KCS)','Graduate',''],['Major incidents and escalation','Graduate W1','t:oncall']]},
{a:'Security, privacy and regulation',items:[['Phishing and social engineering','W1','t:security'],['PCI DSS: never log card data','W1','t:security'],['GDPR and health data','W2','t:gdpr-health'],['Leaked secret: rotate, purge, report','W2','t:secret-incident'],['OWASP Top 10 basics','Graduate',''],['EU AI Act basics','Engineer I','']]},
{a:'System design and DSA',items:[['Big-O in practice','Practice: DSA','p:Arrays and hashing,Two pointers,Binary search'],['Hash maps, two pointers, sliding window','Practice: DSA','p:Arrays and hashing,Two pointers,Sliding window'],['Webhooks, queues, retries, idempotency','Loops: System design','r:sysd'],['Caching basics','Graduate',''],['Trees, graphs, heaps, DP','Practice: DSA','p:Trees,Graphs,Heap,Dynamic programming']]},
{a:'Ways of working',items:[['Daily standup','W1','t:standup'],['Jira workflow and story points','W1','t:jira-workflow'],['Slack and Teams etiquette','W1','t:slack'],['Postman collections and tests','W1','t:postman'],['Sprint retro','W3','t:retro'],['Handling a scope change','W3','t:scope-change']]},
{a:'Soft skills and Irish workplace',items:[['1:1s with your manager','W1','t:one-to-one'],['Owning a mistake','W2','t:secret-incident'],['Presenting a demo','W3','t:presentation'],['Receiving praise and feedback','W3','t:recognition'],['Irish workplace culture','W3','t:irish-culture'],['Mentoring an intern','Graduate W1','t:mentoring'],['Stakeholder pushback','Graduate',''],
['Tell me about yourself / Walk me through your CV','Interview','x:gen'],['Behavioural STAR answers','Loops: Behavioural','r:beh'],['Salary negotiation','Loops: Offer','r:offer']]}];
/* Story bank: themes interviewers ask about. Use REAL experiences; the practice task shows the pattern. */
window.CST=[
{id:'own',theme:'Ownership',q:'Tell me about a time you took on something outside your role.',task:'w1d1e',from:'TP: recurring faults you fed back into knowledge articles'},
{id:'bug',theme:'Dive Deep',q:'Tell me about the hardest bug you tracked down.',task:'w1d2e',from:'VNSRCM: one of the 19 defects you resolved with root-cause analysis'},
{id:'mis',theme:'Earn Trust',q:'Tell me about a mistake you made at work.',task:'w2d3a',from:'Any role: something you got wrong, owned and prevented next time'},
{id:'dis',theme:'Disagree and commit',q:'Tell me about a time you disagreed with a senior colleague.',task:'w1d3e',from:'Reviv Health or VNSRCM: a technical choice you questioned with evidence'},
{id:'chg',theme:'Deliver Results',q:'Tell me about a time requirements changed near a deadline.',task:'w3d3a',from:'VNSRCM Agile sprints: a mid-sprint change'},
{id:'cus',theme:'Customer Obsession',q:'Tell me about explaining something technical to a non-technical person.',task:'w1d4g',from:'TP: one of the 50+ users a week you guide'},
{id:'amb',theme:'Ambiguity',q:'Tell me about working with unclear requirements.',task:'w1d5a',from:'BSDA internship: turning business needs into specs'},
{id:'lrn',theme:'Learn and Be Curious',q:'How did you move from business analytics into engineering?',task:'',from:'Your BCom → internships → Java → ML → MSc path'},
{id:'ai',theme:'Using AI responsibly',q:'Tell me about a time an AI tool was wrong and you caught it.',task:'w2d2b',from:'Reviv Health: reviewing Claude Code or Codex output'},
{id:'team',theme:'Teamwork',q:'Tell me about helping a teammate succeed.',task:'w1d3e',from:'Any role: a review, pairing session or handover'}];
})();
