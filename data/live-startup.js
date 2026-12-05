/* LIVE tickets for the startup SWE week: done in the real corrib-workspace repo in GitHub Codespaces. Each is inserted after the matching in-browser task. */
(function(){
const LIVE=[
{
"after": "ss1b",
"task": {
"id": "live-ll-41",
"type": "live",
"app": "GitHub Codespaces · corrib-workspace",
"title": "LIVE LL-41: Ship the quiet-hours rule",
"ticket": "LL-41",
"service": "liffey-labs/reminders-api",
"files": [
"tickets/LL-41.md",
"app/scheduling.py"
],
"points": 2,
"brief": "Implement `send_time` in `app/scheduling.py` (you prototyped it in the browser this morning). Branch, code, run the tests, push, open a PR.",
"hash": "cc80f5f2",
"topics": []
}
},
{
"after": "ss2b",
"task": {
"id": "live-ll-52",
"type": "live",
"app": "GitHub Codespaces · corrib-workspace",
"title": "LIVE LL-52: Ship signed tokens in the real API",
"ticket": "LL-52",
"service": "liffey-labs/reminders-api",
"files": [
"tickets/LL-52.md",
"app/tokens.py"
],
"points": 3,
"brief": "Implement `sign` and `verify` in `app/tokens.py`. Until this is done every endpoint returns 401: start the API with `uvicorn app.main:app --reload`, open `/docs`, and watch it change.",
"hash": "3a1b435e",
"topics": []
}
},
{
"after": "ss2d",
"task": {
"id": "live-ll-53",
"type": "live",
"app": "GitHub Codespaces · corrib-workspace",
"title": "LIVE LL-53: Fix the data leak for real",
"ticket": "LL-53",
"service": "liffey-labs/reminders-api",
"files": [
"tickets/LL-53.md",
"app/access.py",
"app/main.py"
],
"points": 3,
"brief": "Implement `can_view` and use it in `GET /v1/appointments/{id}` so other clinics' records return 404. Write the PR description as a security fix.",
"hash": "5ccbcc83",
"topics": []
}
},
{
"after": "ss3b",
"task": {
"id": "live-ll-61",
"type": "live",
"app": "GitHub Codespaces · corrib-workspace",
"title": "LIVE LL-61: Make the Dockerfile production-ready",
"ticket": "LL-61",
"service": "liffey-labs/reminders-api",
"files": [
"tickets/LL-61.md",
"Dockerfile"
],
"points": 2,
"brief": "Fix the real Dockerfile, then build and run it yourself: `docker build -t reminders:dev .` and `docker run -p 8000:8000 reminders:dev`.",
"hash": "3d5c13bd",
"topics": []
}
},
{
"after": "ss3c",
"task": {
"id": "live-ll-62",
"type": "live",
"app": "GitHub Codespaces · corrib-workspace",
"title": "LIVE LL-62: Make CI guard every pull request",
"ticket": "LL-62",
"service": "liffey-labs/reminders-api",
"files": [
"tickets/LL-62.md",
".github/workflows/ci.yml"
],
"points": 2,
"brief": "Extend `.github/workflows/ci.yml`: acceptance tests for finished tickets, and a Docker build tagged with the commit SHA. Push, open a PR and watch the Actions run go green.",
"hash": "830d2760",
"topics": []
}
},
{
"after": "ss4a",
"task": {
"id": "live-ll-60",
"type": "live",
"app": "GitHub Codespaces · corrib-workspace",
"title": "LIVE LL-60: Ship idempotent webhooks",
"ticket": "LL-60",
"service": "liffey-labs/reminders-api",
"files": [
"tickets/LL-60.md",
"app/webhooks.py"
],
"points": 3,
"brief": "Implement `apply_events` in `app/webhooks.py`. Then send real requests: `curl -X POST localhost:8000/v1/webhooks/sms -H \"Content-Type: application/json\" -d '[{\"event_id\":\"e1\",\"msg_id\":\"m1\",\"status\":\"sent\",\"ts\":1}]'` twice and check the second returns `{\"applied\": 0}`.",
"hash": "9168cd7b",
"topics": []
}
},
{
"after": "ss5c",
"task": {
"id": "live-ll-70",
"type": "live",
"app": "GitHub Codespaces · corrib-workspace",
"title": "LIVE LL-70: Export to S3 (LocalStack)",
"ticket": "LL-70",
"service": "liffey-labs/reminders-api",
"files": [
"tickets/LL-70.md",
"app/export.py"
],
"points": 3,
"brief": "Implement `export_appointments` in `app/export.py`. Then run it against local AWS: `./corrib up`, `./corrib live LL-70`, and list the file with `aws --endpoint-url http://localhost:4566 s3 ls s3://liffey-exports --recursive`.",
"hash": "8f6af86b",
"topics": []
}
}
];
const w=(window.CROLE||[]).find(x=>x.week&&x.week.id==='st-swe');if(!w)return;
for(const {after,task} of LIVE){for(const d of w.week.days){const i=d.cal.findIndex(c=>c.task&&c.task.id===after);if(i>=0){const t=d.cal[i].task;task.topics=(t.topics||[]).slice();d.cal.splice(i+1,0,{time:d.cal[i].time,task});break}}}
})();
