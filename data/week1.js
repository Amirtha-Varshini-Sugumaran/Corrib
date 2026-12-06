/* Intern Week 1 (Orivane Payments), claims, topics and claim tests */
(function(){
const C=s=>s.replace(/^\n/,'').replace(/\n$/,'').split('\n');

const RUN=[{n:'Programiz',u:'https://www.programiz.com/java-programming/online-compiler/'},{n:'OneCompiler',u:'https://onecompiler.com/java'},{n:'JDoodle',u:'https://www.jdoodle.com/online-java-compiler'}];
const CLAIMS=[
{id:'SE1',a:'se',lv:'Graduate',t:'Developed 4 Java and Spring Boot backend services with layered architecture and OOP',cv:'SWE, AI'},
{id:'SE2',a:'se',lv:'Graduate',t:'Built 8 REST APIs for finance reporting, transactions and workflow automation (−25% manual reporting), with JPA/Hibernate and Postman',cv:'SWE, AI'},
{id:'SE3',a:'se',lv:'Graduate',t:'Designed and optimised 9 MySQL schemas and database objects',cv:'SWE, AI'},
{id:'SE4',a:'se',lv:'Graduate',t:'Resolved 19 defects through root-cause analysis with JUnit and Mockito; supported production deployments and post-release fixes',cv:'SWE, AI, TS'},
{id:'SE5',a:'se',lv:'Intern',t:'Agile sprints with QA and business stakeholders; 10 code reviews with Git and Jira',cv:'SWE, AI'},
{id:'SE6',a:'se',lv:'Graduate',t:'Delivered React and JavaScript features for the corporate website, integrated with backend APIs',cv:'SWE'},
{id:'SE7',a:'se',lv:'Intern',t:'Developed 5 Java backend modules following coding standards and review feedback',cv:'SWE, AI'},
{id:'SE8',a:'se',lv:'Intern',t:'Built 5 responsive React components integrated with REST APIs; 12 ER diagram components from requirements',cv:'SWE, AI',wk:'Week 3 · Quilvane'},
{id:'SE9',a:'se',lv:'Intern',t:'Wrote 21 unit and integration tests; helped fix 15 defects before release',cv:'SWE, AI, TS'},
{id:'SE10',a:'se',lv:'Intern',t:'Wrote technical documentation and implementation guides',cv:'TS'},
{id:'ML1',a:'ml',lv:'Graduate',t:'Designed RevivNet, a custom deep neural network in PyTorch for supervised classification of medical data',cv:'AI, SWE'},
{id:'ML2',a:'ml',lv:'Intern',t:'Built 5 Python ML pipeline components (pandas, NumPy): cleaning, feature engineering, training, validation',cv:'AI, SWE',wk:'Week 2 · Talvessa'},
{id:'ML3',a:'ml',lv:'Graduate',t:'Tuned hyperparameters against precision, recall and F1-score',cv:'AI'},
{id:'ML4',a:'ml',lv:'Graduate',t:'Deployed model inference through Flask REST APIs on AWS into an EMR platform used by 12 healthcare clients',cv:'AI, SWE, TS'},
{id:'ML5',a:'ml',lv:'Graduate',t:'Used Claude Code and Codex with every change reviewed for quality and security',cv:'AI, SWE'},
{id:'ML6',a:'ml',lv:'Graduate',t:'Decision Intelligence Copilot: churn and revenue models with feature importance',cv:'AI, SWE'},
{id:'ML7',a:'ml',lv:'Graduate',t:'LLM prompts producing structured JSON with a reliable fallback',cv:'AI, SWE'},
{id:'ML8',a:'ml',lv:'Graduate',t:'RAG assistant with embeddings and FAISS, tool calling and structured outputs; LLM evaluation set for accuracy and grounding; AI agents for multi-step tasks',cv:'AI'},
{id:'ML9',a:'ml',lv:'Engineer I',t:'Publication: AI for detecting irregularities in banking operations',cv:'AI, SWE, TS'},
{id:'ML10',a:'ml',lv:'Graduate',t:'Machine Learning Master Certification, Altair RapidMiner',cv:'AI'},
{id:'DA1',a:'da',lv:'Graduate',t:'RetailFlow: PostgreSQL and dbt analytics marts for revenue, CLV and inventory risk, in Docker',cv:'AI'},
{id:'DA2',a:'da',lv:'Graduate',t:'RetailFlow: Airflow, Kafka and data-quality checks in CI',cv:'AI'},
{id:'DA3',a:'da',lv:'Intern',t:'Gathered requirements, wrote specs and SQL queries for data validation',cv:'SWE, AI'},
{id:'DA4',a:'da',lv:'Intern',t:'Supported UAT cycles and data-quality reviews',cv:'SWE, AI, TS'},
{id:'TS1',a:'ts',lv:'Intern',t:'First-line support for 7+ enterprise applications (Windows, Microsoft 365, Lucidchart, connectivity) across voice, email and chat',cv:'TS, SWE, AI'},
{id:'TS2',a:'ts',lv:'Graduate',t:'Resolve 20+ incidents a week and escalate within SLA',cv:'TS, SWE, AI'},
{id:'TS3',a:'ts',lv:'Intern',t:'Own the lifecycle of 30+ tickets a week in ServiceNow, from logging and prioritisation to resolution, with documentation for every case',cv:'TS, SWE, AI'},
{id:'TS4',a:'ts',lv:'Intern',t:'Guide 50+ users a week, adapting explanations to their technical level',cv:'TS, SWE, AI'},
{id:'TS5',a:'ts',lv:'Graduate',t:'Spot recurring faults; write knowledge articles',cv:'TS, SWE, AI'},
{id:'TS6',a:'ts',lv:'Intern',t:'Active Directory: user accounts, password resets, access',cv:'TS'},
{id:'TS7',a:'ts',lv:'Graduate',t:'TCP/IP, DNS, DHCP, VPN',cv:'TS'},
{id:'TS8',a:'ts',lv:'Graduate',t:'Windows, Linux and Microsoft 365; remote desktop support, hardware and peripherals',cv:'TS'},
{id:'TS9',a:'ts',lv:'Graduate',t:'Supported deployment and troubleshooting of Flask AI services in an EMR platform; tested it end to end',cv:'TS'},
{id:'X1',a:'x',lv:'Graduate',t:'ComplyAI: multi-tenant GDPR SaaS with JWT, role-based access, tenant isolation and audit logging',cv:'SWE, TS'},
{id:'X2',a:'x',lv:'Graduate',t:'ComplyAI full stack with Docker and GitHub Actions CI',cv:'SWE'},
{id:'X3',a:'x',lv:'Graduate',t:'AWS, Docker, Linux, Git, Maven, CI/CD with GitHub Actions',cv:'SWE, AI'},
{id:'X4',a:'x',lv:'DSA track',t:'Data structures and algorithms',cv:'SWE'},
{id:'X5',a:'x',lv:'Graduate',t:'Design patterns and SDLC',cv:'SWE'},
{id:'X6',a:'x',lv:'Intern',t:'Everyday tools: Slack, Jira, Postman, Maven, workplace security',cv:'SWE'},
{id:'X7',a:'x',lv:'Interview prep',t:'“Two years of commercial experience”: an honest breakdown',cv:'SWE, AI, TS'}];
const AREAS={se:'Software engineering',ml:'AI/ML',da:'Data engineering and analysis',ts:'Technical support',x:'Cross-cutting and projects'};
const TOPICS={
'git-basics':['SE5','Git: clone, branch, commit, push'],
'jira-workflow':['SE5','Jira tickets and acceptance criteria'],
'standup':['SE5','Daily standup updates'],
'code-review':['SE5','Reviewing a teammate’s pull request'],
'one-to-one':['SE5','1:1 with your manager'],
'java-arrays':['SE7','Arrays and loops'],
'java-ints':['SE7','Integer vs decimal division'],
'java-collections':['SE7','Choosing List, Set or Map'],
'java-hashmap':['SE7','HashMap counting'],
'java-strings':['SE7','String comparison with equals()'],
'java-exceptions':['SE7','Exceptions: checked vs unchecked, try/catch'],
'java-oop':['SE7','OOP: classes, encapsulation, validation'],
'test-types':['SE9','Unit vs integration tests'],
'test-quality':['SE9','Strong assertions and test names'],
'tdd':['SE9','Test-driven development cycle'],
'tech-writing':['SE10','README and setup docs'],
'pr-description':['SE10','Pull request descriptions'],
'acceptance-criteria':['DA3','Given/When/Then acceptance criteria'],
'stakeholder-clarify':['DA3','Clarifying a vague stakeholder request'],
'sql-validation':['DA3','SQL validation queries with LEFT JOIN'],
'uat-cases':['DA4','UAT test cases and edge cases'],
'defect-logging':['DA4','Logging a defect in Jira'],
'first-triage':['TS1','First five minutes of triage'],
'm365':['TS1','Microsoft 365 fixes (OneDrive, Outlook)'],
'priority':['TS3','Priority = impact × urgency'],
'ticket-notes':['TS3','Work notes vs customer comments'],
'resolution-note':['TS3','Resolution notes'],
'plain-language':['TS4','Explaining tech in plain language'],
'identity-check':['TS6','Verifying identity before a reset'],
'least-privilege':['TS6','Groups and least privilege'],
'slack':['X6','Slack and Teams etiquette'],
'security':['X6','Workplace security and phishing'],
'postman':['X6','Testing an API in Postman']};
const WEEK1={name:'Intern · Week 1',company:'Orivane Payments',sub:'Multinational, Mastercard-style EMEA hub · Dublin 2',
days:[
{name:'Mon',title:'Onboarding',cal:[
{time:'09:00',ev:'Badge, laptop and access requests',note:'SSO, MFA, Teams, Jira, GitHub (read-only until training is done)'},
{time:'09:30',task:{id:'w1d1a',type:'pick',app:'Teams · DM',title:'Your buddy says hello',topics:['slack'],
 msgs:[{who:'Oisín Byrne',role:'Senior engineer · your onboarding buddy',txt:"Fáilte! Your access is coming through today. Small tip: the team lives in the #payments-reporting channel. What will you do when you get stuck this week?"}],
 q:'Your reply:',opts:[
 {t:"Try for about 30 minutes, note what I tried, then ask in #payments-reporting with the error and what I've checked.",ok:1,fb:"That's the norm in most Irish teams: show you tried, then ask in public so the answer helps others."},
 {t:"Keep trying on my own until I solve it, so I don't bother anyone.",fb:"Struggling silently for hours is the most common intern mistake. Managers here would rather you ask."},
 {t:"Send you a DM every time something breaks.",fb:"DMs hide the answer from the team, and one person becomes a bottleneck."}],
 why:"Asking good questions is a skill: what you're trying to do, what you tried, the exact error. In Slack or Teams, threads keep channels tidy."}},
{time:'10:00',task:{id:'w1d1b',type:'pick',app:'Learning portal',title:'Security and PCI DSS training',topics:['security'],
 brief:"Mandatory before you get write access. Anyone who works near card data does this every year.",
 msgs:[{who:'IT Service Desk',role:'it-support@orivane-paymnts.com',txt:"URGENT: Your password expires today. Confirm your credentials at the link below within 1 hour or your account will be locked."}],
 q:'This lands in your inbox on day one. What do you do?',opts:[
 {t:"Don't click. Report it with the “Report phishing” button: the sender's domain is misspelled and it pressures you with urgency.",ok:1,fb:"Exactly. A misspelled domain plus urgency plus a credentials link is classic phishing."},
 {t:"Click the link but don't enter anything.",fb:"Clicking alone can load malware or confirm your address is active."},
 {t:"Forward it to your team to check.",fb:"That spreads it. Use the report button so security can block it for everyone."}],
 why:"Payments companies run phishing tests on new starters. PCI DSS rules also mean you never put a real card number in code, logs, tickets or AI prompts."}},
{time:'11:00',task:{id:'w1d1c',type:'learn',app:'Confluence · Engineering handbook',title:'Git, the six commands you use daily',topics:['git-basics'],
 blocks:[
 {h:'The six commands',table:[['Command','What it does','When'],['git clone &lt;url&gt;','Copies the repository to your machine','Once, on day one'],['git switch -c feature/MER-101-leave','Creates a branch and moves onto it','Start of every ticket'],['git add &lt;file&gt;','Stages your changes for the next commit','After editing'],['git commit -m "MER-101: add leave total"','Saves a snapshot with a message','Each small working step'],['git push -u origin &lt;branch&gt;','Uploads your branch','When you want to share or open a PR'],['git pull --rebase','Gets your teammates’ latest changes','Start of the day']]},
 {h:'What each word means',table:[['Word','Meaning'],['repository (repo)','The project folder plus its full history'],['branch','Your own line of work, so main stays safe'],['commit','A saved snapshot with a message'],['origin','The copy of the repo on GitHub'],['pull request (PR)','Asking the team to review and merge your branch']]},
 {h:'Branch names at most companies',code:'feature/MER-101-leave-total\nbugfix/MER-118-wrong-currency\nhotfix/INC-2291-checkout-timeout'},
 {h:'Interview line',il:"“I work on a branch per ticket, commit small steps with the ticket ID, and open a pull request so someone reviews it before it reaches main.”"}]}},
{time:'11:30',task:{id:'w1d1d',type:'order',app:'IntelliJ · Terminal',title:'Your first branch',topics:['git-basics'],
 brief:"Ticket MER-101 is yours tomorrow. Put the Git steps in the order you'd run them.",
 items:["`git clone git@github.com:orivane/leave-service.git`","`git switch -c feature/MER-101-leave-total`","Edit the code, then `git add LeaveCalculator.java`","`git commit -m \"MER-101: add total and average leave\"`","`git push -u origin feature/MER-101-leave-total`","Open a pull request on GitHub and request a review"],
 why:"Clone once, then branch, change, stage, commit, push, PR. Never commit straight to main: at Orivane it's blocked by branch protection."}},
{time:'12:30',ev:'Lunch with the team',note:'Canteen on the 4th floor'},
{time:'14:00',task:{id:'w1d1e',type:'write',app:'GitHub · README.md',title:'Fix the out-of-date README',topics:['tech-writing'],
 brief:"Two new starters got stuck this morning: the README only says `mvn spring-boot:run`. The service needs Java 21, Docker for the MySQL database, and the `local` profile. It's healthy when `http://localhost:8080/actuator/health` shows `UP`. Write a “Getting started” section.",
 q:"Your “Getting started” section:",ph:"## Getting started\n1. …",
 rub:[{re:/(java|jdk)\s*21/i,l:'States the prerequisite: Java 21'},{re:/docker/i,l:'Mentions Docker'},{re:/(git clone|clone)/i,l:'Includes cloning the repo'},{re:/docker compose|docker-compose/i,l:'Starts the database with Docker Compose'},{re:/(spring-boot:run|mvn|mvnw)/i,l:'Gives the run command'},{re:/(local)/i,l:'Uses the local profile'},{re:/(health|localhost:8080)/i,l:'Says how to check it works'}],
 model:"## Getting started\n**Prerequisites:** Java 21, Docker Desktop, Git.\n1. `git clone git@github.com:orivane/leave-service.git` and `cd leave-service`\n2. Start MySQL: `docker compose up -d mysql`\n3. Run the service: `./mvnw spring-boot:run -Dspring-boot.run.profiles=local`\n4. Check it works: open `http://localhost:8080/actuator/health`, which should show `{\"status\":\"UP\"}`\n\n**Troubleshooting:** port 3306 already in use means another MySQL is running. Stop it, or change the port in `docker-compose.yml`.",
 why:"Fixing the README is a classic first contribution. Good docs list prerequisites, exact commands in order, and how to verify. Then nobody has to ask you again."}},
{time:'15:30',task:{id:'w1d1f',type:'write',app:'Jira · MER-101',title:'Write acceptance criteria',topics:['jira-workflow','acceptance-criteria'],
 brief:"The story in Jira: *“As an HR manager, I want to see each employee's total and average leave days, so I can plan cover.”* It has no acceptance criteria, so it can't go into the sprint. Write them in Given/When/Then form, covering the normal case, an employee with no leave, and invalid input.",
 q:"Your acceptance criteria:",ph:"Given … When … Then …",
 rub:[{re:/\bgiven\b/i,l:'Uses Given'},{re:/\bwhen\b/i,l:'Uses When'},{re:/\bthen\b/i,l:'Uses Then'},{re:/(total)/i,l:'Covers the total'},{re:/(average)/i,l:'Covers the average'},{re:/(no leave|zero|empty|0 days|none)/i,l:'Covers an employee with no leave'},{re:/(negative|invalid|error|reject)/i,l:'Covers invalid input'}],
 model:"**Scenario 1: normal case.** Given an employee with leave of 2, 5 and 1 days, When the HR manager opens their summary, Then the total shows 8 days and the average shows 2.67 days.\n**Scenario 2: no leave.** Given an employee with no leave taken, When the summary opens, Then total and average both show 0, with no error.\n**Scenario 3: invalid data.** Given a leave record with a negative number of days, When the summary is calculated, Then the record is rejected and logged, and the total excludes it.",
 why:"Acceptance criteria turn a wish into something testable. QA writes tests from them, and the team knows when the ticket is done. Given/When/Then is the standard format in most Jira teams."}},
{time:'17:00',task:{id:'w1d1g',type:'write',app:'Teams · #payments-reporting',title:'Your end-of-day update',topics:['standup'],
 brief:"The team posts a short async update at 5pm. Write yours for day one.",q:"Your update:",ph:"Today: … Tomorrow: … Blockers: …",
 rub:[{re:/(today|done|finished|completed)/i,l:'Says what you did'},{re:/(tomorrow|next)/i,l:'Says what is next'},{re:/MER-101/i,l:'Mentions the ticket ID'},{re:/(block|none|waiting)/i,l:'States blockers or none'}],
 model:"**Today:** access and laptop set up, finished security training, fixed the README's getting-started steps (PR open).\n**Tomorrow:** starting MER-101 (leave totals and averages).\n**Blockers:** none, but still waiting on GitHub write access.",
 why:"Short, specific, with ticket IDs. Managers skim these, so lead with results."}}]},
{name:'Tue',title:'First ticket: core Java',cal:[
{time:'09:15',ev:'Standup',note:'You say: “Starting MER-101 today, no blockers.”'},
{time:'09:30',task:{id:'w1d2a',type:'learn',app:'Confluence · Java guide',title:'Arrays, lists, maps and sets',topics:['java-collections'],
 blocks:[
 {h:'Which one? Decide by the job',table:[['If you need…','Use','Example'],['A fixed number of items, known in advance','array <code>int[]</code>','12 monthly totals'],['A list that grows and keeps order','<code>ArrayList</code>','Leave requests as they arrive'],['To look up a value by a key','<code>HashMap</code>','merchant → number of payments'],['Only unique items, fast “seen it?”','<code>HashSet</code>','Payment IDs already processed'],['Keys in sorted order','<code>TreeMap</code>','A report sorted by name']]},
 {h:'Syntax side by side',table:[['','Create','Add','Read','Size'],['array','<code>int[] a = new int[3];</code>','<code>a[0] = 5;</code>','<code>a[0]</code>','<code>a.length</code>'],['ArrayList','<code>List&lt;String&gt; l = new ArrayList&lt;&gt;();</code>','<code>l.add("x");</code>','<code>l.get(0)</code>','<code>l.size()</code>'],['HashMap','<code>Map&lt;String,Integer&gt; m = new HashMap&lt;&gt;();</code>','<code>m.put("acme", 1);</code>','<code>m.get("acme")</code>','<code>m.size()</code>'],['HashSet','<code>Set&lt;String&gt; s = new HashSet&lt;&gt;();</code>','<code>s.add("x");</code>','<code>s.contains("x")</code>','<code>s.size()</code>']]},
 {h:'What the words mean',table:[['Word','Why it’s there'],['<code>&lt;String&gt;</code>','Generics: tells Java what type goes inside, so mistakes are caught when compiling'],['<code>List</code> on the left','The interface: code to it so you can swap the class later'],['<code>new</code>','Creates the object in memory'],['<code>length</code> vs <code>size()</code>','Arrays have a field <code>length</code>; collections have a method <code>size()</code>']]},
 {h:'Speed in practice (Big-O)',table:[['Operation','Cost'],['ArrayList get by index','O(1): instant'],['ArrayList contains','O(n): checks every item'],['HashMap get / put','O(1) on average'],['HashSet contains','O(1) on average'],['TreeMap get / put','O(log n)']]},
 {h:'Interview line',il:"“I choose the structure by the main operation: index access means ArrayList, lookup by key means HashMap, uniqueness means HashSet.”"}]}},
{time:'10:00',task:{id:'w1d2b',type:'java',app:'Jira · MER-101',title:'Total and average leave',topics:['java-arrays','java-ints'],
 meta:[['Type','Story'],['Points','2'],['Reviewer','Oisín']],
 brief:"Implement `totalLeave` and `averageLeave`. The average must keep decimals, and an employee with no leave returns `0.0`. The `main` method prints test results. Paste the full output below.",
 starter:`public class Main {
    // Return the total of all values in days
    static int totalLeave(int[] days) {
        return 0;
    }

    // Return the average with decimals; return 0.0 for an empty array
    static double averageLeave(int[] days) {
        return 0.0;
    }

    public static void main(String[] args) {
        System.out.println("T1 " + totalLeave(new int[]{2, 5, 1}));
        System.out.println("T2 " + totalLeave(new int[]{}));
        System.out.println("T3 " + averageLeave(new int[]{2, 5, 1}));
        System.out.println("T4 " + averageLeave(new int[]{}));
        System.out.println("T5 " + averageLeave(new int[]{3, 4}));
    }
}`,
 expected:['T1 8','T2 0','T3 2.6666666666666665','T4 0.0','T5 3.5'],
 hints:[{h:'The logic in plain English',steps:['totalLeave: start a counter at 0. Visit each number in the array. Add it to the counter. Return the counter.','averageLeave: if the array is empty, return 0.0 straight away (dividing by zero would fail).','Otherwise, take the total and divide by how many numbers there are.','Careful: an int divided by an int drops the decimals. Turn one side into a double first.']},{h:'Pseudocode',code:'total = 0\nfor each d in days:\n    total = total + d\nreturn total\n\nif days is empty: return 0.0\nreturn (double) total / number of days'}],
 ref:`static int totalLeave(int[] days) {
    int total = 0;
    for (int d : days) {          // "for each d in days"
        total += d;               // same as total = total + d
    }
    return total;
}

static double averageLeave(int[] days) {
    if (days.length == 0) {
        return 0.0;               // avoid dividing by zero
    }
    return (double) totalLeave(days) / days.length;   // cast first, keep decimals
}`,
 why:"`(double)` is a cast: it converts the int before dividing, so Java does decimal division. Without it, 8 / 3 gives 2. Integer division is one of the most common real bugs, and interviewers love it."}},
{time:'11:30',task:{id:'w1d2c',type:'pick',app:'Teams · #payments-reporting',title:'Pick the right structure',topics:['java-collections'],
 msgs:[{who:'Niall Walsh',role:'Senior Java engineer',txt:"Next ticket MER-104: the nightly job must remember which payment IDs it has already processed, so it never processes one twice. Up to 2 million IDs. What would you store them in?"}],
 q:'Your answer:',opts:[
 {t:"A `HashSet<String>`: `contains()` is O(1) on average and it only keeps unique IDs.",ok:1,fb:"Right: the main operation is “have I seen this?”, which is exactly what a set does fast."},
 {t:"An `ArrayList<String>` and check with `contains()`.",fb:"`contains()` on a list checks every item: with 2 million IDs, that's millions of comparisons per payment."},
 {t:"An `int[]` array of size 2,000,000.",fb:"IDs are strings, and arrays have no fast lookup by value."}],
 why:"Choosing by the main operation is what seniors listen for. Here: uniqueness and fast lookup, so a set."}},
{time:'13:30',task:{id:'w1d2d',type:'java',app:'Jira · MER-104',title:'Count payments per merchant',topics:['java-hashmap'],
 brief:"Count how many times each merchant appears. We use a `TreeMap` here only so the output prints in alphabetical order and the test lines always match. Paste the output.",
 starter:`import java.util.*;

public class Main {
    // Count how many times each merchant appears, e.g. {acme=2, bolt=1}
    static Map<String, Integer> countByMerchant(List<String> merchants) {
        Map<String, Integer> counts = new TreeMap<>();
        return counts;
    }

    public static void main(String[] args) {
        System.out.println("T1 " + countByMerchant(List.of("acme", "bolt", "acme")));
        System.out.println("T2 " + countByMerchant(List.of()));
        System.out.println("T3 " + countByMerchant(List.of("zed", "zed", "zed", "acme")));
    }
}`,
 expected:['T1 {acme=2, bolt=1}','T2 {}','T3 {acme=1, zed=3}'],
 hints:[{h:'The logic in plain English',steps:['Visit each merchant name in the list.','Look up how many you have counted so far for that name. If it is not in the map yet, that is 0.','Add 1, and put the new number back in the map under that name.','After the loop, return the map.']},{h:'Pseudocode',code:'for each m in merchants:\n    current = counts.get(m), or 0 if missing\n    counts.put(m, current + 1)\nreturn counts'}],
 ref:`for (String m : merchants) {
    counts.put(m, counts.getOrDefault(m, 0) + 1);
}
return counts;`,
 why:"`getOrDefault(key, 0)` returns 0 when the key isn't there yet, so you don't need an if. Counting with a map is the single most common pattern in coding interviews."}},
{time:'14:30',task:{id:'w1d2e',type:'lines',app:'GitHub · PR #87 review',title:'Why is every leave request “not approved”?',topics:['java-strings'],
 brief:"QA reports that approved requests show as pending. `status` is read from the database. Tap the line with the bug.",file:'LeaveService.java',
 lines:C(`
public boolean isApproved(LeaveRequest request) {
    String status = request.getStatus();   // read from the database
    if (status == "APPROVED") {
        return true;
    }
    return false;
}`),bug:[2],hint:"How does Java compare two String objects? `==` checks something different from the text.",
 q:"What should the condition be?",opts:[
 {code:'if ("APPROVED".equals(status)) {',ok:1,fb:"Compares the text. Putting the constant first also avoids a NullPointerException if status is null."},
 {code:'if (status.equals("APPROVED")) {',fb:"Compares the text, but crashes with a NullPointerException if status is null."},
 {code:'if (status.compareTo("APPROVED") > 0) {',fb:"compareTo is for ordering. Equal strings return 0, not more than 0."}],
 why:"`==` checks whether two variables point to the same object in memory. `.equals()` checks whether the text is the same. Strings read from a database are new objects, so `==` fails."}},
{time:'15:30',task:{id:'w1d2f',type:'pick',app:'Teams · #payments-reporting',title:'A bad row in the CSV import',topics:['java-exceptions'],
 msgs:[{who:'Niall Walsh',role:'Senior Java engineer',txt:"The leave import crashed last night on a row with days = \"12a\". The code does `Integer.parseInt(cols[2])`. What happens there, and what should the code do?"}],
 q:'Your answer:',opts:[
 {t:"`parseInt` throws a `NumberFormatException`, an unchecked exception. Catch it around that row, log the row number and reason, skip the row, and report the bad rows at the end, so one bad line doesn't stop the whole import.",ok:1,fb:"Handle it where you can do something useful, and never hide it silently."},
 {t:"Wrap the whole import in `catch (Exception e) {}` so it never crashes.",fb:"An empty catch hides every error, including real bugs. Nobody would know rows were lost."},
 {t:"Nothing: Java turns \"12a\" into 12.",fb:"Java doesn't guess. parseInt throws for anything that isn't a whole number."}],
 why:"Checked exceptions (like `IOException`) must be declared or caught, and the compiler forces you. Unchecked ones (`RuntimeException`s like `NumberFormatException` and `NullPointerException`) aren't forced, so you must think about them yourself."}},
{time:'17:00',ev:'Push your branch',note:'You open PR #88 for MER-101. Oisín will review it tomorrow morning.'}]},
{name:'Wed',title:'Tests and code review',cal:[
{time:'09:15',ev:'Standup',note:'You say: “MER-101 is in review; today I’m adding tests.”'},
{time:'09:30',task:{id:'w1d3a',type:'learn',app:'Confluence · Testing guide',title:'Tests: unit, integration, TDD',topics:['test-types'],
 blocks:[
 {h:'Three kinds of test',table:[['Type','Tests','Speed','Example at Orivane'],['Unit','One class or method, dependencies faked','Milliseconds','<code>LeaveCalculator.averageLeave</code>'],['Integration','Several parts together, e.g. code plus a real database','Seconds','Repository saving to MySQL in Testcontainers'],['End-to-end','The whole system as a user would','Minutes','Postman collection against staging']]},
 {h:'A JUnit 5 test, word by word',code:'@Test                                   // marks this method as a test\nvoid averageLeave_threeValues_returnsMean() {   // name = what + when + expected\n    // Arrange: set up the input\n    int[] days = {2, 5, 1};\n    // Act: call the code\n    double avg = LeaveCalculator.averageLeave(days);\n    // Assert: check the exact result (delta allows tiny decimal error)\n    assertEquals(2.667, avg, 0.001);\n}'},
 {h:'Useful assertions',table:[['Assertion','Checks'],['<code>assertEquals(expected, actual)</code>','Exact value'],['<code>assertTrue(condition)</code>','A condition (weak if overused)'],['<code>assertThrows(X.class, () -> …)</code>','That code throws an exception'],['<code>assertNull / assertNotNull</code>','Null or not']]},
 {h:'Mockito in one line',code:'when(repo.findById(7L)).thenReturn(Optional.of(employee));  // fake the database'},
 {h:'Interview line',il:"“Most of my tests are fast unit tests with exact assertions; integration tests cover the database and API layers; and I write the failing test first when fixing a bug.”"}]}},
{time:'10:00',task:{id:'w1d3b',type:'pick',app:'Teams · DM',title:'What kind of test is this?',topics:['test-types'],
 msgs:[{who:'Oisín Byrne',role:'Senior engineer',txt:"Quick quiz: a test starts Spring, connects to a MySQL container, saves an employee through the repository and reads it back. Unit or integration?"}],
 q:'Your answer:',opts:[
 {t:"Integration: it tests our code together with a real database.",ok:1,fb:"Yes. Real external parts mean integration."},
 {t:"Unit: it only tests the repository.",fb:"It tests the repository plus Spring plus MySQL working together."},
 {t:"End-to-end.",fb:"End-to-end goes through the whole system, usually through the API or UI."}],
 why:"Interviewers ask this constantly. The deciding question: are real dependencies involved?"}},
{time:'10:30',task:{id:'w1d3c',type:'review',app:'GitHub · PR #88 · your tests',title:'Oisín’s review of your tests',topics:['test-quality'],
 brief:"Before Oisín reviews, check your own tests. Tap every line that a strict reviewer would block, then submit.",file:'LeaveCalculatorTest.java',
 lines:C(`
 @Test
+void averageLeave_works() {
+    double avg = LeaveCalculator.averageLeave(new int[]{2, 5, 1});
+    assertTrue(avg > 0);
+}
+
+@Test
+void totalLeave_emptyArray() {
+    LeaveCalculator.totalLeave(new int[]{});
+}`),
 issues:{1:"The name says nothing. Use what + when + expected: `averageLeave_threeValues_returnsMean`.",3:"Too weak: `avg > 0` would pass even with the integer-division bug (2.0). Use `assertEquals(2.667, avg, 0.001)`.",8:"This calls the code but asserts nothing, so it can never fail. Add `assertEquals(0, ...)`."},
 why:"A test that can't fail is worse than no test: it gives false confidence. Reviewers check that each test asserts the exact expected value."}},
{time:'11:30',task:{id:'w1d3d',type:'order',app:'Confluence · Testing guide',title:'The TDD cycle',topics:['tdd'],
 brief:"Oisín asks you to fix the next bug test-first. Put the steps in order.",
 items:["Write a test that reproduces the bug","Run it and watch it fail (red)","Write the smallest code change that makes it pass","Run all the tests: everything green","Refactor to clean up the code","Run all the tests again"],
 why:"Red, green, refactor. Watching the test fail first proves it actually catches the bug."}},
{time:'13:30',task:{id:'w1d3e',type:'review',app:'GitHub · PR #91 · Darragh',title:'Review a teammate’s class',topics:['code-review','java-oop'],
 brief:"Darragh, another intern, asks for your review on a new class. Tap every line you'd ask him to change.",file:'Payment.java',
 lines:C(`
 public class Payment {
+    public double amount;
+    public String status;
+    public String cardNumber;
+
+    public void process() {
+        if (amount > 0) status = "DONE";
+        System.out.println("Processed card " + cardNumber);
+    }
+}`),
 issues:{1:"Public field: anyone can set any amount. Make it private and validate in the constructor. Also, money in `double` loses cents: use `BigDecimal` or a `long` of cents.",3:"A full card number stored in a plain public field breaks PCI DSS. Store a token or the last 4 digits only.",7:"Printing a card number to the console means it lands in logs. Never log card data; use a logger with a masked value."},
 why:"Be kind and specific: say what to change, why, and how. Security issues block the merge; style points are marked “nit” and don't."}},
{time:'14:30',task:{id:'w1d3f',type:'java',app:'Jira · MER-106',title:'Write the Employee class',topics:['java-oop'],
 brief:"Write a proper class: private fields, a constructor, getters, and `applyRaise(percent)`, which increases the salary using **new salary = salary + salary × percent ÷ 100**, and throws `IllegalArgumentException` if the percent is negative. Paste the output.",
 starter:`public class Main {
    static class Employee {
        // 1. private fields: name (String) and salary (double)
        // 2. constructor Employee(String name, double salary)
        // 3. getName() and getSalary()
        // 4. applyRaise(double percent): throw IllegalArgumentException if percent < 0
    }

    public static void main(String[] args) {
        Employee e = new Employee("Aoife", 40000);
        e.applyRaise(10);
        System.out.println("T1 " + e.getName() + " " + e.getSalary());
        try {
            e.applyRaise(-5);
            System.out.println("T2 no error");
        } catch (IllegalArgumentException ex) {
            System.out.println("T2 rejected");
        }
        System.out.println("T3 " + e.getSalary());
    }
}`,
 expected:['T1 Aoife 44000.0','T2 rejected','T3 44000.0'],
 hints:[{h:'The logic in plain English',steps:['Inside the class, declare two private fields so code outside the class can’t change them directly.','The constructor receives a name and salary and stores them in the fields (use this.name = name).','Getters just return the field values.','applyRaise: first check the percent. If it is below 0, throw new IllegalArgumentException. Otherwise update the salary with the formula.']},{h:'Skeleton',code:'private final String name;   // final: never changes after creation\nprivate double salary;\n\nEmployee(String name, double salary) {\n    this.name = name;        // this.name = the field, name = the parameter\n    this.salary = salary;\n}\n\nString getName() { return name; }\ndouble getSalary() { return salary; }\n\nvoid applyRaise(double percent) {\n    if (/* percent is negative */) throw new IllegalArgumentException("...");\n    salary = /* the formula */;\n}'}],
 ref:`static class Employee {
    private final String name;      // private: only this class can touch it
    private double salary;

    Employee(String name, double salary) {
        this.name = name;
        this.salary = salary;
    }

    String getName() { return name; }
    double getSalary() { return salary; }

    void applyRaise(double percent) {
        if (percent < 0) {
            throw new IllegalArgumentException("percent must not be negative");
        }
        salary = salary + salary * percent / 100;
    }
}`,
 why:"Encapsulation means the class protects its own data: private fields, and changes only through methods that validate. That's why the negative raise is rejected and the salary stays 44000."}},
{time:'16:30',task:{id:'w1d3g',type:'write',app:'GitHub · PR #88',title:'Your PR description',topics:['pr-description'],
 brief:"Oisín approved with one comment: *“Please write a proper description.”* Write it for MER-101.",q:"PR description:",ph:"What / Why / How tested / Risk",
 rub:[{re:/MER-101/i,l:'Links the ticket'},{re:/(total|average)/i,l:'Says what changed'},{re:/(why|hr|plan cover|so that)/i,l:'Says why'},{re:/(test|junit)/i,l:'Says how it was tested'},{re:/(empty|zero|divid|edge)/i,l:'Mentions the edge case'},{re:/(risk|rollback|impact)/i,l:'States the risk'}],
 model:"**What:** adds `totalLeave` and `averageLeave` to `LeaveCalculator` (MER-101).\n**Why:** HR managers need total and average leave per employee to plan cover.\n**How tested:** JUnit tests for three values, an empty array (returns 0 and 0.0, no divide-by-zero) and decimals (2.67, not 2).\n**Risk:** low. New methods only, nothing existing changed. Roll back by reverting this PR.",
 why:"A PR description helps the reviewer now and anyone reading the history in a year. What, why, how tested, risk."}}]},
{name:'Thu',title:'Service desk shadow day',cal:[
{time:'08:00',ev:'Shadowing the service desk',note:'Every engineer spends a day here in their first month'},
{time:'08:15',task:{id:'w1d4a',type:'learn',app:'ServiceNow · Knowledge base',title:'Priority and ticket notes',topics:['priority'],
 blocks:[
 {h:'Priority = impact × urgency',table:[['Impact ↓ / Urgency →','High','Medium','Low'],['High (many users or a critical service)','P1 Critical','P2 High','P3 Moderate'],['Medium (a team or department)','P2 High','P3 Moderate','P4 Low'],['Low (one user, workaround exists)','P3 Moderate','P4 Low','P5 Planning']]},
 {h:'How to judge',table:[['Question','Pushes up'],['How many people are affected?','Impact'],['Is a critical service down (payments, payroll)?','Impact'],['Is there a deadline (month-end, a client demo)?','Urgency'],['Is there a workaround?','Lowers urgency']]},
 {h:'Two kinds of note',table:[['Field','Who sees it','Put in it'],['Work notes','Support staff only','Steps tried, error codes, KB links, escalation reason'],['Additional comments','The user too','Plain-language updates and next steps']]},
 {h:'Typical SLA targets (example)',table:[['Priority','Respond','Resolve'],['P1','15 min','4 hours, 24×7'],['P2','1 hour','9 hours'],['P3','4 hours','18 hours'],['P4','9 hours','45 hours']]},
 {h:'Interview line',il:"“Priority isn’t how loud the caller is: it’s impact times urgency. I check how many users, which service, and whether there’s a deadline or a workaround.”"}]}},
{time:'09:00',task:{id:'w1d4b',type:'say',app:'Phone · Service desk',title:'A rushed password reset',topics:['identity-check'],secs:60,
 q:"“Hi, it's Ciara from Treasury. I'm locked out and I'm presenting to the CFO in ten minutes. Can you just reset it quickly?”",opts:[
 {g:'s',t:"“I'll get you sorted fast. First I need to verify you: I'll call you back on the number in the staff directory (or you can use the self-service reset portal, which is quickest). Then I'll reset it and set it to change at next logon.”",why:"Urgency and authority are the two tricks social engineers use most. Verify every time, quickly and politely."},
 {g:'w',t:"“No problem, I'll reset it now and read you the new password.”",why:"No verification, and a password read over the phone. This is exactly how account takeovers happen."},
 {g:'o',t:"“Can you confirm your date of birth?”",why:"Better than nothing, but a date of birth is easy to find online. Use the company's approved method."}]}},
{time:'10:00',task:{id:'w1d4c',type:'pick',app:'ServiceNow · INC0031187',title:'Choose the priority',topics:['priority'],
 brief:"Nine people in Payments Operations report that ReportsHub won't load. It's the last working day of the month, and they need it for month-end close.",
 q:"What priority?",opts:[
 {t:"P1: high impact (a whole team, a critical finance service) and high urgency (month-end deadline). Link the nine tickets to one parent incident.",ok:1,fb:"Right, and the parent incident stops nine people being worked separately."},
 {t:"P3: each caller is only one user.",fb:"Nine tickets about the same service are one big incident, not nine small ones."},
 {t:"P4: there's probably a workaround.",fb:"Don't assume. Month-end close has a hard deadline."}],
 why:"Mis-prioritising a multi-user outage is the classic junior mistake. Count users across tickets, not per ticket."}},
{time:'11:00',task:{id:'w1d4d',type:'multi',app:'ServiceNow · INC0031187',title:'What goes in the work notes?',topics:['ticket-notes'],
 q:"Which of these belong in the internal work notes? (Pick all that apply.)",opts:[
 {t:"Steps already tried and their results",ok:1},{t:"The exact error message and time it happened",ok:1},{t:"A link to the knowledge article you followed",ok:1},{t:"Why you escalated, and to which team",ok:1},
 {t:"“User was rude and impatient”",fb:"Personal opinions don't belong in tickets. They can be read in audits or subject access requests."},
 {t:"The user's new temporary password",fb:"Never record passwords in tickets."}],
 why:"Good notes let the next person continue without asking the user to repeat everything. Under GDPR, users can request what's written about them, so stay factual."}},
{time:'12:00',task:{id:'w1d4e',type:'pick',app:'Phone · Service desk',title:'Outlook won’t open',topics:['first-triage'],
 brief:"A user in Legal says Outlook won't open. What do you do in the first five minutes?",
 q:"Best first steps:",opts:[
 {t:"Check the scope (just them? Others in Legal?), check the Microsoft 365 service status, ask about recent changes, then try Outlook on the web and Outlook safe mode to narrow it down.",ok:1,fb:"Scope first, then narrow down: is it the account, the app or the machine?"},
 {t:"Reinstall Office straight away.",fb:"Slow, disruptive, and often not the cause. Diagnose first."},
 {t:"Escalate to second line immediately.",fb:"Escalation without basic triage wastes second line's time and delays the user."}],
 why:"If Outlook on the web works, the account and mailbox are fine and the problem is the desktop app. Each check halves the search space."}},
{time:'13:30',task:{id:'w1d4f',type:'pick',app:'Teams chat · Service desk',title:'OneDrive stuck on “sync pending”',topics:['m365'],
 brief:"A user's OneDrive has shown “sync pending” for three hours. Files aren't uploading.",
 q:"Most likely fixes, in order?",opts:[
 {t:"Check they're signed in and have storage left, look for file names or paths that are too long or have invalid characters, pause and resume sync, then reset OneDrive if it's still stuck.",ok:1,fb:"Cheapest checks first. Long paths and invalid characters are very common causes."},
 {t:"Tell them to email the files instead.",fb:"A workaround, maybe, but it leaves the fault in place."},
 {t:"Reimage the laptop.",fb:"Far too drastic for a sync issue."}],
 why:"Microsoft 365 issues are most of a first-line queue. Know the common causes for Outlook, OneDrive and Teams."}},
{time:'14:30',task:{id:'w1d4g',type:'say',app:'Phone · Service desk',title:'Explaining to a stressed user',topics:['plain-language'],secs:60,
 q:"A finance director asks: “Why do I have to restart again? I restarted yesterday!”",opts:[
 {g:'s',t:"“I know it's annoying, sorry. Last night a security update was installed, and it only takes effect after a restart, a bit like a phone update. It'll take about two minutes, and I'll stay on the line in case anything looks odd.”",why:"Acknowledges the frustration, explains in everyday terms, gives the time it takes, and offers support."},
 {g:'w',t:"“The KB5034441 cumulative update patched the kernel and requires a reboot to replace locked system files.”",why:"Accurate, but jargon to a non-technical user. They'll feel brushed off."},
 {g:'o',t:"“That's just how Windows works.”",why:"Dismissive, and it doesn't explain anything."}]}},
{time:'16:00',task:{id:'w1d4h',type:'write',app:'ServiceNow · INC0031204',title:'Write the resolution note',topics:['resolution-note'],
 brief:"You fixed the OneDrive case: a file path was 412 characters long. You shortened the folder name, sync completed, and the user confirmed the files are online. The fix follows knowledge article KB0010554. Write the resolution note.",
 q:"Resolution note:",ph:"Symptom: … Cause: … Fix: …",
 rub:[{re:/(sync pending|not upload|symptom)/i,l:'States the symptom'},{re:/(path|long|412|character)/i,l:'States the cause'},{re:/(shorten|renam|fix)/i,l:'States the fix'},{re:/(confirm|verified|completed)/i,l:'Confirms with the user'},{re:/KB0010554/i,l:'Links the knowledge article'}],
 model:"**Symptom:** OneDrive showed “sync pending” for 3 hours; files weren't uploading.\n**Cause:** a file path was 412 characters, over the OneDrive limit.\n**Fix:** shortened the parent folder name; sync completed within 5 minutes.\n**Verified:** user confirmed all files show as online.\n**Reference:** KB0010554.",
 why:"Symptom, cause, fix, verification, reference. Good resolution notes feed knowledge articles and help spot recurring faults."}},
{time:'16:30',task:{id:'w1d4i',type:'pick',app:'ServiceNow · REQ0018820',title:'Which access group?',topics:['least-privilege'],
 brief:"A new starter in Finance needs to view payment reports. Active Directory has two groups: `GG-Fin-Pay-Read` and `GG-Fin-Pay-Admin`.",
 q:"What do you do?",opts:[
 {t:"Add them to `GG-Fin-Pay-Read` only, after confirming the request is approved by the data owner.",ok:1,fb:"Least privilege: only the access the job needs, and only with approval."},
 {t:"Add them to Admin so they won't need another request later.",fb:"Over-privilege. Quarterly access reviews flag this, and it's a real security risk."},
 {t:"Add both, to be safe.",fb:"Admin includes read access anyway, so this is still over-privilege."}],
 why:"Access goes through groups, not individual permissions, so it's easy to manage and audit."}}]},
{name:'Fri',title:'Requirements, UAT and your first 1:1',cal:[
{time:'09:15',ev:'Standup'},
{time:'09:30',task:{id:'w1d5a',type:'say',app:'Teams · Call',title:'A vague request from Finance',topics:['stakeholder-clarify'],secs:90,
 q:"Gráinne, the finance lead: “The month-end report needs to show refunds properly. Can you sort that?”",opts:[
 {g:'s',t:"“Yes, let's get it right. A few questions so I build the right thing: which refunds are wrong today? Should a refund count in the month it happened or the month of the original payment? Are partial refunds included? Who uses the report, and what decision do they make with it? Could you send me one example where the numbers look wrong?”",why:"Turns a vague wish into a testable requirement, and the example gives you a test case straight away."},
 {g:'w',t:"“Sure, I'll add a refunds column.”",why:"You've guessed what “properly” means. You'll likely build the wrong thing."},
 {g:'o',t:"“Can you write it up in a Jira ticket?”",why:"Reasonable process, but the stakeholder may not know what detail matters. A short conversation first saves days."}]}},
{time:'10:00',task:{id:'w1d5b',type:'learn',app:'Confluence · SQL guide',title:'SQL validation queries',topics:['sql-validation'],
 blocks:[
 {h:'JOIN types',table:[['Join','Keeps','Use it to'],['INNER JOIN','Only rows that match in both tables','Combine matching data'],['LEFT JOIN','Every row from the left table; NULL where there is no match','Find rows with a missing partner']]},
 {h:'Common validation patterns',table:[['Problem','Pattern'],['Reference to a row that doesn’t exist','<code>LEFT JOIN … WHERE other.id IS NULL</code>'],['Bad values','<code>WHERE amount_cents &lt;= 0</code>'],['Value not in the allowed list','<code>WHERE status NOT IN (\'A\', \'B\')</code>'],['Duplicates','<code>GROUP BY id HAVING COUNT(*) &gt; 1</code>'],['Missing required field','<code>WHERE email IS NULL</code>']]},
 {h:'Example',code:'SELECT p.id\nFROM payments p\nLEFT JOIN merchants m ON m.id = p.merchant_id   -- keep every payment\nWHERE m.id IS NULL;                             -- no matching merchant'},
 {h:'Interview line',il:"“To validate data I write one query per rule: orphans with LEFT JOIN and IS NULL, ranges with WHERE, allowed values with NOT IN, duplicates with GROUP BY and HAVING.”"}]}},
{time:'10:30',task:{id:'w1d5c',type:'sql',app:'MySQL Workbench · reporting replica',title:'Find the bad payment rows',topics:['sql-validation'],
 brief:"Before the report runs, find every payment that breaks a rule. A row is bad if **any** of these is true:\n• its `merchant_id` doesn't exist in `merchants`\n• `amount_cents` is 0 or less (refunds are stored elsewhere, so amounts are always positive)\n• `status` isn't one of `SUCCEEDED`, `FAILED`, `PENDING`, `REFUNDED`\n\nReturn only the `id` column, sorted by id. Tables: `merchants(id, name)` and `payments(id, merchant_id, amount_cents, status)`.",
 setup:["import sqlite3","db = sqlite3.connect(':memory:')","db.executescript('''","CREATE TABLE merchants (id INTEGER PRIMARY KEY, name TEXT);","CREATE TABLE payments (id INTEGER PRIMARY KEY, merchant_id INTEGER, amount_cents INTEGER, status TEXT);","INSERT INTO merchants VALUES (1,'Acme'),(2,'Bolt');","INSERT INTO payments VALUES (101,1,1000,'SUCCEEDED'),(102,3,500,'SUCCEEDED'),(103,2,0,'SUCCEEDED'),(104,2,700,'PENDNG'),(105,1,-200,'REFUNDED'),(106,2,300,'FAILED'),(107,1,250,'PENDING');","''')","def _rows(q):","    return [tuple(r) for r in db.execute(q).fetchall()]"].join('\n'),
 starter:`SELECT p.id
FROM payments p
ORDER BY p.id;
`,
 tests:[["Finds exactly the bad rows",`_got=_rows(SQL)
assert _got==[(102,),(103,),(104,),(105,)], f"expected ids 102, 103, 104, 105 but got {[r[0] for r in _got] if _got and len(_got[0])==1 else _got}"`]],
 hints:[{h:'The logic in plain English',steps:['Start from the payments table.','Bring in merchants with a LEFT JOIN, so payments with no matching merchant are kept (their merchant columns become NULL).','Keep a row if ANY rule fails: merchant is NULL, OR amount is 0 or less, OR status is not in the allowed list.','Sort by id.']},{h:'Skeleton',code:'SELECT p.id\nFROM payments p\nLEFT JOIN merchants m ON m.id = p.merchant_id\nWHERE m.id IS NULL\n   OR /* amount rule */\n   OR /* status rule */\nORDER BY p.id;'}],
 ref:`SELECT p.id
FROM payments p
LEFT JOIN merchants m ON m.id = p.merchant_id
WHERE m.id IS NULL
   OR p.amount_cents <= 0
   OR p.status NOT IN ('SUCCEEDED', 'FAILED', 'PENDING', 'REFUNDED')
ORDER BY p.id;`,
 why:"Row 104 has a typo, “PENDNG”: exactly the kind of thing that silently breaks reports. Validation queries like this usually run before every report."}},
{time:'11:30',task:{id:'w1d5d',type:'multi',app:'Jira · MER-120 UAT',title:'Plan the UAT cases',topics:['uat-cases'],
 q:"Finance will run UAT on the new month-end refunds report next week. Which test cases belong in the plan? (Pick all that apply.)",opts:[
 {t:"A payment at 23:59:59 on the last day of the month",ok:1},{t:"A refund in December for a payment made in November",ok:1},{t:"A partial refund (€30 of a €100 payment)",ok:1},{t:"A user without the Finance role tries to open the report",ok:1},{t:"A month with no refunds at all",ok:1},
 {t:"Check the company logo is the right shade of red",fb:"Not a business-critical check for UAT on a finance report."}],
 why:"UAT is about real business scenarios, and bugs hide at the boundaries: month-end, time zones, partial amounts, permissions and empty data."}},
{time:'13:30',task:{id:'w1d5e',type:'pick',app:'Jira · Create defect',title:'Log the defect properly',topics:['defect-logging'],
 brief:"During a UAT dry run, a partial refund shows as the full amount.",
 q:"Which defect report would the developer thank you for?",opts:[
 {t:"Title: “Partial refund shows full amount on month-end report.” Steps to reproduce, expected (€30) vs actual (€100), environment (UAT, build 1.4.2), screenshot, test data ID, severity: High (wrong financial totals).",ok:1,fb:"Reproducible, specific, with evidence and a severity."},
 {t:"“Refunds are broken, please fix ASAP.”",fb:"Nobody can reproduce this. It will bounce back to you with questions."},
 {t:"A Teams message to the developer with a screenshot.",fb:"It gets lost, and nobody can track it. Defects go in Jira."}],
 why:"Steps to reproduce, expected vs actual, environment, evidence and severity: the five things every good bug report has."}},
{time:'14:30',task:{id:'w1d5f',type:'order',app:'Postman',title:'Test the leave API in Postman',topics:['postman'],
 brief:"Your MER-101 endpoint is on the dev server. Put the Postman steps in order.",
 items:["Create a collection called “Leave service”","Create an environment with `baseUrl` = the dev server URL","Add a request: `GET {{baseUrl}}/employees/7/leave-summary`","Send it and check the status code and response body","Add a test script: `pm.test(\"status is 200\", () => pm.response.to.have.status(200));`","Run the whole collection with the Collection Runner"],
 why:"Environments let the same requests run against dev, test and staging by switching one setting. Tests in Postman turn manual checks into repeatable ones."}},
{time:'16:00',task:{id:'w1d5g',type:'say',app:'Teams · 1:1 with Niamh (manager)',title:'Your first 1:1',topics:['one-to-one'],secs:90,
 q:"Niamh: “So, how was your first week?”",opts:[
 {g:'s',t:"“Good, thanks. I fixed the README, got MER-101 through review, and shadowed the service desk. I struggled with writing strong test assertions; Oisín's review helped, and I'm practising that next week. One question: how will you judge whether my first 90 days have gone well?”",why:"Specific wins, an honest struggle with what you're doing about it, and a forward-looking question. This builds trust with a manager."},
 {g:'o',t:"“Yeah, all fine, thanks.”",why:"A missed chance. 1:1s are your time to raise things and learn what your manager expects."},
 {g:'w',t:"“Honestly I'm completely lost and I don't think I'm good enough.”",why:"Honesty is good, but give specifics and what help you need, otherwise your manager can't act on it."}]}},
{time:'17:00',ev:'Week 1 done',note:'Your intern claims unlock their interview tests on the Interview tab'}]}]};
const TESTS={
gen:{title:'Tell me about yourself vs Walk me through your CV',who:'Recruiter',note:'Open to everyone, every level',steps:[
 {type:'say',secs:90,q:"“Tell me about yourself.” (aim for 60–90 seconds)",opts:[
  {g:'s',t:"“I'm a software engineer with about two years' experience across Java backend work and machine learning. Most recently I built ML pipelines in Python and served model predictions through Flask APIs used by 12 healthcare clients. Before that I built Spring Boot services and REST APIs for finance systems. Right now I'm in technical support at TP in Dublin, which has sharpened my debugging and how I explain things to users. I'm looking for a role where I can build and own backend or ML features, which is why this one stood out.”",why:"A pitch about who you are now, your strongest evidence and where you're heading. About 90 seconds. It is NOT a list of every job."},
  {g:'o',t:"“I started as a business analyst intern at VNSRCM in January 2023, then became a software engineer intern in April, where I built 5 Java modules and 5 React components, then a junior engineer from December…”",why:"That's the CV walk-through. Too long and backward-looking for “Tell me about yourself”."},
  {g:'w',t:"“I'm from Chennai, I love travelling and cooking, and I moved to Ireland for my Master's.”",why:"Personal life story. Interviewers want your professional pitch; a personal touch is fine only as one closing line."}]},
 {type:'say',secs:180,q:"“Walk me through your CV.” (aim for 2–3 minutes)",opts:[
  {g:'s',t:"“I started in business analysis: as an intern at VNSRCM I gathered requirements, wrote SQL validation queries and supported UAT. I wanted to build, not just specify, so I moved into the software engineering internship: 5 Java modules, React components and their tests. As a junior engineer I built 4 Spring Boot services and 8 REST APIs for finance reporting. Then I moved to Ireland for my MSc and worked part-time as an AI engineer at Reviv Health, building ML pipelines and serving predictions through Flask APIs. Since May I've been in technical support at TP, while I look for an engineering role like this one.”",why:"In time order, role by role: what you did, a result, and why you moved on. It ends by linking to this role."},
  {g:'o',t:"The 90-second “Tell me about yourself” pitch.",why:"Too short for a walk-through. They asked for each role, in order."},
  {g:'w',t:"Reading the CV bullets aloud, one by one.",why:"Interviewers can read. They want the story between the lines: choices, reasons and results."}]},
 {type:'pick',q:"What's the key difference between the two questions?",opts:[
  {t:"“Tell me about yourself” is a short pitch about who you are now and why this role. “Walk me through your CV” is a longer chronological tour of each role and why you moved.",ok:1},
  {t:"They're the same question; use the same answer for both.",fb:"Using one answer for both makes one of them too long or too short."},
  {t:"“Tell me about yourself” is about your personal life.",fb:"It's a professional pitch."}],why:"Prepare both. Many recruiters ask TMAY; hiring managers often ask for the walk-through."}]},
SE5:{title:'Agile, Git and code review',who:'Engineering manager',steps:[
 {type:'pick',q:"What is the daily standup for?",opts:[{t:"A 15-minute sync so the team knows what each person is doing and can unblock each other.",ok:1},{t:"A status report to the manager.",fb:"It's for the team, not the manager."},{t:"Solving technical problems in detail.",fb:"Detailed problem-solving happens after standup with just the people involved."}],why:"Yesterday, today, blockers: under a minute each."},
 {type:'pick',q:"A teammate's PR has a real bug and an odd variable name. How do you comment?",opts:[{t:"Block on the bug with a clear explanation and a suggested fix; mark the naming as a non-blocking “nit”.",ok:1},{t:"Approve it and fix both yourself later.",fb:"The bug ships, and your teammate doesn't learn."},{t:"Block on both equally.",fb:"Blocking on style slows the team. Separate must-fix from nice-to-have."}],why:"Google's review guide: approve when the change improves the code, block on correctness."},
 {type:'pick',q:"git merge vs git rebase?",opts:[{t:"Merge combines branches with a merge commit and keeps history as it happened; rebase replays your commits on top of another branch for a straight history. Don't rebase a branch others are using.",ok:1},{t:"They do exactly the same thing.",fb:"The result can be the same code, but the history differs."},{t:"Rebase deletes the other branch.",fb:"Rebase rewrites your own commits; it doesn't delete branches."}],why:"Follow your team's convention, and never rewrite shared history."},
 {type:'pick',q:"What is a story point?",opts:[{t:"A relative estimate of effort, complexity and uncertainty, compared with other stories, not hours.",ok:1},{t:"One hour of work.",fb:"Points are deliberately not hours."},{t:"The number of files changed.",fb:"Points measure effort and uncertainty, not files."}],why:"Teams estimate relatively because people are bad at predicting hours."},
 {type:'pick',q:"A ticket has no acceptance criteria at sprint planning. What do you do?",opts:[{t:"Ask the product owner to add or clarify them before the team commits to it.",ok:1},{t:"Start it and guess.",fb:"Without criteria nobody agrees when it's done."},{t:"Refuse to work on it.",fb:"Raise it constructively; don't block."}],why:"A clear definition of done prevents rework."}]},
SE7:{title:'Core Java',who:'Senior Java engineer',steps:[
 {type:'pick',q:"For Strings, what's the difference between == and equals()?",opts:[{t:"== checks whether both point to the same object; equals() checks whether the text is the same.",ok:1},{t:"No difference for Strings.",fb:"Strings from a database or user input are separate objects, so == fails."},{t:"equals() is faster.",fb:"Speed isn't the point; they check different things."}],why:"Use \"CONSTANT\".equals(value) to be null-safe."},
 {type:'pick',q:"Array vs ArrayList?",opts:[{t:"An array has a fixed size and can hold primitives; an ArrayList grows automatically, holds objects, and has methods like add and remove.",ok:1},{t:"ArrayList is always faster.",fb:"Arrays are slightly faster and lighter; ArrayList is more flexible."},{t:"They're the same.",fb:"Size and API differ."}],why:"Use an array when the size is fixed; otherwise use a List."},
 {type:'pick',q:"How does a HashMap find a value by key?",opts:[{t:"It calls the key's hashCode() to pick a bucket, then uses equals() to find the exact key there. On average that's O(1).",ok:1},{t:"It checks every key in order.",fb:"That would be O(n), which is how a list works."},{t:"It sorts the keys first.",fb:"That's TreeMap, which is O(log n)."}],why:"That's why keys need correct hashCode() and equals() methods."},
 {type:'pick',q:"Checked vs unchecked exceptions?",opts:[{t:"Checked ones (like IOException) must be caught or declared, and the compiler enforces it; unchecked ones (RuntimeException, like NumberFormatException) don't have to be.",ok:1},{t:"Checked exceptions are the ones you've tested.",fb:"“Checked” means checked by the compiler."},{t:"Unchecked exceptions can't be caught.",fb:"They can be caught; you're just not forced to."}],why:"Catch exceptions where you can do something useful, never in an empty catch."},
 {type:'pick',q:"What is encapsulation?",opts:[{t:"Keeping a class's data private and changing it only through methods that can validate it.",ok:1},{t:"Putting all the code in one class.",fb:"That's a “god class”, the opposite of good design."},{t:"Making every field public for easy access.",fb:"That breaks encapsulation."}],why:"Your Employee class rejected a negative raise because of it."},
 {type:'pick',q:"What does this print? `int a = 7, b = 2; System.out.println(a / b);`",opts:[{t:"3",ok:1},{t:"3.5",fb:"Both are ints, so Java does integer division and drops the decimal."},{t:"4",fb:"Java doesn't round, it truncates."}],why:"Cast one side to double to keep decimals: (double) a / b."}]},
SE9:{title:'Testing',who:'QA lead',steps:[
 {type:'pick',q:"Unit vs integration test?",opts:[{t:"A unit test checks one class or method with its dependencies faked; an integration test checks parts working together with real dependencies, like a database.",ok:1},{t:"Unit tests are written by QA, integration tests by developers.",fb:"Both are usually written by developers."},{t:"Integration tests are just slower unit tests.",fb:"They test something different: the connections between parts."}],why:"Most teams want many fast unit tests and fewer integration tests."},
 {type:'pick',q:"What makes a good unit test?",opts:[{t:"It tests one behaviour, has a clear name, follows arrange-act-assert, gives the same result every run, and asserts the exact expected value.",ok:1},{t:"It covers as many methods as possible in one test.",fb:"Then a failure doesn't tell you what broke."},{t:"It just checks the result isn't null.",fb:"Too weak to catch real bugs."}],why:"A test that can't fail gives false confidence."},
 {type:'pick',q:"What is Mockito for?",opts:[{t:"Replacing a class's dependencies (like a repository) with fakes, so you can test the class on its own and check how it called them.",ok:1},{t:"Running tests in parallel.",fb:"That's the test runner's job."},{t:"Measuring code coverage.",fb:"That's a tool like JaCoCo."}],why:"when(…).thenReturn(…) fakes a result; verify(…) checks a call happened."},
 {type:'pick',q:"What's the order in test-driven development?",opts:[{t:"Write a failing test, make it pass with the simplest code, then refactor.",ok:1},{t:"Write the code, then write tests to match it.",fb:"That's testing after the fact, not TDD."},{t:"Refactor, then test.",fb:"The test comes first in TDD."}],why:"Red, green, refactor."}]},
SE10:{title:'Documentation',who:'Tech lead',steps:[
 {type:'pick',q:"What goes in a good pull request description?",opts:[{t:"What changed, why (with the ticket), how it was tested, the risk and how to roll back.",ok:1},{t:"Just the ticket number.",fb:"The reviewer then has to work everything out from the code."},{t:"A list of every file changed.",fb:"GitHub already shows that."}],why:"Write for the reviewer now and for someone reading the history in a year."},
 {type:'pick',q:"What must a README for a service include?",opts:[{t:"What it does, prerequisites, setup and run steps in order, how to run the tests, and how to check it's working.",ok:1},{t:"The full source code explanation.",fb:"That belongs in code comments and design docs."},{t:"Only the project name.",fb:"Then every new starter has to ask someone."}],why:"Good READMEs save hours for every new starter."},
 {type:'pick',q:"A teammate keeps asking you how to run the service locally. Best response?",opts:[{t:"Help them, then update the README so nobody needs to ask again.",ok:1},{t:"Tell them to work it out.",fb:"Unhelpful, and the next person will ask too."},{t:"Keep answering each time.",fb:"Kind, but it doesn't scale."}],why:"Turning repeated questions into docs is a sign of seniority."}]},
DA3:{title:'Requirements and SQL validation',who:'Business systems lead',steps:[
 {type:'pick',q:"A stakeholder asks for “a better report”. What's your first step?",opts:[{t:"Clarify: what problem it solves, who uses it, what decisions they make, and an example of what's wrong today.",ok:1},{t:"Start building a new dashboard.",fb:"You'll likely build the wrong thing."},{t:"Ask them to write a full specification.",fb:"They may not know what detail matters. Talk first."}],why:"Understand the decision the report supports."},
 {type:'pick',q:"What's the Given/When/Then format?",opts:[{t:"A way to write acceptance criteria: the starting situation, the action, and the expected result, so it can be tested.",ok:1},{t:"A Java syntax for if statements.",fb:"It's a requirements format (from BDD)."},{t:"A Jira status workflow.",fb:"It describes behaviour, not ticket statuses."}],why:"QA can turn each scenario straight into a test."},
 {type:'pick',q:"Which SQL finds payments whose merchant doesn't exist?",opts:[{t:"`SELECT p.id FROM payments p LEFT JOIN merchants m ON m.id = p.merchant_id WHERE m.id IS NULL`",ok:1},{t:"`SELECT p.id FROM payments p JOIN merchants m ON m.id = p.merchant_id`",fb:"An INNER JOIN drops exactly the rows you're looking for."},{t:"`SELECT id FROM payments WHERE merchant_id = NULL`",fb:"= NULL never matches. And this finds missing IDs, not IDs that point nowhere."}],why:"LEFT JOIN plus IS NULL is the orphan-finding pattern."},
 {type:'pick',q:"Functional vs non-functional requirement?",opts:[{t:"Functional: what the system does (show refunds by month). Non-functional: how well it does it (loads in 2 seconds, only Finance can see it).",ok:1},{t:"Functional means it works; non-functional means it's broken.",fb:"Non-functional means qualities like speed and security."},{t:"Non-functional requirements are optional.",fb:"Security and performance requirements are often critical."}],why:"Ask about both; non-functional ones are often forgotten."}]},
DA4:{title:'UAT and data quality',who:'QA lead',steps:[
 {type:'pick',q:"How is UAT different from system testing?",opts:[{t:"UAT is done by business users, checking the feature meets their needs in realistic scenarios; system testing is done by QA against the specification.",ok:1},{t:"UAT is automated; system testing is manual.",fb:"Either can be either. The difference is who tests and against what."},{t:"They're the same.",fb:"Different people, different goals."}],why:"UAT sign-off means the business accepts the feature."},
 {type:'pick',q:"What does a good defect report contain?",opts:[{t:"Steps to reproduce, expected vs actual result, environment, evidence, and severity.",ok:1},{t:"A description of how annoying the bug is.",fb:"Facts, not feelings."},{t:"Just a screenshot.",fb:"A screenshot without steps can't be reproduced."}],why:"Reproducible reports get fixed fastest."},
 {type:'pick',q:"Name the main data-quality dimensions.",opts:[{t:"Accuracy, completeness, consistency, timeliness, validity and uniqueness.",ok:1},{t:"Speed, size and colour.",fb:"These aren't data-quality dimensions."},{t:"Only accuracy matters.",fb:"Complete, timely and unique data matter just as much for reports."}],why:"Each validation query checks one dimension."},
 {type:'pick',q:"UAT passed, but production broke at month-end. What's the likely gap?",opts:[{t:"The UAT cases missed boundaries like month-end times, time zones and partial amounts.",ok:1},{t:"The users tested wrongly.",fb:"Blaming users doesn't find the gap. The test plan missed cases."},{t:"Production is always different; nothing could be done.",fb:"Boundary cases can be planned for."}],why:"Bugs hide at the edges."}]},
TS1:{title:'First-line support',who:'Service desk lead',steps:[
 {type:'pick',q:"A user says “the internet is down”. What do you ask first?",opts:[{t:"What exactly isn't working (which sites or apps), whether colleagues are affected, and whether anything changed recently.",ok:1},{t:"Restart your router.",fb:"Jumping to a fix before understanding the problem."},{t:"Escalate to the network team.",fb:"Without triage, you can't say what to escalate."}],why:"Scope and symptoms first."},
 {type:'pick',q:"Outlook won't open for one user. First steps?",opts:[{t:"Check scope and service status, try Outlook on the web and safe mode, and ask about recent changes.",ok:1},{t:"Reinstall Office.",fb:"Disruptive and usually unnecessary."},{t:"Recreate their mailbox.",fb:"Far too drastic, and risks data loss."}],why:"Narrow it to account, app or machine."},
 {type:'pick',q:"Teams audio doesn't work in calls. Quick checks?",opts:[{t:"Device selection in Teams settings, Windows sound settings, the headset itself, a test call, and app updates.",ok:1},{t:"Tell them to use their phone.",fb:"A workaround, not a fix."},{t:"Reinstall Windows.",fb:"Far too drastic."}],why:"Most audio issues are the wrong device selected."},
 {type:'pick',q:"When do you start a remote desktop session?",opts:[{t:"With the user's consent, when talking them through it isn't working, explaining what you'll do on their screen.",ok:1},{t:"Whenever you like, without asking.",fb:"Always get consent; they may have sensitive data open."},{t:"Never, it's too risky.",fb:"It's a standard, approved tool."}],why:"Consent and transparency, every time."}]},
TS3:{title:'Ticket lifecycle',who:'Service desk lead',steps:[
 {type:'pick',q:"How is ticket priority set?",opts:[{t:"From impact (how many people, how critical the service) and urgency (deadline, workaround).",ok:1},{t:"By how upset the caller is.",fb:"Priority is calculated, not felt."},{t:"VIPs are always P1.",fb:"VIP status may change handling, but not the impact and urgency."}],why:"Impact × urgency."},
 {type:'pick',q:"Work notes vs additional comments?",opts:[{t:"Work notes are internal for support staff; additional comments are visible to the user.",ok:1},{t:"They're the same field.",fb:"Mixing them up can expose internal details to users."},{t:"Comments are only for managers.",fb:"Comments go to the user."}],why:"Write user-facing updates in plain language."},
 {type:'pick',q:"When do you resolve a ticket?",opts:[{t:"After the fix is confirmed by the user, or per policy if they don't reply within the set time.",ok:1},{t:"As soon as you've applied a fix.",fb:"Without confirmation it often reopens."},{t:"When your shift ends.",fb:"Hand it over instead."}],why:"Reopen rate is a key service desk metric."},
 {type:'pick',q:"When can an SLA timer pause?",opts:[{t:"When the ticket is on hold awaiting the user or a vendor, if the policy allows it.",ok:1},{t:"Whenever the analyst is busy.",fb:"Your workload doesn't pause the customer's clock."},{t:"Never.",fb:"Most SLAs pause for awaiting-customer states."}],why:"Know your organisation's SLA rules."}]},
TS4:{title:'Explaining to users',who:'Service desk lead',steps:[
 {type:'pick',q:"Explain DNS to a non-technical user.",opts:[{t:"“It's like the internet's phone book: it turns a website's name into the number computers use to find it.”",ok:1},{t:"“It's a hierarchical distributed naming system resolving FQDNs to IP addresses.”",fb:"Correct, but jargon for a non-technical user."},{t:"“You don't need to know that.”",fb:"Dismissive."}],why:"Use everyday comparisons."},
 {type:'pick',q:"How do you handle an angry user?",opts:[{t:"Acknowledge the frustration, take ownership, explain what you'll do and when, then follow up.",ok:1},{t:"Tell them to calm down.",fb:"This almost always makes it worse."},{t:"Transfer them to someone else.",fb:"Only if it really needs another team."}],why:"Calm, ownership, a plan and a follow-up."},
 {type:'pick',q:"Should you use technical terms with users?",opts:[{t:"Match their level, avoid jargon, and check they understood.",ok:1},{t:"Always: it shows expertise.",fb:"It shows you're not listening to them."},{t:"Never explain anything.",fb:"Explaining helps users fix things themselves next time."}],why:"Adapting your explanation is on your CV, so be ready with an example."}]},
TS6:{title:'Active Directory and access',who:'Identity team lead',steps:[
 {type:'pick',q:"A caller wants a password reset urgently. What first?",opts:[{t:"Verify their identity with the approved method (callback to the directory number, or self-service portal) before resetting.",ok:1},{t:"Reset it because they sound genuine.",fb:"Social engineers sound genuine."},{t:"Ask for their date of birth only.",fb:"Too easy to find online."}],why:"Verification every time, however senior the caller."},
 {type:'pick',q:"What is least privilege?",opts:[{t:"Giving people only the access their job needs, nothing more.",ok:1},{t:"Giving everyone the lowest salary band.",fb:"It's about access rights."},{t:"Removing all access after hours.",fb:"That's a different control."}],why:"Over-privileged accounts are a top security risk."},
 {type:'pick',q:"Why give access through groups instead of to individual users?",opts:[{t:"Groups match roles, so access is consistent, easy to change and easy to audit.",ok:1},{t:"It's faster to type.",fb:"Manageability and audit are the real reasons."},{t:"Individual permissions are not allowed in AD.",fb:"They're allowed, but hard to manage."}],why:"This is role-based access control."},
 {type:'pick',q:"An account keeps getting locked out. Likely cause?",opts:[{t:"An old password saved somewhere, like a phone, mapped drive or service, keeps retrying. Check the lockout source; if it's unknown, consider an attack.",ok:1},{t:"The user is typing too slowly.",fb:"Typing speed doesn't lock accounts."},{t:"Active Directory is broken.",fb:"Very unlikely for one user."}],why:"Lockout source tools show which device is retrying."}]},
X6:{title:'Everyday tools and security',who:'Engineering manager',steps:[
 {type:'pick',q:"What is a Postman environment variable for?",opts:[{t:"Storing values like the base URL or a token, so the same requests run against dev, test or staging by switching environment.",ok:1},{t:"Making requests faster.",fb:"It's about reuse, not speed."},{t:"Storing passwords in the collection.",fb:"Secrets should be kept out of shared collections."}],why:"{{baseUrl}} in every request."},
 {type:'pick',q:"What does HTTP status 401 mean?",opts:[{t:"Unauthorised: the request has no valid login or token.",ok:1},{t:"Not found.",fb:"That's 404."},{t:"Server error.",fb:"That's 500."}],why:"Know 200, 201, 400, 401, 403, 404 and 500."},
 {type:'pick',q:"What is Maven's pom.xml?",opts:[{t:"The project file that declares dependencies, build plugins and project details.",ok:1},{t:"A list of the team's passwords.",fb:"Never."},{t:"The Java compiler.",fb:"Maven uses the compiler; pom.xml configures the build."}],why:"Dependencies come from pom.xml (or build.gradle with Gradle)."},
 {type:'pick',q:"An email asks you to confirm your password at a link within one hour. What do you do?",opts:[{t:"Don't click; report it as phishing.",ok:1},{t:"Click to check if it's real.",fb:"Clicking can be enough to cause harm."},{t:"Reply asking if it's genuine.",fb:"Replying confirms your address to attackers."}],why:"Urgency plus credentials is the phishing pattern."}]}};

window.CW1={RUN,CLAIMS,AREAS,TOPICS,WEEK1,TESTS};
})();
