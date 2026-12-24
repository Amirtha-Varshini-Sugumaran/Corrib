/* Seravyn study guide. Only the learning sites Amirtha chose. Each topic goes from basics to production,
   then points to the Seravyn work that proves it. Own lessons (data/learn-gaps.js) fill the gaps. */
(function(){const S=window.SVL;if(!S)return;
S.site('os',{n:'OS Visualized',b:'https://os-visualized.vercel.app/#/',x:'/1'});
S.site('algo',{n:'Algo Lab',b:'https://byte-sized-algorithms.vercel.app/#/',x:'/1'});
S.site('csvl',{n:'CS Visual Lab',b:'https://cs-visual-lab.vercel.app/modules/'});
S.site('sql',{n:'Well-Structured Queries',b:'https://well-structured-queries.vercel.app/',x:'/1'});
S.site('sec',{n:'Well-Kept Secrets',b:'https://well-kept-secrets.vercel.app/#/',x:'/1'});
S.site('sys',{n:'learnsystem.design',b:'https://learnsystem.design/learn/',x:'/'});
S.site('ml',{n:'ML Visualizer',b:'https://ml-visualiser.vercel.app/'});
S.site('nn',{n:'Neural Visualizer',b:'https://neural-visualizer-ruby.vercel.app/'});
S.site('tf',{n:'Interactive Transformer',b:'https://interactive-transformer.vercel.app/'});
S.site('aws',{n:'LabEx AWS',b:'https://labex.io/courses/'});

S.gtrack({id:'g-comp',title:'How a computer works',why:'The base under everything: bits, the CPU, memory and caches. Interviewers ask "what happens when…" questions that start here.',
 stages:[['Basics',[['csvl','1-1-logic-gates','Transistors and logic gates'],['csvl','1-5-binary-arithmetic','Binary arithmetic'],['csvl','1-6-floating-point','Floating point','Why 0.1 + 0.2 is not 0.3, and why money uses BigDecimal in Java']]],
 ['Core',[['csvl','2-1-isa','Instruction set architecture'],['csvl','2-3-pipelining','Pipelining'],['csvl','2-5-cache','Cache hierarchy'],['csvl','2-6-cache-simulator','CPU cache simulator']]],
 ['Production level',[['csvl','2-8-virtual-memory','Virtual memory and the TLB'],['csvl','2-9-memory-ordering','Memory ordering and barriers','Background for Java volatile and the memory model'],['csvl','10-1-gpu-vs-cpu','GPU vs CPU','Why models train on GPUs']]]],
 practise:[['CS foundation skill tests','tab','skills'],['Daily plan','tab','practice']]});

S.gtrack({id:'g-os',title:'Operating systems and Linux',why:'Processes, threads, memory and files. You need this for Linux support work, Java concurrency, Docker and finding problems in production.',
 stages:[['Basics',[['os','what-is-an-os','What is an OS'],['os','booting','Booting'],['os','user-kernel-mode','User and kernel mode'],['os','system-calls','System calls'],['os','what-is-a-process','What is a process'],['os','process-states','Process states']]],
 ['Core',[['os','context-switching','Context switching'],['os','threads-vs-processes','Threads vs processes'],['os','scheduling-basics','CPU scheduling basics'],['os','round-robin-priority','Round robin and priority'],['os','race-conditions','Race conditions'],['os','locks','Locks'],['os','semaphores','Semaphores'],['os','deadlock-conditions','Deadlock conditions'],['os','address-spaces','Address spaces'],['os','paging','Paging'],['os','page-replacement','Page replacement'],['os','files-directories','Files and directories']]],
 ['Production level',[['os','multicore-thread-pools','Multicore and thread pools','Java ExecutorService works this way'],['os','ipc','Inter-process communication'],['os','thrashing','Thrashing','A slow server with full memory'],['os','journaling','Journaling file systems'],['os','access-control','Access control','File permissions in Linux'],['os','containers','Containers','What Docker really is'],['os','virtual-machines','Virtual machines','What an EC2 instance is'],['os','life-of-a-program','Life of a program'],['csvl','3-10-boot','Linux boot sequence'],['csvl','3-11-containers','Containers and namespaces']]]],
 practise:[['Seravyn lesson: Linux shell and logs','course','c-linux'],['Lab: Linux terminal','lab','l-term'],['Work tasks','tab','work']]});

S.gtrack({id:'g-dsa',title:'Data structures and algorithms',why:'Coding interview rounds in Irish companies test these. Learn the idea visually, then solve it in Java or Python.',
 stages:[['Basics',[['algo','big-o','Big-O notation'],['csvl','4-14-complexity','Complexity analysis'],['algo','hash-tables','Hash tables','HashMap in Java, dict in Python'],['csvl','4-2-binary-search','Binary search'],['csvl','4-1-sorting','Sorting algorithms']]],
 ['Core',[['algo','two-pointers','Two pointers'],['algo','binary-search-trees','Binary search trees'],['csvl','4-4-trees','Trees: BST, AVL, red-black','Java TreeMap is a red-black tree'],['csvl','4-6-heaps','Heaps and priority queues'],['algo','tries','Tries'],['csvl','4-8-graph-traversal','Graphs: BFS and DFS'],['algo','breadth-first-search','Breadth-first search, step by step']]],
 ['Interview level',[['algo','lru-cache','LRU cache','A classic interview question'],['csvl','4-11-topological-sort','Topological sort','Build order, task dependencies'],['csvl','4-9-shortest-path','Dijkstra and Bellman-Ford'],['csvl','4-13-union-find','Union-Find'],['algo','memoization','Memoization'],['csvl','4-12-dynamic-programming','Dynamic programming'],['csvl','4-15-string-matching','String matching'],['algo','https://byte-sized-algorithms.vercel.app/','Algo Lab practice, cheatsheets and challenges','Open the menu at the top to drill each topic']]]],
 practise:[['Interview: coding rounds','tab','interview'],['Skill tests','tab','skills']]});

S.gtrack({id:'g-sql',title:'SQL and databases',why:'Every role on your CVs uses SQL: Spring Boot apps, data pipelines and support queries. Go all the way to indexes and safe schema changes.',
 stages:[['Basics',[['sql','app-db','How apps talk to databases'],['sql','tables','Tables, rows and columns'],['sql','select','SELECT'],['sql','where','Filtering with WHERE'],['sql','order-limit','ORDER BY and LIMIT'],['sql','null','NULL'],['sql','keys','Keys and relationships'],['sql','inner-join','INNER JOIN'],['sql','left-join','LEFT JOIN'],['sql','aggregates','COUNT, SUM, AVG, MIN, MAX'],['sql','group-by','GROUP BY']]],
 ['Core',[['sql','where-having','WHERE vs HAVING'],['sql','left-join-where','The WHERE that undoes a LEFT JOIN'],['sql','exists','EXISTS and NOT EXISTS'],['sql','query-order','The order a query runs in'],['sql','subquery','Subqueries'],['sql','cte','CTEs'],['sql','window-vs-group','Windows vs GROUP BY'],['sql','ranking','ROW_NUMBER, RANK, DENSE_RANK'],['sql','top-n','Top N per group'],['sql','running-totals','Running totals'],['sql','changing-data','INSERT, UPDATE, DELETE'],['sql','constraints','Keys and constraints'],['sql','foreign-keys','Foreign keys and cascades'],['sql','normalization','Normalization'],['sql','many-to-many','One-to-many and many-to-many']]],
 ['Production level',[['sql','transactions','Transactions'],['sql','index-basics','How an index works'],['sql','composite-index','Composite indexes'],['sql','query-plan','Reading a query plan'],['sql','sql-injection','SQL injection and parameters'],['sql','n-plus-one','N+1 queries','The most common Hibernate bug'],['sql','pagination','Pagination that holds up'],['sql','two-users','Two users at once'],['sql','live-schema','Changing a live schema'],['sql','denormalize','When to denormalize'],['csvl','6-2-bplus-tree','B+ tree indexing'],['csvl','6-3-lsm','LSM trees']]]],
 practise:[['Seravyn lesson: Spring Boot and Hibernate','course','c-spring'],['Work tasks','tab','work'],['GitHub tickets','tab','interview']]});

S.gtrack({id:'g-web',title:'Networks and the web',why:'What happens between a browser and your Spring Boot or React app. Support work needs this too: DNS, HTTPS and certificates break often.',
 stages:[['Basics',[['csvl','8-1-osi','OSI and TCP/IP model'],['sec','http-in-the-clear','HTTP in the clear'],['sec','dns','DNS: the internet’s phone book'],['csvl','8-3-tcp','TCP flow control']]],
 ['Core',[['sec','certificates','Certificates and authorities'],['sec','tls-handshake','The TLS 1.3 handshake'],['sec','sessions-cookies','Sessions and cookies'],['sec','oauth','Log in with Google (OAuth)','Firebase login and SSO work like this'],['csvl','12-10-event-loop','JavaScript event loop','How React apps run in the browser']]],
 ['Production level',[['sys','edge-and-networking/cdns-and-edge-caching','CDNs and edge caching'],['sys','edge-and-networking','Edge and networking module','DNS failover, connection pools'],['sec','ssl-stripping','SSL stripping and HSTS']]]],
 practise:[['Work tasks','tab','work'],['Interview','tab','interview']]});

S.gtrack({id:'g-sec',title:'Security',why:'Banks and booking sites (Nimbrel, Talvessa) care a lot about this. Learn how logins, passwords and attacks work, and how to defend.',
 stages:[['Basics',[['sec','what-runs-on-crypto','What runs on cryptography'],['sec','security-goals','What “secure” means'],['sec','hashing','Hash functions'],['sec','password-storage','Storing and cracking passwords'],['sec','phishing-2fa','Phishing and two-factor','Support teams see this every week']]],
 ['Core',[['sec','keys-brute-force','Keys and brute force'],['sec','key-exchange','Diffie–Hellman key exchange'],['sec','rsa','RSA step by step'],['sec','signatures','Digital signatures','How JWTs are signed'],['sec','passkeys','Passkeys'],['sec','sql-injection','SQL injection'],['sec','xss','Cross-site scripting']]],
 ['Production level',[['sec','supply-chain','Supply-chain attacks','Why Dependabot matters'],['sec','ransomware','Ransomware meets the real world'],['sec','one-bad-update','One bad update'],['sec','anatomy-of-a-breach','Anatomy of a breach'],['sec','prompt-injection','Prompt injection','Must-know for AI engineers'],['sec','ai-agents','AI agents with keys'],['sec','guarding-models','Guarding the models']]]],
 practise:[['Work tasks','tab','work'],['Skill tests','tab','skills']]});

S.gtrack({id:'g-sd',title:'System design',why:'Mid and senior interviews have a design round. Learn each part with a simulator, then answer real interview questions by level.',
 stages:[['Basics',[['sys','scaling-a-service/load-balancing','Load balancing'],['sys','scaling-a-service/caching','Caching and eviction'],['sys','databases-and-replication/replication-and-lag','Replication and lag'],['sys','queues-and-streams/queues-as-buffers','Queues as buffers']]],
 ['Core',[['sys','scaling-a-service/consistent-hashing','Consistent hashing'],['sys','databases-and-replication/partitioning','Partitioning (sharding)'],['sys','rate-limiting-and-backpressure/rate-limiting-algorithms','Rate limiting'],['sys','observability','Observability','Latency, tracing, alerts'],['csvl','14-2-circuit-breaker','Circuit breaker']]],
 ['Production and interview',[['sys','consensus-and-coordination/raft','Raft consensus'],['sys','distributed-transactions','Distributed transactions','Sagas, idempotency keys, outbox'],['sys','storage-engines','Storage engines'],['sys','design-walkthroughs/url-shortener','Design a URL shortener'],['sys','design-walkthroughs/news-feed','Design a news feed'],['sys','design-walkthroughs/chat-system','Design a chat system'],['sys','https://learnsystem.design/interview/','336 interview questions by level'],['sys','https://learnsystem.design/playground/','30 browser labs']]]],
 practise:[['Interview: design rounds','tab','interview'],['My CV claims','tab','cv']]});

S.gtrack({id:'g-devops',title:'Git, DevOps and CI/CD',why:'Real teams ship through Git branches, pull requests, pipelines and containers. Your chosen sites cover containers and Terraform; Seravyn lessons cover Git and pipelines.',
 stages:[['Basics',[['os','containers','Containers (how they work)'],['csvl','3-11-containers','Containers and namespaces']]],
 ['Core',[['aws','aws-containers-for-beginners','AWS containers: ECR, ECS, Fargate','Free LabEx account'],['aws','terraform-on-aws-for-beginners','Terraform on AWS for beginners']]],
 ['Production level',[['aws','deliver-and-recover-a-container-application-with-aws','Deliver and recover a container app'],['aws','automate-terraform-delivery','Automate Terraform delivery'],['sys','observability','Observability and SLOs']]]],
 practise:[['Seravyn lesson: Git and pull requests','course','c-git'],['Seravyn lesson: Docker and CI/CD','course','c-devops'],['Lab: Git branches','lab','l-git'],['GitHub tickets','tab','interview']]});

S.gtrack({id:'g-aws',title:'AWS cloud',why:'Hands-on AWS labs that run in LabEx’s own cloud. You make a free LabEx account yourself on your own laptop. No AWS account and no card needed. Skip anything that asks to upgrade.',
 stages:[['Basics',[['aws','aws-foundations-for-beginners','AWS foundations'],['aws','aws-s3-for-beginners','S3'],['aws','aws-iam-for-beginners','IAM'],['aws','aws-ec2-and-ebs-for-beginners','EC2 and EBS'],['aws','aws-vpc-for-beginners','VPC']]],
 ['Core',[['aws','aws-rds-for-beginners','RDS (PostgreSQL)'],['aws','aws-lambda-for-beginners','Lambda (Python)'],['aws','aws-api-gateway-and-cognito-for-beginners','API Gateway and Cognito'],['aws','aws-dynamodb-for-beginners','DynamoDB'],['aws','aws-sqs-and-sns-for-beginners','SQS and SNS'],['aws','aws-load-balancing-and-auto-scaling','Load balancing and auto scaling'],['aws','aws-monitoring-and-auditing-for-beginners','CloudWatch and CloudTrail']]],
 ['Production level',[['aws','aws-application-security-for-beginners','KMS, Secrets Manager, WAF'],['aws','aws-cloudformation-for-beginners','CloudFormation'],['aws','build-and-operate-a-web-application-with-aws','Project: build and operate a web app'],['aws','build-and-operate-a-serverless-application-with-aws','Project: serverless app'],['aws','aws-eventbridge-and-step-functions-for-beginners','EventBridge and Step Functions'],['aws','aws-dns-and-content-delivery','Route 53 and CloudFront'],['aws','aws-athena-and-glue-for-beginners','Athena and Glue','Data engineering on AWS'],['aws','aws-bedrock-for-beginners','Bedrock','LLMs on AWS']]]],
 practise:[['Cloud tickets (glenmore-cloud-lab)','tab','interview'],['Cloud skill tests','tab','skills']]});

S.gtrack({id:'g-ml',title:'Machine learning',why:'The base of your AI/ML CV: regression, classification, how a model learns. Play with each one until you can explain it with your hands.',
 stages:[['Basics',[['ml','linear-regression','Linear regression with gradient descent'],['csvl','11-1-perceptron','Perceptron and linear models'],['ml','decision-boundary','Decision boundaries','Classification, like churn or RevivNet']]],
 ['Core',[['csvl','11-3-gradient-descent','Gradient descent variants','SGD, momentum, Adam'],['csvl','16-4-linear-algebra','Linear algebra visualizer'],['nn','https://neural-visualizer-ruby.vercel.app/','Neural Visualizer: ANN on Circle, XOR and Spiral','Change the learning rate, batch size and layers; watch the loss']]],
 ['Production level',[['csvl','13-1-bloom','Bloom filters','Data engineering'],['csvl','13-3-hyperloglog','HyperLogLog'],['csvl','5-8-inverted-index','Inverted index','How search and RAG retrieval start'],['sec','poisoned-models','Poisoned models and data']]]],
 practise:[['Work tasks (AI/ML)','tab','work'],['Skill tests','tab','skills']]});

S.gtrack({id:'g-dl',title:'Deep learning and LLMs',why:'Neural networks, CNNs and transformers: the parts of PyTorch, RAG and LLM work on your CV.',
 stages:[['Basics',[['ml','neural-network','Neural networks: signals moving through'],['csvl','11-2-backpropagation','Backpropagation']]],
 ['Core',[['ml','cnn','CNN visualizer: draw a digit'],['nn','https://neural-visualizer-ruby.vercel.app/','Neural Visualizer: CNN, RNN, LSTM views','Pick the model type at the top left'],['csvl','11-7-transformer','Transformer architecture']]],
 ['Production level',[['tf','?beginner=true#intro','Interactive Transformer, beginner mode','Embedding, attention, MLP, softmax. Needs Chrome or Firefox on your own laptop'],['aws','aws-bedrock-for-beginners','Bedrock: LLMs in a Python app'],['sec','prompt-injection','Prompt injection'],['sec','guarding-models','Guarding the models']]]],
 practise:[['Work tasks (AI/ML)','tab','work'],['Interview','tab','interview']]});

S.gtrack({id:'g-sup',title:'IT and technical support',why:'Your support CV: tickets, accounts, networks, security incidents. The sites cover the "why"; the Seravyn lesson covers the ITSM process.',
 stages:[['Basics',[['os','pressing-a-key','Pressing a key: from keyboard to screen'],['os','booting','Booting','When a laptop will not start'],['sec','phishing-2fa','Phishing and two-factor'],['sec','how-wifi-works','Wi-Fi: radio anyone can hear']]],
 ['Core',[['sec','password-storage','Passwords: how they are stored'],['sec','wpa2','WPA2 and the 4-way handshake'],['sec','dns','DNS problems'],['sec','certificates','Certificate errors']]],
 ['Production level',[['sec','ransomware','Ransomware'],['sec','anatomy-of-a-breach','Anatomy of a breach'],['sec','one-bad-update','One bad update','A real major-incident story'],['sys','observability','Observability and alerts']]]],
 practise:[['Seravyn lesson: the support ticket','course','c-support'],['Work tasks (Support)','tab','work'],['Interview','tab','interview']]});
})();
