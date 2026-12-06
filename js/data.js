// Sample content for the prototype. Everything here is illustrative.
window.SC = window.SC || {};

SC.tracks = {
  frontend: {
    name: 'Frontend Developer',
    stations: [
      { t: 'HTML and accessible markup', h: 8, proof: 'Rebuild your college notice board page with semantic tags and a 100 Lighthouse accessibility score.' },
      { t: 'CSS layout: flexbox and grid', h: 10, proof: 'A responsive timetable that works at 360px and 1440px.' },
      { t: 'JavaScript fundamentals', h: 16, proof: '30 small exercises: arrays, closures, promises, DOM events.' },
      { t: 'Git and GitHub workflow', h: 5, proof: 'Open a pull request with a review on a friend\'s repo.' },
      { t: 'React components and state', h: 18, proof: 'A study-planner app with add, edit, delete and filters.' },
      { t: 'Fetching data from APIs', h: 10, proof: 'Add a public weather or quotes API with loading and error states.' },
      { t: 'Testing and performance', h: 10, proof: 'Five component tests and a page under 2 s on 3G throttling.' },
      { t: 'Portfolio and deployment', h: 8, proof: 'Deploy two projects with READMEs and a short demo video.' }
    ]
  },
  backend: {
    name: 'Backend Developer',
    stations: [
      { t: 'Python or Java fundamentals', h: 14, proof: 'Solve 25 problems covering strings, maps and recursion.' },
      { t: 'HTTP and REST design', h: 8, proof: 'Write the API spec for a library-issue system: 8 endpoints, status codes.' },
      { t: 'SQL and database indexing', h: 12, proof: 'Design a schema for hostel allotment and explain two indexes.' },
      { t: 'Build an API with a framework', h: 18, proof: 'FastAPI or Spring Boot CRUD service with validation.' },
      { t: 'Auth: sessions and tokens', h: 8, proof: 'Add sign-up, login and role-based access to your API.' },
      { t: 'Testing and logging', h: 10, proof: '80% test coverage on the service layer, structured logs.' },
      { t: 'Docker and deployment', h: 10, proof: 'Containerise the API and deploy it with a managed database.' },
      { t: 'System design basics', h: 12, proof: 'Explain caching, queues and scaling for a URL shortener.' }
    ]
  },
  data: {
    name: 'Data and ML Engineer',
    stations: [
      { t: 'Python for data', h: 10, proof: 'Clean a messy CSV of exam results with pandas.' },
      { t: 'Statistics essentials', h: 12, proof: 'Explain mean vs median, variance and a p-value on your dataset.' },
      { t: 'SQL for analysis', h: 10, proof: '15 queries with GROUP BY, window functions and joins.' },
      { t: 'Visualisation and storytelling', h: 8, proof: 'A five-chart notebook answering one clear question.' },
      { t: 'Classical machine learning', h: 18, proof: 'Train and compare three models with cross-validation.' },
      { t: 'Prompting and LLM apps', h: 12, proof: 'A notes Q&A tool with a prompt you iterated on five times.' },
      { t: 'Model evaluation', h: 8, proof: 'An eval set of 30 cases and a written error analysis.' },
      { t: 'Capstone and write-up', h: 14, proof: 'A public project with a blog-style report.' }
    ]
  },
  devops: {
    name: 'Cloud and DevOps Engineer',
    stations: [
      { t: 'Linux and the shell', h: 10, proof: 'Write five bash scripts that automate your lab chores.' },
      { t: 'Networking basics', h: 8, proof: 'Explain DNS, TCP, ports and HTTPS with a packet capture.' },
      { t: 'Git and branching', h: 5, proof: 'Run a feature-branch workflow with protected main.' },
      { t: 'Docker containers', h: 12, proof: 'Containerise a two-service app with compose.' },
      { t: 'CI/CD pipelines', h: 10, proof: 'GitHub Actions: lint, test and build on every push.' },
      { t: 'Cloud fundamentals', h: 14, proof: 'Deploy a static site and an API on a free cloud tier.' },
      { t: 'Infrastructure as code', h: 12, proof: 'Recreate your setup with Terraform from scratch.' },
      { t: 'Monitoring and incidents', h: 8, proof: 'Add uptime checks and write one mock post-mortem.' }
    ]
  }
};

// Each option adds points to tracks: f=frontend b=backend d=data o=devops
SC.quiz = [
  { q: 'Which task sounds most fun on a Saturday?', o: [
    ['Making a page look and feel great', { f: 3 }], ['Designing how data is stored and served', { b: 3 }],
    ['Finding a pattern hidden in a spreadsheet', { d: 3 }], ['Automating something so it runs itself', { o: 3 }] ] },
  { q: 'What does this return in JavaScript: typeof []', o: [
    ['"array"', {}], ['"object"', { f: 2, b: 1 }], ['"list"', {}], ['undefined', {}] ] },
  { q: 'A query on 1 million rows is slow. First thing you check?', o: [
    ['Whether the filtered column has an index', { b: 3, d: 1 }], ['The server\'s CPU graph', { o: 2 }],
    ['Rewrite it in another language', {}], ['Add more RAM', { o: 1 }] ] },
  { q: 'Which subject did you enjoy most?', o: [
    ['Probability and statistics', { d: 3 }], ['Computer networks', { o: 3 }],
    ['DBMS', { b: 3 }], ['Human-computer interaction', { f: 3 }] ] },
  { q: 'What is the median of 3, 9, 4, 1, 7?', o: [
    ['4', { d: 3 }], ['4.8', {}], ['7', {}], ['9', {}] ] },
  { q: 'Your app works locally but fails on the server. You…', o: [
    ['Compare environment variables and versions', { o: 3, b: 1 }], ['Check the browser console', { f: 2 }],
    ['Read the server logs', { b: 2, o: 1 }], ['Ask a friend', {}] ] },
  { q: 'Pick a project to build next.', o: [
    ['A placement-prep dashboard UI', { f: 3 }], ['An attendance API with roles', { b: 3 }],
    ['A model predicting exam scores', { d: 3 }], ['A one-click deploy pipeline', { o: 3 }] ] },
  { q: 'Which word describes you at hackathons?', o: [
    ['The demo person', { f: 2 }], ['The architect', { b: 2 }], ['The analyst', { d: 2 }], ['The fixer', { o: 2 }] ] }
];

// Offline knowledge base the mentor answers from (keyword-matched, see prompts.js)
SC.kb = [
  { k: ['index', 'indexing', 'b-tree', 'btree'], a: 'An index is a sorted lookup structure (usually a B-tree) the database keeps beside a table, so a WHERE or JOIN on that column can jump to matching rows instead of scanning every row.\n\nThink of it like the index at the back of a textbook.\n\nTrade-off: faster reads, slower writes and more storage. Index columns you filter or join on often; skip tiny tables and low-variety columns like a yes/no flag.\n\nCheck yourself: why would an index on "gender" rarely help?' },
  { k: ['rest', 'api', 'endpoint', 'http'], a: 'REST treats everything as a resource with a URL, and uses HTTP verbs for actions: GET to read, POST to create, PUT/PATCH to update, DELETE to remove.\n\nGood habits: plural nouns (/students/42), correct status codes (201 created, 404 not found, 422 bad input), and no verbs in URLs.\n\nCheck yourself: which status code fits "email already registered"?' },
  { k: ['react', 'state', 'hook', 'usestate'], a: 'State is data a component owns that can change; when it changes, React re-renders. useState gives you the value and a setter.\n\nRule of thumb: keep state as low as possible, lift it up only when two siblings need it, and derive anything you can calculate instead of storing it.\n\nCheck yourself: should a filtered list be state, or derived from the full list and the filter?' },
  { k: ['docker', 'container'], a: 'A container packages your app with its exact runtime and libraries, so it runs the same on your laptop and on the server. A Dockerfile is the recipe, an image is the built result, a container is a running image.\n\nStart with: FROM a slim base, COPY requirements first then code (better caching), and run as a non-root user.\n\nCheck yourself: why copy the dependency file before the source code?' },
  { k: ['overfit', 'overfitting', 'model', 'ml', 'machine learning'], a: 'Overfitting means the model memorised the training data, including its noise, so it scores well in training and badly on new data.\n\nSpot it: big gap between training and validation scores. Fix it: more data, simpler model, regularisation, or cross-validation to choose settings honestly.\n\nCheck yourself: if training accuracy is 99% and validation is 71%, what is your first move?' },
  { k: ['prompt', 'prompting', 'llm', 'chain', 'few-shot', 'few shot'], a: 'A strong prompt has six parts: a role, the context, the task, constraints, an output format and, when the format is tricky, one or two examples.\n\nTechniques that help most for studying:\n- Few-shot: show 1 to 3 examples of the answer you want.\n- Chain of thought: ask for reasoning in steps before the final answer.\n- Structured output: ask for JSON or a table with named fields.\n\nTry it in Prompt studio and watch the score change.' },
  { k: ['interview', 'placement', 'hr', 'resume', 'cv'], a: 'For campus placements, prepare three layers:\n1. Fundamentals: DSA basics, DBMS, OS, networks, OOP.\n2. Your projects: for each, a 60-second story of problem, what you built, the hardest bug and the result with a number.\n3. HR: "tell me about yourself" in 90 seconds, one failure story, why this company.\n\nUse Resume lab to turn each project into one strong bullet.' },
  { k: ['next', 'route', 'roadmap', 'what should', 'stuck', 'plan'], a: '__ROUTE__' },
  { k: ['git', 'github', 'branch', 'merge'], a: 'Work on a branch per feature, commit small with clear messages ("add login form validation"), push, and open a pull request even on solo projects; it builds the habit recruiters look for.\n\nIf a merge conflicts: pull main into your branch, fix the marked lines, test, commit.\n\nCheck yourself: what is the difference between git fetch and git pull?' }
];
