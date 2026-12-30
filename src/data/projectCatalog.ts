type Project = {
  slug: string
  name: string
  subtitle: string
  discipline: string
  overview: string
  stack: readonly string[]
  repository: string
  demo: string | null
  screenshot: { src: string; alt: string } | null
  flow: readonly string[]
  sections: readonly { id: string; title: string; body?: string; points?: readonly string[] }[]
}

export const featuredProjects = [
  {
    slug: 'atlas',
    name: 'Atlas',
    subtitle: 'Workflow Management Platform',
    discipline: 'Full-stack engineering',
    overview: 'A full-stack platform for organizing projects and tasks, with role-based access, PostgreSQL-backed APIs, and reliable background processing.',
    stack: ['React', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'Redis', 'Celery', 'Docker'],
    repository: 'https://github.com/vamsi2713/Atlas',
    demo: null,
    screenshot: null,
    flow: ['React client', 'FastAPI services', 'PostgreSQL and outbox', 'Celery workers'],
    sections: [
      { id: 'problem', title: 'The problem', body: 'Project members need a shared place to manage tasks and comments. The platform also needs to enforce project-level permissions and handle deferred work reliably.' },
      { id: 'solution', title: 'The solution', body: 'Atlas pairs a React interface with FastAPI REST endpoints, PostgreSQL for persistent state, Redis for caching and rate limiting, and Celery for background processing.' },
      { id: 'features', title: 'Main features', points: [
        'JWT authentication, protected routes, and role-based access to projects and their members.',
        'Task management, comments, dashboard statistics, filtering, sorting, and pagination.',
        'Request validation, SQLAlchemy database transactions, Alembic migrations, and centralized error handling.',
        'Docker Compose for local backend services and backend deployment on Render.',
      ] },
      { id: 'architecture', title: 'System architecture', body: 'FastAPI validates requests and enforces access before services write to PostgreSQL. The transactional outbox records pending events in PostgreSQL. Background workers claim events, while Redis supports caching and rate limiting.' },
      { id: 'decisions', title: 'Engineering decisions', points: [
        'Record application changes and their outbox events within the same transaction so deferred work is associated with a committed change.',
        'Use Redis for cache and request rate limiting while keeping durable application state in PostgreSQL.',
        'Use Docker Compose to run the backend services together in development.',
      ] },
      { id: 'challenges', title: 'Technical challenges', body: 'A worker can stall or a job can be delivered again. Event claiming and lease-based recovery give stale work a path back into processing, while retry and idempotency handling guard against repeated side effects.' },
      { id: 'reliability', title: 'Testing and reliability', body: 'Key reliability paths include request validation, transaction boundaries, centralized errors, worker retries, idempotency, and recovery of stale claims.' },
    ],
  },
  {
    slug: 'talent-market-scout',
    name: 'Talent Market Scout',
    subtitle: 'AI-Powered Talent Market Research Agent',
    discipline: 'Applied AI',
    overview: 'A LangGraph agent that retrieves job postings and turns them into evidence-backed reports with qualitative insights and Python-calculated salary statistics.',
    stack: ['Python', 'LangGraph', 'Gemini', 'Adzuna API', 'Pydantic', 'Streamlit', 'Pytest'],
    repository: 'https://github.com/vamsi2713/talent-market-scout',
    demo: null,
    screenshot: null,
    flow: ['User query', 'Clarify if needed', 'Job retrieval', 'Qualitative analysis', 'Salary statistics', 'Report'],
    sections: [
      { id: 'problem', title: 'The problem', body: 'Talent market questions can omit the role or location. Job postings also vary in the evidence they provide, so a useful report needs clear scope and traceable findings.' },
      { id: 'solution', title: 'The solution', body: 'The agent clarifies ambiguous requests, retrieves relevant job postings, analyzes qualitative patterns, computes salary statistics, and assembles a structured report.' },
      { id: 'features', title: 'Main features', points: [
        'State-driven LangGraph workflow with human-in-the-loop clarification, interruption, and resumption.',
        'Job retrieval through the Adzuna API and batch-level qualitative analysis with Gemini structured outputs.',
        'Evidence-backed reports combining job-market patterns with Python-based salary statistics.',
      ] },
      { id: 'architecture', title: 'Workflow architecture', body: 'LangGraph retains workflow state so a clarified query can resume from the interruption. Retrieval supplies evidence to the analysis steps, and report generation combines qualitative findings with computed statistics.' },
      { id: 'decisions', title: 'Engineering decisions', points: [
        'Use structured Gemini outputs to organize qualitative judgments about job postings.',
        'Calculate quantitative salary statistics in Python so the calculations follow explicit code.',
        'Retain graph state to continue a run after a clarification response.',
      ] },
      { id: 'challenges', title: 'Technical challenges', body: 'Ambiguous role and location requests can skew retrieval. The workflow pauses for clarification, and the evaluation harness checks whether the resulting analysis stays grounded in the retrieved evidence.' },
      { id: 'reliability', title: 'Testing and reliability', body: 'The evaluation harness includes Pytest regression tests, evaluation metrics, and LLM-as-judge checks for role-location relevance, evidence grounding, and hiring-outlook consistency.' },
    ],
  },
] as const satisfies readonly Project[]

export const additionalProjects = [
  {
    slug: 'windline',
    name: 'Windline',
    subtitle: 'Wind Generation Forecast Accuracy Dashboard',
    discipline: 'Data engineering',
    overview: 'Compares UK wind generation forecasts with observed output using Elexon data, with an explicit publication cutoff and visible data coverage.',
    stack: ['Python', 'FastAPI', 'React', 'Elexon Insights API'],
    repository: 'https://github.com/vamsi2713/windline',
    demo: null,
    screenshot: null,
    flow: ['Elexon data', 'Hourly matching', 'Error metrics', 'React dashboard'],
    sections: [
      { id: 'problem', title: 'The problem', body: 'Forecast errors are hard to interpret if the evaluation uses forecasts published after the decision cutoff or silently drops gaps in the observed data.' },
      { id: 'features', title: 'Analysis features', points: [
        'Match January 2026 forecast and observed wind generation by delivery hour.',
        'Report mean absolute error, mean bias error, root mean squared error, and coverage.',
        'Retain publication timestamps and identify missing or conflicting records.',
      ] },
      { id: 'architecture', title: 'Data pipeline', body: 'Aggregate complete half-hourly generation observations to hours. Select the eligible forecast for each hour, match the series, and display the metrics in a React dashboard backed by FastAPI.' },
      { id: 'decisions', title: 'Engineering decisions', body: 'Use a documented 09:00 UTC day-ahead cutoff as an analysis assumption. Keep coverage visible so error metrics can be interpreted alongside the available data.' },
      { id: 'reliability', title: 'Testing and limitations', body: 'The repository includes backend analytics and frontend App tests. The dashboard evaluates generation forecast accuracy. Procurement decisions would also require demand, contracted supply, and applicable market rules.' },
    ],
  },
  {
    slug: 'ai-software-architect',
    name: 'AI Software Architect',
    subtitle: 'Codebase Analysis with Graph-Grounded Retrieval',
    discipline: 'Applied AI and backend',
    overview: 'Indexes Python code structure and combines semantic search with graph traversal so codebase questions can be answered using actual relationships.',
    stack: ['Python', 'FastAPI', 'LangGraph', 'Neo4j', 'Qdrant', 'React', 'Vite', 'Docker'],
    repository: 'https://github.com/vamsi2713/AI-Software-Architect',
    demo: 'https://ai-software-architect-five.vercel.app',
    screenshot: null,
    flow: ['Python AST', 'Code graph and vectors', 'Hybrid retrieval', 'LangGraph'],
    sections: [
      { id: 'problem', title: 'The problem', body: 'Similarity search can find relevant snippets, but a dependency or change-impact question also needs to know how functions and classes are connected.' },
      { id: 'features', title: 'Main features', points: [
        'Extract definitions, imports, and calls from Python source using the abstract syntax tree.',
        'Combine Qdrant similarity search with neighboring relationships from Neo4j.',
        'Route code analysis, dependencies, architecture, and documentation questions to specialized LangGraph agents.',
        'Trace transitive dependencies for change-impact analysis.',
      ] },
      { id: 'architecture', title: 'System architecture', body: 'Parsing produces nodes and relationships in a shared representation. Ingestion stores relationships in Neo4j and vectors in Qdrant. FastAPI exposes ingestion, questions, and impact analysis to the React frontend.' },
      { id: 'decisions', title: 'Engineering decisions', body: 'Use stable identifiers and upserts for repeatable ingestion, inject infrastructure clients so tests can substitute fakes, and constrain agents to the retrieved structural context.' },
      { id: 'reliability', title: 'Testing and reliability', body: 'The repository includes tests for AST parsing, format conversion, impact analysis, and health checks. The reasoning layer is designed to describe relationships supported by retrieval.' },
    ],
  },
  {
    slug: 'hybrid-search-engine',
    name: 'Hybrid Search Engine',
    subtitle: 'Semantic and Lexical Retrieval in Python',
    discipline: 'Information retrieval',
    overview: 'Combines dense semantic and sparse keyword results into a shared ranking, giving one retrieval pipeline access to both relevance signals.',
    stack: ['Python', 'Sentence Transformers', 'FAISS', 'BM25', 'NumPy'],
    repository: 'https://github.com/vamsi2713/Hybrid_Search_Engine',
    demo: null,
    screenshot: null,
    flow: ['Query', 'FAISS and BM25', 'Rank fusion', 'Results'],
    sections: [
      { id: 'problem', title: 'The problem', body: 'Exact keyword overlap can miss paraphrases, and semantic similarity can underweight distinctive names or terms. Hybrid search uses both types of match.' },
      { id: 'architecture', title: 'Retrieval architecture', body: 'Sentence Transformers produce embeddings for FAISS dense retrieval. BM25 returns a separate keyword ranking. Reciprocal Rank Fusion combines their result positions.' },
      { id: 'decisions', title: 'Engineering decisions', body: 'Combine rank positions so vector similarity and lexical scores do not need a shared numerical scale.' },
      { id: 'reliability', title: 'Testing and reliability', body: 'The repository includes separate tests for the BM25, embedding, and FAISS components.' },
    ],
  },
  {
    slug: 'llm-internals-visualizer',
    name: 'LLM Internals Visualizer',
    subtitle: 'Interactive Tokenization and Attention Explorer',
    discipline: 'Machine learning tooling',
    overview: 'A Streamlit learning tool for comparing tokenizers and inspecting token IDs, attention, context usage, and estimated token costs.',
    stack: ['Python', 'Streamlit', 'Transformers', 'PyTorch', 'Plotly', 'Pandas'],
    repository: 'https://github.com/vamsi2713/llm-internals-visualizer',
    demo: null,
    screenshot: null,
    flow: ['Input text', 'Tokenizers and model', 'Token and attention views'],
    sections: [
      { id: 'problem', title: 'The learning goal', body: 'Token IDs and attention weights are difficult to interpret from raw model outputs. The app makes those concepts visible while users try their own text.' },
      { id: 'features', title: 'Main features', points: [
        'Compare BERT and GPT-2 tokenization and inspect token IDs.',
        'View attention as a heatmap.',
        'Explore context-window usage and estimated token costs.',
      ] },
      { id: 'architecture', title: 'Application structure', body: 'A Streamlit interface calls separate tokenization and attention utilities, then presents the results as interactive visualizations.' },
      { id: 'decisions', title: 'Engineering decisions', body: 'Present tokenization, attention, and context usage as distinct views so each concept can be explored independently.' },
    ],
  },
] as const satisfies readonly Project[]

export const projects = [...featuredProjects, ...additionalProjects] as const


export type CaseStudy = Project & { slug: (typeof projects)[number]['slug'] }
export type ProjectSlug = CaseStudy['slug']

export function projectPath(slug: ProjectSlug) {
  return `/projects/${slug}`
}
