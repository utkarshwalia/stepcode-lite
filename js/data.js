// Platform content: specialisations, StackMaps modules, StackPractice questions,
// the onboarding skill test and ScholarAI's knowledge base. Sample content.
window.SC = window.SC || {};

SC.specs = {
  aiml: {
    name: 'AI/ML Engineer', short: 'AI/ML',
    skills: ['Python', 'Maths for ML', 'Classical ML', 'Deep learning', 'LLM apps'],
    modules: [
      { t: 'Python for data work', s: 0, lessons: ['Lists, dicts and comprehensions', 'NumPy arrays', 'pandas: load, clean, group'], project: 'Clean and analyse a public exam-results dataset' },
      { t: 'Maths you actually need', s: 1, lessons: ['Vectors and matrices', 'Probability and distributions', 'Gradients in one picture'] },
      { t: 'Supervised learning', s: 2, lessons: ['Regression vs classification', 'Train, validation and test splits', 'Metrics: accuracy, F1, RMSE'], project: 'Predict house prices and explain the top features' },
      { t: 'Model evaluation and tuning', s: 2, lessons: ['Cross-validation', 'Overfitting and regularisation', 'Hyperparameter search'] },
      { t: 'Neural networks', s: 3, lessons: ['Perceptron to MLP', 'CNNs for images', 'Training loops in PyTorch'], project: 'Image classifier for crop disease photos' },
      { t: 'Building with LLMs', s: 4, lessons: ['Prompt design and few-shot', 'Retrieval-augmented generation', 'Evaluating LLM output'], project: 'A notes Q&A assistant with an eval set' }
    ]
  },
  cloud: {
    name: 'Cloud Engineer', short: 'Cloud',
    skills: ['Linux and networking', 'AWS core services', 'Serverless', 'Storage and databases', 'Cloud security'],
    modules: [
      { t: 'Linux and networking basics', s: 0, lessons: ['Shell and file system', 'IP, DNS and ports', 'SSH and keys'] },
      { t: 'Compute and regions', s: 1, lessons: ['Regions and availability zones', 'EC2 instances', 'Load balancers and auto scaling'], project: 'Highly available web app across two zones' },
      { t: 'Storage and databases', s: 3, lessons: ['Object storage with S3', 'Managed SQL with RDS', 'Choosing NoSQL'] },
      { t: 'Serverless apps', s: 2, lessons: ['Functions and triggers', 'API gateway', 'Event-driven design'], project: 'Serverless image-resize pipeline' },
      { t: 'Identity and security', s: 4, lessons: ['IAM and least privilege', 'Secrets and encryption', 'Security groups'] },
      { t: 'Cost and architecture', s: 1, lessons: ['Well-architected pillars', 'Cost estimation', 'Backup and disaster recovery'], project: 'Architecture review of a college portal' }
    ]
  },
  devops: {
    name: 'DevOps Engineer', short: 'DevOps',
    skills: ['Linux and shell', 'Git and CI/CD', 'Containers', 'Kubernetes', 'IaC and monitoring'],
    modules: [
      { t: 'Linux and shell scripting', s: 0, lessons: ['Processes and permissions', 'Bash scripting', 'cron and logs'] },
      { t: 'Git and CI pipelines', s: 1, lessons: ['Branching workflows', 'GitHub Actions', 'Test and build stages'], project: 'CI pipeline that lints, tests and builds on every push' },
      { t: 'Containers', s: 2, lessons: ['Dockerfiles', 'Images and layers', 'Compose for multi-service apps'], project: 'Containerise a two-service app' },
      { t: 'Kubernetes', s: 3, lessons: ['Pods and deployments', 'Services and ingress', 'Config and secrets'] },
      { t: 'Infrastructure as code', s: 4, lessons: ['Terraform basics', 'State and modules', 'Plan and apply safely'], project: 'Recreate a staging stack with Terraform' },
      { t: 'Monitoring and incidents', s: 4, lessons: ['Metrics with Prometheus', 'Dashboards and alerts', 'Post-mortems'] }
    ]
  },
  cyber: {
    name: 'Cybersecurity Analyst', short: 'Cyber',
    skills: ['Networking', 'Linux and scripting', 'Web security', 'Cryptography', 'SOC and response'],
    modules: [
      { t: 'Networks for defenders', s: 0, lessons: ['TCP/IP and ports', 'DNS and HTTP', 'Packet capture with Wireshark'] },
      { t: 'Linux and scripting', s: 1, lessons: ['Permissions and users', 'Bash and Python for automation', 'Log files'] },
      { t: 'Web application security', s: 2, lessons: ['OWASP Top 10', 'SQL injection and XSS', 'Secure authentication'], project: 'Find and fix flaws in a deliberately vulnerable app' },
      { t: 'Cryptography essentials', s: 3, lessons: ['Hashing vs encryption', 'Public-key cryptography', 'TLS handshake'] },
      { t: 'SOC operations', s: 4, lessons: ['SIEM and alerts', 'Threat intelligence', 'Triage playbooks'], project: 'Build a detection rule set for brute-force logins' },
      { t: 'Incident response', s: 4, lessons: ['NIST response phases', 'Forensics basics', 'Writing an incident report'], project: 'Incident report from a sample breach log' }
    ]
  },
  fullstack: {
    name: 'Full Stack Developer', short: 'Full stack',
    skills: ['HTML and CSS', 'JavaScript', 'React', 'Node and APIs', 'Databases'],
    modules: [
      { t: 'Semantic HTML and CSS layout', s: 0, lessons: ['Accessible markup', 'Flexbox and grid', 'Responsive design'] },
      { t: 'JavaScript in depth', s: 1, lessons: ['Functions and closures', 'Promises and async/await', 'DOM and events'] },
      { t: 'React applications', s: 2, lessons: ['Components and props', 'State and effects', 'Routing and forms'], project: 'Placement-prep tracker in React' },
      { t: 'APIs with Node', s: 3, lessons: ['Express routing', 'Validation and errors', 'Auth with tokens'], project: 'REST API for a hostel-allotment system' },
      { t: 'Databases', s: 4, lessons: ['Relational modelling', 'SQL joins and indexes', 'ORMs and migrations'] },
      { t: 'Ship it', s: 3, lessons: ['Testing', 'Deployment', 'Performance and monitoring'], project: 'Deploy a full-stack app with a test suite' }
    ]
  }
};
SC.specOrder = ['aiml', 'cloud', 'devops', 'cyber', 'fullstack'];

// StackPractice: [question, options, correct index, skill index]
SC.practice = {
  aiml: [
    ['What does len([1, [2, 3], 4]) return in Python?', ['4', '3', '2', 'Error'], 1, 0],
    ['A model labels all 95 negatives right and misses all 5 positives. Its accuracy is…', ['5%', '50%', '95%', '100%'], 2, 1],
    ['Training accuracy 99%, validation accuracy 70%. This most likely means…', ['Underfitting', 'Overfitting', 'Data leakage is impossible', 'The model is ideal'], 1, 2],
    ['Which metric suits a regression model?', ['F1 score', 'RMSE', 'Recall', 'ROC-AUC'], 1, 2],
    ['Most common activation in hidden layers of modern CNNs?', ['Sigmoid', 'Step', 'ReLU', 'Softmax'], 2, 3],
    ['Giving an LLM a few worked examples inside the prompt is called…', ['Fine-tuning', 'Few-shot prompting', 'Quantisation', 'Distillation'], 1, 4]
  ],
  cloud: [
    ['Default port for HTTPS?', ['80', '22', '443', '8080'], 2, 0],
    ['Which AWS service is object storage?', ['EC2', 'S3', 'RDS', 'IAM'], 1, 1],
    ['AWS Lambda is mainly billed by…', ['Number of servers', 'Requests and compute duration', 'Disk size', 'Flat monthly fee'], 1, 2],
    ['Managed relational database on AWS?', ['DynamoDB', 'RDS', 'S3', 'CloudFront'], 1, 3],
    ['Granting only the permissions a user needs is called…', ['Zero trust', 'Least privilege', 'Defence in depth', 'MFA'], 1, 4],
    ['Spreading instances across availability zones mainly improves…', ['Cost', 'Availability', 'Latency to users', 'Compile speed'], 1, 1]
  ],
  devops: [
    ['Which command lists running processes?', ['ls', 'ps', 'cd', 'pwd'], 1, 0],
    ['Where do GitHub Actions workflows live?', ['/actions', '.github/workflows', '.ci/config', 'docker/'], 1, 1],
    ['Which Dockerfile instruction sets the base image?', ['RUN', 'FROM', 'BASE', 'COPY'], 1, 2],
    ['Smallest deployable unit in Kubernetes?', ['Node', 'Container', 'Pod', 'Service'], 2, 3],
    ['Which Terraform command previews changes?', ['terraform init', 'terraform plan', 'terraform show', 'terraform fmt'], 1, 4],
    ['Prometheus mainly stores…', ['Logs', 'Traces', 'Time-series metrics', 'Container images'], 2, 4]
  ],
  cyber: [
    ['DNS mostly uses which port?', ['21', '53', '110', '443'], 1, 0],
    ['File permission 755 gives the owner…', ['Read only', 'Read and write', 'Read, write and execute', 'Execute only'], 2, 1],
    ['Typing \' OR 1=1 -- into a login box tests for…', ['XSS', 'CSRF', 'SQL injection', 'Clickjacking'], 2, 2],
    ['The main defence against stored XSS is…', ['Output encoding', 'Longer passwords', 'A firewall', 'HTTPS'], 0, 2],
    ['Which of these is a hash, not encryption?', ['AES-256', 'RSA', 'SHA-256', 'ChaCha20'], 2, 3],
    ['First phase of the NIST incident response cycle?', ['Detection', 'Containment', 'Preparation', 'Recovery'], 2, 4]
  ],
  fullstack: [
    ['Which CSS declaration creates a flex container?', ['position: flex', 'display: flex', 'flex: 1', 'float: flex'], 1, 0],
    ['typeof null in JavaScript is…', ['"null"', '"undefined"', '"object"', '"number"'], 2, 1],
    ['[1, 2, 3].map(x => x * 2) returns…', ['[2, 4, 6]', '6', '[1, 2, 3, 2]', 'undefined'], 0, 1],
    ['React hook for side effects such as fetching data?', ['useState', 'useMemo', 'useEffect', 'useRef'], 2, 2],
    ['HTTP status code for "resource created"?', ['200', '201', '204', '301'], 1, 3],
    ['SQL clause that filters groups after GROUP BY?', ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'], 1, 4]
  ]
};

// Onboarding: interests, then a short skill test that scores each specialisation.
SC.interests = [
  ['ai', 'AI and machine learning', { aiml: 3 }], ['data', 'Working with data', { aiml: 2, cloud: 1 }],
  ['cloud', 'Cloud and servers', { cloud: 3, devops: 1 }], ['auto', 'Automating things', { devops: 3 }],
  ['sec', 'Security and hacking', { cyber: 3 }], ['web', 'Building websites and apps', { fullstack: 3 }],
  ['ui', 'Design and user experience', { fullstack: 2 }], ['net', 'Networks', { cyber: 1, cloud: 2 }]
];
SC.skillTest = [
  ['What is 10 in binary?', ['1010', '1100', '1001', '0110'], 0, {}],
  ['Fastest structure to look up a value by key?', ['Linked list', 'Hash map', 'Sorted array', 'Stack'], 1, {}],
  ['Users in Europe find your site slow; users in India do not. What helps most?', ['A bigger database', 'A CDN or a nearer region', 'More RAM on your laptop', 'Shorter URLs'], 1, { cloud: 2 }],
  ['A login form accepts \' OR 1=1 -- as a password. This is…', ['A UI bug', 'SQL injection', 'A slow query', 'Normal'], 1, { cyber: 2 }],
  ['Predicting a house price from its size is which kind of problem?', ['Classification', 'Clustering', 'Regression', 'Sorting'], 2, { aiml: 2 }],
  ['What makes an app run the same on every machine?', ['A container image', 'A bigger CPU', 'A README', 'A VPN'], 0, { devops: 2 }],
  ['Which language runs natively in the browser?', ['Python', 'Java', 'JavaScript', 'C++'], 2, { fullstack: 2 }],
  ['A query on a million rows is slow. First check?', ['An index on the filtered column', 'Buy a new laptop', 'Rewrite in another language', 'Delete old rows'], 0, { fullstack: 1, cloud: 1 }]
];

// ScholarAI doubt answers (offline retrieval). k = keywords.
SC.kb = [
  { k: ['overfit', 'overfitting', 'regularis', 'regulariz'], a: 'Overfitting means the model memorised the training data, noise included, so it scores high in training and low on new data.\n\nSpot it: a big gap between training and validation scores. Fix it: more data, a simpler model, regularisation, or cross-validation to pick settings honestly.\n\nCheck: training 99%, validation 71%. What is your first move?' },
  { k: ['index', 'indexing', 'b-tree'], a: 'An index is a sorted lookup structure, usually a B-tree, that lets a WHERE or JOIN jump to matching rows instead of scanning the whole table.\n\nTrade-off: faster reads, slower writes, more storage. Index columns you filter or join on often.\n\nCheck: why would an index on a yes/no column rarely help?' },
  { k: ['rest', 'api', 'endpoint', 'status code'], a: 'REST models everything as a resource with a URL and uses HTTP verbs for actions: GET reads, POST creates, PUT/PATCH updates, DELETE removes.\n\nUse plural nouns (/students/42) and honest status codes: 201 created, 404 not found, 422 invalid input.\n\nCheck: which status code fits "email already registered"?' },
  { k: ['docker', 'container', 'image'], a: 'A container packages your app with its exact runtime and libraries so it runs the same everywhere. A Dockerfile is the recipe, an image is the built result, a container is a running image.\n\nTip: copy the dependency file before the source code so the install layer is cached.\n\nCheck: why does that ordering speed up rebuilds?' },
  { k: ['kubernetes', 'k8s', 'pod'], a: 'Kubernetes runs containers across many machines. A Pod is one or more containers that share a network; a Deployment keeps the right number of Pods running; a Service gives them a stable address.\n\nCheck: what happens to a Deployment\'s Pods if one node dies?' },
  { k: ['sql injection', 'injection', 'xss', 'owasp'], a: 'Injection happens when user input is treated as code. SQL injection is fixed with parameterised queries; XSS is fixed by encoding output before it reaches the page.\n\nNever build a query by joining strings with user input.\n\nCheck: why does input validation alone not stop XSS?' },
  { k: ['hash', 'encrypt', 'encryption', 'crypto'], a: 'Encryption is reversible with a key; hashing is one-way. Store passwords as salted, slow hashes (bcrypt or Argon2), never encrypted.\n\nCheck: why should a password hash be slow on purpose?' },
  { k: ['s3', 'lambda', 'serverless', 'aws', 'cloud'], a: 'Serverless means you deploy functions and the provider runs, scales and bills them per request and duration. It suits spiky, event-driven work; long-running or very steady workloads are often cheaper on containers or VMs.\n\nCheck: name one event that could trigger a function in an image-upload app.' },
  { k: ['react', 'state', 'hook', 'useeffect', 'usestate'], a: 'State is data a component owns that can change; changing it re-renders the component. useEffect runs side effects such as fetching after render.\n\nKeep state as low as possible and derive what you can calculate.\n\nCheck: should a filtered list be state, or derived from the list and the filter?' },
  { k: ['prompt', 'llm', 'few-shot', 'rag', 'retrieval'], a: 'A strong prompt has a role, context, one clear task, constraints, an output format and, when the format is tricky, an example.\n\nRAG retrieves relevant documents first and puts them in the prompt, so the model answers from facts it was given instead of memory.\n\nCheck: what should the prompt tell the model to do when the retrieved context is not enough?' },
  { k: ['placement', 'interview', 'resume', 'hr'], a: 'Prepare three layers for placements:\n1. Fundamentals: DSA, DBMS, OS, networks, OOP.\n2. Your projects: a 60-second story each, with the hardest bug and a measurable result.\n3. HR: a 90-second introduction and one failure story.\n\nStart a mock interview here: type "mock interview".' }
];

// Mock interview bank: [question, keywords a good answer mentions]
SC.mock = {
  aiml: [['Explain the bias-variance trade-off.', ['bias', 'variance', 'overfit', 'underfit', 'complex']], ['How would you handle an imbalanced dataset?', ['resampl', 'oversampl', 'undersampl', 'smote', 'weight', 'f1', 'recall', 'precision']], ['What is retrieval-augmented generation?', ['retriev', 'context', 'document', 'embedding', 'vector']]],
  cloud: [['How would you make a web app highly available?', ['zone', 'load balancer', 'auto scal', 'replica', 'health']], ['When would you choose serverless over a VM?', ['event', 'spiky', 'scale', 'cost', 'manage']], ['How do you secure an S3 bucket?', ['private', 'policy', 'iam', 'encrypt', 'public access']]],
  devops: [['Walk me through a CI/CD pipeline you would build.', ['build', 'test', 'lint', 'deploy', 'artifact', 'stage']], ['Difference between a container and a VM?', ['kernel', 'lightweight', 'hypervisor', 'isolation', 'image']], ['How would you roll back a bad deployment?', ['rollback', 'previous', 'version', 'blue', 'canary', 'feature flag']]],
  cyber: [['How do you prevent SQL injection?', ['parameter', 'prepared', 'orm', 'validat', 'least privilege']], ['Walk me through the phases of incident response.', ['prepar', 'detect', 'contain', 'eradicat', 'recover', 'lesson']], ['Hashing vs encryption?', ['one-way', 'reversible', 'key', 'salt', 'password']]],
  fullstack: [['What happens when you type a URL and press Enter?', ['dns', 'tcp', 'tls', 'request', 'render', 'html']], ['How does React decide what to re-render?', ['state', 'props', 'virtual dom', 'reconcil', 'diff']], ['How would you design an API for hostel allotment?', ['resource', 'post', 'get', 'status', 'auth', 'validat']]]
};

// Hiring partners and posts (fictional sample companies)
SC.companies = ['Nimbus Cloudworks', 'Kavach Labs', 'Arcbyte Analytics', 'Pipeline Forge', 'Loomstack'];
SC.seedPosts = [
  { id: 'p1', company: 'Nimbus Cloudworks', title: 'Cloud Intern', type: 'Internship', spec: 'cloud', skills: ['AWS core services', 'Linux and networking'], min: 55, pay: 25000, openings: 10 },
  { id: 'p2', company: 'Nimbus Cloudworks', title: 'Associate Cloud Engineer', type: 'Job', spec: 'cloud', skills: ['AWS core services', 'Cloud security', 'Serverless'], min: 65, pay: 800000, openings: 3 },
  { id: 'p3', company: 'Kavach Labs', title: 'SOC Analyst Intern', type: 'Internship', spec: 'cyber', skills: ['SOC and response', 'Networking'], min: 50, pay: 20000, openings: 4 },
  { id: 'p4', company: 'Arcbyte Analytics', title: 'ML Engineer', type: 'Job', spec: 'aiml', skills: ['Classical ML', 'Python', 'LLM apps'], min: 65, pay: 900000, openings: 2 },
  { id: 'p5', company: 'Pipeline Forge', title: 'DevOps Engineer', type: 'Job', spec: 'devops', skills: ['Containers', 'Git and CI/CD', 'Kubernetes'], min: 60, pay: 750000, openings: 2 },
  { id: 'p6', company: 'Loomstack', title: 'Full Stack Intern', type: 'Internship', spec: 'fullstack', skills: ['React', 'Node and APIs'], min: 50, pay: 18000, openings: 5 }
];
SC.faculty = ['Dr. Meera Iyer', 'Prof. Rahul Sen', 'Dr. Kavita Nair', 'Prof. Arjun Das'];
SC.uniName = 'Shri Vidya Institute of Technology';
SC.PRICE_PER_STUDENT = 1500;
SC.FEE = 0.0433;
SC.AGENCY = 0.0833;
