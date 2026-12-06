/* Graduate · Software Engineer at Talvessa (Startup). Covers the CV claims: layered Spring Boot services (SE1), REST APIs with JPA (SE2),
   schema design and queries (SE3), root-cause fixes with JUnit and Mockito (SE4), React and JavaScript features (SE6). */
(function(){
if(!window.CWEEK)return;const {P,M,O,W,R,S,C,Q,J,V,L,DB,ev,t}=window.CK;
const TOP={'g-se-layer':['SE1','Layered Spring Boot services'],'g-se-rest':['SE2','REST APIs with Spring Boot and JPA'],'g-se-sql':['SE3','Schema design and SQL'],'g-se-test':['SE4','Root-cause fixes with JUnit and Mockito'],'g-se-react':['SE6','React and JavaScript features']};
const APPTS=DB('CREATE TABLE appointments (id INTEGER, clinician_id INTEGER, starts_at TEXT, ends_at TEXT, status TEXT);',
'INSERT INTO appointments VALUES (1,7,"2026-12-07 09:00","2026-12-07 09:30","booked"),(2,7,"2026-12-07 09:20","2026-12-07 09:40","booked"),',
'(3,7,"2026-12-07 09:30","2026-12-07 10:00","booked"),(4,8,"2026-12-07 09:00","2026-12-07 10:00","booked"),',
'(5,8,"2026-12-07 09:45","2026-12-07 10:15","cancelled"),(6,7,"2026-12-07 09:35","2026-12-07 09:50","booked");');
const HRS='const ORDER = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];';
const APP='const APPTS = [{id: 11, clinician: "Dr Byrne", start: "09:30"}, {id: 12, clinician: "Dr Okafor", start: "09:00"}, {id: 13, clinician: "Dr Byrne", start: "09:00"}, {id: 14, clinician: "Dr Byrne", start: "11:15"}];';

CWEEK(TOP,{id:'gr-swe-st',size:'Startup',role:'SWE',level:'Graduate',name:'Graduate · Software Engineer (startup)',company:'Talvessa',sub:'Talvessa, Dublin, 40 people. You joined the product team as a graduate software engineer. This week you build the opening-hours feature end to end: a Spring Boot API, the MySQL table, the React settings page, and a bug fix with tests. Your lead is Cormac; the product manager is Niamh.',days:[
{name:'Mon',title:'Design the feature',cal:[
ev('09:30','Stand-up (15 min)'),
t('10:00',P('gs1','Linear · TAL-640 Opening hours','Design the endpoint',['g-se-rest'],'Clinics need to set opening hours per weekday. The React settings page saves all seven days at once.','Which API design fits?','PUT /api/v1/clinics/{clinicId}/opening-hours with the full week in the body; 200 with the saved week, 400 with field errors for invalid times, 403 if the user is not an admin of that clinic, 404 if the clinic does not exist.','PUT replaces the whole resource, which matches saving all seven days; clear status codes for each failure.',[['POST /saveOpeningHours?clinic=12','A verb in the path and no version.'],['GET /api/v1/clinics/12/opening-hours?update=true','GET must never change data.']],'Resource paths, the right verb and meaningful status codes.')),
t('11:00',M('gs2','IntelliJ IDEA · project structure','Where does the code go?',['g-se-layer'],'You are adding opening hours to the Spring Boot service, which uses controller, service and repository layers.','Which statements are right? (Pick all that apply.)',['The controller maps HTTP to Java: it validates the request DTO and returns the response DTO','The service holds the business rules, such as “close must be after open”, and runs in a transaction','The repository (Spring Data JPA) only reads and writes OpeningHours entities','Entities are not returned directly from the controller; map them to DTOs'],[['The controller calls the repository directly to save time','Business rules then end up scattered in controllers.'],['Validation belongs only in the React form','The API must validate too; clients can be bypassed.']],'Each layer has one job, which keeps rules testable.')),
t('14:00',Q('gs3','MySQL Workbench · appointments','Find double bookings',['g-se-sql'],'Before adding opening hours, Niamh wants to know how many double bookings exist. Table `appointments(id, clinician_id, starts_at, ends_at, status)`. Return each pair of **booked** appointments for the same clinician whose times overlap, as `(first_id, second_id)` with first_id < second_id, ordered by first_id, second_id. An appointment ending at 09:30 does not overlap one starting at 09:30.',APPTS,'SELECT a.id AS first_id, b.id AS second_id\nFROM appointments a\nJOIN appointments b ON ...\n','[(1,2),(2,3),(2,6),(3,6)]',
['Join the table to itself: a and b with the same clinician_id and a.id < b.id (each pair once).','Both must have status = \'booked\'.','Two time ranges overlap when a.starts_at < b.ends_at AND b.starts_at < a.ends_at (strict, so touching ends do not count).','ORDER BY first_id, second_id.'],
"SELECT a.id AS first_id, b.id AS second_id\nFROM appointments a\nJOIN appointments b\n  ON b.clinician_id = a.clinician_id AND a.id < b.id\nWHERE a.status = 'booked' AND b.status = 'booked'\n  AND a.starts_at < b.ends_at AND b.starts_at < a.ends_at\nORDER BY first_id, second_id;",'The overlap rule (start1 < end2 and start2 < end1) appears in every booking system interview. Appointment 5 is cancelled, so it does not clash with 4.'))]},
{name:'Tue',title:'The backend',cal:[
ev('09:30','Stand-up (15 min)'),
t('10:00',V('gs4','IntelliJ IDEA · OpeningHoursRules.java','Validate the hours',['g-se-layer','g-se-rest'],[['Ticket','TAL-641'],['Reviewer','Cormac']],'Implement the service rules. Times are minutes after midnight. `validate` returns "OK" or the first problem in this order: "BAD_TIME" if either time is outside 0 to 1439, "CLOSE_BEFORE_OPEN" if close is not after open, "TOO_SHORT" if open for less than 60 minutes. `fmt` formats minutes as HH:MM. Run it in your IDE or an online Java compiler and paste the output.',
`public class Main {
    static String validate(int open, int close) {
        return "";
    }

    static String fmt(int minutes) {
        return "";
    }

    public static void main(String[] args) {
        System.out.println("T1 " + validate(540, 1020));
        System.out.println("T2 " + validate(600, 600));
        System.out.println("T3 " + validate(-5, 600));
        System.out.println("T4 " + validate(540, 580));
        System.out.println("T5 " + validate(900, 1440));
        System.out.println("T6 " + fmt(545));
        System.out.println("T7 " + fmt(0));
    }
}`,['T1 OK','T2 CLOSE_BEFORE_OPEN','T3 BAD_TIME','T4 TOO_SHORT','T5 BAD_TIME','T6 09:05','T7 00:00'],
['validate: check the range of both times first and return "BAD_TIME" if either is below 0 or above 1439.','Then if close <= open, return "CLOSE_BEFORE_OPEN".','Then if close - open < 60, return "TOO_SHORT".','Otherwise return "OK".','fmt: hours = minutes / 60 (integer division), mins = minutes % 60; String.format("%02d:%02d", hours, mins) pads with zeros.'],
`static String validate(int open, int close) {
    if (open < 0 || open > 1439 || close < 0 || close > 1439) {
        return "BAD_TIME";
    }
    if (close <= open) {
        return "CLOSE_BEFORE_OPEN";
    }
    if (close - open < 60) {
        return "TOO_SHORT";
    }
    return "OK";
}

static String fmt(int minutes) {
    return String.format("%02d:%02d", minutes / 60, minutes % 60);
}`,'The order of the checks is part of the contract: the React form shows the first problem, so the API and the form must agree. In the real service these return error codes in the 400 response.')),
t('12:00',R('gs5','GitHub · PR #902 OpeningHoursController.java','Review the controller',['g-se-rest','g-se-layer'],'A teammate opened this PR. Tap each line you would ask to change.','OpeningHoursController.java',[
'@RestController',
'public class OpeningHoursController {',
'    @Autowired OpeningHoursRepository repo;',
'    @PutMapping("/clinics/{id}/opening-hours")',
'    public List<OpeningHours> save(@PathVariable Long id, @RequestBody List<OpeningHours> body) {',
'        try { return repo.saveAll(body); }',
'        catch (Exception e) { return List.of(); }',
'    }',
'}'],{'2':'Field injection straight into the repository: inject an OpeningHoursService through the constructor, so rules live in the service and the class is easy to test.','3':'No /api/v1 prefix and no check that the user is an admin of this clinic (for example @PreAuthorize with the clinic id).','4':'Accepts and returns JPA entities, and nothing ties the rows to the path id; use request and response DTOs with @Valid, and set the clinic from the path.','6':'Swallows every exception and returns 200 with an empty list; let validation errors become 400 through a @ControllerAdvice handler and log unexpected errors.'},'Thin controllers, DTOs with validation, authorisation and honest errors.')),
t('15:00',P('gs6','IntelliJ IDEA · Hibernate SQL log','The page is slow',['g-se-rest','g-se-sql'],'The clinic list endpoint returns 200 clinics with their opening hours. The SQL log shows 1 query for the clinics and then 200 more, one per clinic.','What is this and how do you fix it?','The N+1 problem: opening hours are loaded lazily for each clinic. Fetch them in the same query with a JOIN FETCH or an @EntityGraph on the repository method (and paginate the list); check the log again to confirm two queries or fewer.','Names the problem and fixes it where it happens.',[['Add an index on clinic_id.','Faster single queries, but still 201 of them.'],['Cache the whole endpoint for a day.','Hides it and serves stale hours.']],'Watch the SQL log; N+1 queries are the commonest JPA performance bug.'))]},
{name:'Wed',title:'The React page',cal:[
ev('09:30','Stand-up (15 min)'),
t('10:00',J('gs7','VS Code · src/settings/formatHours.js','Show the week',['g-se-react'],[['Ticket','TAL-643']],'Write `formatHours(rows)`. Each row is `{day, open, close}` in minutes, or `{day, closed: true}`. Return one string per row in weekday order (`ORDER` is defined): "Mon 09:00–17:30" (with an en dash) or "Sun Closed". Pad hours and minutes to two digits.',HRS,L('function formatHours(rows) {','  return [];','}',''),
[['Example','eq(formatHours([{day: "Tue", closed: true}, {day: "Mon", open: 540, close: 1050}]), ["Mon 09:00–17:30", "Tue Closed"])'],['Midnight start','eq(formatHours([{day: "Sat", open: 0, close: 65}]), ["Sat 00:00–01:05"])'],['Empty','eq(formatHours([]), [])'],['Input not changed','const r = [{day: "Wed", closed: true}, {day: "Mon", closed: true}]; formatHours(r); eq(r[0].day, "Wed")']],
['Copy the array before sorting ([...rows]) so the caller’s data is not changed.','Sort by ORDER.indexOf(row.day).','A small helper turns minutes into HH:MM: String(Math.floor(m / 60)).padStart(2, "0") and String(m % 60).padStart(2, "0").','Map each row: closed rows become `${day} Closed`, others `${day} ${hhmm(open)}–${hhmm(close)}`.'],
L('function formatHours(rows) {','  const hhmm = m => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");','  return [...rows]','    .sort((a, b) => ORDER.indexOf(a.day) - ORDER.indexOf(b.day))','    .map(r => r.closed ? `${r.day} Closed` : `${r.day} ${hhmm(r.open)}–${hhmm(r.close)}`);','}'),'React components should not change their props; copying before sort is the habit that prevents a whole class of bugs.')),
t('11:30',J('gs8','VS Code · src/calendar/groupByClinician.js','Group the diary',['g-se-react'],[['Ticket','TAL-644']],'The diary view shows one column per clinician. Write `groupByClinician(appts)` returning an object: clinician name → list of appointment ids sorted by `start` ("HH:MM" strings). `APPTS` is defined for you.',APP,L('function groupByClinician(appts) {','  return {};','}',''),
[['Dr Byrne in time order','eq(groupByClinician(APPTS)["Dr Byrne"], [13, 11, 14])'],['Dr Okafor','eq(groupByClinician(APPTS)["Dr Okafor"], [12])'],['Only those two clinicians','eq(Object.keys(groupByClinician(APPTS)).sort(), ["Dr Byrne", "Dr Okafor"])'],['Empty','eq(groupByClinician([]), {})'],['Input not changed','const c = JSON.stringify(APPTS); groupByClinician(APPTS); assert(JSON.stringify(APPTS) === c, "Input changed")']],
['Sort a copy of the list by start ("09:00" < "11:15" works as text because the format is fixed).','Loop over the sorted copy; for each appointment, create out[clinician] = [] if missing, then push the id.','Return out.'],
L('function groupByClinician(appts) {','  const out = {};','  for (const a of [...appts].sort((x, y) => x.start.localeCompare(y.start))) {','    (out[a.clinician] = out[a.clinician] || []).push(a.id);','  }','  return out;','}'),'Shaping data before rendering keeps the component simple: the JSX just maps over each column.')),
t('15:00',R('gs9','GitHub · PR #905 OpeningHoursPage.jsx','Review the React page',['g-se-react'],'Tap each line you would ask to change.','OpeningHoursPage.jsx',[
'function OpeningHoursPage({ clinicId }) {',
'  const [rows, setRows] = useState([]);',
'  useEffect(() => { api.get(`/clinics/${clinicId}/opening-hours`).then(r => setRows(r.data)); });',
'  const toggle = i => { rows[i].closed = !rows[i].closed; setRows(rows); };',
'  return <ul>{rows.map((r, i) => <li key={i} onClick={() => toggle(i)}>{r.day}</li>)}</ul>;',
'}'],{'2':'useEffect has no dependency array, so it runs after every render and calls the API in a loop; use [clinicId]. Also handle loading and errors.','3':'Mutates state in place and passes the same array, so React may not re-render; create a new array: setRows(rs => rs.map((r, j) => j === i ? {...r, closed: !r.closed} : r)).','4':'Uses the index as the key; use a stable key such as r.day. A clickable li is not keyboard accessible; use a button or a checkbox with a label.'},'Effects with dependencies, immutable state updates, stable keys and accessible controls.'))]},
{name:'Thu',title:'A bug in production',cal:[
ev('09:30','Stand-up (15 min)'),
t('10:00',P('gs10','Linear · TAL-650 bug','Bookings on the wrong day',['g-se-test'],'Since 26 October, bookings made for 00:30 appear on the previous day in the diary. Times are stored as LocalDateTime in Europe/Dublin and converted with a fixed +01:00 offset in the API.','What is the root cause and the right fix?','Ireland moved from IST (UTC+1) to GMT (UTC+0) on 26 October, and the code uses a fixed +01:00 offset. Store instants in UTC (Instant or OffsetDateTime) and convert with ZoneId.of("Europe/Dublin") for display, and add tests either side of both daylight saving changes.','The date of the change points to daylight saving; the fix removes the fixed offset everywhere.',[['Add one hour to times after midnight.','Patches a symptom and breaks again in March.'],['Ask clinics not to book after midnight.','Not a fix.']],'Time-zone bugs appear on the daylight saving dates; use zone rules, not offsets.')),
t('11:30',V('gs11','IntelliJ IDEA · Overlap.java','Prove the clash rule',['g-se-test','g-se-sql'],[['Ticket','TAL-652']],'Before fixing the booking API, write the overlap rule the service will use, with test cases. `overlaps(s1, e1, s2, e2)` uses minutes; ranges are half-open (an appointment ending at 570 does not clash with one starting at 570). `clashes(starts, ends)` counts overlapping pairs among appointments i < j. Paste the output.',
`public class Main {
    static boolean overlaps(int s1, int e1, int s2, int e2) {
        return false;
    }

    static int clashes(int[] starts, int[] ends) {
        return 0;
    }

    public static void main(String[] args) {
        System.out.println("T1 " + overlaps(540, 570, 560, 580));
        System.out.println("T2 " + overlaps(540, 570, 570, 600));
        System.out.println("T3 " + overlaps(540, 600, 550, 560));
        System.out.println("T4 " + overlaps(600, 630, 540, 570));
        System.out.println("T5 " + clashes(new int[]{540, 560, 570, 575}, new int[]{570, 580, 600, 590}));
        System.out.println("T6 " + clashes(new int[]{}, new int[]{}));
    }
}`,['T1 true','T2 false','T3 true','T4 false','T5 4','T6 0'],
['Two half-open ranges overlap when s1 < e2 and s2 < e1. Draw the four cases on paper first.','clashes: two loops, i from 0 and j from i + 1, so each pair is checked once.','Add 1 when overlaps(starts[i], ends[i], starts[j], ends[j]) is true.','T5: pairs (0,1), (1,2), (1,3) and (2,3) clash; (0,2) only touches at 570 and (0,3) starts at 575 after 0 ends at 570.'],
`static boolean overlaps(int s1, int e1, int s2, int e2) {
    return s1 < e2 && s2 < e1;
}

static int clashes(int[] starts, int[] ends) {
    int count = 0;
    for (int i = 0; i < starts.length; i++) {
        for (int j = i + 1; j < starts.length; j++) {
            if (overlaps(starts[i], ends[i], starts[j], ends[j])) {
                count++;
            }
        }
    }
    return count;
}`,'In the service this becomes a JUnit test class: one test per case, including the touching boundary (T2) and containment (T3), plus a Mockito test that the booking service rejects a clash without saving.')),
t('15:00',O('gs12','Linear · TAL-650','Fix it properly',['g-se-test'],'Put the bug-fix workflow in order.',['Reproduce the bug locally with a booking at 00:30 after 26 October','Write a failing JUnit test that shows the wrong day','Change the conversion to use ZoneId.of("Europe/Dublin") and store UTC instants','Run the failing test and the whole suite until green','Open a PR that explains the cause, the fix and the tests, and link the ticket','After deployment, check a clinic’s 00:30 booking in production and update support'],'Reproduce, prove with a test, fix, verify, explain, confirm in production.'))]},
{name:'Fri',title:'Ship it',cal:[
ev('09:30','Stand-up (15 min)'),
t('10:00',W('gs13','GitHub · PR #911','Write the PR description',['g-se-test','g-se-rest'],'Write the description for your PR that fixes TAL-650 and adds the overlap check.','PR description:','## What…',[[/TAL-650/i,'Links the ticket'],[/26 oct|daylight|IST|GMT|offset/i,'Explains the cause'],[/zoneid|europe\/dublin|utc/i,'Explains the fix'],[/test/i,'Describes tests'],[/overlap|clash/i,'Mentions the overlap check'],[/risk|migrat|rollout|verify/i,'Risk or how to verify']],'## What\nFixes TAL-650: bookings at 00:30 after 26 October showed on the previous day.\n\n## Why it happened\nThe API converted times with a fixed +01:00 offset. Ireland moved from IST (UTC+1) to GMT (UTC+0) on 26 October, so times between 00:00 and 01:00 fell back a day.\n\n## Change\nStore booking times as UTC instants and convert with ZoneId.of("Europe/Dublin") for display. Added the overlap rule (start1 < end2 and start2 < end1) to the booking service, so clashing bookings are rejected with 409.\n\n## Tests\nJUnit tests either side of both daylight saving changes (October and March), the touching-boundary and containment overlap cases, and a Mockito test that a clash is not saved.\n\n## Risk and verification\nExisting rows are migrated by a one-off script (dry run on staging matched all 48,210 rows). After deploy, check a 00:30 booking in the Swords test clinic.')),
t('14:00',S('gs14','Teams · Sprint review','Explain a slipped estimate',['g-se-layer','g-se-test'],'Niamh asks: “You estimated opening hours at three days. Why is it still not finished?”','“The API and the React page are done and reviewed. I paused on Thursday to fix TAL-650, the daylight saving bug, because it was showing bookings on the wrong day for clinics, and I’d rather fix that than ship a new feature on top of it. The overlap check came out of that work and is now in. Opening hours needs the save-button wiring and one more review, so Tuesday. Next time I’ll flag the change on the day it happens, not at the review.”','States what is done, why the plan changed, the new date and what you will do differently.','“It was more complicated than I thought.”','No detail, no date.','“The bug wasn’t my fault.”','Defensive and off the point.',90))]}
]});
})();
