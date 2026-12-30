import type { ProjectSlug } from './projectCatalog'

type Technology = {
  name: string
  description: string
  concept: string
}

export const technologyGroups = {
  Programming: [
    { name: 'Python', description: 'A general-purpose language for backend services, automation, and data analysis.', concept: 'Type hints and asynchronous I/O' },
    { name: 'Java', description: 'A statically typed language that runs on the JVM.', concept: 'Interfaces and object-oriented design' },
    { name: 'JavaScript', description: 'A language for browser interactions and event-driven application code.', concept: 'Promises and the event loop' },
    { name: 'SQL', description: 'A language for querying and changing relational data.', concept: 'Joins, indexes, and transactions' },
  ],
  Backend: [
    { name: 'FastAPI', description: 'A Python framework for typed HTTP APIs.', concept: 'Request validation and dependency injection' },
    { name: 'Flask', description: 'A lightweight Python web framework.', concept: 'Routing and request context' },
    { name: 'REST APIs', description: 'An approach to exposing resources through HTTP operations.', concept: 'Status codes, pagination, and resource design' },
    { name: 'SQLAlchemy', description: 'A Python toolkit and ORM for relational databases.', concept: 'Sessions and transaction boundaries' },
    { name: 'Alembic', description: 'A migration tool for SQLAlchemy-backed schemas.', concept: 'Versioned schema changes' },
    { name: 'JWT', description: 'A compact format for transmitting claims between systems.', concept: 'Signature verification and expiration' },
    { name: 'OAuth2', description: 'A framework for delegated authorization.', concept: 'Scopes and authorization grants' },
  ],
  Frontend: [
    { name: 'React', description: 'A library for building interfaces from components and state.', concept: 'State, composition, and rendering' },
    { name: 'Vite', description: 'A development server and build tool for frontend applications.', concept: 'Hot updates and production bundling' },
    { name: 'HTML', description: 'The markup language that structures web content.', concept: 'Semantic landmarks and forms' },
    { name: 'CSS', description: 'The stylesheet language that controls web presentation.', concept: 'Cascade, responsive layout, and media queries' },
    { name: 'Axios', description: 'An HTTP client for making requests from JavaScript.', concept: 'Interceptors and request cancellation' },
  ],
  Databases: [
    { name: 'PostgreSQL', description: 'A relational database with transactional guarantees.', concept: 'Transactions, indexes, and concurrency' },
    { name: 'MySQL', description: 'A relational database for structured application data.', concept: 'Schema design and query planning' },
    { name: 'Redis', description: 'An in-memory data store commonly used for low-latency operations.', concept: 'Expiration, cache keys, and rate limiting' },
    { name: 'Neo4j', description: 'A graph database that models connected data as nodes and relationships.', concept: 'Cypher and graph traversal' },
    { name: 'Qdrant', description: 'A vector database for similarity search.', concept: 'Vector distance and metadata filtering' },
  ],
  'DevOps and Cloud': [
    { name: 'Docker', description: 'Tools for packaging applications and dependencies as containers.', concept: 'Immutable images and isolated runtimes' },
    { name: 'Docker Compose', description: 'A tool for defining and running multi-container applications.', concept: 'Service networking and volumes' },
    { name: 'Git', description: 'A distributed version control system.', concept: 'Branches and commit history' },
    { name: 'GitHub', description: 'A platform for hosting Git repositories and reviewing changes.', concept: 'Pull requests and code review' },
    { name: 'Linux', description: 'An operating-system family widely used for application hosting.', concept: 'Processes, permissions, and logs' },
    { name: 'AWS', description: 'A cloud platform with compute, storage, and networking services.', concept: 'Infrastructure and access management' },
    { name: 'Render', description: 'A managed platform for hosting web services.', concept: 'Deployment configuration and runtime settings' },
    { name: 'Vercel', description: 'A platform for hosting web applications and static builds.', concept: 'Build output and URL routing' },
    { name: 'Celery', description: 'A distributed Python task-processing framework.', concept: 'Retries, idempotency, and worker recovery' },
  ],
  'AI and Machine Learning': [
    { name: 'RAG', description: 'Retrieval-augmented generation supplies retrieved evidence to a language model.', concept: 'Retrieval, context selection, and grounding' },
    { name: 'LangChain', description: 'A framework for composing applications around language models.', concept: 'Prompt composition and tool integration' },
    { name: 'LangGraph', description: 'A framework for stateful workflows with explicit transitions.', concept: 'Checkpointing, interrupts, and resumption' },
    { name: 'FAISS', description: 'A library for efficient vector similarity search.', concept: 'Nearest-neighbor indexing' },
    { name: 'XGBoost', description: 'A library implementing gradient-boosted trees.', concept: 'Regularization and model evaluation' },
    { name: 'LLM APIs', description: 'Interfaces for invoking hosted language models.', concept: 'Structured responses and evidence grounding' },
  ],
  'Computer Science': [
    { name: 'Data Structures and Algorithms', description: 'Ways to represent data and solve problems with predictable costs.', concept: 'Time and space complexity' },
    { name: 'Object-Oriented Programming', description: 'An approach to organizing behavior around objects and interfaces.', concept: 'Composition and encapsulation' },
    { name: 'Operating Systems', description: 'Systems that manage hardware and application resources.', concept: 'Scheduling, memory, and processes' },
    { name: 'Computer Networking', description: 'How computers exchange data across connected systems.', concept: 'DNS, TCP, and HTTP' },
    { name: 'System Design', description: 'Designing components and their interactions around system requirements.', concept: 'Trade-offs, scale, and failure recovery' },
  ],
  Testing: [
    { name: 'Pytest', description: 'A Python testing framework for writing and running tests.', concept: 'Fixtures and parametrization' },
    { name: 'Unit testing', description: 'Testing the behavior of a small unit in controlled conditions.', concept: 'Isolation, mocks, and assertions' },
    { name: 'Regression testing', description: 'Checking that previously working behavior still holds after changes.', concept: 'Repeatable cases and expected outcomes' },
  ],
} as const satisfies Record<string, readonly Technology[]>

export type TechnologyCategory = keyof typeof technologyGroups
export const technologyCategories = Object.keys(technologyGroups) as TechnologyCategory[]

export const technologies = technologyCategories.flatMap(
  (category) => technologyGroups[category].map((technology) => ({ ...technology, category })),
)

type Usage = { description: string; projects?: readonly ProjectSlug[] }

export const technologyUsage: Partial<Record<string, Usage>> = {
  Python: { description: 'Used Python for salary statistics, backend APIs, code analysis, retrieval, and model visualizations.', projects: ['talent-market-scout', 'windline', 'ai-software-architect', 'hybrid-search-engine', 'llm-internals-visualizer'] },
  FastAPI: { description: 'Built APIs for workflow management, wind forecast analytics, and codebase analysis.', projects: ['atlas', 'windline', 'ai-software-architect'] },
  'REST APIs': { description: 'Exposed project and task operations with filtering, sorting, and pagination.', projects: ['atlas'] },
  SQLAlchemy: { description: 'Managed relational data and database transactions.', projects: ['atlas'] },
  Alembic: { description: 'Managed versioned PostgreSQL schema changes.', projects: ['atlas'] },
  JWT: { description: 'Implemented authentication for protected routes.', projects: ['atlas'] },
  React: { description: 'Built interfaces for workflow management, forecast analysis, and codebase exploration.', projects: ['atlas', 'windline', 'ai-software-architect'] },
  PostgreSQL: { description: 'Stored application data and transactional outbox events.', projects: ['atlas'] },
  Redis: { description: 'Used Redis for caching and rate limiting.', projects: ['atlas'] },
  Docker: { description: 'Containerized backend services.', projects: ['atlas', 'ai-software-architect'] },
  'Docker Compose': { description: 'Defined the multi-service backend environment.', projects: ['atlas'] },
  Render: { description: 'Deployed the Atlas backend on Render.', projects: ['atlas'] },
  Celery: { description: 'Handled background processing with retries and idempotency.', projects: ['atlas'] },
  LangGraph: { description: 'Implemented a resumable research workflow and routed codebase questions to specialized analysis agents.', projects: ['talent-market-scout', 'ai-software-architect'] },
  Vite: { description: 'Built the frontend for the codebase analysis tool with React and Vite.', projects: ['ai-software-architect'] },
  Neo4j: { description: 'Stored relationships between Python code elements for graph traversal.', projects: ['ai-software-architect'] },
  Qdrant: { description: 'Indexed embeddings for semantic retrieval over codebase elements.', projects: ['ai-software-architect'] },
  RAG: { description: 'Combined vector retrieval with code-relationship traversal to ground codebase answers.', projects: ['ai-software-architect'] },
  FAISS: { description: 'Indexed dense embeddings for the hybrid retrieval pipeline.', projects: ['hybrid-search-engine'] },
  Vercel: { description: 'Published a hosted frontend preview for the codebase analysis tool.', projects: ['ai-software-architect'] },
  'LLM APIs': { description: 'Integrated Gemini structured outputs for qualitative job analysis.', projects: ['talent-market-scout'] },
  Pytest: { description: 'Used Pytest in the research agent’s regression test suite.', projects: ['talent-market-scout'] },
  'Regression testing': { description: 'Built an evaluation harness to check previously expected workflow behavior.', projects: ['talent-market-scout'] },
  'Unit testing': { description: 'Added mocked unit tests for the Othor AI environment diagnostic contribution.' },
  Git: { description: 'Used Git for the Othor AI open-source contribution.' },
  GitHub: { description: 'Submitted the Othor AI changes as pull request #35.' },
}
