// All site copy lives here. Edit this file to change the page.

export const brand = {
  name: 'Agency of One',
  mark: 'A/1',
  person: 'Kevin Kraus',
  email: 'kevin@agency-of-one.dev',
  linkedin: 'https://www.linkedin.com/in/kraus-kevin/',
  cv: 'https://kevinkrs.com',
};

export const hero = {
  title: 'Products are complex.',
  sub: 'Skip finding out yourself.',
  who: "I'm Kevin, a software engineer specialising in architecture and AI engineering. I move products forward, quickly and reliably.",
  skip: 'Go straight to',
  skipLinks: [{ label: 'System design', href: '#sizes' }, { label: 'Case studies', href: '#work' }],
  cue: 'Scroll to take one apart',
};

// One entry per layer of the stack, top to bottom. `points` are numbered 1..3 and match the
// markers drawn on that layer's plate in src/components/Stack.astro.
export const layers = [
  {
    id: 'interface', label: 'Interface', title: 'What people see',
    text: 'The part everyone judges. It has to hold up in every state, on every screen.',
    points: ['Empty, loading, broken: all designed', 'Works on the phone your user actually has', 'Usable without a mouse'],
  },
  {
    id: 'auth', label: 'Auth', title: 'Who gets in',
    text: 'Invisible when it is right, expensive when it is wrong.',
    points: ['Sessions that end, also on a stolen laptop', 'Roles: nobody sees more than they should', 'Lockout and second factor from day one'],
  },
  {
    id: 'server', label: 'Server', title: 'Where the work happens',
    text: 'Every request is checked before it touches your data.',
    points: ['Never trust what a client sends', 'Limits, before one client takes you down', 'Backups you have tested'],
  },
  {
    id: 'models', label: 'Models', title: 'Where it thinks',
    text: 'Fast and wrong, or slow and costly. The craft is the balance between them.',
    points: ['Guardrails in and out: users try everything', 'Queues, so slow answers block nobody', 'Evals and agent review: is it still right?'],
  },
  {
    id: 'cloud', label: 'Cloud', title: 'What keeps it up',
    text: 'As much as your product needs, and no more. It stays up while you sleep.',
    points: ['One machine dies, nobody notices', 'A second zone for the day one goes dark', 'Scales and alerts before users notice'],
  },
  {
    id: 'insights', label: 'Insights', title: 'What it tells you',
    text: 'Every click and every request leaves a trail. It shows what to build next, and what to cut.',
    points: ['Events: what people really do', 'Funnels: where they drop off', 'Traces: where the time goes'],
  },
];

// The last stop of the flight: how one person covers all of these layers.
export const build = {
  title: 'Experience decides. Agents execute.',
  text: 'I set the scope and the architecture, and I review. Agents do the building in between.',
  cue: 'Scroll on: how much of this do you need?',
};

export const close = {
  title: 'Building with AI? I\u00a0make it hold up.', // \u00a0: keeps "I" off the end of a line
  text: "A prototype that won't scale, a system that got hard to change, no clear idea where AI fits: that's when people call me. I shipped enterprise\u2011level agentic pipelines at BCG and co\u2011founded HIVESOUND, a voice assistant for 1,000+ beekeepers. Reach out and skip the mistakes I've already made.",
};

// One product at three sizes. Drawn by src/components/Sizes.astro.
export const sizes = {
  title: 'Now build only what you need',
  text: 'You just saw everything a product can have. Most need far less at the start. Here is one product, a shop with an AI assistant, at three sizes.',
  unit: 'Users',
  situation: 'Situation',
  hint: 'Select any part to see why it is there.',
  skipTitle: 'Left out on purpose',
  instead: 'Instead of',
  change: "I'd change this when",
};
export const stages = [
  { users: '100', lead: 'One server, one database.', body: 'Cheap to run and quick to change. At this size you are still finding out what people want, so speed of change matters most.', skip: ['a second server', 'a queue', 'a cache server', 'an AI gateway', 'microservices', 'Kubernetes'] },
  { users: '10,000', lead: 'Now an outage costs you money.', body: 'So everything the checkout needs exists twice, slow AI work moves out of its way, and both servers share one cache.', skip: ['sharding', 'Kafka', 'microservices', 'a second region'] },
  { users: '10 million', lead: 'Now one database is not enough.', body: 'So the data is split, servers come and go with the load, and changes travel as events. The app is still one codebase.', skip: ['microservices', 'a second region', 'training a large model from scratch'] },
];
// w, h: size of the picture (src/components/PartIcon.astro). s, u: the first and the last size (1 to
// 3) a part is used at. t: what it does, a: the option not taken, b: what would change the decision,
// terms: what engineers call it. A list holds one entry per size.
type Why = { t: string; a: string; b: string; terms?: string[] };
export type Part = { id: string; w: number; h: number; s: number; u?: number; name: string | string[]; sub: string[]; d: Why | (Why | null)[] };
export const parts: Part[] = [
  { id: 'user', w: 64, h: 56, s: 1, name: 'Customers', sub: ['100', '10,000', '10 million'], d: { t: 'The number of users is a rough guide.', a: 'more precise planning up front', b: 'What really decides is requests per second, how much data there is, and what an hour of downtime costs you.' } },
  { id: 'cdn', w: 72, h: 50, s: 2, name: 'CDN', sub: ['', 'images, scripts', 'images, scripts'], d: { terms: ['edge caching'], t: 'Serves images and scripts from a place close to the visitor, so your servers only do the work that needs them.', a: 'letting your own servers send every image', b: 'All your visitors are in one region and the pages are light.' } },
  { id: 'limit', w: 48, h: 56, s: 1, name: 'Rate limiter', sub: ['in the app', 'per visitor', 'per customer'], d: [
    { terms: ['rate limiting'], t: 'Limits logins and AI questions per person. Without it, one script can try passwords all night or run up your AI bill.', a: 'waiting for the first attack', b: 'A second server starts. Then the limit moves in front of both.' },
    { terms: ['rate limiting'], t: 'Stops one visitor or script from using up everything, before the request reaches a server.', a: 'paying for more servers to handle traffic that is not customers', b: 'Real customers run into it. Then the limit is wrong, not the customer.' },
    { terms: ['distributed rate limiting'], t: 'Counts in the shared cache, so all servers agree on who has reached the limit.', a: 'counting on each server, where ten servers let ten times as much through', b: 'The network provider in front of you can do it with the same rules.' },
  ] },
  { id: 'lb', w: 62, h: 62, s: 2, name: 'Load balancer', sub: ['', 'skips dead servers', 'skips dead servers'], d: { terms: ['health checks', 'rolling updates'], t: 'Spreads requests over the servers and stops sending them to one that is down. That is also how updates go out without a break.', a: 'one server with a public address, where every update and every crash is an outage', b: 'You can live with a short outage. Then one server is enough.' } },
  { id: 'server', w: 64, h: 60, s: 1, name: ['Server', 'Servers', 'Servers'], sub: ['runs the whole app', 'stateless, two zones', 'stateless, on demand'], d: [
    { terms: ['modular monolith'], t: 'One codebase, one deployment, with clear modules inside.', a: 'microservices, which add network calls and deployments before they solve anything', b: 'Several teams block each other when they release.' },
    { terms: ['stateless compute', 'two availability zones'], t: 'The servers remember nothing: logins and carts are kept in the database. So any server can answer any request, and one can fail or be updated unnoticed.', a: 'sticky sessions, which tie each customer to one server and log them out when it fails', b: 'Live connections such as chat have to stay on one server. Then those get their own service.' },
    { terms: ['stateless compute', 'autoscaling'], t: 'Because they remember nothing, more copies can start when load rises and stop when it falls.', a: 'paying for peak load all year', b: 'Load is flat. Then a fixed number is cheaper and simpler.' },
  ] },
  { id: 'cache', w: 56, h: 50, s: 1, name: 'Cache', sub: ['in app memory', 'Redis, with TTL', 'Redis cluster'], d: [
    { terms: ['TTL'], t: 'The app remembers product lists for 60 seconds, then asks the database again. Nothing has to be cleared by hand.', a: 'a cache server, which is one more thing to run for 100 people', b: 'A second server starts. Two separate memories could show two different prices.' },
    { terms: ['cache-aside', 'invalidation on write', 'TTL'], t: 'When a product changes, the app deletes its cache entry. A time limit clears whatever was missed. Checkout always takes the price from the database.', a: 'a time limit alone, which shows the old price until it runs out', b: 'Better database indexes already make the pages fast enough. I check that first.' },
    { terms: ['event-driven invalidation', 'TTL with jitter'], t: 'Every product change is an event that deletes the entry. The time limit stays as a safety net and varies a little, so entries never all expire at once and flood the database.', a: 'overwriting entries, where two changes at the same moment can leave the older one behind', b: 'Few requests find their answer in the cache. Then it adds cost and stale data for little relief.' },
  ] },
  { id: 'router', w: 56, h: 60, s: 3, name: 'Shard router', sub: ['', '', 'pools connections'], d: { terms: ['consistent hashing', 'online resharding', 'connection pooling'], t: 'Turns the customer number into a hash, and the hash into a shard. A new shard takes over only its share of the customers: they are copied while the shop keeps running, then the router switches them over. Everyone else stays where they are.', a: 'dividing the customer number by the number of shards, where one more shard moves almost everybody', b: 'One customer outgrows a shard. Then that customer gets their own.' } },
  { id: 'db', w: 64, h: 72, s: 1, u: 2, name: 'Database', sub: ['Postgres', 'Postgres'], d: [
    { terms: ['relational', 'ACID transactions'], t: 'Postgres, a relational database: an order, its payment and the stock change together or not at all. It also holds the AI search, so there is one system to run and back up.', a: 'a document database such as MongoDB. It is flexible, but this data is full of connections, which is what a relational database is built for', b: 'Most of your data has no fixed shape and stands alone, such as logs or sensor readings.' },
    { terms: ['relational', 'ACID transactions'], t: 'Still Postgres. 10,000 users are far from its limits, and the checkout needs its transactions.', a: 'a separate vector database for the AI search, which has to be kept in sync', b: 'Vector search gets slow at your real data size, measured.' },
  ] },
  { id: 'standby', w: 50, h: 56, s: 2, u: 2, name: 'Standby', sub: ['', 'takes over'], d: { terms: ['replication', 'failover'], t: 'A live copy in the second data centre that takes over when the main database fails.', a: 'restoring from backup, which can take hours', b: 'Hours of downtime are acceptable to you. Then backups are enough.' } },
  { id: 'shards', w: 90, h: 60, s: 3, name: 'Database shards', sub: ['', '', 'Postgres, by customer'], d: { terms: ['sharding', 'shard key', 'a standby per shard'], t: 'Each shard holds a share of the customers with all their orders, and has its own standby. More writes mean more shards. The price: stock belongs to no single customer, so it is reserved in a separate step.', a: 'one main database with read copies. It is simpler, but every write still goes through one machine', b: 'All writes fit on one big machine. Then I stay with that, because sharding is hard to undo.' } },
  { id: 'actions', w: 56, h: 44, s: 1, name: 'Actions', sub: ['for people and AI', 'for people and AI', 'for people and AI'], d: [
    { terms: ['shared action layer', 'tool calling'], t: 'Everything the shop can do, such as refunding an order, is written once, together with its rules. The website uses it and the AI uses it, so no rule can hold in one place and be missing in the other.', a: 'giving the AI its own way into the database, where every rule has to be written twice', b: 'The AI only reads and answers. Then it needs no actions.' },
    { terms: ['shared action layer', 'tool calling', 'idempotency'], t: 'Still written once, for the website and the AI. Each action is safe to call twice, because an AI that gets no answer simply tries again.', a: 'a second set of functions made only for the AI, which slowly drifts away from the first', b: 'The AI picks the wrong action too often. Then it gets fewer and clearer ones.' },
    { terms: ['shared action layer', 'MCP', 'agent identity'], t: "Other companies' AI assistants can now use the same actions through a standard interface. Each has its own login and its own limits, like any other user.", a: 'a separate integration for every partner', b: 'No partner asks for it. Then the actions stay internal, and that door stays shut.' },
  ] },
  { id: 'queue', w: 90, h: 36, s: 2, name: ['', 'Queue', 'Event stream'], sub: ['', 'table in Postgres', 'Kafka'], d: [null,
    { terms: ['asynchronous jobs'], t: 'An AI answer takes seconds. It waits here, so nobody\'s checkout waits with it.', a: 'Kafka or another separate system. A table in Postgres handles this load and is one thing less to run', b: 'The queue\'s traffic slows down the shop\'s own queries, or several systems need the same messages.' },
    { terms: ['event streaming', 'replay'], t: 'Every order and click is stored as an event. Workers, search and reports each read at their own pace, and can read again after a mistake.', a: 'a simple job queue such as RabbitMQ or SQS. It is easier to run, but a message is gone once one reader has handled it', b: 'Only the workers read from it. Then a simple job queue does the same for less effort.' },
  ] },
  { id: 'worker', w: 58, h: 52, s: 2, name: 'Workers', sub: ['', 'AI, email', 'urgent first'], d: { terms: ['idempotency', 'dead-letter queue'], t: 'Take jobs from the queue and retry failures. Every job is safe to run twice, and one that keeps failing is set aside for a person to look at.', a: 'doing the work inside the request, where a closed tab loses it', b: 'Answers must stream live to the screen. Then the app calls the model directly.' } },
  { id: 'harness', w: 52, h: 56, s: 1, name: 'AI harness', sub: ['in the app', 'enforces rules', 'enforces rules'], d: [
    { terms: ['tool permissions', 'human approval', 'prompt injection'], t: 'The code around the model. The model can only ask for an action. This code checks the request against your rules, then runs it or refuses. It sees only the orders of the customer it is talking to, and a refund waits for a person.', a: 'writing the rules into the prompt, where a clever message can talk the model out of them', b: 'The assistant only answers questions and cannot act. Then checking what goes in and out is enough.' },
    { terms: ['policy as code', 'least privilege', 'audit log'], t: 'Runs inside the workers. The rules are code with tests: which actions each assistant may take, up to what amount, and when a person has to approve. Every decision is logged, and a task that runs in circles is stopped.', a: 'every AI feature checking for itself, where one forgotten check is enough', b: 'People approve almost everything unchanged. Then the limit for asking them goes up.' },
    { terms: ['policy as code', 'least privilege', 'staged rollout'], t: 'One set of rules for all assistants, with versions. A changed rule is first tested against past cases, then switched on for a few customers, then for all.', a: 'changing a rule for everyone at once', b: 'Several teams build their own assistants. Then the rules become a service that all of them ask.' },
  ] },
  { id: 'gateway', w: 52, h: 56, s: 2, name: 'AI gateway', sub: ['', 'budget, logs', 'routing, failover'], d: [null,
    { terms: ['spending limits', 'data redaction', 'tracing'], t: 'One door to all AI models. It holds the keys, caps the spending, removes personal data that the model does not need, and logs what each call cost. The harness decides what the AI may do; the gateway decides what may reach the model.', a: 'keys, limits and logs spread over chat, search and email', b: 'Only one feature uses a model. Then a small module in the app is enough.' },
    { terms: ['model routing', 'circuit breaker', 'failover'], t: 'Still one door, now with spending limits per customer. It sends each job to the smallest model that passes the tests for it. When a host is down, the same model at a second host takes over. If both are down, tasks wait in the event stream.', a: 'one host, whose outage is then your outage', b: 'Your model is offered by one host only. Then a second model stands by, and it has to pass the same test cases first.' },
  ] },
  { id: 'model', w: 58, h: 56, s: 1, name: ['AI model', 'AI model', 'AI models'], sub: ['rented', 'rented', 'own and rented'], d: [
    { terms: ['evals'], t: 'Rented by use. Test cases check the quality, so changing the model is a decision and not a gamble.', a: 'hosting your own model, which needs costly hardware and someone to run it', b: 'Data must not leave your systems, or steady volume makes renting dearer.' },
    { terms: ['evals'], t: 'Rented by use. Test cases check the quality, so changing the model is a decision and not a gamble.', a: 'hosting your own model, which needs costly hardware and someone to run it', b: 'Data must not leave your systems, or steady volume makes renting dearer.' },
    { terms: ['self-hosting', 'fine-tuning', 'evals', 'failover'], t: 'Small models of your own do the frequent, narrow jobs, such as sorting messages or search. A large rented model takes the hard cases, and the same model is ready at a second host as a failsafe.', a: 'one large rented model for everything, which is slow and expensive for simple jobs', b: 'Your own models stand idle for much of the day. Then renting by use costs less than the hardware and the people who run it.' },
  ] },
  { id: 'obs', w: 200, h: 64, s: 1, name: 'Monitoring', sub: ['errors reach your inbox', 'one trace per request', 'alerts before customers notice'], d: { terms: ['observability', 'tracing'], t: 'Present at every size. Without it, each next step is a guess.', a: 'adding it after the first outage', b: 'Nothing. I would only change how much of it you pay for.' } },
];

// What travels through the drawing. The id is also the colour (src/components/Sizes.astro).
export const flows = [
  { id: 'browse', label: 'Browse' },
  { id: 'order', label: 'Order' },
  { id: 'ask', label: 'Ask the AI' },
  { id: 'blocked', label: 'Blocked' },
];
export const monitor = { fine: 'All fine', alert: 'Alert sent' };
// The situations to choose from, with one text per size.
export const scenarios = [
  { id: 'normal', label: 'Normal day', text: ['A few requests at a time. One server handles all of it.', 'Requests spread over two servers. AI questions wait their turn in the queue.', 'Many servers share the load, and the data is split by customer.'] },
  { id: 'bots', label: 'Bot attack', text: ['The app stops the script at the login and at the AI. Its other requests still reach your one server.', 'The limiter turns the script away before it reaches a server.', 'All servers count together, so the script cannot start again at the next one.'] },
  { id: 'server', label: 'Server fails', text: ['The shop is down until the server is back. At 100 users you may be able to live with that.', 'The load balancer sends everyone to the other server. Nobody is logged out.', 'The other servers take over while a new one starts.'] },
  { id: 'model', label: 'AI fails', text: ['The assistant stops answering. The shop keeps selling.', 'Questions wait in the queue until the model is back. The shop keeps selling.', 'The gateway sends the work to the same model at a second host.'] },
];

// One task from start to end. `who` is the lane it is drawn in; neighbours have to be in lanes
// next to each other (ai, code, person), because src/components/AgentRun.astro joins them.
export const run = {
  title: 'When AI does the work',
  text: 'A customer writes: "My kettle arrived broken, I want my money back." The AI handles the case, but it never touches the money itself.',
  who: { ai: 'AI', code: 'Your code', person: 'Your team' },
  steps: [
    { who: 'code', at: '0 s', title: 'Gathers the facts', text: 'The order, the payment and your refund rules. Nothing about other customers.', term: 'context engineering' },
    { who: 'ai', at: '3 s', title: 'Suggests a refund', text: 'It reads the message and asks for one action: refund €89.', term: 'tool calling' },
    { who: 'code', at: '3 s', title: 'Checks your rules', text: 'Up to €50 goes through at once. This one needs a person.', term: 'policy as code' },
    { who: 'person', at: '2 days later', title: 'Says yes', text: 'The task sleeps until then, and survives every update and crash.', term: 'durable execution' },
    { who: 'code', at: '+ 1 s', title: 'Pays the money back', text: 'Exactly once, even if this step has to run again.', term: 'idempotency' },
    { who: 'ai', at: '+ 4 s', title: 'Writes the reply', text: 'In plain words, from what really happened.', term: 'grounding' },
    { who: 'code', at: 'nightly', title: 'Checks the quality', text: 'Cases are scored separately. Bad ones become new tests.', term: 'evals' },
  ],
  not: { title: "When I wouldn't use AI", text: 'If the same input always has to give the same result, normal code is cheaper, faster and easier to test. Here, only two of the seven steps use AI.' },
} as const;

export const workTitle = 'From real systems';
export const workText = 'One decision, one process and one product.';
// Clients stay anonymous. `art` names the drawing in src/components/CaseArt.astro.
export const work = [
  {
    art: 'workers', tags: ['Legaltech', 'Small company', 'Owned end to end'], title: "The workers weren't slow. They were waiting.",
    text: ["The platform depended on another company's slow, paid service, and customers queued behind it. More workers is the obvious fix. It would only have bought more waiting."],
    link: { label: 'Read the decision', href: '/work/waiting-workers/' },
  },
  {
    art: 'factory', tags: ['Enterprise', 'Medical', 'Agentic engineering'], title: 'The agents write the code. The process earns the trust.',
    text: ['A software factory: tag a ticket, and AI agents build it, test it and open the pull request. I set it up for a team in India and led three workshops.'],
    link: { label: 'Follow a ticket', href: '/work/software-factory/' },
  },
  {
    art: 'voice', tags: ['Startup', 'Co-founder', 'Voice AI'], title: 'Taking notes with gloves on',
    text: [
      "Beekeepers can't type at the hive. At HIVESOUND, a voice assistant turns what they say into structured records. 1,000+ beekeepers use it.",
      'I built the assistant with LangGraph, added a chat that answers from a knowledge base (RAG with hybrid retrieval), and connected more tools over MCP. It runs on GCP.',
    ],
    link: { label: 'Visit HIVESOUND', href: 'https://hivesound.ai' },
  },
];

export const workers = {
  title: "The workers weren't slow.", sub: 'They were waiting.', tags: work[0].tags,
  lede: "The platform hands some jobs to another company's paid service, and each answer takes a while. At busy times customers waited in line. More workers is the obvious fix. It would only have bought more waiting.",
  note: "The drawing uses example numbers, not the company's.",
  preview: { before: 'the worker waits for every answer.', after: 'it starts the next job and comes back.' },
  alt: {
    before: 'One worker, three jobs. It starts job A, waits for the answer, saves it, and only then starts job B, then job C.',
    after: 'One worker, three jobs. It starts A, B and C right after each other, then comes back to each one when its answer is in.',
  },
  key: { worker: 'the worker', busy: 'it starts or saves a job', stuck: 'it waits and can do nothing else', out: 'the answer is on its way, the worker is free' },
  how: { title: 'Start now, collect later', text: 'A worker used to start a job and stay with it until the answer came. Now it starts the job, writes down a receipt and takes the next one. A short check comes back later with the receipt and collects the result.' },
  no: 'I turned down',
  decisions: [
    { t: "Let the worker go", d: "The job number is stored in the database the moment the job starts. Nobody has to stand next to it.", no: "More workers. Each one would wait just as long, and the outside service has its own limit.", change: "The service answers in under a second. Then waiting is simpler than collecting." },
    { t: "Ask, instead of being called", d: "A scheduled check asks \"is it done?\" every few seconds, then less often.", no: "A webhook as the only way back. It opens a public address that needs protecting, and a missed call loses the result.", change: "Seconds matter. Then a webhook makes it faster, and the check stays as the safety net." },
    { t: "Never buy the same thing twice", d: "Every start costs money. If it's unclear whether a job went through, the system looks it up or asks a person. It does not start again by itself.", no: "Automatic retries on every error. Right for free calls, expensive for paid ones.", change: "The service accepts an idempotency key, so a repeated start is not charged again." },
    { t: "Ship it switched off", d: "The new path went live behind a setting, next to the old one. Going back takes one change, not a new release.", no: "Replacing the old path in one go, on the part of the system that spends money.", change: "The new path has proven itself. Then the old one gets deleted, because two paths cost upkeep." },
  ],
  failTitle: 'When something breaks',
  fails: [
    { t: "The server crashes during a check", d: "The next check is scheduled before the current one starts working, so the chain never ends early." },
    { t: "The result arrives twice", d: "Each check carries a number. An outdated one is turned away, and the result is saved once." },
    { t: "The service never finishes", d: "After a fixed time the job is cancelled, its cost is recorded and it's marked for a person to look at." },
  ],
  take: 'Before you pay for more capacity, find out what the capacity you have is doing.',
};

const feature = 'Remember the last used filter';
export const factory = {
  title: 'The agents write the code.', sub: 'The process earns the trust.', tags: [...work[1].tags, 'Azure DevOps'],
  lede: 'I built a software factory around a Windows app used by clinicians. A team tags a ticket, and AI agents build it, test it and open the pull request. The result was faster delivery, with people in charge of every decision that matters.',
  note: 'The ticket and its comments below are examples I wrote for this page.',
  demo: 'Follow a ticket',
  situations: ['Works', 'Gets stuck', 'Fails at night'],
  // One list per situation: who, what happens, then the ticket at that moment: title, tag, status,
  // who comments, the comment, and whether a screenshot is attached.
  steps: [
  [
    ['Developer', 'Marks the ticket as ready', feature, 'agent:ready', 'Waiting for the agent', 'Developer', 'The filter should still be set when the app is opened again.'],
    ['Agent', 'Builds, reviews its own work and fixes it, in a loop', feature, 'agent:ready', 'Agent is working', 'Agent', 'Started. Plan: save the filter per user, then restore it when the list opens.'],
    ['Agent', 'Clicks through the real interface on a virtual machine', feature, 'agent:ready', 'Agent is testing the interface', 'Agent', 'The filter is still set after a restart. Screenshots attached.', true],
    ['Agent', 'Opens the pull request and explains its decisions', feature, 'agent:ready', 'Ready for review', 'Agent', 'Pull request opened. Decision: the filter is saved per user, not per computer. Possible blocker: none found.'],
    ['Developer', 'Reviews it. For changes, sets the ticket back to ready', feature, 'agent:ready', 'Back with the agent', 'Developer', 'Left two comments on the pull request. Please fix both.'],
    ['QA', 'Meanwhile, asks for test cases and approves them', feature, 'agent:test-case-design', 'Test cases ready for QA', 'Agent', 'Four test cases attached. Approve them, or comment and I will revise them.'],
    ['Agent', 'Turns the approved cases into tests and runs them', feature, 'agent:test-case-design', 'Testing on the Windows machine', 'Agent', 'All four tests pass in the packaged app.'],
    ['Pipeline', 'Merges. The new tests join the nightly run', feature, 'none', 'Done', 'Agent', 'Merged. The four new tests run every night from now on.'],
  ],
  [
    ['Agent', 'A service doesn\'t answer for a moment. It tries again', feature, 'agent:ready', 'Agent is trying again', 'Agent', 'The connection dropped. Trying again.'],
    ['Agent', 'An error stays. It writes the reason into the ticket', feature, 'agent:ready', 'Human required', 'Agent', 'I stopped. The build fails because a package can\'t be downloaded: access denied. The log is attached.'],
    ['Developer', 'Picks it up, fixes the cause, sets it back to ready', feature, 'agent:ready', 'Back with the agent', 'Developer', 'Access is fixed. Please go on.'],
    ['Agent', 'Finds a question that the ticket doesn\'t answer', feature, 'agent:ready', 'Human required', 'Agent', 'I stopped. Two people can share one computer. Should each keep their own filter? I need your decision to go on.'],
    ['Developer', 'Answers in the ticket and sets it back to ready', feature, 'agent:ready', 'Back with the agent', 'Developer', 'Yes, one filter per person.'],
    ['Pipeline', 'An end-to-end test fails, so nothing is merged', feature, 'agent:test-case-design', 'Human required', 'Agent', '3 of 4 tests pass. Failed: "filter after an update". Likely cause: the update clears the settings. Suggested fix: move the setting before the update runs.'],
    ['Developer', 'Agrees with the fix, or picks another one', feature, 'agent:ready', 'Back with the agent', 'Developer', 'Agreed, go ahead with that fix.'],
  ],
  [
    ['Pipeline', 'The full suite runs for about 14 hours and finds failures', 'Nightly run', 'none', 'Failed', 'Pipeline', '2 tests failed.'],
    ['Agent', 'Sorts them: has the interface changed, or is it a real bug?', 'Nightly run: 2 failures', 'none', 'Agent is sorting', 'Agent', 'One test looks for a button by its old name. The other shows a real error when saving.'],
    ['Agent', 'Files both kinds as tickets under one parent ticket', 'Nightly run: 2 failures', 'none', 'Ready for QA', 'Agent', 'Test needs an update: 1 ticket. Possible bug: 1 ticket. Logs are attached to both.'],
    ['QA', 'Checks the sorting. Outdated tests go back to the agent', 'Update the test for the save button', 'agent:ready', 'Waiting for the agent', 'QA', 'Correct, the button was renamed. Please update the test.'],
    ['QA', 'Hands real bugs to the developers', 'Error when saving', 'none', 'With the dev team', 'QA', 'Confirmed as a real bug.'],
    ['Developer', 'Adds what is missing, then starts the same loop', 'Error when saving', 'agent:ready', 'Waiting for the agent', 'Developer', 'Added the steps to reproduce it.'],
  ],
  ] as [string, string, string, string, string, string, string, boolean?][][],
  builtTitle: "How it's built",
  built: [
    { t: 'Start', d: 'A tag in Azure DevOps fires a webhook, which starts a workflow. A shell script reads the ticket type and the tag, then runs the matching phase: development, test design or debugging.' },
    { t: 'Work', d: 'The agent builds, reviews and fixes in a loop, then checks the real interface with Playwright on a virtual machine.' },
    { t: 'When a run fails', d: 'Errors that pass by themselves are retried. Anything else stops the run, and the reason is written into the ticket, so a developer can pick it up.' },
    { t: 'Safety net', d: 'Every new end-to-end test joins the nightly run of the full suite, which takes about 14 hours.' },
  ],
  trustTitle: 'What made people trust it',
  trustText: "Developers don't hand over work to something they can't see into. So most of the effort went into the process around the agents.",
  trust: [
    { t: 'Three workshops with the team', d: 'The pipeline was set up for a team in India. I led the workshops for the people who would hand their tickets to the agents.' },
    { t: 'No new tool to learn', d: 'The team already worked in Azure DevOps. A tag starts the agent, a comment brings the answer, and setting the ticket back to agent:ready asks for another round.' },
    { t: 'You always know where it stands', d: 'The ticket shows what the agent is doing, what it decided and what might block it. The logs show the rest. UI changes come with screenshots.' },
    { t: 'It says when it needs you', d: "When the agent can't go on, it stops and hands over with a clear question." },
    { t: 'Some rules are not up to the agent', d: 'How and when tests run is fixed. A pull request is merged only after its end-to-end tests pass on a machine set up to run the app.' },
  ],
  take: 'An agent that writes code is quick to set up. One that a team hands its tickets to takes a process.',
};
