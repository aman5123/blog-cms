// In-memory Mock Data Store for automatic fallback when MongoDB is offline

export const mockCategories = [
<<<<<<< HEAD
  { _id: 'cat1', id: 'cat1', name: 'Technology', slug: 'technology', description: 'Core software engineering, algorithms, and web tools.', postCount: 8 },
  { _id: 'cat2', id: 'cat2', name: 'Artificial Intelligence', slug: 'artificial-intelligence', description: 'LLMs, machine learning models, LangGraph, and automation.', postCount: 7 },
  { _id: 'cat3', id: 'cat3', name: 'Web Design', slug: 'web-design', description: 'UI/UX layout strategies, glassmorphism, and responsive CSS.', postCount: 5 },
  { _id: 'cat4', id: 'cat4', name: 'SaaS Strategy', slug: 'saas-strategy', description: 'Growth metrics, platform architecture, and product management.', postCount: 2 },
=======
  { _id: 'cat1', id: 'cat1', name: 'Technology', slug: 'technology', description: 'Core software engineering, algorithms, and web tools.', postCount: 2 },
  { _id: 'cat2', id: 'cat2', name: 'Artificial Intelligence', slug: 'artificial-intelligence', description: 'LLMs, machine learning models, and automation.', postCount: 1 },
  { _id: 'cat3', id: 'cat3', name: 'Web Design', slug: 'web-design', description: 'UI/UX layout strategies, glassmorphism, and responsive CSS.', postCount: 1 },
  { _id: 'cat4', id: 'cat4', name: 'SaaS Strategy', slug: 'saas-strategy', description: 'Growth metrics, platform architecture, and product management.', postCount: 0 },
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
];

export const mockUsers = [
  {
    _id: 'user1',
    id: 'user1',
    username: 'aman',
    name: 'Aman (Lead Developer)',
    email: 'amanvrma089@gmail.com',
    password: '$2a$10$YourHashedPasswordHereOrMatchPassword', // admin123
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    bio: 'Full Stack MERN Developer & System Architect.',
    website: 'https://github.com/aman5123',
    bookmarks: [],
    createdAt: new Date(),
  },
  {
    _id: 'user1_alt',
    id: 'user1_alt',
    username: 'admin',
    name: 'Aman (Admin)',
    email: 'admin@cms.com',
    password: '$2a$10$YourHashedPasswordHereOrMatchPassword', // admin123
    role: 'admin',
<<<<<<< HEAD
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
=======
    avatar: 'https://unsplash.com/photos/a-lush-green-forest-filled-with-lots-of-trees-fWBZ9r4vO9M',
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
    bio: 'Full Stack MERN Developer & System Architect.',
    website: 'https://github.com/aman5123',
    bookmarks: [],
    createdAt: new Date(),
  },
  {
    _id: 'user2',
    id: 'user2',
    username: 'AyushSrivastav',
    name: 'Ayush Srivastav',
    email: 'isomeone5123@gmail.com',
    password: 'author123',
    role: 'author',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
<<<<<<< HEAD
    bio: 'Lead technical writer focusing on modern JS frameworks and AI integrations.',
=======
    bio: 'Lead technical writer focusing on JS frameworks.',
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
    website: '',
    bookmarks: [],
    createdAt: new Date(),
  },
];

export const mockPosts = [
  {
    _id: 'post1',
    id: 'post1',
    title: 'Mastering Clean Code Architecture in MERN Applications',
    slug: 'mastering-clean-code-architecture-in-mern-applications',
    content: `
      <h2>The Core Pillars of Clean MERN Code</h2>
      <p>Building scalable web applications requires strict separation of concerns. In modern MERN stack projects, separating database models, API controllers, and presentation components guarantees maintainability over long lifecycles.</p>
      <h3>1. Controller Decoupling</h3>
      <p>Avoid placing heavy business logic or raw database queries inside Express route files. Route definitions should act as simple mappers between endpoints and controller handlers.</p>
      <h3>2. Async Handler Abstractions</h3>
      <p>Wrap standard Promises using try-catch blocks or custom middleware to ensure unhandled promise rejections never crash your server.</p>
      <pre><code>// Example Clean Controller Handler
export const getPosts = async (req, res) => {
  const posts = await Post.find().populate('category');
  res.json(posts);
};</code></pre>
<<<<<<< HEAD
      <h3>3. Type Validation & Boundary Sanitization</h3>
      <p>Validating incoming payloads before they touch the database eliminates subtle bugs and security vulnerabilities like NoSQL injection.</p>
=======
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
    `,
    summary: 'Learn best practices for structuring models, routes, and controllers in production MERN stack projects.',
    category: 'cat1',
    categoryName: 'Technology',
<<<<<<< HEAD
    tags: ['JavaScript', 'React', 'NodeJS', 'MongoDB', 'Architecture'],
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800',
    status: 'published',
    views: 1420,
    likes: 48,
    readingTime: '4 min read',
    author: 'user1',
    authorName: 'Aman',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
=======
    tags: ['JavaScript', 'React', 'NodeJS', 'MongoDB'],
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800',
    status: 'published',
    views: 1420,
    readingTime: '4 min read',
    author: 'user1',
    authorName: 'Aman',
    authorAvatar: 'https://i.pinimg.com/1200x/c8/2d/e9/c82de9e526c2777a21778abfd8e250e0.jpg',
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
    publishDate: new Date('2026-06-15'),
    createdAt: new Date('2026-06-15'),
  },
  {
    _id: 'post2',
    id: 'post2',
    title: 'The Rise of Large Language Models in Content Strategy',
    slug: 'the-rise-of-large-language-models-in-content-strategy',
    content: `
      <h2>AI-Driven Publishing Workflows</h2>
      <p>Large Language Models are transforming how digital content is planned, created, and optimized. From automated tagging to real-time draft suggestions, AI tools provide immense leverage to modern editorial teams.</p>
      <h3>Contextual Summarization</h3>
      <p>By generating quick 2-sentence summaries from long-form technical articles, platforms can significantly improve reader engagement and click-through rates on search grids.</p>
<<<<<<< HEAD
      <h3>Human-in-the-Loop Editorial Loops</h3>
      <p>The highest quality publications don't let AI run on autopilot. Instead, they use agentic checkpoints where human writers review, steer, and fact-check every section before publishing.</p>
      <blockquote>"AI doesn't replace the author; it amplifies curiosity and clears away formatting roadblocks."</blockquote>
=======
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
    `,
    summary: 'How artificial intelligence and generative models are reshaping digital blogging ecosystems.',
    category: 'cat2',
    categoryName: 'Artificial Intelligence',
    tags: ['AI', 'LLM', 'ContentStrategy', 'Automation'],
    coverImage: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800',
    status: 'published',
<<<<<<< HEAD
    views: 1980,
    likes: 62,
    readingTime: '3 min read',
    author: 'user2',
    authorName: 'Ayush Srivastav',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
=======
    views: 980,
    readingTime: '3 min read',
    author: 'user2',
    authorName: 'Ayush Srivastav',
    authorAvatar: 'https://i.pinimg.com/736x/3e/dc/c3/3edcc32442cf0f3173b7852dc53a3618.jpg',
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
    publishDate: new Date('2026-06-18'),
    createdAt: new Date('2026-06-18'),
  },
  {
    _id: 'post3',
    id: 'post3',
    title: 'Designing the Perfect Light & Dark Theme Glassmorphism UI',
    slug: 'designing-the-perfect-light-dark-theme-glassmorphism-ui',
    content: `
      <h2>The Glassmorphism Visual System</h2>
      <p>Creating a seamless transition between light and dark modes requires more than just swapping background colors. Utilizing CSS custom properties and backdrop-filters delivers a futuristic glass appearance across all viewport sizes.</p>
      <h3>Backdrop Filter & CSS Variables</h3>
      <pre><code>:root {
  --surface: rgba(255, 255, 255, 0.7);
  --backdrop: blur(12px);
<<<<<<< HEAD
  --border: rgba(255, 255, 255, 0.2);
}
[data-theme="dark"] {
  --surface: rgba(15, 23, 42, 0.75);
  --border: rgba(255, 255, 255, 0.08);
}</code></pre>
      <h3>Color Contrast and Accessibility (WCAG 2.1)</h3>
      <p>Frosted glass can inadvertently wash out text. Always maintain at least a 4.5:1 contrast ratio between your typography and blurred background contents.</p>
=======
}
[data-theme="dark"] {
  --surface: rgba(15, 23, 42, 0.75);
}</code></pre>
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
    `,
    summary: 'A step-by-step design guide to implementing adaptive themes with CSS custom properties.',
    category: 'cat3',
    categoryName: 'Web Design',
    tags: ['CSS', 'UI/UX', 'Glassmorphism', 'DesignSystem'],
    coverImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800',
    status: 'published',
<<<<<<< HEAD
    views: 1250,
    likes: 39,
    readingTime: '5 min read',
    author: 'user1',
    authorName: 'Aman',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    publishDate: new Date('2026-06-20'),
    createdAt: new Date('2026-06-20'),
  },
  {
    _id: 'post4',
    id: 'post4',
    title: 'Building Stateful AI Multi-Agent Workflows with LangGraph',
    slug: 'building-stateful-ai-multi-agent-workflows-langgraph',
    content: `
      <h2>Why LangGraph Changes the Game for AI Engineers</h2>
      <p>Traditional prompt chains are linear: Prompt A -> Response A -> Prompt B -> Response B. Real-world tasks, like researching, outlining, drafting, and proofreading an article, require loops, branching logic, and persistent state.</p>
      <h3>Core Concepts of StateGraph</h3>
      <ul>
        <li><strong>Channels & State Annotations:</strong> A centralized typed object that flows through nodes.</li>
        <li><strong>Nodes:</strong> Dedicated worker functions (e.g. Outliner node, Writer node, Fact-Checker node).</li>
        <li><strong>Conditional Edges:</strong> Routing decisions based on model evaluation (e.g., if draft quality < 8, loop back to rewrite).</li>
      </ul>
      <pre><code>import { StateGraph, Annotation, END } from '@langchain/langgraph';

const GraphState = Annotation.Root({
  topic: Annotation({ reducer: (_, v) => v }),
  outline: Annotation({ reducer: (_, v) => v, default: () => '' }),
  draft: Annotation({ reducer: (_, v) => v, default: () => '' }),
});

const workflow = new StateGraph(GraphState)
  .addNode('outliner', outlineStep)
  .addNode('writer', draftStep)
  .addEdge('outliner', 'writer')
  .addEdge('writer', END);</code></pre>
      <p>By breaking monolithic LLM calls into discrete graph stages, latency is reduced and prompt debugging becomes predictable.</p>
    `,
    summary: 'Discover how LangGraph enables cyclical, stateful AI pipelines for complex content automation.',
    category: 'cat2',
    categoryName: 'Artificial Intelligence',
    tags: ['LangGraph', 'LangChain', 'AI', 'MultiAgent', 'Python', 'NodeJS'],
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800',
    status: 'published',
    views: 3120,
    likes: 95,
    readingTime: '6 min read',
    author: 'user1',
    authorName: 'Aman',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    publishDate: new Date('2026-06-22'),
    createdAt: new Date('2026-06-22'),
  },
  {
    _id: 'post5',
    id: 'post5',
    title: 'Optimizing Google Gemini 1.5 & 2.0 API Token Usage & Latency',
    slug: 'optimizing-google-gemini-api-token-usage-latency',
    content: `
      <h2>High Performance, Low Cost with Gemini Flash Models</h2>
      <p>Google's Gemini 1.5 Flash and 2.0 Flash models provide an extraordinary balance of massive context windows, ultra-fast TTFT (Time To First Token), and cost efficiency. When integrating Gemini into production applications, strategic token budgeting makes all the difference.</p>
      <h3>1. System Instruction Pinning</h3>
      <p>Instead of repeating guidelines in every user prompt, leverage dedicated system instructions. Gemini caches system contexts across calls, saving input tokens.</p>
      <h3>2. Structured JSON Output Modes</h3>
      <p>Enforce JSON schemas using <code>responseSchema</code> or Pydantic/Zod wrappers in LangChain. This prevents conversational rambling and guarantees parseable payloads on the first try.</p>
      <pre><code>const model = new ChatGoogleGenerativeAI({
  model: 'gemini-1.5-flash',
  temperature: 0.3,
  maxOutputTokens: 2048,
});</code></pre>
      <h3>3. In-Memory Prompt Deduplication</h3>
      <p>Cache identical prompt inquiries (like headline generation for recurring topics) to protect API quotas and give readers sub-50ms instant responses.</p>
    `,
    summary: 'Actionable techniques to get the fastest inference and lowest costs out of Google Gemini APIs.',
    category: 'cat2',
    categoryName: 'Artificial Intelligence',
    tags: ['Gemini', 'GoogleAI', 'LLM', 'Performance', 'CostOptimization'],
    coverImage: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800',
    status: 'published',
    views: 2840,
    likes: 81,
    readingTime: '5 min read',
    author: 'user1',
    authorName: 'Aman',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    publishDate: new Date('2026-06-25'),
    createdAt: new Date('2026-06-25'),
  },
  {
    _id: 'post6',
    id: 'post6',
    title: 'React 19 & Next-Gen State Management Patterns',
    slug: 'react-19-next-gen-state-management-patterns',
    content: `
      <h2>The Evolution Beyond Boilerplate Redux</h2>
      <p>React 19 elevates server actions, <code>useActionState</code>, and built-in optimistic updates into first-class citizens. Developers no longer need hundreds of lines of middleware just to submit a form or toggle a bookmark.</p>
      <h3>useOptimistic for Snappy Feed Interactions</h3>
      <p>When a reader clicks 'Bookmark' or 'Like', don't wait for server roundtrips. Render the active state immediately and gracefully rollback if network drops.</p>
      <pre><code>const [optimisticLikes, setOptimisticLikes] = useOptimistic(
  likes,
  (state, update) => state + update
);</code></pre>
      <h3>Component Colocation</h3>
      <p>Keep state as close to where it is consumed as possible. Global state should be reserved for truly shared concerns: theme mode and authentication session tokens.</p>
    `,
    summary: 'Mastering modern React patterns, server actions, and optimistic UI transitions.',
    category: 'cat1',
    categoryName: 'Technology',
    tags: ['React', 'JavaScript', 'Frontend', 'WebDev', 'StateManagement'],
    coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
    status: 'published',
    views: 2190,
    likes: 74,
    readingTime: '6 min read',
    author: 'user2',
    authorName: 'Ayush Srivastav',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    publishDate: new Date('2026-06-28'),
    createdAt: new Date('2026-06-28'),
  },
  {
    _id: 'post7',
    id: 'post7',
    title: 'CSS Grid vs Flexbox: The Ultimate Architectural Guide',
    slug: 'css-grid-vs-flexbox-ultimate-architectural-guide',
    content: `
      <h2>Stop Guessing: 1D vs 2D Layouts</h2>
      <p>Flexbox and CSS Grid are not rivals; they are complementary superpowers. Understanding their geometry eliminates 90% of styling headaches.</p>
      <h3>When to Choose Flexbox</h3>
      <ul>
        <li>Navigation bars, badges, icon rows, and centered modal contents.</li>
        <li>Content-driven widths where elements expand naturally to fit labels.</li>
      </ul>
      <h3>When to Choose CSS Grid</h3>
      <ul>
        <li>Responsive article card feeds that adapt from 1 to 3 columns without media queries.</li>
        <li>Complex dashboard layouts with headers, fixed sidebars, and fluid main panels.</li>
      </ul>
      <pre><code>.posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 28px;
}</code></pre>
    `,
    summary: 'A definitive comparison showing when to use CSS Grid and when to pick Flexbox.',
    category: 'cat3',
    categoryName: 'Web Design',
    tags: ['CSS', 'Flexbox', 'CSSGrid', 'Responsive', 'Frontend'],
    coverImage: 'https://images.unsplash.com/photo-1517134191118-9d595e4c8c2b?w=800',
    status: 'published',
    views: 1840,
    likes: 56,
    readingTime: '4 min read',
    author: 'user1',
    authorName: 'Aman',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    publishDate: new Date('2026-07-01'),
    createdAt: new Date('2026-07-01'),
  },
  {
    _id: 'post8',
    id: 'post8',
    title: 'MongoDB Atlas Scaling: Indexing, Connection Pools, and Replica Sets',
    slug: 'mongodb-atlas-scaling-indexing-connection-pools',
    content: `
      <h2>Handling High Concurrency in Node.js Microservices</h2>
      <p>A query that runs in 2ms in local development can easily become a 500ms bottleneck when thousands of concurrent users hit your blog feed.</p>
      <h3>Compound Indexes on Critical Read Paths</h3>
      <p>Always build compound indexes that cover your most frequent query filters. For a published article feed, index <code>{ status: 1, createdAt: -1 }</code>.</p>
      <pre><code>PostSchema.index({ status: 1, createdAt: -1 });
PostSchema.index({ slug: 1 }, { unique: true });</code></pre>
      <h3>Managing Mongoose Connection Pools</h3>
      <p>Serverless environments and containerized Node apps must configure pool sizes carefully to avoid exhausting Atlas connection limits.</p>
    `,
    summary: 'Database optimization guide covering Mongoose connection pooling, compound indexing, and query plans.',
    category: 'cat1',
    categoryName: 'Technology',
    tags: ['MongoDB', 'Atlas', 'Database', 'NodeJS', 'Backend'],
    coverImage: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800',
    status: 'published',
    views: 1620,
    likes: 42,
    readingTime: '5 min read',
    author: 'user1',
    authorName: 'Aman',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    publishDate: new Date('2026-07-04'),
    createdAt: new Date('2026-07-04'),
  },
  {
    _id: 'post9',
    id: 'post9',
    title: 'Building Interactive RAG Search with Vector Embeddings',
    slug: 'building-interactive-rag-search-vector-embeddings',
    content: `
      <h2>Beyond Keyword Search: Semantic Discovery</h2>
      <p>When users search for "how to speed up my site", traditional regex matching misses articles titled "Mastering Redis Cache & Web Performance". Retrieval-Augmented Generation (RAG) bridges this gap using semantic vector embeddings.</p>
      <h3>The End-to-End Pipeline</h3>
      <ol>
        <li>Chunk blog content into 500-token semantic windows.</li>
        <li>Generate embeddings using high-dimensional embedding models.</li>
        <li>Perform cosine similarity queries to fetch relevant documents.</li>
        <li>Synthesize an intelligent synthesized answer with Gemini or Groq.</li>
      </ol>
      <pre><code>import { MemoryVectorStore } from 'langchain/vectorstores/memory';

const vectorStore = await MemoryVectorStore.fromDocuments(docs, embeddings);
const results = await vectorStore.similaritySearch("latency bottlenecks", 3);</code></pre>
    `,
    summary: 'Implement intelligent semantic search and AI Q&A over your blog archives.',
    category: 'cat2',
    categoryName: 'Artificial Intelligence',
    tags: ['RAG', 'VectorDB', 'LangChain', 'AI', 'Search'],
    coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800',
    status: 'published',
    views: 3410,
    likes: 112,
    readingTime: '7 min read',
    author: 'user2',
    authorName: 'Ayush Srivastav',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    publishDate: new Date('2026-07-06'),
    createdAt: new Date('2026-07-06'),
  },
  {
    _id: 'post10',
    id: 'post10',
    title: 'The Psychology of Color and Micro-Interactions in SaaS',
    slug: 'psychology-of-color-and-micro-interactions-saas',
    content: `
      <h2>Design That Whispers Rather Than Shouts</h2>
      <p>Modern product design is defined by subtle micro-interactions: the smooth 150ms elevation of a card on hover, the gentle pulse of a live autosave indicator, and palette harmony.</p>
      <h3>Color Semantics</h3>
      <ul>
        <li><strong>Indigo & Violet:</strong> Evokes intelligence, creative ambition, and modern AI capabilities.</li>
        <li><strong>Emerald Green:</strong> Signals safety, verified actions, and publication success.</li>
        <li><strong>Amber & Coral:</strong> Highlights pending moderation states and draft warnings.</li>
      </ul>
      <p>When users feel visual feedback instantly, their cognitive trust in your platform skyrockets.</p>
    `,
    summary: 'How intentional micro-animations and color choices build user trust and delight.',
    category: 'cat3',
    categoryName: 'Web Design',
    tags: ['UI/UX', 'ColorTheory', 'Design', 'MicroInteractions', 'SaaS'],
    coverImage: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800',
    status: 'published',
    views: 1110,
    likes: 35,
    readingTime: '4 min read',
    author: 'user2',
    authorName: 'Ayush Srivastav',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    publishDate: new Date('2026-07-09'),
    createdAt: new Date('2026-07-09'),
  },
  {
    _id: 'post11',
    id: 'post11',
    title: 'Production Dockerization for MERN Stack Applications',
    slug: 'production-dockerization-mern-stack-applications',
    content: `
      <h2>Multi-Stage Builds for Minimalist Production Images</h2>
      <p>A naive Docker image bundling node_modules, devDependencies, and raw source files can easily exceed 1.2GB. Multi-stage builds strip out compilers and tests, dropping image sizes under 150MB.</p>
      <h3>Frontend Static Build Stage</h3>
      <pre><code># Multi-stage Dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY client/package*.json ./
RUN npm ci
COPY client/ .
RUN npm run build

FROM node:20-alpine AS server
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
COPY --from=builder /app/dist ./client/dist
EXPOSE 5000
CMD ["node", "server/server.js"]</code></pre>
      <p>With this setup, deployment to any VPS or container cloud takes mere seconds.</p>
    `,
    summary: 'Step-by-step walkthrough of creating secure, lightweight Docker containers for MERN apps.',
    category: 'cat1',
    categoryName: 'Technology',
    tags: ['Docker', 'DevOps', 'Containers', 'NodeJS', 'Deployment'],
    coverImage: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?w=800',
    status: 'published',
    views: 1780,
    likes: 49,
    readingTime: '6 min read',
    author: 'user1',
    authorName: 'Aman',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    publishDate: new Date('2026-07-12'),
    createdAt: new Date('2026-07-12'),
  },
  {
    _id: 'post12',
    id: 'post12',
    title: 'TypeScript 5.x Mastery: Generics, Mapped Types & Discriminated Unions',
    slug: 'typescript-mastery-generics-mapped-types-discriminated-unions',
    content: `
      <h2>Bulletproofing Your JavaScript Ecosystem</h2>
      <p>TypeScript eliminates entire classes of runtime errors before code even hits staging. Advanced features like Discriminated Unions transform complex state machines into self-documenting code.</p>
      <h3>Discriminated Unions for Network States</h3>
      <pre><code>type AsyncState&lt;T&gt; =
  | { status: 'idle' }
  | { status: 'pending' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

function renderView(state: AsyncState&lt;Post[]&gt;) {
  switch (state.status) {
    case 'success': return displayPosts(state.data);
    case 'error': return displayError(state.message);
  }
}</code></pre>
      <p>The compiler enforces exhaustive checks, meaning no unhandled error screen slips through.</p>
    `,
    summary: 'Mastering advanced TypeScript type gymnastics for production applications.',
    category: 'cat1',
    categoryName: 'Technology',
    tags: ['TypeScript', 'JavaScript', 'Programming', 'WebDev'],
    coverImage: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800',
    status: 'published',
    views: 2040,
    likes: 67,
    readingTime: '5 min read',
    author: 'user1',
    authorName: 'Aman',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    publishDate: new Date('2026-07-15'),
    createdAt: new Date('2026-07-15'),
  },
  {
    _id: 'post13',
    id: 'post13',
    title: 'Prompt Engineering for Developers: Few-Shot, CoT, and System Steering',
    slug: 'prompt-engineering-developers-few-shot-cot-system-steering',
    content: `
      <h2>Treating Prompts as Deterministic Code</h2>
      <p>Treating LLMs like magic black boxes leads to inconsistent outputs. Applying software engineering rigor to prompt development yields predictable, repeatable results.</p>
      <h3>1. Chain-of-Thought (CoT) Prompting</h3>
      <p>By forcing the model to generate intermediate reasoning tokens ("Let's think step by step through the article outline"), logic flaws drop by up to 70%.</p>
      <h3>2. Structured Few-Shot Exemplars</h3>
      <p>Providing 2 concise input/output examples trains the model on your publication's exact headline cadence and tone.</p>
    `,
    summary: 'A developer-first guide to crafting reliable, high-accuracy LLM prompts.',
    category: 'cat2',
    categoryName: 'Artificial Intelligence',
    tags: ['PromptEngineering', 'AI', 'LLM', 'Gemini', 'LangChain'],
    coverImage: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800',
    status: 'published',
    views: 2950,
    likes: 91,
    readingTime: '6 min read',
    author: 'user2',
    authorName: 'Ayush Srivastav',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    publishDate: new Date('2026-07-18'),
    createdAt: new Date('2026-07-18'),
  },
  {
    _id: 'post14',
    id: 'post14',
    title: 'Building Real-Time Collaborative Features with Server-Sent Events',
    slug: 'building-real-time-features-server-sent-events',
    content: `
      <h2>Why SSE Outperforms WebSockets for AI Text Streaming</h2>
      <p>When streaming token generation from models like Groq or Gemini, full-duplex WebSockets introduce unnecessary proxy overhead. Server-Sent Events (SSE) operate over standard HTTP/1.1 and HTTP/2 connections with built-in reconnection logic.</p>
      <pre><code>// Express SSE Endpoint
app.get('/api/ai/stream', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.write('data: {"chunk": "Hello"}\\n\\n');
});</code></pre>
      <p>The client uses the native <code>EventSource</code> API with zero external dependencies.</p>
    `,
    summary: 'Streaming AI tokens and real-time updates smoothly using native Server-Sent Events.',
    category: 'cat1',
    categoryName: 'Technology',
    tags: ['SSE', 'Streaming', 'NodeJS', 'RealTime', 'API'],
    coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800',
    status: 'published',
    views: 1890,
    likes: 58,
    readingTime: '5 min read',
    author: 'user1',
    authorName: 'Aman',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    publishDate: new Date('2026-07-21'),
    createdAt: new Date('2026-07-21'),
  },
  {
    _id: 'post15',
    id: 'post15',
    title: 'Mobile-First Responsive Web Design: Viewports, Clamps, and Touch Targets',
    slug: 'mobile-first-responsive-web-design-viewports-clamps-touch',
    content: `
      <h2>Designing for the 60%+ Mobile Audience</h2>
      <p>Desktop-first CSS leads to bulky media query overrides. Inverting your methodology to mobile-first guarantees that devices with the lowest bandwidth receive the leanest styles first.</p>
      <h3>Fluid Typography with CSS Clamp</h3>
      <pre><code>h1 {
  font-size: clamp(1.75rem, 4vw + 1rem, 3.2rem);
  line-height: 1.2;
}</code></pre>
      <p>This dynamic function eliminates awkward font resizing at arbitrary breakpoint thresholds.</p>
    `,
    summary: 'Techniques for building touch-friendly, high-performance responsive interfaces.',
    category: 'cat3',
    categoryName: 'Web Design',
    tags: ['MobileFirst', 'Responsive', 'CSS', 'UI/UX'],
    coverImage: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800',
    status: 'published',
    views: 1390,
    likes: 41,
    readingTime: '4 min read',
    author: 'user2',
    authorName: 'Ayush Srivastav',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    publishDate: new Date('2026-07-24'),
    createdAt: new Date('2026-07-24'),
  },
  {
    _id: 'post16',
    id: 'post16',
    title: 'Web Security Essentials: OWASP Top 10, JWT Security & Helmet Middleware',
    slug: 'web-security-essentials-owasp-jwt-helmet',
    content: `
      <h2>Hardening Your Node.js & Express Stack</h2>
      <p>Securing a web application is not an afterthought; it is an architectural contract. Simple misconfigurations can expose session credentials or database records.</p>
      <h3>1. Proper JWT Storage</h3>
      <p>Store access tokens in <code>httpOnly, Secure, SameSite=Strict</code> cookies rather than unprotected local storage whenever possible to protect against XSS token harvesting.</p>
      <h3>2. Securing HTTP Headers with Helmet</h3>
      <pre><code>import helmet from 'helmet';
app.use(helmet());</code></pre>
      <p>A single middleware invocation sets Content Security Policies, X-Frame-Options, and disables X-Powered-By leakage.</p>
    `,
    summary: 'Practical defense strategies for securing authentication endpoints and Express APIs.',
    category: 'cat1',
    categoryName: 'Technology',
    tags: ['Security', 'OWASP', 'JWT', 'NodeJS', 'Express'],
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800',
    status: 'published',
    views: 2470,
    likes: 83,
    readingTime: '6 min read',
    author: 'user1',
    authorName: 'Aman',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    publishDate: new Date('2026-07-27'),
    createdAt: new Date('2026-07-27'),
  },
  {
    _id: 'post17',
    id: 'post17',
    title: 'SaaS Product Metrics: Tracking Activation, Churn, and CAC to LTV',
    slug: 'saas-product-metrics-activation-churn-cac-ltv',
    content: `
      <h2>The North Star Metrics Every Founder Must Track</h2>
      <p>Building a great product is only half the battle. If your unit economics are broken, scaling marketing only burns capital faster.</p>
      <h3>1. The Aha! Activation Moment</h3>
      <p>Identify the exact action that correlates with 30-day retention. In a blog or CMS platform, it is usually publishing the first article within 48 hours of registration.</p>
      <h3>2. The Golden 3:1 LTV to CAC Ratio</h3>
      <p>Your Customer Lifetime Value must be at least 3x your Customer Acquisition Cost to maintain a sustainable, self-funding growth loop.</p>
    `,
    summary: 'A metric-driven breakdown of SaaS growth economics and user engagement funnels.',
    category: 'cat4',
    categoryName: 'SaaS Strategy',
    tags: ['SaaS', 'Analytics', 'Growth', 'ProductManagement'],
    coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    status: 'published',
    views: 1540,
    likes: 52,
    readingTime: '5 min read',
    author: 'user1',
    authorName: 'Aman',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    publishDate: new Date('2026-07-30'),
    createdAt: new Date('2026-07-30'),
  },
  {
    _id: 'post18',
    id: 'post18',
    title: 'Git & GitHub Collaboration Workflows for High-Velocity Teams',
    slug: 'git-github-collaboration-workflows-high-velocity-teams',
    content: `
      <h2>Clean Histories, Painless Merges</h2>
      <p>Chaotic Git commit logs with messages like "fixed bug" or "test 2" turn code reviews into archaeology. Professional teams adhere to structured standards.</p>
      <h3>Conventional Commits</h3>
      <pre><code>feat: implement streaming AI writing sidebar
fix: resolve mobile theme toggle icon flicker
refactor: decouple LangGraph state nodes into discrete modules</code></pre>
      <p>Conventional commits enable automated semantic versioning, changelog generation, and lightning-fast blame tracking.</p>
    `,
    summary: 'Branching strategies, pull request etiquette, and automated git hooks that keep teams shipping quickly.',
    category: 'cat1',
    categoryName: 'Technology',
    tags: ['Git', 'GitHub', 'Workflow', 'DevOps', 'Collaboration'],
    coverImage: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800',
    status: 'published',
    views: 1960,
    likes: 64,
    readingTime: '5 min read',
    author: 'user1',
    authorName: 'Aman',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    publishDate: new Date('2026-08-02'),
    createdAt: new Date('2026-08-02'),
  },
  {
    _id: 'post19',
    id: 'post19',
    title: 'The Evolution of Generative Search: AI Overviews and the Future of SEO',
    slug: 'evolution-of-generative-search-ai-overviews-future-seo',
    content: `
      <h2>Adapting to AI-First Discovery Engines</h2>
      <p>Search engines are no longer just directories of ten blue links. Google Gemini Overviews and Perplexity synthesize direct answers from indexed pages.</p>
      <h3>Information Gain is the New Keyword Density</h3>
      <p>AI search models prioritize sources that contain unique data, original code samples, and firsthand case studies. Rehashed generic articles get dropped from citation indices.</p>
      <h3>Authoritativeness (E-E-A-T)</h3>
      <p>Displaying author credentials, bios, social profiles, and clear publication dates directly signals trust to modern crawlers.</p>
    `,
    summary: 'How search is changing in the age of LLM answer engines and how creators can stay ahead.',
    category: 'cat2',
    categoryName: 'Artificial Intelligence',
    tags: ['SEO', 'AI', 'Search', 'Gemini', 'ContentStrategy'],
    coverImage: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800',
    status: 'published',
    views: 2680,
    likes: 88,
    readingTime: '6 min read',
    author: 'user2',
    authorName: 'Ayush Srivastav',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    publishDate: new Date('2026-08-05'),
    createdAt: new Date('2026-08-05'),
  },
  {
    _id: 'post20',
    id: 'post20',
    title: 'Web Performance Optimization: Core Web Vitals, LCP, and CLS',
    slug: 'web-performance-optimization-core-web-vitals-lcp-cls',
    content: `
      <h2>Sub-Second Page Loads That Boost Engagement</h2>
      <p>Google's Core Web Vitals directly impact search ranking and reader retention. Every 100ms of latency reduction directly improves reader retention.</p>
      <h3>1. Largest Contentful Paint (LCP)</h3>
      <p>Ensure hero images are preloaded and served in modern formats like WebP or AVIF with proper aspect ratios.</p>
      <h3>2. Cumulative Layout Shift (CLS)</h3>
      <p>Always specify explicit width and height attributes on images and ad slots so the page layout remains stable while assets load.</p>
      <pre><code>&lt;img src="cover.webp" width="800" height="450" fetchpriority="high" /&gt;</code></pre>
    `,
    summary: 'Mastering Lighthouse audits, image optimization, and font loading for blazing-fast speed.',
    category: 'cat1',
    categoryName: 'Technology',
    tags: ['Performance', 'WebDev', 'SEO', 'Optimization', 'CoreWebVitals'],
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
    status: 'published',
    views: 3290,
    likes: 104,
    readingTime: '6 min read',
    author: 'user1',
    authorName: 'Aman',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    publishDate: new Date('2026-08-08'),
    createdAt: new Date('2026-08-08'),
  },
=======
    views: 750,
    readingTime: '5 min read',
    author: 'user1',
    authorName: 'Aman',
    authorAvatar: 'https://i.pinimg.com/1200x/c8/2d/e9/c82de9e526c2777a21778abfd8e250e0.jpg',
    publishDate: new Date('2026-06-20'),
    createdAt: new Date('2026-06-20'),
  },
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
];

export const mockComments = [
  {
    _id: 'com1',
    id: 'com1',
    post: 'post1',
    postTitle: 'Mastering Clean Code Architecture in MERN Applications',
    author: 'John Doe',
    email: 'user@cms.com',
<<<<<<< HEAD
    content: 'Fantastic architecture breakdown by Aman! Clean controller decoupling makes long-term maintenance so much easier.',
    status: 'approved',
    createdAt: new Date(),
  },
  {
    _id: 'com2',
    id: 'com2',
    post: 'post4',
    postTitle: 'Building Stateful AI Multi-Agent Workflows with LangGraph',
    author: 'Sarah Chen',
    email: 'sarah@ai-labs.dev',
    content: 'LangGraph is truly a breakthrough for multi-step AI pipelines. The conditional looping edges save so much fragile glue code.',
    status: 'approved',
    createdAt: new Date(),
  },
  {
    _id: 'com3',
    id: 'com3',
    post: 'post5',
    postTitle: 'Optimizing Google Gemini 1.5 & 2.0 API Token Usage & Latency',
    author: 'Marcus Brody',
    email: 'marcus@techreview.io',
    content: 'Gemini 1.5 Flash TTFT speed is incredible. The token caching tips here immediately slashed our inference budget.',
=======
    content: 'Fantastic article by Aman! Clean architecture makes long-term maintenance so much easier.',
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
    status: 'approved',
    createdAt: new Date(),
  },
];
