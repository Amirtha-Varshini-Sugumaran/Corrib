/* Skill tests, part 3: next-level AI/ML and Support skills. */
(function(){
const Q=(q,ok,...bad)=>({type:'pick',q,opts:[{t:ok,ok:1}].concat(bad.map(b=>({t:b[0],fb:b[1]})))});
const T=(title,who,...steps)=>({title,who,steps});
window.CSKT=window.CSKT||{};window.CSKKEY=window.CSKKEY||{};
const add=(name,slug,test)=>{window.CSKT[slug]=test;window.CSKKEY[name]=slug};

add('Experiment tracking and model registry (MLflow)','ml-mlflow',T('Experiment tracking and model registry','ML platform engineer',
Q('What does experiment tracking record?','For each run: parameters, metrics, code version, data version and artefacts, so results can be compared and reproduced.',['Only the final accuracy.','Not reproducible.'],['The developer’s notes in Slack.','Not structured.']),
Q('What is a model registry for?','A single place for model versions with their stage (for example staging, production), lineage and approvals.',['Storing training data.','Different system.'],['Running notebooks.','No.']),
Q('Which MLflow call logs a metric during a run?','mlflow.log_metric("val_f1", 0.81)',['mlflow.save("val_f1")','Not an MLflow function.'],['print("val_f1", 0.81)','Not tracked.']),
Q('Production predictions look wrong. How does the registry help?','It shows exactly which version is live, what data and code trained it and its evaluation, and lets you roll back to the previous version quickly.',['It retrains the model automatically.','Not its job.'],['It does not help.','Lineage and rollback are the point.'])));

add('Data versioning and reproducible training pipelines','ml-repro',T('Reproducible training','ML engineer',
Q('Why version training data?','So a model can be reproduced and audited: you know exactly which data trained it.',['To save disk space.','Usually uses more.'],['Because Git requires it.','Large data usually lives outside Git.']),
Q('What must be fixed to reproduce a training run?','Code commit, data version, library versions, configuration and random seeds.',['Only the code.','Data and versions change results.'],['Only the seed.','Not enough.']),
Q('Which tools are commonly used to version large datasets?','DVC or lakeFS, or immutable dated snapshots in object storage referenced by the pipeline.',['Email attachments.','No.'],['Overwriting the same file daily.','No history.']),
Q('An auditor asks how a credit model from March was trained. What should you be able to produce?','The registry entry linking the model to the data snapshot, code commit, parameters, evaluation results and approval, and re-run the pipeline to the same result.',['The current training code.','It may have changed since March.'],['A description from memory.','Not evidence.'])));

add('Model serving at scale: batching, latency budgets, autoscaling','ml-scale',T('Model serving at scale','ML platform engineer',
Q('What is a latency budget?','The maximum time a component may take within the end-to-end response target, such as 80 ms of a 300 ms page.',['The cost of the GPU.','That is cost.'],['The training time.','Different.']),
Q('Why batch inference requests on a GPU?','GPUs are efficient on many inputs at once; dynamic batching raises throughput at the cost of a few milliseconds of waiting.',['To reduce accuracy.','No effect on accuracy.'],['Batching is only for training.','Also for serving.']),
Q('Which signal should drive autoscaling for an inference service?','Request rate or queue depth and latency (and GPU utilisation), not CPU alone.',['Disk space.','Unrelated.'],['The number of models in the registry.','Unrelated.']),
Q('Traffic spikes 5x at 9 a.m. and new pods take 4 minutes to load the model. What helps?','Scheduled scale-up before 9 a.m., keeping a minimum warm capacity, faster model loading (smaller artefacts, caching), and graceful degradation to a fallback.',['Nothing; users can wait.','Poor experience.'],['A bigger model.','Slower to load.'])));

add('Offline vs online evaluation; A/B tests for models','ml-ab',T('Offline and online evaluation','Data scientist',
Q('What is the difference between offline and online evaluation?','Offline uses historical held-out data; online measures real user behaviour with the model live (for example an A/B test).',['They are the same.','Different evidence.'],['Online means in the cloud.','No.']),
Q('Why can a model win offline but lose online?','Offline metrics may not reflect the business goal, data shifts, feedback loops or latency affect users.',['It cannot.','It happens often.'],['Because of the random seed only.','Not the main reasons.']),
Q('Before an A/B test starts, what must be agreed?','The primary metric, guardrail metrics, sample size and duration, and the decision rule.',['Nothing; look at results and decide.','Invites bias.'],['Only the duration.','Not enough.']),
Q('After 3 days the new model is ahead with p = 0.04, but the planned duration is 14 days. What do you do?','Continue to the planned sample size (or use a sequential test designed for early stopping); peeking inflates false positives and early users are not representative.',['Stop and launch.','Likely false positive.'],['Restart the test.','Unnecessary.'])));

add('Drift monitoring and retraining triggers','ml-drift',T('Drift monitoring and retraining','ML engineer',
Q('What is data drift?','The distribution of input features changes compared with training data.',['The model code changes.','No.'],['The labels are wrong.','Different problem.']),
Q('What is concept drift?','The relationship between inputs and the target changes, so the same inputs now mean a different outcome.',['Inputs change format.','That is data or schema change.'],['The model gets slower.','No.']),
Q('Labels for churn arrive 60 days late. What can you monitor before then?','Input feature distributions (for example population stability index), prediction distribution and data quality, as early signals.',['Nothing.','Proxies exist.'],['Accuracy daily.','Needs labels.']),
Q('What is a sensible retraining policy?','Retrain on a schedule and when drift or performance alerts fire, but release only after the new model beats the current one on recent data and passes shadow testing.',['Retrain every hour automatically into production.','Unvalidated releases.'],['Never retrain.','Models decay.'])));

add('RAG at production quality: chunking, re-ranking, hybrid search, eval sets in CI','ml-rag-prod',T('RAG at production quality','Applied AI engineer',
Q('What does a re-ranker do in RAG?','Re-scores the top retrieved chunks with a more precise model (often a cross-encoder) so the best ones go to the LLM.',['Generates the answer.','The LLM does that.'],['Splits documents.','That is chunking.']),
Q('Why combine keyword (BM25) and vector search?','Keyword search finds exact terms such as product codes and names; vectors find meaning; hybrid improves recall.',['Vector search cannot find anything.','It can.'],['Keyword search is always better.','Misses paraphrases.']),
Q('What belongs in a RAG evaluation set?','Real questions with the correct source chunks and reference answers, including hard and unanswerable cases.',['Random questions with no references.','Cannot score.'],['Only easy questions.','Overstates quality.']),
Q('How do you stop a prompt or index change from lowering quality?','Run the evaluation set in CI (retrieval recall@k and answer faithfulness), and block the release if scores fall below agreed thresholds.',['Ask a colleague to try a few questions.','Not systematic.'],['Ship and watch complaints.','Users find regressions for you.'])));

add('Fine-tuning (LoRA) and when not to fine-tune','ml-finetune',T('Fine-tuning and LoRA','Applied AI engineer',
Q('What does LoRA do?','Trains small low-rank adapter matrices instead of all model weights, cutting memory and cost.',['Retrains the whole model from scratch.','Opposite.'],['Compresses the training data.','No.']),
Q('When is fine-tuning a good choice?','To teach a consistent format, style or narrow task with many good examples, when prompting and retrieval are not enough.',['To add facts that change weekly.','Retrieval fits changing facts better.'],['Always, before trying prompts.','Prompting is cheaper to try first.']),
Q('What do you need before fine-tuning?','A clean, representative training set, a held-out evaluation set, and a baseline (the best prompt or RAG setup) to beat.',['Only GPUs.','Data and evaluation matter more.'],['Nothing; just start.','No way to know if it helped.']),
Q('A fine-tuned model scores higher on your test set but makes up policy details. What do you conclude?','Fine-tuning taught the style but not reliable knowledge; use retrieval for facts with citations and keep fine-tuning for format, and add faithfulness checks to evaluation.',['Fine-tune more.','Does not fix grounding.'],['Ship it; the score is higher.','The score missed a critical failure.'])));

add('LLM guardrails, prompt-injection defence and red-teaming','ml-guardrails',T('LLM guardrails and prompt injection','AI security engineer',
Q('What is prompt injection?','Text from a user or from retrieved content that tries to override the system’s instructions.',['A SQL attack.','Related idea, different target.'],['A slow prompt.','No.']),
Q('Which design reduces the damage of prompt injection most?','Least privilege for tools: the model can only call tools and read data the user is allowed, with confirmation for risky actions, and retrieved text treated as untrusted.',['A stronger system prompt alone.','Helps a little; not a boundary.'],['Hiding the system prompt.','Does not stop injection.']),
Q('What are output guardrails?','Checks on the model’s output before it reaches users or tools: personal data, unsafe content, format validation, and grounding checks.',['Limits on input length only.','Input-side.'],['The model’s temperature.','A sampling setting.']),
Q('What is red-teaming an LLM feature?','Deliberately attacking it (jailbreaks, injections, data leaks, harmful outputs) before and after launch, turning findings into tests.',['A team meeting about colours.','No.'],['Load testing.','Different goal.'])));

add('ML system design: feature stores, training/serving skew, cost per prediction','ml-sysdesign',T('ML system design','Staff ML engineer',
Q('What is training–serving skew?','Features or preprocessing differ between training and serving, so the live model sees different inputs from the ones it learned on.',['The model is too big.','No.'],['Training takes longer than serving.','Always true, irrelevant.']),
Q('How does a feature store help?','One definition of each feature used for both training (offline, point-in-time correct) and serving (online, low latency).',['It trains models.','No.'],['It stores model weights.','That is the registry.']),
Q('How do you compute cost per prediction?','Total serving cost (compute, storage, third-party model fees) over a period divided by the number of predictions served.',['GPU price only.','Misses the rest.'],['Training cost divided by accuracy.','Meaningless.']),
Q('Design a fraud score at 2,000 transactions per second with a 50 ms budget. What is a sound outline?','Precomputed customer and merchant features in an online store, a light model in memory, real-time features from a stream, a rules fallback if the model fails, and logging for monitoring and retraining.',['A large LLM per transaction.','Too slow and costly.'],['Score nightly in batch.','Fraud needs real time.'])));

add('Distributed training and GPU efficiency','ml-gpu',T('Distributed training and GPU efficiency','ML infrastructure engineer',
Q('What does data parallelism do?','Each GPU holds a copy of the model and trains on different batches; gradients are averaged.',['Splits the model layers across GPUs.','That is model parallelism.'],['Trains different models.','No.']),
Q('Your GPU utilisation is 30%. What is the usual first suspect?','The input pipeline: data loading and preprocessing are too slow (more workers, prefetching, faster formats).',['The GPU is broken.','Unlikely.'],['The model is too small to matter.','Possible, but check data loading first.']),
Q('What does mixed precision training (bf16 or fp16) give?','Faster training and lower memory use with minimal accuracy loss on modern GPUs.',['Higher accuracy always.','Not the aim.'],['No benefit.','Usually a clear gain.']),
Q('Before paying for 8 GPUs, what should you check?','Whether one GPU is already used efficiently and whether the job scales (measure throughput at 1, 2 and 4 GPUs); often a smaller model or better pipeline is cheaper.',['Nothing; more is faster.','Scaling is not free.'],['Only the price per hour.','Ignores efficiency.'])));

add('Agent systems in production: tools, memory, evaluation, failure handling','ml-agents',T('Agent systems in production','Applied AI engineer',
Q('What is an AI agent in this sense?','An LLM that plans and calls tools in a loop to reach a goal.',['Any chatbot.','Agents act through tools.'],['A rules engine.','No.']),
Q('Which safeguard is essential for agents that can take actions?','Limits: allowed tools, step and cost budgets, timeouts, and human approval for irreversible actions.',['Unlimited retries.','Runaway cost.'],['None if the model is good.','Models fail.']),
Q('How do you evaluate an agent?','On a set of realistic tasks with checked outcomes (task success, correct tool calls, cost, steps), plus traces reviewed for failure patterns.',['By reading its final message only.','Misses wrong actions.'],['By its benchmark score elsewhere.','Not your tasks.']),
Q('A tool call fails halfway through a multi-step task. What should the system do?','Retry safely if idempotent, otherwise stop, record state, and either recover with a clear plan or hand over to a person with context.',['Continue as if it succeeded.','Corrupts the outcome.'],['Start again from the beginning silently.','May repeat actions.'])));

add('Responsible AI: EU AI Act risk classes, documentation, bias audits','ml-responsible',T('Responsible AI','AI governance lead',
Q('What documentation does a high-risk AI system need under the EU AI Act?','Technical documentation of purpose, design, data, training, evaluation, limitations and risk management, kept up to date, with logs.',['A press release.','No.'],['Only the source code.','Not sufficient.']),
Q('What is a bias audit?','Measuring model performance and outcomes across groups (for example error rates by age band or gender where lawful) to find unfair differences.',['Checking the code for bugs.','Different.'],['Asking users if they feel treated fairly.','Not measurement.']),
Q('Your credit model approves one group far less at the same repayment history. What do you do?','Investigate features and proxies, test mitigations, document the analysis and decision, and do not deploy until the gap is understood and acceptable under the policy.',['Deploy; the overall accuracy is high.','Averages hide harm.'],['Remove the group from the data.','Does not remove proxies.']),
Q('Who should sign off a high-risk model release?','An accountable owner with independent review (model risk or compliance), based on the documentation and test results.',['The developer alone.','No independence.'],['No one; it is automated.','Not acceptable for high-risk systems.'])));

add('Set the ML platform roadmap and evaluation standards for a company','ml-platform',T('ML platform roadmap','Head of ML',
Q('Where should an ML platform roadmap start?','With the teams’ biggest measured pain points (for example deployment time, incidents, duplicated work).',['With the newest tools.','Tools are means.'],['With a full rebuild.','Too risky.']),
Q('What is a “paved road”?','A supported default path (templates, pipelines, monitoring) that makes the common case easy, while allowing exceptions with review.',['A mandatory single framework for everything.','Too rigid.'],['A road map document.','No.']),
Q('What should a company-wide evaluation standard require?','Time-based test sets, metrics suited to the problem, segment analysis, an online test or shadow run, and monitoring after launch.',['Accuracy above 90% for all models.','One metric does not fit all.'],['Whatever each team prefers.','No standard.']),
Q('How do you measure whether the platform succeeded?','Adoption, time from model to production, incident rate and cost per model, compared with the starting point.',['Number of features built.','Output, not outcome.'],['Team satisfaction only.','One signal of several.'])));

add('Decide when ML is the wrong answer and say so with evidence','ml-wrong',T('When ML is the wrong answer','Principal engineer',
Q('When is a rules-based approach better than ML?','When the logic is known, stable and must be fully explainable, or there is too little data.',['Never.','Often true.'],['Only for small companies.','Not about size.']),
Q('A stakeholder wants ML to predict something with 200 labelled examples. What do you say?','Test a simple baseline and heuristic first, explain the data limits, and propose collecting labels if the value justifies it.',['Train a deep network.','Will overfit.'],['Refuse without explaining.','Unhelpful.']),
Q('How do you show ML is not worth it?','Compare a simple baseline with the best model on the business metric and include the cost of building and running it.',['Say it feels unnecessary.','No evidence.'],['Point to an article.','Not your data.']),
Q('The executive team wants “an AI feature” for the annual report. What is the professional response?','Find a real user problem where AI clearly beats alternatives, or propose a non-AI solution, and explain the reasoning with expected value and risk.',['Build anything with AI in the name.','Wastes money and trust.'],['Ignore the request.','Not influence.'])));

add('L2: reproduce application bugs, read logs and stack traces, query production data safely','ts-l2-debug',T('Second-line debugging','Senior support engineer',
Q('What is the first goal when an application bug is escalated to you?','Reproduce it reliably and write down the exact steps, environment and data.',['Escalate it to engineering immediately.','They need reproduction first.'],['Ask the customer to try again later.','Avoids the work.']),
Q('In a Java stack trace, where is the most useful line usually?','The first line of your company’s own code under the exception message (and any “Caused by” section).',['The last line.','Usually framework internals.'],['The thread name.','Not where the fault is.']),
Q('How do you query production data safely?','Read-only access to a replica, select only the needed columns, limit rows, never paste personal data into tickets or chat, and follow the access policy.',['UPDATE the row to fix it directly.','Unapproved production change.'],['SELECT * on the whole table.','Unnecessary data and load.']),
Q('A customer’s report cannot be reproduced. What next?','Collect more evidence: exact time, account, browser, HAR file or screenshots, and correlate with logs by request id.',['Close it as “cannot reproduce”.','The problem may be real.'],['Tell them it works for you.','Dismissive.'])));

add('L2: write bug reports engineers act on; own problem records','ts-l2-bugs',T('Bug reports and problem records','Engineering manager',
Q('What must a bug report contain?','Title with the symptom, steps to reproduce, expected and actual results, environment, impact, and evidence (logs, request ids, screenshots).',['“It doesn’t work.”','Not actionable.'],['The customer’s full email thread only.','Engineers need the facts extracted.']),
Q('What is the difference between an incident and a problem?','An incident is a disruption to restore; a problem is the underlying cause of one or more incidents to find and remove.',['They are the same.','Different goals.'],['A problem is a big incident.','No.']),
Q('Who owns a problem record from support’s side?','A named support engineer who links incidents, tracks the root cause and actions, and keeps the workaround current.',['No one; engineering owns it.','Support data drives it.'],['The customer.','No.']),
Q('Engineering marks your bug as low priority. How do you respond?','With impact data: number of customers and tickets, revenue at risk and handling time, and ask for a decision on priority.',['Escalate angrily.','Data persuades better.'],['Accept and stay quiet.','Impact goes unseen.'])));

add('L2: scripting for support (PowerShell, Bash, Python)','ts-l2-scripting',T('Scripting for support','Senior support engineer',
Q('In Bash, which command counts lines containing "ERROR" in app.log?','grep -c "ERROR" app.log',['cat app.log | count ERROR','Not a standard command.'],['ls ERROR app.log','Lists files.']),
Q('In PowerShell, which gets a user’s Microsoft Entra ID details?','Get-MgUser -UserId user@company.ie (Microsoft Graph PowerShell)',['Get-Process user@company.ie','Lists processes.'],['ipconfig /user','Not a command.']),
Q('Why script a check you run every morning?','It runs the same way every time, is faster, can be shared and scheduled, and leaves a record.',['Scripts are always risky.','Only if unreviewed.'],['To avoid learning the system.','Scripts need understanding.']),
Q('Before running a script that changes 300 user accounts, what do you do?','Test on a few test accounts, add a dry-run mode, log every change, get approval through change management, and have a rollback plan.',['Run it on all accounts at once.','Mistakes multiply.'],['Run it without telling anyone.','No change control.'])));

add('L3: debug across services with APM and traces; hotfix with engineering','ts-l3',T('Third-line debugging and hotfixes','Site reliability engineer',
Q('What does an APM tool (Datadog, New Relic, Dynatrace) give you?','Traces, latency and errors per service and endpoint, so you can see which service in a chain is failing.',['The source code.','No.'],['Ticket queues.','No.']),
Q('A checkout request takes 8 s. The trace shows 7.5 s in the call to the tax service. Next step?','Look at the tax service’s own metrics and logs for that time (and its dependencies), and bring the evidence to its owning team.',['Restart the checkout service.','The time is in another service.'],['Increase the checkout timeout.','Hides the problem.']),
Q('What is your role in a hotfix as L3 support?','Provide reproduction and evidence, verify the fix in staging against the customer’s case, confirm in production, and update affected customers.',['Write and deploy the code alone.','Engineering owns the change.'],['Nothing; it is engineering’s job.','Verification and comms are yours.']),
Q('Which practice makes hotfixes safe?','A minimal change, reviewed, with a test for the bug, deployed through the normal pipeline (fast-tracked), with monitoring afterwards.',['Edit code directly on the server.','No review or record.'],['Bundle it with new features.','More risk.'])));

add('ITIL 4: incident, problem, change and major-incident management','ts-itil',T('ITIL 4 practices','Service management lead',
Q('What is the goal of incident management?','Restore normal service as quickly as possible and minimise impact.',['Find the root cause.','That is problem management.'],['Approve changes.','That is change enablement.']),
Q('What is a standard change?','A low-risk, pre-approved change that follows a documented procedure, such as adding a user to a group.',['An emergency change.','Different type.'],['Any change made on a Monday.','No.']),
Q('What makes an incident a major incident?','Significant business impact (many users or critical services), needing a dedicated process, roles and communication.',['Any P3 ticket.','No.'],['Any incident lasting over an hour.','Duration alone does not decide.']),
Q('Recurring incidents keep reaching the service desk. Which ITIL practice addresses them?','Problem management: find the root cause, record known errors with workarounds, and drive a permanent fix through change enablement.',['Close them faster.','Treats the symptom.'],['Service request management.','Different practice.'])));

add('Azure AD / Entra ID, Intune and conditional access','ts-entra',T('Entra ID, Intune and conditional access','Microsoft 365 administrator',
Q('What is Microsoft Entra ID?','Microsoft’s cloud identity service (formerly Azure AD) for users, groups, sign-in and access to apps.',['A file storage service.','That is OneDrive or SharePoint.'],['An antivirus product.','That is Defender.']),
Q('What does Intune do?','Manages and secures devices and apps: enrolment, compliance policies, configuration and app deployment.',['Sends emails.','No.'],['Hosts websites.','No.']),
Q('A conditional access policy requires MFA and a compliant device for Microsoft 365. A user on a new laptop is blocked. Likely cause and fix?','The laptop is not enrolled or not yet compliant in Intune; enrol it, check the compliance status, and let it sync before signing in.',['Disable the policy for everyone.','Removes protection.'],['Reset the password.','Not the cause.']),
Q('How do you change a conditional access policy safely?','Test it in report-only mode, exclude break-glass emergency accounts, roll out to a pilot group, then everyone.',['Apply it to all users at once.','Could lock everyone out.'],['Skip testing; policies are simple.','Mistakes lock out the company.'])));

add('Lead: run the major-incident bridge and stakeholder updates','ts-lead-bridge',T('Running a major-incident bridge','Major incident manager',
Q('What is the first thing you set up on a major-incident bridge?','Roles: incident manager, technical lead, communications lead and scribe, and the update schedule.',['A root-cause discussion.','Later.'],['A blame review.','Never during the incident.']),
Q('What goes in a stakeholder update?','Impact, what is being done, workaround if any, next update time, and no speculation about cause.',['Detailed debugging notes.','Wrong audience.'],['Guesses at the cause.','Can be wrong and misleading.']),
Q('The bridge has 40 people and discussion goes in circles. What do you do?','Move investigators to a separate working channel, keep the bridge for decisions and updates, and time-box discussions.',['Let everyone speak.','Slows recovery.'],['End the bridge.','Coordination is still needed.']),
Q('Service is restored. What happens next?','Confirm stability, communicate resolution, schedule the review within days, and hand open actions to problem management.',['Close and forget.','The cause remains.'],['Wait for the next incident.','Not proactive.'])));

add('Lead: SLA reporting, staffing and knowledge-base strategy','ts-lead-ops',T('Support operations leadership','Head of support',
Q('Which measures belong in a monthly SLA report?','Response and resolution against targets by priority, backlog and age, reopen rate and customer satisfaction, with trends and causes.',['Number of tickets only.','No quality or targets.'],['Agent login times.','Not service levels.']),
Q('How do you estimate staffing needs?','From forecast volume times handling time, divided by each agent’s productive hours (after breaks, training and meetings), adjusted for arrival peaks.',['Same as last year.','Ignores change.'],['As many as the budget allows.','Not tied to demand.']),
Q('What is a knowledge-base strategy?','Decide what gets documented, who owns and reviews articles, how agents improve them during cases, and how self-service success is measured.',['Write as many articles as possible.','Quantity without quality.'],['Let each agent keep notes.','Not shared.']),
Q('Response times worsen while volume is flat. What do you look at?','Handling time and its causes (new product changes, complex cases), staffing and absence, tooling problems, and routing; then act on the largest cause.',['Hire immediately.','May not be the cause.'],['Tighten targets.','Does not fix the cause.'])));
})();
