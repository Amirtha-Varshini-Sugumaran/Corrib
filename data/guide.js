/* Guide page: everything about this website. Update the version and changelog with every release. */
(function(){
window.CGUIDE={
version:'0.6.0',
updated:'4 December 2026',
changelog:[
['0.6.0','5 Dec 2026','Everything moves to live work. Lessons are gone: their content is now reference cards inside the hands-on tasks. New LIVE tickets run in a real GitHub repository (corrib-workspace) in GitHub Codespaces: real code, tests, Docker, CI and local AWS. The first 7 are in the Startup SWE week; you paste the code from ./corrib verify to complete them. Requirements and a requirement-change log are now in both repositories.'],
['0.5.0','5 Dec 2026','All four roles at every company size: 9 new Intern role-weeks (startup, scale-up and MNC for SWE, AI/ML, Technical Support and BSDA), picked from a rotation grid on the Work tab. Claim tests for every one of the 41 CV claims. Interview loops for Technical Support and BSDA roles (8 new rounds). Weekly skills checklist and AI expectations per level. Graduate week: sprint planning and estimation, spec-first AI prompting, training the interns. 261 tasks in total.'],
['0.4.0','4 Dec 2026','Intern Weeks 2–4 (Liffey Labs startup, Docklands Data scale-up, Atlantic Card Services MNC with real GitHub, GitHub Actions, Hoppscotch and Linux tasks) and Graduate Week 1 (mentoring an intern, Spring layers, REST design, schemas, Mockito, on-call). New Practice tab: 31 DSA problems linked to LeetCode and 18 SQL problems linked to HackerRank and LeetCode, all with live tests. JavaScript tasks run in the browser. Graduate claim tests SE1–SE4, plus ML2 and SE8.'],
['0.3.0','4 Dec 2026','Interview Room moved into Corrib (19 rounds, 8 loops, debrief, voice prompts). New Skills tab with the full checklist. Story bank on My CV. This Guide page. Code published to GitHub.'],
['0.2.1','4 Dec 2026','Phone layout fixed: tabs no longer overlap, and the day plan folds into one line.'],
['0.2.0','4 Dec 2026','Intern Week 1 at Meridian Payments (36 tasks), claim tests with the 95% gate, My CV page, progress backup code.'],
['0.1.0','4 Dec 2026','First prototypes: the original Corrib simulator and the separate Interview Room.']],
roadmap:[
['Batch 1–5','Interview Room, Skills, story bank, Guide, Intern Weeks 1–4, Practice (LeetCode, HackerRank), Graduate Week 1','Done'],
['Batch 6','All four roles at startup, scale-up and MNC (Intern), tests for all 41 claims, Support and BSDA interview loops','Done'],
['Now','LIVE tickets for every role-week: Spring Boot services in the workspace, real Jira, ServiceNow, Postman and Power BI tasks','In progress'],
['Next','Graduate level for every role and company size: Docker and AWS hands-on, Spring Security, FastAPI model serving, RAG evaluation, Power BI deployment, on-call','Planned'],
['Later','Engineer I and II: leading a feature, design reviews, mentoring, promotion case','Planned']],
when:[
['A new build is published','Reload the page (pull down to refresh on a phone). Your progress stays.'],
['Before any big update (a new week or level)','Make a backup code: My CV → Back up progress. Keep it in an email to yourself.'],
['You finish a week','Ask Claude for the next build in your Career project chat.'],
['An answer or check looks wrong','Tell Claude the task name and what you saw. Fixes are published the same way.'],
['Something looks broken on your phone','Send a screenshot with the page name.'],
['Your browser data is cleared (shared computer)','Paste your backup code into My CV → Restore from code.'],
['Your CV changes','Tell Claude, so the claim map and the claims here are updated to match.']],
rhythm:[
['Each study session','One simulated workday, then that day’s interview tests while it’s fresh'],
['End of each day in the sim','Check the day score and read every “Why it matters” you got wrong'],
['Friday','Open My CV: which claims are still amber? Retake those tests'],
['Once a week','One voice mock interview with Claude (copy the prompt from any interview round)'],
['Every week','Add one real story to the story bank'],
['Three times a week','Two Practice problems: solve here first, then submit on LeetCode or HackerRank']],
trouble:[
['“Run checks” says the engine couldn’t load','Your network blocked the download, or it timed out. Try again, or use “Show solution” to compare your answer.'],
['Java output doesn’t match','Copy the whole output, including every T line. Check spaces and decimals: 2.0 and 2 are different.'],
['My progress has gone','Restore it from your backup code on My CV.'],
['The page looks old after an update','Reload the page. On a computer, press Ctrl+Shift+R (Cmd+Shift+R on a Mac).'],
['Questions repeat the same order','Options are shuffled on each retake of a claim test.'],
['My answer passes here but fails on LeetCode','LeetCode has more hidden tests (huge inputs, edge cases). Read its failing input, add it as a test case in your head, and fix. Also check the time limit: an O(n²) answer may be too slow.'],
['HackerRank says my SQL is wrong but it ran here','Choose MySQL in HackerRank\'s language menu. Small differences: MOD(x, 2) or x % 2, FLOOR() instead of CAST(… AS INTEGER), LEFT(s, 1) instead of SUBSTR(s, 1, 1).'],
['A real-tools task needs a website I can\'t open at work','Do it on your phone or another computer. GitHub, Hoppscotch and WebVM all work on a phone browser, though a laptop is easier.']]
};
})();
