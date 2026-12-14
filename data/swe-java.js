/* Software Engineer stack = the SWE CV: Java 21, Spring Boot, JPA/Hibernate, Maven, JUnit/Mockito, Docker.
   Rewrites the startup SWE Intern week (st-swe) from Python/FastAPI to Java/Spring Boot. Loaded after roles-startup.js. */
(function(){
const OV={
"ss1b": {
"id": "ss1b",
"type": "java",
"app": "IntelliJ · ReminderScheduler.java",
"title": "When should the reminder go out?",
"topics": [
"py-dates"
],
"meta": [
[
"Ticket",
"LL-41"
],
[
"Asked by",
"Niamh"
],
[
"Points",
"2"
]
],
"brief": "Write `sendTime(apptAt, now, leadHours)`. All times are `LocalDateTime` in Irish time. The reminder goes `leadHours` before the appointment, but **never during quiet hours (21:00–08:00)**:\n• if it lands at 21:00 or later, send at 20:00 the same evening\n• if it lands before 08:00, send at 20:00 the evening before\n• if the result is already before `now`, send at `now`\nPaste the full output.",
"starter": "import java.time.LocalDateTime;\n\npublic class Main {\n    // LL-41: when should the reminder go out?\n    static LocalDateTime sendTime(LocalDateTime apptAt, LocalDateTime now, int leadHours) {\n        // TODO 1: subtract leadHours from the appointment time\n        // TODO 2: 21:00 or later -> 20:00 the same evening; before 08:00 -> 20:00 the evening before\n        // TODO 3: if the result is before now, send now\n        return apptAt;\n    }\n\n    static LocalDateTime at(int d, int h, int m) {\n        return LocalDateTime.of(2026, 12, d, h, m);\n    }\n\n    public static void main(String[] args) {\n        LocalDateTime now = at(1, 9, 0);\n        System.out.println(\"T1 \" + sendTime(at(9, 14, 0), now, 24));\n        System.out.println(\"T2 \" + sendTime(at(9, 22, 30), now, 24));\n        System.out.println(\"T3 \" + sendTime(at(9, 7, 15), now, 24));\n        System.out.println(\"T4 \" + sendTime(at(9, 21, 0), now, 24));\n        System.out.println(\"T5 \" + sendTime(at(9, 8, 0), now, 24));\n        System.out.println(\"T6 \" + sendTime(at(1, 15, 0), at(1, 10, 5), 24));\n        System.out.println(\"T7 \" + sendTime(at(9, 14, 0), now, 2));\n    }\n}\n",
"expected": [
"T1 2026-12-08T14:00",
"T2 2026-12-08T20:00",
"T3 2026-12-07T20:00",
"T4 2026-12-08T20:00",
"T5 2026-12-08T08:00",
"T6 2026-12-01T10:05",
"T7 2026-12-09T12:00"
],
"hints": [
{
"h": "The logic in plain English",
"steps": [
"LocalDateTime t = apptAt.minusHours(leadHours);",
"If t.getHour() >= 21: t = t.toLocalDate().atTime(20, 0).",
"Else if t.getHour() < 8: t = t.toLocalDate().minusDays(1).atTime(20, 0).",
"Return t.isBefore(now) ? now : t."
]
}
],
"ref": "import java.time.LocalDateTime;\n\npublic class Main {\n    // LL-41: when should the reminder go out?\n    static LocalDateTime sendTime(LocalDateTime apptAt, LocalDateTime now, int leadHours) {\n        LocalDateTime t = apptAt.minusHours(leadHours);\n        if (t.getHour() >= 21) {\n            t = t.toLocalDate().atTime(20, 0);\n        } else if (t.getHour() < 8) {\n            t = t.toLocalDate().minusDays(1).atTime(20, 0);\n        }\n        return t.isBefore(now) ? now : t;\n    }\n\n    static LocalDateTime at(int d, int h, int m) {\n        return LocalDateTime.of(2026, 12, d, h, m);\n    }\n\n    public static void main(String[] args) {\n        LocalDateTime now = at(1, 9, 0);\n        System.out.println(\"T1 \" + sendTime(at(9, 14, 0), now, 24));\n        System.out.println(\"T2 \" + sendTime(at(9, 22, 30), now, 24));\n        System.out.println(\"T3 \" + sendTime(at(9, 7, 15), now, 24));\n        System.out.println(\"T4 \" + sendTime(at(9, 21, 0), now, 24));\n        System.out.println(\"T5 \" + sendTime(at(9, 8, 0), now, 24));\n        System.out.println(\"T6 \" + sendTime(at(1, 15, 0), at(1, 10, 5), 24));\n        System.out.println(\"T7 \" + sendTime(at(9, 14, 0), now, 2));\n    }\n}\n",
"why": "Boundaries (exactly 21:00, exactly 08:00) are where real bugs live, so test each edge. In production you store an Instant in UTC and convert with ZoneId.of(\"Europe/Dublin\"), because Irish clocks change twice a year."
},
"ss2b": {
"id": "ss2b",
"type": "java",
"app": "IntelliJ · TokenService.java",
"title": "Sign and verify a token",
"topics": [
"auth-jwt"
],
"meta": [
[
"Ticket",
"LL-52"
],
[
"Points",
"3"
]
],
"brief": "Build a tiny signed token (the idea behind a JWT) with only the JDK:\n• `sign(payloadJson, secret)`: Base64url-encode the payload (no padding), then add `\".\"` and the hex HMAC-SHA256 of that encoded part (the `hmacHex` helper is written for you).\n• `verify(token, secret)`: return the payload JSON if the signature is right, otherwise `null` (also `null` for a malformed token). Compare with `MessageDigest.isEqual`.\nPaste the full output.",
"starter": "import java.nio.charset.StandardCharsets;\nimport java.security.MessageDigest;\nimport java.util.Base64;\nimport javax.crypto.Mac;\nimport javax.crypto.spec.SecretKeySpec;\n\npublic class Main {\n    // LL-52: a tiny signed token (the idea behind a JWT)\n    static String hmacHex(String body, String secret) throws Exception {\n        Mac mac = Mac.getInstance(\"HmacSHA256\");\n        mac.init(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), \"HmacSHA256\"));\n        byte[] raw = mac.doFinal(body.getBytes(StandardCharsets.UTF_8));\n        StringBuilder sb = new StringBuilder();\n        for (byte b : raw) {\n            sb.append(String.format(\"%02x\", b));\n        }\n        return sb.toString();\n    }\n\n    // TODO 1: body = Base64url (no padding) of the payload's UTF-8 bytes.\n    //         Return body + \".\" + hmacHex(body, secret)\n    static String sign(String payloadJson, String secret) throws Exception {\n        return \"\";\n    }\n\n    // TODO 2: return the payload JSON if the signature is right, otherwise null.\n    //         Also null for a malformed token (not exactly two parts, bad Base64).\n    //         Compare signatures with MessageDigest.isEqual (constant time).\n    static String verify(String token, String secret) {\n        return null;\n    }\n\n    public static void main(String[] args) throws Exception {\n        String t = sign(\"{\\\"clinic\\\":3,\\\"user\\\":7}\", \"s3cret\");\n        System.out.println(\"T1 \" + verify(t, \"s3cret\"));\n        String[] p = sign(\"{\\\"a\\\":1}\", \"k\").split(\"\\\\.\");\n        System.out.println(\"T2 \" + p.length + \" \" + (p.length > 1 ? p[1].length() : 0));\n        System.out.println(\"T3 \" + verify(sign(\"{\\\"a\\\":1}\", \"k\"), \"other\"));\n        String real = sign(\"{\\\"role\\\":\\\"receptionist\\\",\\\"user\\\":7}\", \"k\");\n        String fake = Base64.getUrlEncoder().withoutPadding()\n                .encodeToString(\"{\\\"role\\\":\\\"clinic_admin\\\",\\\"user\\\":7}\".getBytes(StandardCharsets.UTF_8));\n        System.out.println(\"T4 \" + verify(fake + \".\" + real.substring(real.indexOf(\".\") + 1), \"k\"));\n        System.out.println(\"T5 \" + verify(\"not-a-token\", \"k\") + \" \" + verify(\"\", \"k\") + \" \" + verify(\"abc.def\", \"k\") + \" \" + verify(\"a.b.c\", \"k\"));\n    }\n}\n",
"expected": [
"T1 {\"clinic\":3,\"user\":7}",
"T2 2 64",
"T3 null",
"T4 null",
"T5 null null null null"
],
"hints": [
{
"h": "The logic in plain English",
"steps": [
"sign: body = Base64.getUrlEncoder().withoutPadding().encodeToString(payloadJson.getBytes(UTF_8)); return body + \".\" + hmacHex(body, secret).",
"verify: split with token.split(\"\\\\.\", -1). Not exactly 2 parts → null.",
"Recalculate hmacHex(parts[0], secret) and compare with MessageDigest.isEqual. Different → null.",
"Same → decode parts[0] with Base64.getUrlDecoder() and return it as a String. Wrap it all in try/catch and return null on any error."
]
}
],
"ref": "import java.nio.charset.StandardCharsets;\nimport java.security.MessageDigest;\nimport java.util.Base64;\nimport javax.crypto.Mac;\nimport javax.crypto.spec.SecretKeySpec;\n\npublic class Main {\n    // LL-52: a tiny signed token (the idea behind a JWT)\n    static String hmacHex(String body, String secret) throws Exception {\n        Mac mac = Mac.getInstance(\"HmacSHA256\");\n        mac.init(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), \"HmacSHA256\"));\n        byte[] raw = mac.doFinal(body.getBytes(StandardCharsets.UTF_8));\n        StringBuilder sb = new StringBuilder();\n        for (byte b : raw) {\n            sb.append(String.format(\"%02x\", b));\n        }\n        return sb.toString();\n    }\n\n    static String sign(String payloadJson, String secret) throws Exception {\n        String body = Base64.getUrlEncoder().withoutPadding()\n                .encodeToString(payloadJson.getBytes(StandardCharsets.UTF_8));\n        return body + \".\" + hmacHex(body, secret);\n    }\n\n    static String verify(String token, String secret) {\n        try {\n            String[] parts = token.split(\"\\\\.\", -1);\n            if (parts.length != 2) {\n                return null;\n            }\n            byte[] expected = hmacHex(parts[0], secret).getBytes(StandardCharsets.UTF_8);\n            byte[] given = parts[1].getBytes(StandardCharsets.UTF_8);\n            if (!MessageDigest.isEqual(expected, given)) {\n                return null;\n            }\n            return new String(Base64.getUrlDecoder().decode(parts[0]), StandardCharsets.UTF_8);\n        } catch (Exception e) {\n            return null;\n        }\n    }\n\n    public static void main(String[] args) throws Exception {\n        String t = sign(\"{\\\"clinic\\\":3,\\\"user\\\":7}\", \"s3cret\");\n        System.out.println(\"T1 \" + verify(t, \"s3cret\"));\n        String[] p = sign(\"{\\\"a\\\":1}\", \"k\").split(\"\\\\.\");\n        System.out.println(\"T2 \" + p.length + \" \" + (p.length > 1 ? p[1].length() : 0));\n        System.out.println(\"T3 \" + verify(sign(\"{\\\"a\\\":1}\", \"k\"), \"other\"));\n        String real = sign(\"{\\\"role\\\":\\\"receptionist\\\",\\\"user\\\":7}\", \"k\");\n        String fake = Base64.getUrlEncoder().withoutPadding()\n                .encodeToString(\"{\\\"role\\\":\\\"clinic_admin\\\",\\\"user\\\":7}\".getBytes(StandardCharsets.UTF_8));\n        System.out.println(\"T4 \" + verify(fake + \".\" + real.substring(real.indexOf(\".\") + 1), \"k\"));\n        System.out.println(\"T5 \" + verify(\"not-a-token\", \"k\") + \" \" + verify(\"\", \"k\") + \" \" + verify(\"abc.def\", \"k\") + \" \" + verify(\"a.b.c\", \"k\"));\n    }\n}\n",
"why": "Now you can explain a JWT from the inside: anyone can read the payload, the signature proves the server made it. In Spring you use Spring Security with a JWT library (e.g. jjwt or Nimbus) rather than your own, but interviewers ask exactly how it works."
},
"ss2c": {
"id": "ss2c",
"type": "java",
"app": "IntelliJ · AccessPolicy.java",
"title": "Who may see this appointment?",
"topics": [
"tenant-rbac"
],
"meta": [
[
"Ticket",
"LL-53"
],
[
"Severity",
"Security"
]
],
"brief": "Write `canView(user, appointment)`. A `User` has `role`, `clinicId`, `patientId` and `granted` (clinic ids). An `Appointment` has `clinicId` and `patientId`. Rules:\n• `receptionist` and `clinic_admin`: only their own clinic\n• `patient`: only their own appointments\n• `support` (Talvessa staff): only clinics in `granted`\n• anything else: `false`\nPaste the full output.",
"starter": "import java.util.Objects;\nimport java.util.Set;\n\npublic class Main {\n    record User(String role, Integer clinicId, String patientId, Set<Integer> granted) {}\n    record Appointment(int clinicId, String patientId) {}\n\n    // LL-53: who may see this appointment? Deny by default.\n    static boolean canView(User u, Appointment a) {\n        // TODO: receptionist and clinic_admin -> only their own clinic\n        //       patient -> only their own appointments (and never when patientId is null)\n        //       support -> only clinics in granted\n        //       any other role -> false\n        return false;\n    }\n\n    public static void main(String[] args) {\n        Set<Integer> none = Set.of();\n        System.out.println(\"T1 \" + canView(new User(\"receptionist\", 3, null, none), new Appointment(3, \"P1\")));\n        System.out.println(\"T2 \" + canView(new User(\"receptionist\", 3, null, none), new Appointment(4, \"P1\")));\n        System.out.println(\"T3 \" + canView(new User(\"clinic_admin\", 4, null, none), new Appointment(4, \"P9\")));\n        System.out.println(\"T4 \" + canView(new User(\"patient\", null, \"P1\", none), new Appointment(3, \"P1\")));\n        System.out.println(\"T5 \" + canView(new User(\"patient\", null, \"P1\", none), new Appointment(3, \"P2\")));\n        System.out.println(\"T6 \" + canView(new User(\"support\", null, null, Set.of(3, 7)), new Appointment(7, \"P5\")));\n        System.out.println(\"T7 \" + canView(new User(\"support\", null, null, Set.of(3)), new Appointment(7, \"P5\")));\n        System.out.println(\"T8 \" + canView(new User(\"intern\", 3, null, none), new Appointment(3, \"P1\")));\n        System.out.println(\"T9 \" + canView(new User(\"patient\", null, null, none), new Appointment(3, null)));\n    }\n}\n",
"expected": [
"T1 true",
"T2 false",
"T3 true",
"T4 true",
"T5 false",
"T6 true",
"T7 false",
"T8 false",
"T9 false"
],
"hints": [
{
"h": "The logic in plain English",
"steps": [
"switch on u.role().",
"\"receptionist\", \"clinic_admin\" → u.clinicId() != null && u.clinicId() == a.clinicId().",
"\"patient\" → u.patientId() != null && Objects.equals(u.patientId(), a.patientId()).",
"\"support\" → u.granted() != null && u.granted().contains(a.clinicId()).",
"default → false (deny by default)."
]
}
],
"ref": "import java.util.Objects;\nimport java.util.Set;\n\npublic class Main {\n    record User(String role, Integer clinicId, String patientId, Set<Integer> granted) {}\n    record Appointment(int clinicId, String patientId) {}\n\n    // LL-53: who may see this appointment? Deny by default.\n    static boolean canView(User u, Appointment a) {\n        switch (u.role()) {\n            case \"receptionist\", \"clinic_admin\":\n                return u.clinicId() != null && u.clinicId() == a.clinicId();\n            case \"patient\":\n                return u.patientId() != null && Objects.equals(u.patientId(), a.patientId());\n            case \"support\":\n                return u.granted() != null && u.granted().contains(a.clinicId());\n            default:\n                return false;\n        }\n    }\n\n    public static void main(String[] args) {\n        Set<Integer> none = Set.of();\n        System.out.println(\"T1 \" + canView(new User(\"receptionist\", 3, null, none), new Appointment(3, \"P1\")));\n        System.out.println(\"T2 \" + canView(new User(\"receptionist\", 3, null, none), new Appointment(4, \"P1\")));\n        System.out.println(\"T3 \" + canView(new User(\"clinic_admin\", 4, null, none), new Appointment(4, \"P9\")));\n        System.out.println(\"T4 \" + canView(new User(\"patient\", null, \"P1\", none), new Appointment(3, \"P1\")));\n        System.out.println(\"T5 \" + canView(new User(\"patient\", null, \"P1\", none), new Appointment(3, \"P2\")));\n        System.out.println(\"T6 \" + canView(new User(\"support\", null, null, Set.of(3, 7)), new Appointment(7, \"P5\")));\n        System.out.println(\"T7 \" + canView(new User(\"support\", null, null, Set.of(3)), new Appointment(7, \"P5\")));\n        System.out.println(\"T8 \" + canView(new User(\"intern\", 3, null, none), new Appointment(3, \"P1\")));\n        System.out.println(\"T9 \" + canView(new User(\"patient\", null, null, none), new Appointment(3, null)));\n    }\n}\n",
"why": "“Deny by default” is the security habit: a role you forgot gets no access. The null checks stop the classic bug where null equals null lets a user with no patient id see records that also have none. In Spring this logic sits in a service or a @PreAuthorize policy, unit-tested with JUnit."
},
"ss4a": {
"id": "ss4a",
"type": "java",
"app": "IntelliJ · WebhookService.java",
"title": "Handle duplicate, out-of-order webhooks",
"topics": [
"webhooks"
],
"meta": [
[
"Ticket",
"LL-60"
],
[
"Points",
"3"
]
],
"brief": "The SMS provider sends events with `eventId`, `msgId`, `status` (`queued`, `sent`, `delivered`, `failed`) and `ts`. The same event can arrive twice, and events can arrive out of order. Write `finalStatus(events)` that returns `msgId → status` (sorted by msgId), where each message keeps the status with the **latest** `ts`. Ignore repeated `eventId`s. Paste the full output.",
"starter": "import java.util.*;\n\npublic class Main {\n    record Event(String eventId, String msgId, String status, long ts) {}\n\n    // LL-60: duplicate and out-of-order webhooks\n    static Map<String, String> finalStatus(List<Event> events) {\n        // TODO 1: skip an event whose eventId you've already handled\n        // TODO 2: keep, per msgId, the status with the latest ts (a later event wins; on a tie keep the first)\n        // TODO 3: return msgId -> status, sorted by msgId (use a TreeMap)\n        return new TreeMap<>();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"T1 \" + finalStatus(List.of(\n                new Event(\"e1\", \"m1\", \"sent\", 1), new Event(\"e2\", \"m1\", \"delivered\", 2))));\n        System.out.println(\"T2 \" + finalStatus(List.of(\n                new Event(\"e2\", \"m1\", \"delivered\", 5), new Event(\"e1\", \"m1\", \"sent\", 3))));\n        System.out.println(\"T3 \" + finalStatus(List.of(\n                new Event(\"e1\", \"m1\", \"failed\", 4), new Event(\"e1\", \"m1\", \"failed\", 4), new Event(\"e3\", \"m2\", \"sent\", 1))));\n        System.out.println(\"T4 \" + finalStatus(List.of()));\n        System.out.println(\"T5 \" + finalStatus(List.of(\n                new Event(\"a\", \"m1\", \"queued\", 1), new Event(\"b\", \"m2\", \"queued\", 1),\n                new Event(\"c\", \"m2\", \"failed\", 9), new Event(\"d\", \"m1\", \"delivered\", 7))));\n        System.out.println(\"T6 \" + finalStatus(List.of(\n                new Event(\"x\", \"m1\", \"delivered\", 8), new Event(\"y\", \"m1\", \"sent\", 8))));\n    }\n}\n",
"expected": [
"T1 {m1=delivered}",
"T2 {m1=delivered}",
"T3 {m1=failed, m2=sent}",
"T4 {}",
"T5 {m1=delivered, m2=failed}",
"T6 {m1=delivered}"
],
"hints": [
{
"h": "The logic in plain English",
"steps": [
"Keep a Set<String> of handled event ids and a Map<String, Event> of the latest event per message.",
"For each event: if seen.add(eventId) returns false, skip it.",
"If the map has no event for this msgId, or this ts is greater than the stored one, put this event.",
"Copy msgId → status into a TreeMap and return it."
]
}
],
"ref": "import java.util.*;\n\npublic class Main {\n    record Event(String eventId, String msgId, String status, long ts) {}\n\n    // LL-60: duplicate and out-of-order webhooks\n    static Map<String, String> finalStatus(List<Event> events) {\n        Set<String> seen = new HashSet<>();\n        Map<String, Event> latest = new HashMap<>();\n        for (Event e : events) {\n            if (!seen.add(e.eventId())) {\n                continue;\n            }\n            Event cur = latest.get(e.msgId());\n            if (cur == null || e.ts() > cur.ts()) {\n                latest.put(e.msgId(), e);\n            }\n        }\n        Map<String, String> out = new TreeMap<>();\n        for (Event e : latest.values()) {\n            out.put(e.msgId(), e.status());\n        }\n        return out;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"T1 \" + finalStatus(List.of(\n                new Event(\"e1\", \"m1\", \"sent\", 1), new Event(\"e2\", \"m1\", \"delivered\", 2))));\n        System.out.println(\"T2 \" + finalStatus(List.of(\n                new Event(\"e2\", \"m1\", \"delivered\", 5), new Event(\"e1\", \"m1\", \"sent\", 3))));\n        System.out.println(\"T3 \" + finalStatus(List.of(\n                new Event(\"e1\", \"m1\", \"failed\", 4), new Event(\"e1\", \"m1\", \"failed\", 4), new Event(\"e3\", \"m2\", \"sent\", 1))));\n        System.out.println(\"T4 \" + finalStatus(List.of()));\n        System.out.println(\"T5 \" + finalStatus(List.of(\n                new Event(\"a\", \"m1\", \"queued\", 1), new Event(\"b\", \"m2\", \"queued\", 1),\n                new Event(\"c\", \"m2\", \"failed\", 9), new Event(\"d\", \"m1\", \"delivered\", 7))));\n        System.out.println(\"T6 \" + finalStatus(List.of(\n                new Event(\"x\", \"m1\", \"delivered\", 8), new Event(\"y\", \"m1\", \"sent\", 8))));\n    }\n}\n",
"why": "Webhooks from Stripe, Twilio and GitHub are “at least once” and unordered. Idempotency (handling a repeat safely) and ordering by timestamp are standard backend interview topics; in Spring Boot you would store the handled event ids in a table with a unique constraint."
},
"ss1a": {
"id": "ss1a",
"type": "learn",
"app": "Notion · Engineering wiki",
"title": "Spring Boot in one page",
"topics": [
"fastapi"
],
"blocks": [
{
"h": "A REST endpoint",
"code": "@RestController\n@RequestMapping(\"/v1/reminders\")\nclass ReminderController {\n    private final ReminderService service;           // injected by Spring\n\n    ReminderController(ReminderService service) { this.service = service; }\n\n    record ReminderIn(@NotNull Long appointmentId,\n                      @Min(1) @Max(72) Integer leadHours) {}\n\n    @PostMapping\n    @ResponseStatus(HttpStatus.CREATED)\n    ReminderOut create(@Valid @RequestBody ReminderIn body,\n                       @AuthenticationPrincipal ClinicUser user) {\n        return service.schedule(body.appointmentId(), body.leadHours(), user);\n    }\n}"
},
{
"h": "Words",
"table": [
[
"Word",
"Meaning"
],
[
"@RestController",
"A class whose methods answer HTTP requests and return JSON"
],
[
"@Valid + Bean Validation",
"Checks the JSON body (@NotNull, @Min): bad input gives a 400 automatically"
],
[
"Dependency injection",
"Spring creates the service and passes it into the constructor"
],
[
"@Service / @Repository",
"The layers: controller → service (logic) → repository (database)"
],
[
"Spring Data JPA",
"Repository interfaces; Hibernate writes the SQL for you"
],
[
"ResponseStatusException",
"Stops the request with a status code, e.g. 404"
],
[
"./mvnw spring-boot:run",
"Starts the app; Swagger UI at /swagger-ui.html with springdoc"
]
]
},
{
"h": "Spring Boot vs FastAPI vs Flask",
"table": [
[
"",
"Spring Boot",
"FastAPI",
"Flask"
],
[
"Language",
"Java",
"Python",
"Python"
],
[
"Validation",
"Bean Validation (@Valid)",
"Pydantic",
"Add a library"
],
[
"Database",
"Spring Data JPA / Hibernate",
"SQLAlchemy",
"SQLAlchemy"
],
[
"Typical use",
"Enterprise and fintech backends",
"Python APIs, ML serving",
"Small apps, model serving"
]
]
}
],
"il": "Interview line: “I keep controllers thin: validate with @Valid, check access, then call a service class that holds the logic and is unit-tested with JUnit and Mockito.”"
},
"ss2d": {
"id": "ss2d",
"type": "lines",
"app": "GitHub · PR #77",
"title": "Spot the data leak",
"topics": [
"tenant-rbac"
],
"brief": "A receptionist at Ranelagh changed the number in the URL and saw a Swords patient. Tap the line that lets it happen.",
"file": "AppointmentController.java",
"lines": [
"@GetMapping(\"/v1/appointments/{id}\")",
"AppointmentOut get(@PathVariable Long id, @AuthenticationPrincipal ClinicUser user) {",
"    Appointment a = repo.findById(id)",
"            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));",
"    return AppointmentOut.from(a);",
"}"
],
"bug": [
2
],
"hint": "The user is logged in. What does the lookup never check about them?",
"q": "What's the best fix?",
"opts": [
{
"code": "// AppointmentRepository\nOptional<Appointment> findByIdAndClinicId(Long id, Long clinicId);\n\n// controller\nAppointment a = repo.findByIdAndClinicId(id, user.clinicId())\n        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));",
"ok": 1,
"fb": "The tenant check is in the query itself, and other clinics' records look exactly like “not found”."
},
{
"code": "if (!a.getClinicId().equals(user.clinicId())) {\n    throw new ResponseStatusException(HttpStatus.FORBIDDEN, \"This belongs to Swords\");\n}",
"fb": "Better than nothing, but 403 with the clinic name confirms the record exists. Filter in the query and return 404."
},
{
"code": "Use UUIDs instead of numbers in the URL.",
"fb": "Harder to guess, but still no check: security by obscurity."
}
],
"why": "This is an IDOR (insecure direct object reference), number one on OWASP's API Security Top 10. With health data it would also be a reportable GDPR breach."
},
"ss3a": {
"id": "ss3a",
"type": "learn",
"app": "Notion · Deploy",
"title": "Docker in one page",
"topics": [
"docker"
],
"blocks": [
{
"h": "Words",
"table": [
[
"Word",
"Meaning"
],
[
"image",
"A packaged app + everything it needs"
],
[
"container",
"A running copy of an image"
],
[
"Dockerfile",
"The recipe: one instruction per line"
],
[
"layer",
"Each instruction makes a cached layer; unchanged layers are reused"
],
[
"multi-stage build",
"Build with the JDK and Maven, then copy only the jar into a small JRE image"
],
[
"registry",
"Where images are stored: Docker Hub, GitHub Container Registry, AWS ECR"
],
[
"docker compose",
"Starts several containers together (API + Postgres)"
]
]
},
{
"h": "A good Spring Boot Dockerfile",
"code": "# stage 1: build\nFROM maven:3.9-eclipse-temurin-21 AS build\nWORKDIR /src\nCOPY pom.xml .\nRUN mvn -q dependency:go-offline        # cached until pom.xml changes\nCOPY src ./src\nRUN mvn -q package -DskipTests\n\n# stage 2: run\nFROM eclipse-temurin:21-jre-alpine       # small, pinned, JRE only\nWORKDIR /app\nCOPY --from=build /src/target/*.jar app.jar\nRUN addgroup -S app && adduser -S app -G app\nUSER app                                 # never run as root\nEXPOSE 8080\nENTRYPOINT [\"java\", \"-jar\", \"app.jar\"]"
},
{
"h": "Commands",
"table": [
[
"Command",
"Does"
],
[
"docker build -t reminders:1.4 .",
"Build an image with a tag"
],
[
"docker run -p 8080:8080 --env-file .env reminders:1.4",
"Run it, map the port, pass secrets at run time"
],
[
"docker ps / docker logs -f &lt;id&gt;",
"See running containers / follow logs"
],
[
"docker compose up -d",
"Start everything in docker-compose.yml"
],
[
"docker exec -it &lt;id&gt; sh",
"Open a shell inside a running container"
]
]
}
],
"il": "Interview line: “I use a multi-stage build: Maven and the JDK only in the build stage, a slim pinned JRE image to run, a non-root user, and secrets passed at run time, never baked into the image.”"
},
"ss3b": {
"id": "ss3b",
"type": "review",
"app": "GitHub · PR #81 · Dockerfile",
"title": "Review the Dockerfile",
"topics": [
"docker"
],
"brief": "Conor wrote the Dockerfile. Tap every line you'd change.",
"file": "Dockerfile",
"lines": [
"FROM maven:latest",
"WORKDIR /app",
"COPY . .",
"RUN mvn package",
"ENV TWILIO_AUTH_TOKEN=9f2c1b7e44a0",
"EXPOSE 8080",
"CMD [\"java\", \"-jar\", \"target/reminders-api.jar\"]"
],
"issues": {
"0": "`latest` changes without warning, and shipping Maven and a full JDK makes a huge image. Use a multi-stage build: `maven:3.9-eclipse-temurin-21` to build, `eclipse-temurin:21-jre-alpine` to run.",
"2": "Copying all the code before resolving dependencies means every code change downloads every dependency again. Copy pom.xml first and run `mvn dependency:go-offline`.",
"4": "A secret baked into the image: anyone who can pull the image can read it. Pass it at run time (secrets manager / --env-file).",
"6": "Runs as root (no USER line). Add a non-root user before the start command."
},
"why": "A Dockerfile is production code: it decides build speed, image size and security. Secrets in images are a common real-world leak."
}
};
const e=(window.CROLE||[]).find(r=>r.week&&r.week.id==='st-swe');
if(!e){console.warn('swe-java: st-swe not found');return}
e.week.sub=String(e.week.sub||'').replace('a small Python API','a small Java 21 Spring Boot API (Maven, JPA/Hibernate, PostgreSQL)');
e.topics=e.topics||{};
e.topics['fastapi']=['SE2','Spring Boot REST APIs: controllers, validation, errors'];
e.topics['py-dates']=['SE1','Dates and time zones in Java (java.time)'];
for(const d of e.week.days)for(const c of d.cal){if(c.task&&OV[c.task.id])c.task=OV[c.task.id];if(c.ev&&/^Niamh \(CTO\) walks you/.test(c.ev))c.note='One Spring Boot service, one Postgres database, deployed on Fly.io'}
for(const d of e.week.days)for(const c of d.cal)if(c.task&&c.task.id==='ss3c')c.task.items=c.task.items.map(x=>x==='CI runs the tests and lints'?'CI runs ./mvnw verify (JUnit and Mockito tests, build checks)':x);
const LIVE={"live-ll-41": {"files": ["tickets/LL-41.md", "liffey-labs/reminders-api/src/main/java/ie/liffeylabs/reminders/scheduling/ReminderScheduler.java"], "brief": "Implement `sendTime` in `ReminderScheduler.java` (you prototyped it in the browser this morning). Open the Codespace in **IntelliJ IDEA** (JetBrains Gateway) or VS Code. Branch, code, run `mvn -q test` and `./corrib verify LL-41`, push, open a PR."}, "live-ll-52": {"files": ["tickets/LL-52.md", "liffey-labs/reminders-api/src/main/java/ie/liffeylabs/reminders/security/TokenService.java"], "brief": "Implement `sign` and `verify` in `TokenService.java`. Until this is done every endpoint returns an error: start the API with `mvn spring-boot:run`, call `POST /v1/dev/token` and `GET /v1/appointments/1` in **Postman**, and watch it change."}, "live-ll-53": {"files": ["tickets/LL-53.md", "liffey-labs/reminders-api/src/main/java/ie/liffeylabs/reminders/security/AccessPolicy.java", "liffey-labs/reminders-api/src/main/java/ie/liffeylabs/reminders/web/ApiController.java"], "brief": "Implement `canView` and use it in `GET /v1/appointments/{id}` so other clinics' records return 404. Write the PR description as a security fix."}, "live-ll-61": {"files": ["tickets/LL-61.md", "liffey-labs/reminders-api/Dockerfile"], "brief": "Rewrite the real Dockerfile as a multi-stage Maven build, then build and run it yourself: `docker build -t reminders:dev .` and `docker run -p 8080:8080 reminders:dev`."}, "live-ll-62": {"files": ["tickets/LL-62.md", ".github/workflows/ci.yml"], "brief": "Extend `.github/workflows/ci.yml`: run the acceptance tests of finished tickets (`mvn -B test -Dacceptance.exclude=none -Dtest=...`) and a Docker build tagged with the commit SHA. Push, open a PR and watch the Actions run go green."}, "live-ll-60": {"files": ["tickets/LL-60.md", "liffey-labs/reminders-api/src/main/java/ie/liffeylabs/reminders/webhooks/WebhookService.java"], "brief": "Implement `applyEvents` in `WebhookService.java` so repeated and out-of-order SMS events are handled safely. Send the same event twice with Postman and check it is applied once."}, "live-ll-70": {"files": ["tickets/LL-70.md", "liffey-labs/reminders-api/src/main/java/ie/liffeylabs/reminders/export/ExportService.java"], "brief": "Implement `exportAppointments` with the AWS SDK for Java v2. `./corrib up`, then `./corrib live LL-70`, and list the file with `aws --endpoint-url http://localhost:4566 s3 ls s3://liffey-exports --recursive`."}};
for(const d of e.week.days)for(const c of d.cal)if(c.task&&LIVE[c.task.id])Object.assign(c.task,LIVE[c.task.id],{unit:'cd liffey-labs/reminders-api && mvn -q test',service:'liffey-labs/reminders-api (Java 21 · Spring Boot · Maven)'});
})();
