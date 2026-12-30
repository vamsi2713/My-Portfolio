export type DiagramNode = {
  id: string
  label: string
  detail: string
  x: number
  y: number
}

type DiagramEdge = readonly [source: string, target: string]

type Step = {
  node: string
  from?: string
  text: string
}

type Scenario = {
  title: string
  steps: readonly Step[]
}

type Architecture = {
  title: string
  notice: string
  nodes: readonly DiagramNode[]
  edges: readonly DiagramEdge[]
  scenarios: readonly Scenario[]
}

const atlas = {
  title: 'Atlas request walkthrough',
  notice: 'Illustrative architecture simulation based on the project description. All steps run locally in this portfolio.',
  nodes: [
    { id: 'react', label: 'React frontend', detail: 'Submits task changes and displays the API response.', x: 0, y: 116 },
    { id: 'api', label: 'FastAPI backend', detail: 'Validates HTTP requests, applies access controls, and coordinates writes and error handling.', x: 188, y: 116 },
    { id: 'auth', label: 'Authentication', detail: 'Validates the JWT and checks whether the authenticated member can act on the project.', x: 188, y: 0 },
    { id: 'redis', label: 'Redis', detail: 'Supports cache lookups and rate limiting independently of durable PostgreSQL state.', x: 188, y: 232 },
    { id: 'postgres', label: 'PostgreSQL', detail: 'Stores projects, tasks, and durable outbox data. A transaction can commit a task and its event together.', x: 376, y: 116 },
    { id: 'outbox', label: 'Transactional outbox', detail: 'Retains pending work for claiming. A lease makes a stale claim eligible for recovery.', x: 564, y: 116 },
    { id: 'celery', label: 'Celery workers', detail: 'Execute deferred work with retry and idempotency handling.', x: 564, y: 232 },
    { id: 'jobs', label: 'Background processing', detail: 'Processes the deferred task separately from the original HTTP request.', x: 376, y: 232 },
  ],
  edges: [
    ['react', 'api'], ['api', 'auth'], ['api', 'redis'], ['api', 'postgres'],
    ['postgres', 'outbox'], ['outbox', 'celery'], ['celery', 'jobs'],
  ],
  scenarios: [{
    title: 'Create a task',
    steps: [
      { node: 'react', text: 'A project member submits the example task “Review release checklist.”' },
      { node: 'api', from: 'react', text: 'FastAPI receives the create-task request and validates the input fields.' },
      { node: 'auth', from: 'api', text: 'The request token identifies the member. The API checks that the member has permission to create the task.' },
      { node: 'redis', from: 'api', text: 'The API consults Redis-backed rate limiting to check whether this request can proceed.' },
      { node: 'postgres', from: 'api', text: 'PostgreSQL commits the task and its outbox record together. The API can now respond to the frontend.' },
      { node: 'outbox', from: 'postgres', text: 'The pending event is claimed for processing. Lease expiration allows a stale claim to be recovered.' },
      { node: 'celery', from: 'outbox', text: 'A Celery worker handles deferred execution. Retry and idempotency rules apply if the job runs again.' },
      { node: 'jobs', from: 'celery', text: 'The background work completes independently of the original request.' },
    ],
  }],
} satisfies Architecture

const scoutExamples = [
  { text: 'Search tools return three synthetic job postings. This example makes no request to Adzuna.', node: 'retrieval' },
  { text: 'The qualitative analysis summarizes themes such as Python API work and relational databases. Here the example text is prewritten.', node: 'analysis', from: 'retrieval' },
  { text: 'With synthetic annual salaries of £45,000, £55,000, and £65,000, the arithmetic mean and median are both £55,000.', node: 'statistics', from: 'analysis' },
  { text: 'The example report combines qualitative observations with computed salary figures and keeps them separately labeled.', node: 'report', from: 'statistics' },
] as const

const scout = {
  title: 'Talent Market Scout workflow',
  notice: 'Illustrative workflow with synthetic postings and salary figures. This tour makes no calls to Gemini or Adzuna.',
  nodes: [
    { id: 'query', label: 'User query', detail: 'Starts the LangGraph workflow with a role, location, and any other criteria found in the request.', x: 0, y: 100 },
    { id: 'clarify', label: 'Clarification', detail: 'Interrupts an ambiguous run and saves graph state so a human answer can resume the same workflow.', x: 155, y: 0 },
    { id: 'retrieval', label: 'Job retrieval', detail: 'Retrieves postings that supply evidence for the report.', x: 310, y: 100 },
    { id: 'analysis', label: 'Qualitative analysis', detail: 'Gemini uses a structured response to organize themes across job postings in the project. The portfolio uses a fixed example.', x: 465, y: 100 },
    { id: 'statistics', label: 'Salary statistics', detail: 'Python calculates numeric summaries from salary data. The calculations are separate from the model’s qualitative interpretation.', x: 465, y: 225 },
    { id: 'report', label: 'Report generation', detail: 'Combines evidence-backed observations and salary statistics into a structured report.', x: 620, y: 225 },
  ],
  edges: [['query', 'clarify'], ['query', 'retrieval'], ['clarify', 'retrieval'], ['retrieval', 'analysis'], ['analysis', 'statistics'], ['statistics', 'report']],
  scenarios: [
    {
      title: 'Ambiguous query',
      steps: [
        { node: 'query', text: 'The user asks “What is the market like for backend engineers?” The location is missing.' },
        { node: 'clarify', from: 'query', text: 'LangGraph saves state and pauses. The user specifies London, and the workflow resumes.' },
        { ...scoutExamples[0], from: 'clarify' },
        ...scoutExamples.slice(1),
      ],
    },
    {
      title: 'Specific query',
      steps: [
        { node: 'query', text: 'The user asks for Python backend roles in London. The request has enough detail to proceed.' },
        { ...scoutExamples[0], from: 'query' },
        ...scoutExamples.slice(1),
      ],
    },
  ],
} satisfies Architecture

const diagrams: Partial<Record<string, Architecture>> = {
  atlas,
  'talent-market-scout': scout,
}

export function architectureFor(slug: string) {
  return diagrams[slug]
}
