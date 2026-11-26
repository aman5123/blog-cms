// storage.js - LocalStorage Repository Layer

const DEFAULT_USERS = [
  {
    id: 1,
    username: "admin",
    email: "admin@cms.com",
    password: "admin123", // In a real app, this would be hashed
    name: "Alex Rivera",
    role: "admin",
    status: "active",
    bio: "Lead developer and platform architect. Enjoys deep dives into design systems and database architecture.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: 2,
    username: "jane_author",
    email: "author@cms.com",
    password: "author123",
    name: "Jane Doe",
    role: "author",
    status: "active",
    bio: "Content strategist and tech journalist. Writing about the future of AI, web experiences, and product design.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: 3,
    username: "john_doe",
    email: "user@cms.com",
    password: "user123",
    name: "John Reader",
    role: "user",
    status: "active",
    bio: "Avid tech reader and UI reviewer.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
  }
];

const DEFAULT_CATEGORIES = [
  { id: 1, name: "Technology", slug: "technology" },
  { id: 2, name: "Artificial Intelligence", slug: "ai" },
  { id: 3, name: "Web Design", slug: "web-design" },
  { id: 4, name: "Lifestyle", slug: "lifestyle" }
];

const DEFAULT_POSTS = [
  {
    id: 1,
    title: "Designing the Perfect Light & Dark Theme System",
    slug: "designing-perfect-theme-system",
    content: `<p>Creating a seamless transition between light and dark modes requires more than just swapping background colors. A successful design system carefully balances contrast, reduces eye strain, and maintains visual hierarchy across both states.</p>
    <h3>1. The Contrast Equation</h3>
    <p>When swapping variables, pure black (#000) or pure white (#fff) can create harsh contrast. Instead, try utilizing slate tones like #090d16 or off-whites like #f8fafc. These softer tones reduce user fatigue during long reading sessions.</p>
    <p>Using CSS variables, we can construct customizable themes that adapt dynamically to user preferences:</p>
    <pre><code>:root {
  --background: #f8fafc;
  --surface: #ffffff;
  --text: #0f172a;
}
.dark-theme {
  --background: #0f172a;
  --surface: #1e293b;
  --text: #f8fafc;
}</code></pre>
    <h3>2. Image Contrast & Saturation</h3>
    <p>In dark mode, vibrant colors appear brighter. It's often helpful to dim images slightly using CSS filters to prevent them from blinding users:</p>
    <pre><code>.dark-theme img {
  filter: brightness(0.85) contrast(1.1);
}</code></pre>
    <p>This subtle adjustment makes the reading experience much more unified and premium. Experiment with gradients, micro-interactions, and custom borders to truly elevate your application.</p>`,
    categoryId: 3,
    tags: ["CSS", "Design Systems", "WebDev"],
    coverImage: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80",
    authorId: 1,
    publishDate: "2026-06-01T10:00:00.000Z",
    readingTime: "4 min read",
    status: "published",
    views: 1245
  },
  {
    id: 2,
    title: "The Rise of Large Language Models in Content Strategy",
    slug: "rise-llm-content-strategy",
    content: `<p>Large Language Models (LLMs) are transforming how digital content is planned, created, and optimized. Rather than replacing writers, these tools act as powerful creative partners, accelerating research and editing workflows.</p>
    <h3>Co-Writing and Dynamic Ideation</h3>
    <p>By leveraging structured prompts, content creators can brainstorm hundreds of angles for a single story in seconds. The trick lies in feeding the LLM unique context and specific brand guidelines to maintain a signature human voice.</p>
    <blockquote>"The goal is not to write faster, but to explore deeper angles and produce higher-quality insights for the reader."</blockquote>
    <p>In the coming years, we will see CMS engines integrating contextual assistance directly into editor screens, making drafting interactive and automated.</p>`,
    categoryId: 2,
    tags: ["AI", "Writing", "FutureTech"],
    coverImage: "https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800&auto=format&fit=crop&q=80",
    authorId: 2,
    publishDate: "2026-06-03T14:30:00.000Z",
    readingTime: "6 min read",
    status: "published",
    views: 890
  },
  {
    id: 3,
    title: "Mastering Clean Code in Vanilla JavaScript Applications",
    slug: "clean-code-vanilla-javascript",
    content: `<p>Frameworks come and go, but the core fundamentals of JavaScript remain. Writing maintainable, modular vanilla JS code is a superpower that guarantees fast load times and minimal library overhead.</p>
    <h3>Avoid Global Polluted Scope</h3>
    <p>By leveraging ES6 modules or immediately invoked functions, you isolate your variables and prevent side effects. Let's look at how modules keep namespaces clean:</p>
    <pre><code>// mathUtils.js
export const sum = (a, b) => a + b;

// main.js
import { sum } from './mathUtils.js';
console.log(sum(5, 10));</code></pre>
    <p>Furthermore, isolating storage logic from API handlers and presentation components models standard design patterns. It makes scaling your site straightforward.</p>`,
    categoryId: 1,
    tags: ["JavaScript", "Programming", "CleanCode"],
    coverImage: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&auto=format&fit=crop&q=80",
    authorId: 1,
    publishDate: "2026-06-04T08:15:00.000Z",
    readingTime: "5 min read",
    status: "published",
    views: 654
  },
  {
    id: 4,
    title: "SaaS Design Trends: Why Glassmorphism is Making a Comeback",
    slug: "saas-design-trends-glassmorphism",
    content: `<p>In modern web applications, visual hierarchy is key. Glassmorphism - characterized by its frosted-glass look, colorful backdrops, and subtle borders - is once again taking the SaaS world by storm.</p>
<<<<<<< HEAD
    <p>Its primary advantage is depth. By layering transparent elements, you establish structured overlays that direct user attention without feeling cluttered.</p>
    <h3>How to Implement Glassmorphism in CSS</h3>
    <pre><code>.glass-card {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}</code></pre>
    <p>The key to successful glassmorphism is restraint. Use it for cards, modals, and navigation elements — not as a blanket style for every component. Pair it with colorful gradient backgrounds to maximize the frosted effect.</p>`,
    categoryId: 3,
    tags: ["Design", "SaaS", "CSS", "Glassmorphism"],
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80",
    authorId: 2,
    publishDate: "2026-06-07T09:00:00.000Z",
    readingTime: "3 min read",
    status: "published",
    views: 512
  },
  {
    id: 5,
    title: "Building a REST API with Node.js, Express & MongoDB",
    slug: "building-rest-api-nodejs-express-mongodb",
    content: `<h2>Introduction to RESTful APIs</h2>
    <p>REST (Representational State Transfer) has become the de-facto standard for building web APIs. In this guide, we walk through building a production-ready REST API using Node.js, Express, and MongoDB — the backbone of the modern MERN stack.</p>
    <h3>Setting Up Your Project</h3>
    <pre><code>mkdir my-api && cd my-api
npm init -y
npm install express mongoose dotenv cors bcryptjs jsonwebtoken</code></pre>
    <h3>Defining Your Mongoose Schema</h3>
    <pre><code>import mongoose from 'mongoose';

const PostSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: String,
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});

export const Post = mongoose.model('Post', PostSchema);</code></pre>
    <h3>Writing CRUD Controllers</h3>
    <p>Keep your business logic clean by separating route definitions from controller functions. Each controller handles one responsibility: create, read, update, or delete a resource.</p>
    <h3>Authentication with JWT</h3>
    <p>Secure your endpoints with JSON Web Tokens. Issue a signed token on login and verify it in middleware for protected routes:</p>
    <pre><code>import jwt from 'jsonwebtoken';

export const protect = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Unauthorized' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
};</code></pre>
    <h3>Conclusion</h3>
    <p>Building a REST API with this stack gives you performance, flexibility, and an excellent developer experience. MongoDB's document model maps naturally to JavaScript objects, and Express keeps routing concise and predictable.</p>`,
    categoryId: 1,
    tags: ["NodeJS", "Express", "MongoDB", "API", "Backend"],
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80",
    authorId: 1,
    publishDate: "2026-06-10T07:30:00.000Z",
    readingTime: "7 min read",
    status: "published",
    views: 2341
  },
  {
    id: 6,
    title: "Understanding React Hooks: useState, useEffect & useCallback",
    slug: "understanding-react-hooks-complete-guide",
    content: `<h2>Why Hooks Changed Everything</h2>
    <p>React Hooks, introduced in v16.8, revolutionized how we write React components. By enabling state and side effects in functional components, hooks eliminated the need for class-based components in most scenarios.</p>
    <h3>useState — Managing Local State</h3>
    <pre><code>import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return (
    &lt;div&gt;
      &lt;p&gt;Count: {count}&lt;/p&gt;
      &lt;button onClick={() => setCount(c => c + 1)}&gt;Increment&lt;/button&gt;
    &lt;/div&gt;
  );
}</code></pre>
    <h3>useEffect — Side Effects & Lifecycle</h3>
    <p>useEffect replaces componentDidMount, componentDidUpdate, and componentWillUnmount. The dependency array is the key to controlling when effects run:</p>
    <pre><code>useEffect(() => {
  fetchData(); // runs on mount
  return () => cleanup(); // runs on unmount
}, []); // empty array = run once</code></pre>
    <h3>useCallback — Memoizing Functions</h3>
    <p>Prevent unnecessary re-renders by memoizing event handler functions with useCallback. This is especially useful when passing callbacks to child components optimized with React.memo.</p>
    <h3>Custom Hooks — Reusability at Its Best</h3>
    <p>Extract shared logic into custom hooks like useFetch, useLocalStorage, or useDebounce. This pattern dramatically reduces code duplication across components.</p>`,
    categoryId: 1,
    tags: ["React", "JavaScript", "Hooks", "Frontend"],
    coverImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=80",
    authorId: 2,
    publishDate: "2026-06-12T11:00:00.000Z",
    readingTime: "6 min read",
    status: "published",
    views: 1876
  },
  {
    id: 7,
    title: "How AI is Transforming Software Development in 2026",
    slug: "ai-transforming-software-development-2026",
    content: `<h2>The AI-Powered Developer in 2026</h2>
    <p>Artificial intelligence has moved from a novelty to a necessity in modern software development. From AI pair programmers to automated testing agents, the landscape has changed dramatically. Here's what every developer needs to know.</p>
    <h3>AI Code Generation</h3>
    <p>Tools powered by large language models can now generate boilerplate, suggest architectural patterns, and even write complete feature implementations from natural language descriptions. The key is learning how to write precise, context-rich prompts.</p>
    <blockquote>"The best developers in 2026 are the ones who know how to collaborate with AI, not compete with it."</blockquote>
    <h3>Automated Testing & Bug Detection</h3>
    <p>AI-powered static analysis tools scan codebases in real time, flagging security vulnerabilities, type errors, and performance bottlenecks before they reach production. This shrinks the feedback loop from days to seconds.</p>
    <h3>LangChain & Agentic Workflows</h3>
    <p>LangChain enables developers to build multi-step AI workflows that can browse the web, query databases, and call APIs autonomously. These "agentic" pipelines are transforming how we build intelligent backend systems.</p>
    <h3>The Human Element</h3>
    <p>Critical thinking, system design, and product intuition remain deeply human skills. AI amplifies these abilities — it doesn't replace them. The developers who thrive are those who use AI to handle repetitive tasks while focusing their energy on complex problem solving.</p>`,
    categoryId: 2,
    tags: ["AI", "LangChain", "FutureTech", "Development"],
    coverImage: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop&q=80",
    authorId: 2,
    publishDate: "2026-06-15T09:00:00.000Z",
    readingTime: "8 min read",
    status: "published",
    views: 3102
  },
  {
    id: 8,
    title: "CSS Grid vs Flexbox: When to Use Which Layout System",
    slug: "css-grid-vs-flexbox-when-to-use",
    content: `<h2>The Great Layout Debate</h2>
    <p>CSS Grid and Flexbox are both powerful layout tools, but they solve different problems. Understanding when to use each one will dramatically improve your ability to build complex UIs efficiently.</p>
    <h3>Flexbox: One-Dimensional Layouts</h3>
    <p>Flexbox excels at distributing space along a single axis — either a row or a column. It's perfect for:</p>
    <ul>
      <li>Navigation bars</li>
      <li>Button groups</li>
      <li>Centering content vertically and horizontally</li>
      <li>Card row components</li>
    </ul>
    <pre><code>.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}</code></pre>
    <h3>CSS Grid: Two-Dimensional Layouts</h3>
    <p>Grid is designed for controlling both rows and columns simultaneously. Use it for:</p>
    <ul>
      <li>Page-level layout structures</li>
      <li>Dashboard grids</li>
      <li>Magazine-style article layouts</li>
      <li>Image galleries</li>
    </ul>
    <pre><code>.dashboard {
  display: grid;
  grid-template-columns: 260px 1fr;
  grid-template-rows: 64px 1fr;
  min-height: 100vh;
}</code></pre>
    <h3>The Golden Rule</h3>
    <p>Use Flexbox for component-level layout and Grid for page-level layout. And remember — they're complementary, not competing. The best UIs use both together.</p>`,
    categoryId: 3,
    tags: ["CSS", "Flexbox", "Grid", "Frontend", "Layout"],
    coverImage: "https://images.unsplash.com/photo-1517134191118-9d595e4c8c2b?w=800&auto=format&fit=crop&q=80",
    authorId: 1,
    publishDate: "2026-06-18T13:00:00.000Z",
    readingTime: "5 min read",
    status: "published",
    views: 1423
  },
  {
    id: 9,
    title: "Introduction to LangGraph: Building Stateful AI Agents",
    slug: "introduction-to-langgraph-stateful-ai-agents",
    content: `<h2>What is LangGraph?</h2>
    <p>LangGraph is a framework built on top of LangChain for creating stateful, multi-actor AI applications using graph-based workflows. Unlike simple chain-of-thought prompting, LangGraph lets you build agents that can loop, branch, and maintain persistent state across multiple steps.</p>
    <h3>Core Concepts</h3>
    <ul>
      <li><strong>Nodes:</strong> Individual processing steps (LLM calls, tool use, human checkpoints)</li>
      <li><strong>Edges:</strong> Conditional or unconditional transitions between nodes</li>
      <li><strong>State:</strong> A shared dictionary that flows through and is modified at each node</li>
    </ul>
    <h3>A Simple LangGraph Agent</h3>
    <pre><code>from langgraph.graph import StateGraph, END
from typing import TypedDict

class AgentState(TypedDict):
    messages: list
    next_action: str

def researcher(state):
    # LLM call to research a topic
    return {"messages": [...], "next_action": "writer"}

def writer(state):
    # LLM call to write content
    return {"messages": [...], "next_action": END}

graph = StateGraph(AgentState)
graph.add_node("researcher", researcher)
graph.add_node("writer", writer)
graph.add_edge("researcher", "writer")
graph.set_entry_point("researcher")

app = graph.compile()</code></pre>
    <h3>Real-World Use Cases</h3>
    <p>LangGraph powers some of the most sophisticated AI applications in production today — from multi-step research assistants to automated code review systems. Its ability to handle cycles (allowing agents to retry or refine their outputs) makes it uniquely suited for complex workflows.</p>`,
    categoryId: 2,
    tags: ["LangGraph", "LangChain", "AI", "Agents", "Python"],
    coverImage: "https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800&auto=format&fit=crop&q=80",
    authorId: 2,
    publishDate: "2026-06-20T10:00:00.000Z",
    readingTime: "7 min read",
    status: "published",
    views: 2890
  },
  {
    id: 10,
    title: "MongoDB Atlas: From Zero to Production Database in 10 Minutes",
    slug: "mongodb-atlas-zero-to-production",
    content: `<h2>Why MongoDB Atlas?</h2>
    <p>MongoDB Atlas is the cloud-native database service that removes the operational burden of managing MongoDB yourself. With built-in replication, automated backups, and global clusters, it's the fastest path from idea to production database.</p>
    <h3>Setting Up Your Cluster</h3>
    <ol>
      <li>Create a free account at cloud.mongodb.com</li>
      <li>Select "Build a Database" and choose the M0 Free tier</li>
      <li>Choose your cloud provider and region</li>
      <li>Configure your database user credentials</li>
      <li>Whitelist your IP address (or use 0.0.0.0/0 for development)</li>
    </ol>
    <h3>Connecting Your Node.js App</h3>
    <pre><code>import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log('✅ MongoDB Atlas Connected');
  } catch (err) {
    console.error('❌ MongoDB Error:', err.message);
    process.exit(1);
  }
};</code></pre>
    <h3>Indexing for Performance</h3>
    <p>Always index fields you query frequently. For a blog, that means indexing slug, authorId, and status. A well-indexed collection can handle millions of documents without slowing down.</p>
    <pre><code>PostSchema.index({ slug: 1, unique: true });
PostSchema.index({ status: 1, publishDate: -1 });</code></pre>`,
    categoryId: 1,
    tags: ["MongoDB", "Database", "Atlas", "Backend", "NodeJS"],
    coverImage: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&auto=format&fit=crop&q=80",
    authorId: 1,
    publishDate: "2026-06-22T08:00:00.000Z",
    readingTime: "6 min read",
    status: "published",
    views: 1654
  },
  {
    id: 11,
    title: "The Psychology of Color in UI/UX Design",
    slug: "psychology-of-color-ui-ux-design",
    content: `<h2>Color is Communication</h2>
    <p>Every color choice in your UI communicates something to the user — often subconsciously. Understanding color psychology helps you build interfaces that feel intuitive, trustworthy, and emotionally resonant.</p>
    <h3>Primary Color Associations</h3>
    <ul>
      <li><strong>Blue:</strong> Trust, stability, calm — used by most SaaS and finance products (LinkedIn, PayPal, Chase)</li>
      <li><strong>Green:</strong> Success, growth, nature — ideal for health, fintech, and positive action states</li>
      <li><strong>Red:</strong> Urgency, error, danger — reserve for destructive actions and error states</li>
      <li><strong>Yellow/Orange:</strong> Energy, creativity, warmth — great for CTAs and onboarding flows</li>
      <li><strong>Purple:</strong> Luxury, creativity, premium — common in creative tools and AI products</li>
    </ul>
    <h3>Accessibility Matters</h3>
    <p>Color contrast ratios aren't just a guideline — they're essential for inclusivity. WCAG 2.1 requires a minimum 4.5:1 contrast ratio for normal text. Use tools like the WebAIM Contrast Checker to validate your palette.</p>
    <h3>Building a Semantic Color System</h3>
    <p>Instead of hardcoding hex values throughout your CSS, build a semantic token system: --color-success, --color-danger, --color-brand-primary. This makes theme changes and dark mode implementation trivial.</p>`,
    categoryId: 3,
    tags: ["UI/UX", "Design", "Color", "Accessibility"],
    coverImage: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&auto=format&fit=crop&q=80",
    authorId: 2,
    publishDate: "2026-06-25T12:00:00.000Z",
    readingTime: "5 min read",
    status: "published",
    views: 987
  },
  {
    id: 12,
    title: "Prompt Engineering: The Art of Talking to AI Models",
    slug: "prompt-engineering-art-of-talking-to-ai",
    content: `<h2>What is Prompt Engineering?</h2>
    <p>Prompt engineering is the practice of crafting precise, structured inputs to guide AI language models toward the output you want. It's part art, part science — and in 2026, it's one of the most valuable technical skills you can develop.</p>
    <h3>Key Techniques</h3>
    <h4>1. Few-Shot Prompting</h4>
    <p>Show the model examples of the desired input-output format before giving it your actual task. This dramatically improves consistency:</p>
    <pre><code>Classify the sentiment of these reviews:

Review: "Absolutely love the product!" → Positive
Review: "Completely disappointed, terrible quality." → Negative
Review: "It's okay, nothing special." → Neutral

Review: "Best purchase I've made all year!" → ?</code></pre>
    <h4>2. Chain-of-Thought Prompting</h4>
    <p>Ask the model to reason step by step before giving a final answer. This reduces errors on complex reasoning tasks.</p>
    <h4>3. Role Prompting</h4>
    <p>Assign the model a specific persona: "You are a senior software architect reviewing this codebase for scalability issues." Role context shapes tone, vocabulary, and analytical depth.</p>
    <h3>System vs. User Prompts</h3>
    <p>In chat-based APIs, the system prompt establishes the model's overall persona and constraints, while user prompts drive the conversation. Keep system prompts concise and behavioral, not encyclopedic.</p>`,
    categoryId: 2,
    tags: ["AI", "PromptEngineering", "LLM", "ChatGPT", "Gemini"],
    coverImage: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop&q=80",
    authorId: 1,
    publishDate: "2026-06-28T09:30:00.000Z",
    readingTime: "7 min read",
    status: "published",
    views: 4210
  },
  {
    id: 13,
    title: "TypeScript in 2026: Why Strong Typing Wins Every Time",
    slug: "typescript-2026-why-strong-typing-wins",
    content: `<h2>TypeScript Has Won</h2>
    <p>TypeScript has gone from a Microsoft experiment to the industry standard for large-scale JavaScript applications. In 2026, the question isn't whether to use TypeScript — it's how to use it effectively.</p>
    <h3>The Core Benefits</h3>
    <ul>
      <li><strong>Catch errors at compile time</strong>, not in production</li>
      <li><strong>Superior IDE autocomplete</strong> and refactoring support</li>
      <li><strong>Self-documenting code</strong> through explicit type signatures</li>
      <li><strong>Safer refactoring</strong> in large, team-based codebases</li>
    </ul>
    <h3>Key TypeScript Patterns</h3>
    <h4>Discriminated Unions for State Machines</h4>
    <pre><code>type LoadingState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: Post[] }
  | { status: 'error'; message: string };

function renderState(state: LoadingState) {
  switch (state.status) {
    case 'success': return renderPosts(state.data);
    case 'error': return renderError(state.message);
    default: return renderLoader();
  }
}</code></pre>
    <h4>Generic Utility Types</h4>
    <pre><code>type ApiResponse&lt;T&gt; = {
  data: T;
  status: number;
  message: string;
};

type PostResponse = ApiResponse&lt;Post&gt;;
type UserListResponse = ApiResponse&lt;User[]&gt;;</code></pre>`,
    categoryId: 1,
    tags: ["TypeScript", "JavaScript", "Programming", "WebDev"],
    coverImage: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&auto=format&fit=crop&q=80",
    authorId: 1,
    publishDate: "2026-07-01T07:00:00.000Z",
    readingTime: "6 min read",
    status: "published",
    views: 1789
  },
  {
    id: 14,
    title: "Generative AI for Content Creators: A Practical Workflow Guide",
    slug: "generative-ai-content-creators-workflow",
    content: `<h2>AI as Your Content Co-Pilot</h2>
    <p>Whether you're a blogger, YouTuber, or social media creator, generative AI tools can help you produce more content, faster — without sacrificing your unique voice. Here's a practical workflow that actually works in 2026.</p>
    <h3>Step 1: Topic Research with AI</h3>
    <p>Start by asking your AI tool to generate 20 content ideas around your niche. Then filter that list by search intent, audience interest, and your own expertise. The AI handles breadth; you handle depth.</p>
    <h3>Step 2: Outline Generation</h3>
    <p>Feed your chosen topic back to the AI and ask for a detailed outline with headers, key points, and suggested data sources. Review and reshape the outline to reflect your perspective before writing.</p>
    <h3>Step 3: Drafting with AI Assistance</h3>
    <p>Write your first draft in your own voice, then use AI to:</p>
    <ul>
      <li>Expand thin sections with more detail</li>
      <li>Suggest transition sentences between paragraphs</li>
      <li>Rephrase awkward or complex sentences</li>
      <li>Generate supporting examples or analogies</li>
    </ul>
    <h3>Step 4: AI-Powered Editing</h3>
    <p>Run your draft through an AI grammar and style checker to catch errors and improve clarity. Tools like Grammarly, Hemingway, and built-in LLM assistants can spot issues that human eyes miss after hours of writing.</p>
    <h3>Step 5: SEO Optimization</h3>
    <p>Ask the AI to suggest target keywords, meta descriptions, and alt text for images. AI can also identify semantic keyword gaps by comparing your article against top-ranking content.</p>`,
    categoryId: 2,
    tags: ["AI", "ContentCreation", "Writing", "SEO", "Workflow"],
    coverImage: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&auto=format&fit=crop&q=80",
    authorId: 2,
    publishDate: "2026-07-04T10:00:00.000Z",
    readingTime: "8 min read",
    status: "published",
    views: 3567
  },
  {
    id: 15,
    title: "Docker for Web Developers: Containerize Your MERN App",
    slug: "docker-for-web-developers-mern-app",
    content: `<h2>Why Docker Changes Everything</h2>
    <p>Docker eliminates the classic "it works on my machine" problem by packaging your application and all its dependencies into a portable container. For MERN stack developers, this means consistent environments from development to production.</p>
    <h3>Your First Dockerfile</h3>
    <pre><code># Node.js Backend Dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 5000
CMD ["node", "server/server.js"]</code></pre>
    <h3>Docker Compose for Full Stack</h3>
    <pre><code>version: '3.8'
services:
  backend:
    build: .
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URI=mongodb://mongo:27017/cms_blog
    depends_on:
      - mongo

  frontend:
    build: ./client
    ports:
      - "3000:80"

  mongo:
    image: mongo:7
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:</code></pre>
    <h3>Key Docker Commands</h3>
    <pre><code>docker compose up -d          # Start all services
docker compose logs -f        # Stream logs
docker compose down           # Stop all services
docker exec -it container sh  # Access container shell</code></pre>`,
    categoryId: 1,
    tags: ["Docker", "DevOps", "MERN", "Deployment", "Containers"],
    coverImage: "https://images.unsplash.com/photo-1605745341112-85968b19335b?w=800&auto=format&fit=crop&q=80",
    authorId: 1,
    publishDate: "2026-07-06T08:00:00.000Z",
    readingTime: "7 min read",
    status: "published",
    views: 2156
  },
  {
    id: 16,
    title: "Tailwind CSS vs Bootstrap: Which Should You Choose in 2026?",
    slug: "tailwind-css-vs-bootstrap-2026",
    content: `<h2>The CSS Framework Wars Continue</h2>
    <p>The debate between Tailwind CSS and Bootstrap has shaped frontend development for years. In 2026, both frameworks are mature and production-proven — but they serve very different development philosophies.</p>
    <h3>Bootstrap: Rapid Prototyping & Consistency</h3>
    <p>Bootstrap's strength is its pre-built component library. Need a modal, navbar, or card? Bootstrap has you covered with a single class. It's ideal for teams that need to ship quickly without a dedicated designer.</p>
    <pre><code>&lt;!-- Bootstrap Card --&gt;
&lt;div class="card shadow-sm"&gt;
  &lt;img src="..." class="card-img-top" alt="..."&gt;
  &lt;div class="card-body"&gt;
    &lt;h5 class="card-title"&gt;Article Title&lt;/h5&gt;
    &lt;a href="#" class="btn btn-primary"&gt;Read More&lt;/a&gt;
  &lt;/div&gt;
&lt;/div&gt;</code></pre>
    <h3>Tailwind: Design Freedom & Performance</h3>
    <p>Tailwind's utility-first approach gives you atomic CSS classes that compose into unique designs. The PurgeCSS integration ensures your production bundle only contains styles you actually use — often less than 10KB.</p>
    <pre><code>&lt;!-- Tailwind Card --&gt;
&lt;div class="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"&gt;
  &lt;img class="w-full h-48 object-cover" src="..."&gt;
  &lt;div class="p-6"&gt;
    &lt;h3 class="text-xl font-bold text-gray-900"&gt;Title&lt;/h3&gt;
    &lt;button class="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"&gt;Read More&lt;/button&gt;
  &lt;/div&gt;
&lt;/div&gt;</code></pre>
    <h3>The Verdict</h3>
    <p>Use Bootstrap for admin dashboards and internal tools where speed matters most. Use Tailwind for marketing sites, landing pages, and product UIs where pixel-perfect custom design is a priority.</p>`,
    categoryId: 3,
    tags: ["TailwindCSS", "Bootstrap", "CSS", "Frontend", "Design"],
    coverImage: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&auto=format&fit=crop&q=80",
    authorId: 2,
    publishDate: "2026-07-08T11:00:00.000Z",
    readingTime: "5 min read",
    status: "published",
    views: 1932
  },
  {
    id: 17,
    title: "Building Your First RAG System with LangChain & Vector Databases",
    slug: "building-rag-system-langchain-vector-databases",
    content: `<h2>What is RAG?</h2>
    <p>Retrieval-Augmented Generation (RAG) is a technique that combines the power of large language models with a retrieval system to answer questions grounded in your specific data. Instead of relying solely on the LLM's training data, RAG fetches relevant documents first, then uses them as context for generating answers.</p>
    <h3>The RAG Pipeline</h3>
    <ol>
      <li><strong>Document Loading:</strong> Ingest your data (PDFs, web pages, databases)</li>
      <li><strong>Text Splitting:</strong> Break documents into manageable chunks</li>
      <li><strong>Embedding:</strong> Convert text chunks to vector representations</li>
      <li><strong>Vector Storage:</strong> Store vectors in a database (Pinecone, Chroma, Weaviate)</li>
      <li><strong>Retrieval:</strong> Find semantically similar chunks for a given query</li>
      <li><strong>Generation:</strong> Feed retrieved context + query to an LLM</li>
    </ol>
    <h3>Implementation with LangChain</h3>
    <pre><code>from langchain.document_loaders import WebBaseLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.embeddings import OpenAIEmbeddings
from langchain.vectorstores import Chroma
from langchain.chains import RetrievalQA
from langchain.llms import OpenAI

# Load & split documents
loader = WebBaseLoader("https://yourblog.com/article")
docs = loader.load()
splitter = RecursiveCharacterTextSplitter(chunk_size=1000)
chunks = splitter.split_documents(docs)

# Create vector store
vectorstore = Chroma.from_documents(chunks, OpenAIEmbeddings())

# Build QA chain
qa = RetrievalQA.from_chain_type(
    llm=OpenAI(),
    retriever=vectorstore.as_retriever()
)

answer = qa.run("What are the main topics covered?")</code></pre>
    <p>RAG is now the foundation of enterprise AI assistants, customer support bots, and knowledge management systems. Mastering it opens doors to building truly intelligent applications.</p>`,
    categoryId: 2,
    tags: ["RAG", "LangChain", "VectorDB", "AI", "Python"],
    coverImage: "https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800&auto=format&fit=crop&q=80",
    authorId: 2,
    publishDate: "2026-07-10T09:00:00.000Z",
    readingTime: "9 min read",
    status: "published",
    views: 5401
  },
  {
    id: 18,
    title: "Responsive Web Design: Mastering the Mobile-First Approach",
    slug: "responsive-web-design-mobile-first-approach",
    content: `<h2>Mobile-First is Not Optional</h2>
    <p>With over 60% of global web traffic coming from mobile devices, designing for mobile first is no longer a best practice — it's a requirement. Mobile-first CSS means writing your base styles for small screens and progressively enhancing for larger ones.</p>
    <h3>The Core Principle</h3>
    <pre><code>/* Mobile first — base styles */
.card-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

/* Tablet: 2 columns */
@media (min-width: 768px) {
  .card-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop: 3 columns */
@media (min-width: 1024px) {
  .card-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}</code></pre>
    <h3>Fluid Typography</h3>
    <p>Use CSS clamp() to create typography that scales smoothly between viewport sizes without media query breakpoints:</p>
    <pre><code>h1 {
  font-size: clamp(1.8rem, 4vw, 3.5rem);
}
p {
  font-size: clamp(1rem, 2vw, 1.2rem);
}</code></pre>
    <h3>Performance on Mobile</h3>
    <p>Mobile users often have slower connections. Optimize by: lazy-loading images with loading="lazy", using WebP format, deferring non-critical JavaScript, and minimizing render-blocking resources.</p>`,
    categoryId: 3,
    tags: ["CSS", "ResponsiveDesign", "MobileFirst", "WebDev"],
    coverImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&auto=format&fit=crop&q=80",
    authorId: 1,
    publishDate: "2026-07-13T10:30:00.000Z",
    readingTime: "6 min read",
    status: "published",
    views: 1287
  },
  {
    id: 19,
    title: "The Future of Web Development: What's Coming in 2027",
    slug: "future-of-web-development-2027-predictions",
    content: `<h2>Looking Ahead: Web Dev in 2027</h2>
    <p>The pace of change in web development has never been faster. From AI-native frameworks to WebAssembly going mainstream, here are the trends that will define web development in 2027.</p>
    <h3>1. AI-Native Development Environments</h3>
    <p>By 2027, AI coding assistants won't just suggest code — they'll understand your entire codebase, automatically detect bugs, generate tests, and propose architectural improvements. The IDE will become an intelligent collaborator.</p>
    <h3>2. WebAssembly Everywhere</h3>
    <p>WASM is enabling near-native performance for browser applications. Expect to see more video editors, 3D tools, and even operating systems running directly in the browser by 2027.</p>
    <h3>3. Edge Computing Goes Mainstream</h3>
    <p>Serverless edge functions at Cloudflare Workers, Vercel Edge, and AWS Lambda@Edge will handle more logic closer to users, reducing latency and improving global performance dramatically.</p>
    <h3>4. The Rise of AI-Generated UIs</h3>
    <p>Tools that generate complete, production-ready UI components from natural language descriptions or wireframe sketches will become standard parts of every design system workflow.</p>
    <h3>5. Web3 & Decentralized Identity Matures</h3>
    <p>Decentralized authentication (Sign-In with Ethereum, Passkeys) will reduce reliance on traditional username/password systems, improving both security and user experience.</p>`,
    categoryId: 1,
    tags: ["FutureTech", "WebAssembly", "EdgeComputing", "AI", "2027"],
    coverImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80",
    authorId: 2,
    publishDate: "2026-07-15T08:00:00.000Z",
    readingTime: "7 min read",
    status: "published",
    views: 6723
  },
  {
    id: 20,
    title: "Git & GitHub Best Practices for Team Collaboration",
    slug: "git-github-best-practices-team-collaboration",
    content: `<h2>Version Control is a Team Sport</h2>
    <p>Mastering Git isn't just about knowing commands — it's about establishing workflows that keep teams productive and codebases clean. Here are the practices that separate professional engineering teams from amateur ones.</p>
    <h3>1. Conventional Commits</h3>
    <p>Adopt a structured commit message format for instant clarity in your git history:</p>
    <pre><code>feat: add AI writing assistant sidebar
fix: resolve dark mode text contrast issue
docs: update README with setup instructions
chore: upgrade dependencies to latest versions
refactor: extract API layer into separate module</code></pre>
    <h3>2. Branch Naming Conventions</h3>
    <pre><code>feature/ai-writing-assistant
bugfix/navbar-mobile-overlap
hotfix/auth-token-expiry
release/v2.1.0</code></pre>
    <h3>3. Pull Request Templates</h3>
    <p>Create a .github/PULL_REQUEST_TEMPLATE.md that requires reviewers to understand the change context, testing approach, and screenshots for UI changes. This dramatically improves code review quality.</p>
    <h3>4. Git Hooks with Husky</h3>
    <pre><code>npx husky init
# .husky/pre-commit
npm run lint && npm test</code></pre>
    <h3>5. The Golden Rules</h3>
    <ul>
      <li>Never commit directly to main/master</li>
      <li>Keep commits atomic (one change per commit)</li>
      <li>Write commit messages for your future self</li>
      <li>Squash WIP commits before merging</li>
      <li>Always pull before you push</li>
    </ul>`,
    categoryId: 1,
    tags: ["Git", "GitHub", "DevOps", "TeamWork", "Workflow"],
    coverImage: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800&auto=format&fit=crop&q=80",
    authorId: 1,
    publishDate: "2026-07-18T07:00:00.000Z",
    readingTime: "6 min read",
    status: "published",
    views: 2890
  },
  {
    id: 21,
    title: "API Rate Limiting & Caching Strategies for High-Traffic Apps",
    slug: "api-rate-limiting-caching-strategies",
    content: `<h2>Scaling Under Load</h2>
    <p>As your application grows, two challenges emerge: protecting your API from abuse and keeping response times fast under heavy traffic. Rate limiting and caching are your first lines of defense.</p>
    <h3>Rate Limiting with Express</h3>
    <pre><code>import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per window
  message: { error: 'Too many requests, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', limiter);</code></pre>
    <h3>Redis Caching Layer</h3>
    <pre><code>import { createClient } from 'redis';

const redis = createClient({ url: process.env.REDIS_URL });
await redis.connect();

export const cacheMiddleware = (ttl = 300) => async (req, res, next) => {
  const key = \`cache:\${req.url}\`;
  const cached = await redis.get(key);
  
  if (cached) {
    return res.json(JSON.parse(cached));
  }

  res.sendResponse = res.json.bind(res);
  res.json = (data) => {
    redis.setEx(key, ttl, JSON.stringify(data));
    res.sendResponse(data);
  };
  next();
};</code></pre>
    <h3>Cache Invalidation Strategies</h3>
    <p>The two hard problems in computer science: naming things and cache invalidation. Use event-based invalidation — when a post is updated, explicitly delete its cached version rather than relying on TTL expiry.</p>`,
    categoryId: 1,
    tags: ["Redis", "Caching", "RateLimiting", "Performance", "API"],
    coverImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80",
    authorId: 1,
    publishDate: "2026-07-20T09:00:00.000Z",
    readingTime: "7 min read",
    status: "published",
    views: 1456
=======
    <p>Its primary advantage is depth. By layering transparent elements, you establish structured overlays that direct user attention without feeling cluttered.</p>`,
    categoryId: 3,
    tags: ["Design", "SaaS", "CSS"],
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80",
    authorId: 2,
    publishDate: "",
    readingTime: "3 min read",
    status: "draft",
    views: 0
>>>>>>> 89fcc23e0bf86998a7d86654bb452e12a5f5e581
  }
];

const DEFAULT_COMMENTS = [
  {
    id: 1,
    postId: 1,
    author: "Samantha Lee",
    email: "samantha@design.io",
    content: "Absolutely love the contrast tips! Dimming images in dark mode is such a subtle but important UX detail that is often ignored.",
    status: "approved",
    date: "2026-06-02T11:20:00.000Z"
  },
  {
    id: 2,
    postId: 1,
    author: "Michael K.",
    email: "mike@code.net",
    content: "Great write-up. Do you have a recommendation for handling embedded code blocks in dark mode themes?",
    status: "pending",
    date: "2026-06-05T09:10:00.000Z"
  },
  {
    id: 3,
    postId: 2,
    author: "Daniel R.",
    email: "daniel@strategy.com",
    content: "I completely agree that AI tools are research partners, not replacements. They make editing and outline drafting 10x faster.",
    status: "approved",
    date: "2026-06-04T16:40:00.000Z"
  }
];

const DEFAULT_BOOKMARKS = [
  { userId: 1, postId: 2 },
  { userId: 3, postId: 1 }
];

export const DB = {
  init() {
    if (!localStorage.getItem("cms_users")) {
      localStorage.setItem("cms_users", JSON.stringify(DEFAULT_USERS));
    }
    if (!localStorage.getItem("cms_categories")) {
      localStorage.setItem("cms_categories", JSON.stringify(DEFAULT_CATEGORIES));
    }
    if (!localStorage.getItem("cms_posts")) {
      localStorage.setItem("cms_posts", JSON.stringify(DEFAULT_POSTS));
    }
    if (!localStorage.getItem("cms_comments")) {
      localStorage.setItem("cms_comments", JSON.stringify(DEFAULT_COMMENTS));
    }
    if (!localStorage.getItem("cms_bookmarks")) {
      localStorage.setItem("cms_bookmarks", JSON.stringify(DEFAULT_BOOKMARKS));
    }
  },

  getPosts() {
    this.init();
    return JSON.parse(localStorage.getItem("cms_posts"));
  },

  savePosts(posts) {
    localStorage.setItem("cms_posts", JSON.stringify(posts));
  },

  getUsers() {
    this.init();
    return JSON.parse(localStorage.getItem("cms_users"));
  },

  saveUsers(users) {
    localStorage.setItem("cms_users", JSON.stringify(users));
  },

  getCategories() {
    this.init();
    return JSON.parse(localStorage.getItem("cms_categories"));
  },

  saveCategories(categories) {
    localStorage.setItem("cms_categories", JSON.stringify(categories));
  },

  getComments() {
    this.init();
    return JSON.parse(localStorage.getItem("cms_comments"));
  },

  saveComments(comments) {
    localStorage.setItem("cms_comments", JSON.stringify(comments));
  },

  getBookmarks() {
    this.init();
    return JSON.parse(localStorage.getItem("cms_bookmarks"));
  },

  saveBookmarks(bookmarks) {
    localStorage.setItem("cms_bookmarks", JSON.stringify(bookmarks));
  }
};

// Initialize DB immediately on import
DB.init();
