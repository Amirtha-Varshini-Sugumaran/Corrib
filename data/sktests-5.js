/* Skill tests, part 5: Linux, AI-assisted development and diagrams (Lucidchart). Linked to LNX-101..107, LL-80, TAL-314. */
(function(){
const Q=(q,ok,...bad)=>({type:'pick',q,opts:[{t:ok,ok:1}].concat(bad.map(b=>({t:b[0],fb:b[1]})))});
const T=(title,who,...steps)=>({title,who,steps});
window.CSKT=window.CSKT||{};window.CSKKEY=window.CSKKEY||{};
const add=(name,slug,test)=>{window.CSKT[slug]=test;window.CSKKEY[name]=slug};

add('Linux: files, folders and the filesystem','lnx-files',T('Linux files and folders','Linux admin',
Q('Where do configuration files usually live?','/etc',['/bin','Programs.'],['/tmp','Temporary files, often wiped.']),
Q('Where do you look for logs?','/var/log',['/home','User files.'],['/opt','Installed apps.']),
Q('Which command shows hidden files with permissions and owners?','ls -la',['ls','No hidden files or details.'],['dir /a','Windows.']),
Q('How do you watch a log as new lines arrive?','tail -f file',['cat file','Prints once.'],['head file','First lines only.']),
Q('Find every .conf file under the current folder?',"find . -name '*.conf'",['grep .conf','Searches inside files.'],['ls *.conf -r','Not reliable recursion.']),
Q('Count the lines in a file?','wc -l file',['count file','Not a command.'],['len file','Not a command.'])));

add('Linux: permissions, users, groups and sudo','lnx-perms',T('Permissions and users','Linux admin',
Q('What does chmod 640 give?','Owner read+write, group read, others nothing.',['Everyone read.','That would be 644 or more.'],['Owner execute.','6 = rw, no x.']),
Q('A secrets file should be?','600, owned by the service user.',['777','Anyone can read and change it.'],['644','Everyone can read it.']),
Q('What does x mean on a folder?','You can go into it (cd) and reach files inside.',['You can run it.','Folders are not run.'],['Nothing.','It matters.']),
Q('Add deploy to webops without removing other groups?','sudo usermod -aG webops deploy',['sudo usermod -G webops deploy','Without -a it replaces the other groups.'],['sudo addgroup deploy','Wrong command.']),
Q('How do you safely edit sudo rules?','sudo visudo (it checks the file before saving).',['nano /etc/sudoers','A typo can lock everyone out of sudo.'],['chmod 777 /etc/sudoers','Dangerous and breaks sudo.']),
Q('SSH ignores a user\'s key. What permissions does it expect?','~/.ssh 700 and authorized_keys 600, owned by the user.',['777 so SSH can read them.','SSH refuses keys with loose permissions.'],['Anything works.','No.'])));

add('Linux: logs with grep, awk, sort and uniq','lnx-logs',T('Reading logs on Linux','Support / SRE',
Q("In a standard access log, which awk field is the status code?",'$9',['$1','The IP.'],['$4','The time.']),
Q('Count 503 errors?',"grep ' 503 ' access.log | wc -l (or awk '$9==503' access.log | wc -l)",['grep 503 access.log','Also matches 503 in sizes or times; and does not count.'],['cat access.log 503','Not how cat works.']),
Q('IPs with the most 404s, highest first?',"awk '$9==404 {print $1}' access.log | sort | uniq -c | sort -rn | head",['sort access.log | head','Does not filter or count.'],['uniq access.log','Needs sorted input and filtering.']),
Q('What does the | (pipe) do?','Sends one command\'s output into the next command.',['Saves to a file.','That is >.'],['Runs commands in parallel.','No.']),
Q('Users say the site was slow yesterday. First step?','Narrow the time window, then look at status codes and response times in the logs for that window.',['Restart the server.','Destroys evidence and may not help.'],['Ask users to try again.','Does not find the cause.'])));

add('Linux: disk space, processes, ports and services','lnx-ops',T('Disk, processes and ports','Linux admin',
Q('Which shows free space per disk?','df -h',['du -sh','Space used by folders.'],['free -h','Memory.']),
Q('Delete rotated logs older than 30 days?',"find /var/log -name '*.gz' -mtime +30 -delete (run without -delete first)",['rm -rf /var/log/*','Deletes live logs too.'],['truncate *.gz','Wrong tool.']),
Q('A running app keeps a huge log open. How do you free the space?','truncate -s 0 the file (or restart the app); rm would not free space while it is open.',['rm the file.','Space stays used until the process closes it.'],['Reboot the server.','Heavy-handed.']),
Q('What is listening on port 8081?','ss -ltnp | grep 8081 (or lsof -i :8081)',['ping 8081','Ping does not use ports.'],['netstat 8081','Wrong syntax.']),
Q('How should you stop a process first?','kill <PID> (SIGTERM) so it can clean up; kill -9 only if it will not stop.',['kill -9 always.','Can corrupt data.'],['Unplug the server.','No.']),
Q('Make a service start after reboot on a modern Linux server?','A systemd unit, then systemctl enable --now <service>.',['Add it to .bashrc.','Only runs when someone logs in.'],['Run it with nohup once.','Does not survive reboot.'])));

add('Linux: Bash scripting and cron','lnx-bash',T('Bash scripts and cron','Linux admin',
Q('What does set -euo pipefail do?','Stops the script on errors, on unset variables and on failures inside pipes.',['Makes it faster.','No.'],['Turns on debug output.','That is set -x.']),
Q('How do you check how many arguments were passed?','$#',['$1','The first argument.'],['$?','The last exit code.']),
Q('Why quote variables like "$dir"?','So spaces or empty values do not break the command.',['Bash requires it.','It runs without quotes, but breaks on spaces.'],['It is faster.','No.']),
Q('Cron line for every day at 02:15?','15 2 * * * /full/path/script.sh',['2 15 * * * ...','That is 15:02.'],['* 2 15 * * ...','Wrong fields.']),
Q('A script works by hand but not from cron. Likely cause?','Cron has a minimal environment: relative paths or missing PATH variables.',['Cron is broken.','Usually not.'],['The script is too long.','No.']),
Q('Check a script for common mistakes before running it?','bash -n for syntax, shellcheck for common bugs.',['Run it in production.','No.'],['chmod 777 it.','Unrelated and unsafe.'])));

add('AI-assisted development (Claude Code, Codex, Copilot) with human review','ai-assist',T('AI-assisted development','Software engineer',
Q('AI-written code passes CI. Can you merge it?','Not yet: read every line against the ticket, add real edge-case tests, and check security and logging first.',['Yes, CI is green.','CI only runs the tests that exist; AI tests are often weak.'],['Yes, AI is usually right.','It is often confidently wrong.']),
Q('What must never go into an AI prompt?','Secrets, keys, passwords, customer or patient data.',['Method names.','Fine.'],['The ticket rules.','Those make the prompt better.']),
Q('What makes a good coding prompt?','The goal, exact rules, edge cases, types to use, the codebase style, and what must not happen.',['"Write the invoice code."','Too vague: you get guesses.'],['As short as possible.','Missing rules lead to bugs.']),
Q('The AI test only does assertNotNull(invoice). Problem?','It passes for almost any wrong answer; tests must check exact values and boundaries.',['None.','It proves nothing about correctness.'],['It is too strict.','The opposite.']),
Q('The AI uses double for money. Why reject it?','double cannot store most decimals exactly (0.1+0.2), so cents drift; use BigDecimal with a rounding mode.',['double is slower.','Correctness, not speed.'],['It is fine for euro.','It is not.']),
Q('Interviewer: "How do you use AI tools?" Strong answer?','A real example: what I asked, what it got wrong, how I reviewed and tested it, and the rules I follow (no sensitive data, human review, PR says AI-assisted).',['"I let it write everything."','Raises red flags.'],['"I never use them."','Most teams expect sensible use.'])));

add('Diagrams in Lucidchart: ER diagrams, architecture and flowcharts','lucid',T('Diagrams with Lucidchart','Engineer / support',
Q('ER diagram: what shows "one customer has many accounts"?','A crow\'s-foot line, with the many end at accounts.',['An arrow from accounts to customer.','Not ER notation.'],['Putting them in the same box.','No.']),
Q('Which diagram shows who does each step of an escalation process?','A swimlane flowchart (one lane per role).',['A pie chart.','No.'],['An ER diagram.','That is for data.']),
Q('A free Lucidchart user keeps seeing "upgrade" when adding a box. Likely cause?','The free plan limits (about 3 editable documents and a shape cap per document).',['A browser bug.','Check plan limits first.'],['Their account is hacked.','Unlikely.']),
Q('A user can view a shared diagram but not edit it. First check?','Their sharing role on the document (view vs edit); the owner can change it.',['Reinstall the browser.','Not the cause.'],['Delete and recreate it.','Loses history.']),
Q('Free alternative that needs no login (good on a shared computer)?','diagrams.net (draw.io)',['Visio','Paid and installed.'],['Paint','Not a diagram tool.']),
Q('What makes an architecture diagram useful?','Clear boundaries (VPC, subnets, AZs), labelled arrows saying what flows, and a title and date.',['As many icons as possible.','Clutter.'],['No labels, it is obvious.','Not to a new reader.'])));
})();
