/* Skill tests, part 4: Cloud (AWS). Each matches a ticket in the free glenmore-cloud-lab repository (LocalStack, €0, no card). */
(function(){
const Q=(q,ok,...bad)=>({type:'pick',q,opts:[{t:ok,ok:1}].concat(bad.map(b=>({t:b[0],fb:b[1]})))});
const T=(title,who,...steps)=>({title,who,steps});
window.CSKT=window.CSKT||{};window.CSKKEY=window.CSKKEY||{};
const add=(name,slug,test)=>{window.CSKT[slug]=test;window.CSKKEY[name]=slug};

add('AWS basics: regions, accounts, the CLI and the shared responsibility model','aws-basics',T('AWS basics','Cloud engineer',
Q('What is a Region?','A separate geographic area (for example eu-west-1 in Dublin) with several Availability Zones.',['One data centre.','A Region has several AZs, each one or more data centres.'],['A pricing plan.','No.']),
Q('Why spread an application across two Availability Zones?','If one AZ fails, the other keeps serving: AZs are isolated from each other’s failures.',['It is cheaper.','It usually costs a little more.'],['AWS requires it.','It is your choice.']),
Q('Under the shared responsibility model, who patches the operating system of an EC2 instance?','You, the customer. AWS secures the hardware and the hypervisor.',['AWS.','Not for EC2; AWS does it for managed services like Lambda.'],['Nobody.','Unpatched servers get hacked.']),
Q('What does `aws sts get-caller-identity` tell you?','Which account and which user or role your current credentials belong to.',['Your bill.','No.'],['All IAM users.','No.']),
Q('In the free lab, why does every check refuse an endpoint that contains amazonaws.com?','To make sure you only ever talk to LocalStack on your own machine, so nothing can cost money.',['Because LocalStack is faster.','The reason is cost and safety.'],['Because AWS blocks students.','No.']),
Q('Where should AWS access keys never be put?','In code, in Git, in a Codespace secret for a real account, or in chat. Use roles and short-lived credentials instead.',['In a .env file committed to Git.','That leaks them.'],['In the README for the team.','That leaks them.'])));

add('IAM: users, roles, policies and least privilege','aws-iam',T('IAM and least privilege','Cloud engineer',
Q('What is the difference between an IAM user and an IAM role?','A user has long-term credentials for one person or app; a role is assumed and gives short-lived credentials to whoever is trusted to assume it.',['They are the same.','No.'],['Roles are for admins only.','No.']),
Q('A policy has Effect Allow, Action s3:GetObject, Resource arn:aws:s3:::reports/*. What can it do?','Read objects inside the reports bucket, and nothing else.',['Delete the bucket.','Not allowed.'],['List all buckets.','Needs s3:ListAllMyBuckets.']),
Q('An explicit Deny and an Allow both match a request. What wins?','The explicit Deny always wins.',['The Allow.','No.'],['Whichever was written last.','Order does not matter.']),
Q('What is a trust policy?','The part of a role that says who may assume it (for example lambda.amazonaws.com or a GitHub OIDC identity).',['The list of allowed S3 actions.','That is the permissions policy.'],['A password rule.','No.']),
Q('Why is "Action": "*" on "Resource": "*" a problem in a review?','It gives full admin rights; least privilege means only the actions and resources the job needs.',['It is fine in production.','No.'],['It is slower.','Security, not speed.']),
Q('Which tool tells you which permissions a role actually used, so you can remove the rest?','IAM Access Analyzer / last-accessed information.',['CloudFormation.','No.'],['Route 53.','No.'])));

add('S3: buckets, versioning, encryption, presigned URLs and lifecycle','aws-s3',T('S3 storage','Cloud engineer',
Q('How do you let a patient download one private report for 15 minutes without making the bucket public?','Generate a presigned GET URL that expires in 900 seconds.',['Make the bucket public for 15 minutes.','Exposes everything.'],['Email the access key.','Never.']),
Q('What does versioning protect you from?','Accidental overwrites and deletes: older versions stay and can be restored.',['Hackers reading files.','That is access control and encryption.'],['High bills.','It can raise them.']),
Q('Block Public Access is ON for the account. What does it do?','Overrides any bucket policy or ACL that would make data public.',['Blocks your own app.','IAM access still works.'],['Encrypts files.','Different feature.']),
Q('Old logs must move to cheaper storage after 30 days and be deleted after a year. What do you use?','A lifecycle rule: transition to a colder class at 30 days, expire at 365.',['A cron job that copies files.','Lifecycle does it without code.'],['Versioning.','No.']),
Q('Which is encryption at rest with keys you control and can audit?','SSE-KMS with a customer managed key.',['HTTPS.','That is in transit.'],['Base64.','Not encryption.']),
Q('What command lists a bucket in the free lab?','awslocal s3 ls s3://bucket (or aws --endpoint-url http://localhost:4566 s3 ls ...)',['aws s3 ls with your real account.','Could cost money; the lab never uses it.'],['ls /s3/bucket','No.'])));

add('Lambda and API Gateway: serverless APIs','aws-lambda',T('Lambda and API Gateway','Cloud engineer',
Q('What does a Lambda handler receive?','An event (for example the HTTP request from API Gateway) and a context object.',['A database connection.','You create that.'],['Nothing.','No.']),
Q('An API Gateway proxy integration expects the Lambda to return what?','An object with statusCode, headers and a body string.',['Any Python object.','API Gateway returns 502.'],['Only HTML.','No.']),
Q('What is a cold start?','The extra delay when Lambda creates a new execution environment and loads your code and libraries.',['A failed deploy.','No.'],['A timeout.','No.']),
Q('Where should a Lambda get its database password?','From Secrets Manager or SSM Parameter Store at runtime, using its execution role.',['Hard-coded in the zip.','Leaks in Git.'],['From the event.','Callers would see it.']),
Q('A Lambda times out after 3 seconds calling an external API. Which two things do you check first?','The function timeout setting and whether the call has its own timeout and retry; plus logs in CloudWatch.',['Increase memory to 10 GB.','Guessing.'],['Delete and recreate it.','Does not find the cause.']),
Q('When is Lambda a poor fit?','Long-running work over 15 minutes, or steady high load where a container is cheaper.',['Small HTTP APIs.','A good fit.'],['Reacting to S3 uploads.','A good fit.'])));

add('SQS and SNS: queues, fan-out and dead-letter queues','aws-sqs',T('Queues and messaging','Cloud engineer',
Q('Why put a queue between the booking API and the SMS sender?','So bookings still succeed when SMS is slow or down; messages wait and are retried.',['To make it faster for one request.','Not the main reason.'],['To save storage.','No.']),
Q('What is a dead-letter queue?','Where messages go after failing a set number of times, so they can be inspected instead of retried forever.',['A deleted queue.','No.'],['A FIFO queue.','Different feature.']),
Q('What is the visibility timeout?','How long a received message is hidden from other consumers while one processes it.',['How long a message lives.','That is retention.'],['The send delay.','No.']),
Q('SQS standard queues can deliver a message twice. What must your consumer be?','Idempotent: processing the same message twice has the same result as once.',['Faster.','No.'],['Single-threaded.','Does not fix duplicates.']),
Q('One event must reach email, SMS and an audit queue. What pattern?','SNS topic fan-out to several subscriptions (for example SQS queues).',['Three API calls in the app.','Couples the app.'],['One queue read by all three.','Each message goes to only one consumer.']),
Q('How do you delete a message after processing?','Call DeleteMessage with its receipt handle.',['It disappears when read.','It comes back after the visibility timeout.'],['Purge the queue.','Deletes everything.'])));

add('DynamoDB: keys, access patterns and capacity','aws-dynamodb',T('DynamoDB','Cloud engineer',
Q('What is the partition key for?','DynamoDB uses it to spread items across partitions; you query by it.',['Sorting only.','That is the sort key.'],['Encryption.','No.']),
Q('How do you design a DynamoDB table?','Start from the access patterns (the queries the app needs) and choose keys and indexes for them.',['Copy the SQL schema.','Usually wrong for DynamoDB.'],['Add indexes later as needed.','Plan first.']),
Q('Query vs Scan?','Query reads items for one partition key; Scan reads the whole table and is slow and costly.',['They are the same.','No.'],['Scan is faster.','No.']),
Q('You need to look up appointments by clinicId and date and also by patientId. What helps?','A global secondary index for the second pattern.',['A second table copied by hand.','An index does this.'],['A Scan with a filter.','Costly.']),
Q('On-demand vs provisioned capacity?','On-demand charges per request with no planning; provisioned is cheaper for steady, predictable load.',['On-demand is always cheaper.','Not for steady load.'],['Provisioned has no limits.','It throttles.'])));

add('CloudFormation and infrastructure as code','aws-iac',T('Infrastructure as code','Cloud engineer',
Q('Why define infrastructure as code?','It is reviewed in PRs, repeatable in every environment, and changes are tracked and reversible.',['It is faster to click.','Not repeatable.'],['Only for big companies.','No.']),
Q('What is a CloudFormation change set?','A preview of what a stack update will create, change or replace before you apply it.',['A Git commit.','No.'],['A rollback.','No.']),
Q('A template update would REPLACE the database. What do you do?','Stop, check why (a changed immutable property), protect the data (DeletionPolicy/snapshot) and change the plan.',['Apply it quickly.','Data loss.'],['Delete the stack.','Worse.']),
Q('Which tool checks a template for errors before deploy?','cfn-lint',['pytest','Tests code.'],['ping','No.']),
Q('Terraform vs CloudFormation in one line?','Both are IaC; Terraform works across many clouds and keeps a state file, CloudFormation is AWS-native and AWS keeps the state.',['Terraform is only for Azure.','No.'],['CloudFormation needs a state file you store.','AWS stores it.'])));

add('VPC networking: subnets, routes, security groups','aws-vpc',T('VPC networking','Cloud engineer',
Q('Public vs private subnet?','A public subnet has a route to an Internet Gateway; a private one does not.',['Public subnets are faster.','No.'],['Private subnets have no IPs.','They do.']),
Q('Where should the database go?','A private subnet, reachable only from the app’s security group.',['A public subnet for easy access.','Exposed.'],['Outside the VPC.','No.']),
Q('Security group vs network ACL?','Security groups are stateful and attached to resources; NACLs are stateless rules on a subnet.',['Same thing.','No.'],['NACLs are stateful.','Reversed.']),
Q('Servers in a private subnet need to download updates. What do they use?','A NAT gateway in a public subnet (or VPC endpoints for AWS services).',['A public IP on each.','Makes them public.'],['Nothing works.','No.']),
Q('What does the CIDR 10.0.1.0/24 give you?','256 addresses (AWS reserves 5 per subnet, so 251 usable).',['24 addresses.','No.'],['65,536 addresses.','That is /16.'])));

add('Containers on AWS: ECR and ECS Fargate','aws-ecs',T('Containers on AWS','Cloud engineer',
Q('What is ECR?','A private Docker image registry in AWS.',['A database.','No.'],['A load balancer.','No.']),
Q('What is in an ECS task definition?','The image, CPU and memory, ports, environment, secrets, logging and roles for a container.',['The source code.','The image holds it.'],['Only the name.','No.']),
Q('Task role vs execution role?','The execution role lets ECS pull the image and write logs; the task role is what your app code can do in AWS.',['Same thing.','No.'],['Task role pulls images.','Reversed.']),
Q('Why tag images with the Git commit SHA, not latest?','You always know which code runs and can roll back to an exact version.',['latest is faster.','No.'],['AWS requires it.','Good practice, not required.']),
Q('Fargate vs EC2 launch type?','Fargate runs containers without managing servers; EC2 gives control and can be cheaper at scale.',['Fargate is only for Windows.','No.'],['EC2 has no containers.','It does.'])));

add('CloudWatch: logs, metrics and alarms','aws-cloudwatch',T('Monitoring with CloudWatch','Cloud engineer',
Q('A Lambda fails sometimes. Where do you look first?','Its CloudWatch log group, filtered for ERROR around the failure times, and its Errors metric.',['Redeploy it.','Look first.'],['The billing page.','No.']),
Q('What makes a good alarm?','It fires on user impact (error rate, latency, queue age), has a clear owner and a runbook link.',['Alarm on every warning.','Alert fatigue.'],['No alarms; check daily.','Slow.']),
Q('Why use structured (JSON) logs?','You can search and count by field, for example all errors for clinicId=7.',['They are shorter.','Not the reason.'],['CloudWatch needs them.','It does not.']),
Q('Messages in a queue are getting older. Which metric shows it?','ApproximateAgeOfOldestMessage',['CPUUtilization','No.'],['NumberOfEmptyReceives','No.']),
Q('Should logs include patient names or tokens?','No: mask personal data and never log secrets (GDPR and security).',['Yes, for debugging.','No.'],['Only in production.','Worst place.'])));

add('Secrets Manager, Parameter Store and KMS','aws-secrets',T('Secrets and keys','Cloud engineer',
Q('Secrets Manager vs SSM Parameter Store?','Both store config; Secrets Manager adds rotation and is meant for secrets, Parameter Store is simpler and cheaper for settings.',['Same thing.','No.'],['Parameter Store cannot encrypt.','SecureString does.']),
Q('A password was committed to Git. First step?','Rotate it immediately; then remove it from code and history and move it to a secret store.',['Delete the commit only.','It may already be copied.'],['Make the repo private.','Not enough.']),
Q('What does KMS do?','Manages encryption keys and controls who may use them, with every use logged in CloudTrail.',['Stores passwords in plain text.','No.'],['Runs servers.','No.']),
Q('How does the app read the secret?','Its IAM role allows secretsmanager:GetSecretValue on that one secret; the code fetches it at runtime.',['An env var in the Dockerfile.','Ends up in the image.'],['Read it from the README.','No.'])));

add('CI/CD to AWS with GitHub Actions and OIDC (no stored keys)','aws-oidc',T('Deploy from GitHub safely','Cloud engineer',
Q('Why use OIDC instead of storing AWS keys in GitHub secrets?','GitHub gets short-lived credentials for one role; no long-lived key can leak.',['OIDC is faster.','Security is the point.'],['Keys are not allowed.','They are, but risky.']),
Q('What must the role’s trust policy check?','The token audience sts.amazonaws.com and the sub claim, limited to your repo and branch (for example repo:owner/name:ref:refs/heads/main).',['Nothing.','Any repo could deploy.'],['Only the account id.','Too wide.']),
Q('Which permission does the workflow need for OIDC?','permissions: id-token: write',['contents: write','Not for OIDC.'],['actions: admin','Not a thing.']),
Q('What should run before deploy in the pipeline?','Tests, lint, and a security scan; deploy only from main after they pass.',['Nothing; deploy fast.','Risky.'],['Manual approval only.','Still needs tests.'])));

add('Cost control: Free Tier, Budgets and tagging','aws-cost',T('Cloud cost','Cloud engineer',
Q('First thing to set up in any new AWS account?','A budget with an email alert at a low amount, plus MFA on the root user.',['A big EC2 instance.','Costs money.'],['Nothing.','Bills surprise people.']),
Q('Why tag resources (team, env, project)?','To see cost by team or project and find forgotten resources.',['Tags make resources faster.','No.'],['AWS requires them.','Not required.']),
Q('Common causes of a surprise bill?','Forgotten instances, NAT gateways, unattached volumes and IPs, data transfer and logs kept forever.',['S3 GET requests from one user.','Tiny.'],['IAM users.','Free.']),
Q('How does the Seravyn cloud lab cost €0?','Everything runs in LocalStack inside your own Codespace; no AWS account or card is used.',['It uses AWS Free Tier.','No account is needed.'],['AWS gives students unlimited use.','No.']),
Q('Reserved/Savings Plans make sense when?','You have steady usage you will keep for 1–3 years.',['For a weekend test.','No.'],['Never.','They save a lot at steady load.'])));

add('Well-Architected Framework and high availability','aws-wa',T('Well-Architected design','Cloud architect',
Q('Name the six pillars.','Operational excellence, security, reliability, performance efficiency, cost optimisation, sustainability.',['Speed, size, price.','No.'],['Only security and cost.','Six.']),
Q('Design for a clinic booking API that must survive one AZ failing?','Load balancer across two AZs, containers or Lambda in both, RDS Multi-AZ, health checks and alarms.',['One large server.','Single point of failure.'],['Two servers in one AZ.','The AZ fails.']),
Q('RTO vs RPO?','RTO: how long you can be down. RPO: how much data (time) you can lose.',['Same thing.','No.'],['RPO is cost.','No.']),
Q('Backups exist. What proves they work?','Regularly restoring them in a test and timing it against the RTO.',['They exist.','Untested backups fail.'],['AWS guarantees it.','You must test.'])));
})();
