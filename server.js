require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ── Mongoose Models ──────────────────────────────────────────

const HabitDaySchema = new mongoose.Schema({
  date: { type: String, required: true, unique: true },
  habits: { type: Object, default: {} },
  sleepHours: { type: Number, default: null },
  mernMinutes: { type: Number, default: null },
  craftMinutes: { type: Number, default: null }, // backward compatibility
  taskOrder: { type: [String], default: undefined },
  customTasks: { type: Object, default: undefined },
  pinnedTimes: { type: Object, default: undefined },
  lateEntries: { type: Object, default: undefined },
  studyLogs: { type: Array, default: [] },
});
const HabitDay = mongoose.model("HabitDay", HabitDaySchema);

const SettingsSchema = new mongoose.Schema({
  key: { type: String, default: "main" },
  startDate: { type: String, default: "2026-12-23" },
  targetDate: { type: String, default: "2027-08-20" },
  birthdayDate: { type: String, default: "2027-08-20" }, // backward compatibility
  batchVersion: { type: String, default: "" },
});
const Settings = mongoose.model("Settings", SettingsSchema);

const ExamTrackerSchema = new mongoose.Schema({
  key: { type: String, default: "main" },
  subjects: [
    {
      id: String,
      name: String,
      order: Number,
      topics: [
        {
          id: String,
          name: String,
          order: Number,
          covered: { type: Boolean, default: false },
          testDone: { type: Boolean, default: false },
          important: { type: Boolean, default: false },
        },
      ],
    },
  ],
});
const ExamTracker = mongoose.model("ExamTracker", ExamTrackerSchema);

const GenaiTrackerSchema = new mongoose.Schema({
  key: { type: String, default: "main" },
  subjects: [
    {
      id: String,
      name: String,
      order: Number,
      resourceType: { type: String, default: "genai" },
      resourceLink: { type: String, default: "" },
      topics: [
        {
          id: String,
          name: String,
          order: Number,
          covered: { type: Boolean, default: false },
          testDone: { type: Boolean, default: false },
          important: { type: Boolean, default: false },
          resourceLink: { type: String, default: "" },
          level: { type: String, default: "" },
        },
      ],
    },
  ],
});
const GenaiTracker = mongoose.model("GenaiTracker", GenaiTrackerSchema);

const DEFAULT_GENAI_SUBJECTS = [
  {
    id: "genai_foundations",
    name: "1. Foundations of LLMs & Prompt Engineering",
    order: 0,
    resourceType: "genai",
    resourceLink: "https://platform.openai.com/docs/guides/prompt-engineering",
    topics: [
      { id: "gen_1", name: "LLM Architecture: Attention Mechanism, Transformers & Next-Token Prediction", order: 0, covered: false, testDone: false, important: true, level: "Foundations" },
      { id: "gen_2", name: "Tokenization, Context Windows (8k to 2M tokens) & Rate Limits / Cost Optimization", order: 1, covered: false, testDone: false, important: true, level: "Foundations" },
      { id: "gen_3", name: "Core Prompt Engineering: Zero-Shot, Few-Shot, System Instructions & Guardrails", order: 2, covered: false, testDone: false, important: true, level: "Prompting" },
      { id: "gen_4", name: "Advanced Reasoning: Chain-of-Thought (CoT), Tree of Thoughts & Self-Consistency", order: 3, covered: false, testDone: false, important: true, level: "Prompting" },
      { id: "gen_5", name: "Structured JSON Outputs: Schema Enforcement with Zod & Pydantic", order: 4, covered: false, testDone: false, important: true, level: "Production" },
      { id: "gen_6", name: "API Mastery: OpenAI, Anthropic Claude & Google Gemini Node.js SDKs", order: 5, covered: false, testDone: false, important: true, level: "APIs" },
    ],
  },
  {
    id: "genai_embeddings",
    name: "2. Vector Embeddings & Vector Databases",
    order: 1,
    resourceType: "genai",
    resourceLink: "",
    topics: [
      { id: "emb_1", name: "Embedding Space: High-Dimensional Vectors, Cosine Similarity & Dot Product", order: 0, covered: false, testDone: false, important: true, level: "Embeddings" },
      { id: "emb_2", name: "Embedding Models: text-embedding-3-small/large, Voyage AI & Nomic Open Models", order: 1, covered: false, testDone: false, important: false, level: "Embeddings" },
      { id: "emb_3", name: "Vector Indexing Algorithms: HNSW (Hierarchical Navigable Small World) & IVF-PQ", order: 2, covered: false, testDone: false, important: true, level: "Vector DBs" },
      { id: "emb_4", name: "MongoDB Atlas Vector Search: Creating Vector Indexes & Aggregation Pipelines ($vectorSearch)", order: 3, covered: false, testDone: false, important: true, level: "MERN + GenAI" },
      { id: "emb_5", name: "Dedicated Vector DBs: Pinecone, ChromaDB, Qdrant & Weaviate Hands-On", order: 4, covered: false, testDone: false, important: true, level: "Vector DBs" },
    ],
  },
  {
    id: "genai_rag",
    name: "3. Advanced Retrieval-Augmented Generation (RAG)",
    order: 2,
    resourceType: "genai",
    resourceLink: "",
    topics: [
      { id: "rag_1", name: "Naive RAG vs Advanced Production RAG Pipelines Architecture", order: 0, covered: false, testDone: false, important: true, level: "RAG" },
      { id: "rag_2", name: "Chunking Strategies: Recursive Character Chunking, Semantic Chunking & Parent-Child", order: 1, covered: false, testDone: false, important: true, level: "RAG" },
      { id: "rag_3", name: "Hybrid Search: Combining Dense Vector Semantic Search + Sparse BM25 Keyword Search", order: 2, covered: false, testDone: false, important: true, level: "Search" },
      { id: "rag_4", name: "Reranking Pipelines: Cohere Rerank & Cross-Encoder Models for High Precision", order: 3, covered: false, testDone: false, important: true, level: "RAG" },
      { id: "rag_5", name: "Multi-Document & Conversational RAG with Chat History & Context Condensation", order: 4, covered: false, testDone: false, important: true, level: "Production" },
    ],
  },
  {
    id: "genai_agents",
    name: "4. Autonomous AI Agents & Tool Calling (Agentic AI)",
    order: 3,
    resourceType: "genai",
    resourceLink: "",
    topics: [
      { id: "agent_1", name: "Agent Architecture: ReAct (Reason + Act) Loop & Autonomous Reflection", order: 0, covered: false, testDone: false, important: true, level: "Agents" },
      { id: "agent_2", name: "Tool Calling & Function Calling: Binding Custom JS/Node.js Functions to LLMs", order: 1, covered: false, testDone: false, important: true, level: "Tools" },
      { id: "agent_3", name: "LangChain & LangGraph: State Machines, Human-in-the-Loop & Multi-Agent Teams", order: 2, covered: false, testDone: false, important: true, level: "Frameworks" },
      { id: "agent_4", name: "Model Context Protocol (MCP): Building & Connecting MCP Servers and Clients", order: 3, covered: false, testDone: false, important: true, level: "Protocols" },
      { id: "agent_5", name: "Memory Systems: Short-Term Scratchpad, Buffer Memory & Long-Term Vector Memory", order: 4, covered: false, testDone: false, important: true, level: "Memory" },
    ],
  },
  {
    id: "genai_production",
    name: "5. Production Full-Stack GenAI Apps (MERN + GenAI)",
    order: 4,
    resourceType: "genai",
    resourceLink: "",
    topics: [
      { id: "prod_1", name: "Streaming Architecture: Server-Sent Events (SSE) & React Real-Time Token Streaming", order: 0, covered: false, testDone: false, important: true, level: "Full-Stack" },
      { id: "prod_2", name: "Semantic Caching with Redis & Token Cost Minimization", order: 1, covered: false, testDone: false, important: true, level: "Scale" },
      { id: "prod_3", name: "Local LLMs: Running Llama 3 / Mistral / DeepSeek via Ollama & vLLM", order: 2, covered: false, testDone: false, important: true, level: "Local Models" },
      { id: "prod_4", name: "LLM Observability & Evaluation: Tracing with LangSmith, Ragas & Hallucination Checks", order: 3, covered: false, testDone: false, important: true, level: "Eval" },
      { id: "prod_5", name: "Capstone Project: Production-Ready Full-Stack RAG Agent SaaS Platform", order: 4, covered: false, testDone: false, important: true, level: "Capstone" },
    ],
  },
];

const MernTrackerSchema = new mongoose.Schema({
  key: { type: String, default: "main" },
  subjects: [
    {
      id: String,
      name: String,
      order: Number,
      resourceType: { type: String, default: "general" },
      resourceLink: { type: String, default: "" },
      topics: [
        {
          id: String,
          name: String,
          order: Number,
          covered: { type: Boolean, default: false },
          testDone: { type: Boolean, default: false },
          important: { type: Boolean, default: false },
          striverUrl: { type: String, default: "" },
          level: { type: String, default: "" },
        },
      ],
    },
  ],
});
const MernTracker = mongoose.model("MernTracker", MernTrackerSchema);

const DEFAULT_GOV_SUBJECTS = [
  { id: "sub_1", name: "Quantitative Aptitude", order: 0, topics: [] },
  { id: "sub_2", name: "Verbal Reasoning", order: 1, topics: [] },
  { id: "sub_3", name: "Polity", order: 2, topics: [] },
  { id: "sub_4", name: "Economy", order: 3, topics: [] },
  { id: "sub_5", name: "English", order: 4, topics: [] },
  { id: "sub_6", name: "General Science", order: 5, topics: [] },
  { id: "sub_7", name: "Geography", order: 6, topics: [] },
  { id: "sub_8", name: "History", order: 7, topics: [] },
  { id: "sub_9", name: "Current Affairs", order: 8, topics: [] },
];

const DEFAULT_MERN_SUBJECTS = [
  {
    id: "mern_dsa",
    name: "Data Structures & Algorithms (Striver A2Z DSA)",
    order: 0,
    resourceType: "striver",
    resourceLink: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/",
    topics: [
      { id: "dsa_1", name: "Step 1: Basics, Patterns, Basic Math, Recursion & Hashing", order: 0, covered: false, testDone: false, important: true, striverUrl: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/", level: "Step 1: Basics" },
      { id: "dsa_2", name: "Step 2: Sorting Techniques (Selection, Bubble, Insertion, Merge, Quick Sort)", order: 1, covered: false, testDone: false, important: true, striverUrl: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/", level: "Step 2: Sorting" },
      { id: "dsa_3", name: "Step 3: Arrays (Easy, Medium: Kadane/2Sum/Next Permutation, Hard: 3Sum/4Sum/Pascal)", order: 2, covered: false, testDone: false, important: true, striverUrl: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/", level: "Step 3: Arrays" },
      { id: "dsa_4", name: "Step 4: Binary Search (1D Arrays, Search Space Answers, 2D Matrix)", order: 3, covered: false, testDone: false, important: true, striverUrl: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/", level: "Step 4: Binary Search" },
      { id: "dsa_5", name: "Step 5: Strings (Palindrome, Anagrams, Isomorphic, Longest Common Prefix)", order: 4, covered: false, testDone: false, important: false, striverUrl: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/", level: "Step 5: Strings" },
      { id: "dsa_6", name: "Step 6: Linked Lists (Singly LL, Doubly LL, Reversal, Detect Cycle, LRU Cache)", order: 5, covered: false, testDone: false, important: true, striverUrl: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/", level: "Step 6: LinkedList" },
      { id: "dsa_7", name: "Step 7: Recursion & Backtracking (Subsets, Combinations, N-Queens, Sudoku)", order: 6, covered: false, testDone: false, important: true, striverUrl: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/", level: "Step 7: Recursion" },
      { id: "dsa_8", name: "Step 9: Stacks & Queues (Valid Parentheses, Next Greater Element, Monotonic Stack)", order: 7, covered: false, testDone: false, important: true, striverUrl: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/", level: "Step 9: Stacks" },
      { id: "dsa_9", name: "Step 10: Sliding Window & Two Pointers (Max Consecutive Ones, Longest Substring)", order: 8, covered: false, testDone: false, important: true, striverUrl: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/", level: "Step 10: Sliding Window" },
      { id: "dsa_10", name: "Step 11: Heaps / Priority Queues (Kth Largest, Median from Data Stream)", order: 9, covered: false, testDone: false, important: true, striverUrl: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/", level: "Step 11: Heaps" },
      { id: "dsa_11", name: "Step 13: Binary Trees & BSTs (Traversals, BFS, DFS, LCA, Diameter, Validate BST)", order: 10, covered: false, testDone: false, important: true, striverUrl: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/", level: "Step 13: Trees" },
      { id: "dsa_12", name: "Step 15: Graphs (BFS/DFS, Topological Sort, Shortest Path: Dijkstra, Bellman-Ford, MST)", order: 11, covered: false, testDone: false, important: true, striverUrl: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/", level: "Step 15: Graphs" },
      { id: "dsa_13", name: "Step 16: Dynamic Programming (1D DP, Grid DP, 0/1 Knapsack, LCS, Stock DP)", order: 12, covered: false, testDone: false, important: true, striverUrl: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/", level: "Step 16: DP" },
    ],
  },
  {
    id: "mern_js",
    name: "JavaScript (Basics to Advanced & Engine Internals)",
    order: 1,
    resourceType: "general",
    resourceLink: "",
    topics: [
      { id: "js_1", name: "JS Basics: Variables (let/const/var), Data Types, Type Coercion & Operators", order: 0, covered: false, testDone: false, important: false, level: "Basics" },
      { id: "js_2", name: "Loops, Conditionals, Functions (Arrow vs Regular) & First-Class Functions", order: 1, covered: false, testDone: false, important: false, level: "Basics" },
      { id: "js_3", name: "Arrays & Deep Methods (map, filter, reduce, slice, splice, find, flat)", order: 2, covered: false, testDone: false, important: true, level: "Core" },
      { id: "js_4", name: "Objects, Object Methods, Destructuring, Spread / Rest Operators", order: 3, covered: false, testDone: false, important: true, level: "Core" },
      { id: "js_5", name: "Execution Context, Call Stack, Memory Creation Phase & Hoisting", order: 4, covered: false, testDone: false, important: true, level: "Internals" },
      { id: "js_6", name: "Scope, Scope Chain, Lexical Environment & Closures", order: 5, covered: false, testDone: false, important: true, level: "Internals" },
      { id: "js_7", name: "Prototypes, Prototypal Inheritance, '__proto__' vs 'prototype' & ES6 Classes", order: 6, covered: false, testDone: false, important: true, level: "Internals" },
      { id: "js_8", name: "'this' Keyword Binding (Implicit, Explicit: call, apply, bind & Lexical Arrow)", order: 7, covered: false, testDone: false, important: true, level: "Internals" },
      { id: "js_9", name: "Asynchronous JS: Callbacks, Callback Hell, Promises & async/await", order: 8, covered: false, testDone: false, important: true, level: "Async" },
      { id: "js_10", name: "Event Loop: Call Stack, Microtask Queue (Promises) vs Macrotask Queue (setTimeout)", order: 9, covered: false, testDone: false, important: true, level: "Internals" },
      { id: "js_11", name: "Custom Polyfills: Array.map, filter, reduce, Function.prototype.bind, Promise.all", order: 10, covered: false, testDone: false, important: true, level: "Interview" },
      { id: "js_12", name: "Debounce, Throttle, Deep Clone (structuredClone vs JSON vs recursive)", order: 11, covered: false, testDone: false, important: true, level: "Interview" },
      { id: "js_13", name: "DOM Manipulation, Event Bubbling, Capturing & Event Delegation", order: 12, covered: false, testDone: false, important: false, level: "Web APIs" },
    ],
  },
  {
    id: "mern_react",
    name: "React.js (Basics to Frontend Architecture)",
    order: 2,
    resourceType: "general",
    resourceLink: "",
    topics: [
      { id: "react_1", name: "React Basics: JSX, Functional Components, Props vs State", order: 0, covered: false, testDone: false, important: false, level: "Basics" },
      { id: "react_2", name: "Core Hooks: useState, useEffect (dependencies & cleanups), useRef, useId", order: 1, covered: false, testDone: false, important: true, level: "Hooks" },
      { id: "react_3", name: "Forms: Controlled vs Uncontrolled Components & Custom Form Validation", order: 2, covered: false, testDone: false, important: false, level: "Forms" },
      { id: "react_4", name: "Virtual DOM, Diffing Algorithm, Key reconciliation & React 18 Fiber", order: 3, covered: false, testDone: false, important: true, level: "Internals" },
      { id: "react_5", name: "State Batching, Concurrent Mode (useTransition, useDeferredValue)", order: 4, covered: false, testDone: false, important: false, level: "React 18" },
      { id: "react_6", name: "Performance: useMemo, useCallback, React.memo pitfalls & Virtualized Lists", order: 5, covered: false, testDone: false, important: true, level: "Performance" },
      { id: "react_7", name: "Custom Hooks Architecture (useFetch, useDebounce, useLocalStorage)", order: 6, covered: false, testDone: false, important: true, level: "Patterns" },
      { id: "react_8", name: "State Management: Context API vs Zustand vs Redux Toolkit (Slices & Thunks)", order: 7, covered: false, testDone: false, important: true, level: "State" },
      { id: "react_9", name: "Code Splitting (React.lazy, Suspense), Error Boundaries & Web Vitals (LCP/CLS)", order: 8, covered: false, testDone: false, important: true, level: "Production" },
    ],
  },
  {
    id: "mern_node",
    name: "Node.js & Express.js (Backend Systems)",
    order: 3,
    resourceType: "general",
    resourceLink: "",
    topics: [
      { id: "node_1", name: "Node.js Architecture: V8, Libuv Thread Pool & Event Loop 6 Phases", order: 0, covered: false, testDone: false, important: true, level: "Internals" },
      { id: "node_2", name: "Core Modules: 'fs' (file system), 'path', 'events' (EventEmitter), 'http'", order: 1, covered: false, testDone: false, important: false, level: "Core" },
      { id: "node_3", name: "Streams & Buffers: Readable, Writable, Transform Streams & High-Throughput I/O", order: 2, covered: false, testDone: false, important: true, level: "Scale" },
      { id: "node_4", name: "Express.js Basics: Routing, Request/Response Lifecycle & URL Params", order: 3, covered: false, testDone: false, important: false, level: "Express" },
      { id: "node_5", name: "Middleware Chain Architecture & Central Global Error Handling", order: 4, covered: false, testDone: false, important: true, level: "Express" },
      { id: "node_6", name: "REST API Design Standards, HTTP Status Codes & Input Validation with Zod", order: 5, covered: false, testDone: false, important: true, level: "REST" },
      { id: "node_7", name: "Authentication: JWT Access & Refresh Token Rotation, bcrypt Password Hashing", order: 6, covered: false, testDone: false, important: true, level: "Auth" },
      { id: "node_8", name: "Security & Hardening: HttpOnly Cookies, CORS, Rate Limiting, Helmet & RBAC", order: 7, covered: false, testDone: false, important: true, level: "Security" },
    ],
  },
  {
    id: "mern_mongo",
    name: "MongoDB & Database Mastery",
    order: 4,
    resourceType: "general",
    resourceLink: "",
    topics: [
      { id: "db_1", name: "NoSQL Fundamentals: Documents, Collections, BSON vs Relational DBs", order: 0, covered: false, testDone: false, important: false, level: "Basics" },
      { id: "db_2", name: "CRUD Operations, Query & Projection Operators ($in, $gt, $elemMatch)", order: 1, covered: false, testDone: false, important: false, level: "CRUD" },
      { id: "db_3", name: "Mongoose ODM: Schemas, Models, Types, Validations, Pre/Post Hooks & Virtuals", order: 2, covered: false, testDone: false, important: true, level: "Mongoose" },
      { id: "db_4", name: "Data Modeling: Embedded Subdocuments vs Referenced Relations (1:1, 1:N, N:M)", order: 3, covered: false, testDone: false, important: true, level: "Modeling" },
      { id: "db_5", name: "Indexing Strategies: Single, Compound Indexes, ESR Rule, TTL & explain('executionStats')", order: 4, covered: false, testDone: false, important: true, level: "Performance" },
      { id: "db_6", name: "Aggregation Framework: $match, $group, $lookup, $unwind, $project, $facet, $sort", order: 5, covered: false, testDone: false, important: true, level: "Aggregation" },
      { id: "db_7", name: "ACID Multi-Document Transactions in MongoDB & Replication/Sharding Architecture", order: 6, covered: false, testDone: false, important: true, level: "Advanced" },
    ],
  },
  {
    id: "mern_system",
    name: "Full-Stack System Design & Machine Coding",
    order: 5,
    resourceType: "general",
    resourceLink: "",
    topics: [
      { id: "sys_1", name: "Frontend-Backend Integration: Axios Interceptors, Token Refresh, Error Contracts", order: 0, covered: false, testDone: false, important: true, level: "Integration" },
      { id: "sys_2", name: "Real-Time Communication: WebSockets (Socket.io) vs Server-Sent Events (SSE) vs Polling", order: 1, covered: false, testDone: false, important: true, level: "Real-Time" },
      { id: "sys_3", name: "Caching Architecture: Redis Cache-Aside Pattern, TTL & Invalidation Strategies", order: 2, covered: false, testDone: false, important: true, level: "Caching" },
      { id: "sys_4", name: "Machine Coding: Autocomplete / Search with Debounce & Cache (Live Coding Round)", order: 3, covered: false, testDone: false, important: true, level: "Machine Coding" },
      { id: "sys_5", name: "Machine Coding: Virtualized Infinite Scroll & Kanban Board Component", order: 4, covered: false, testDone: false, important: true, level: "Machine Coding" },
      { id: "sys_6", name: "System Design: Load Balancers, Horizontal vs Vertical Scaling, DB Sharding & CDNs", order: 5, covered: false, testDone: false, important: true, level: "System Design" },
      { id: "sys_7", name: "Full-Stack Production Project Architecture Defense & STAR Interview Preparation", order: 6, covered: false, testDone: false, important: true, level: "Interview" },
    ],
  },
];

// ── Settings Routes ──────────────────────────────────────────

app.get("/api/settings", async (req, res) => {
  try {
    let settings = await Settings.findOne({ key: "main" });
    if (!settings) {
      settings = await Settings.create({
        key: "main",
        startDate: "2026-08-24",
        targetDate: "2026-11-24",
        birthdayDate: "2026-11-24",
      });
    }
    const startDate = settings.startDate || "2026-08-24";
    const targetDate = settings.targetDate || settings.birthdayDate || "2026-11-24";
    res.json({
      key: settings.key,
      startDate,
      targetDate,
      birthdayDate: targetDate,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/api/settings", async (req, res) => {
  try {
    const startDate = req.body.startDate || "2026-08-24";
    const targetDate = req.body.targetDate || req.body.birthdayDate || "2026-11-24";
    const settings = await Settings.findOneAndUpdate(
      { key: "main" },
      { startDate, targetDate, birthdayDate: targetDate },
      { new: true, upsert: true },
    );
    res.json({
      key: settings.key,
      startDate: settings.startDate,
      targetDate: settings.targetDate,
      birthdayDate: settings.targetDate,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Habits Routes ────────────────────────────────────────────

app.get("/api/habits", async (req, res) => {
  try {
    const { month } = req.query;
    if (!month || !/^\d{4}-\d{2}$/.test(month))
      return res
        .status(400)
        .json({ error: "Valid month param required (YYYY-MM)" });
    const regex = new RegExp(`^${month}-`);
    const days = await HabitDay.find({ date: regex }).sort({ date: 1 });
    res.json(days);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/habits/:date", async (req, res) => {
  try {
    const day = await HabitDay.findOne({ date: req.params.date });
    res.json(
      day || {
        date: req.params.date,
        habits: {},
        sleepHours: null,
        mernMinutes: null,
        craftMinutes: null,
      },
    );
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/api/habits/:date", async (req, res) => {
  try {
    const {
      habits,
      sleepHours,
      mernMinutes,
      craftMinutes,
      taskOrder,
      customTasks,
      pinnedTimes,
      lateEntries,
      studyLogs,
    } = req.body;
    const finalMinutes = mernMinutes ?? craftMinutes ?? null;
    const updateData = {
      habits: habits || {},
      sleepHours: sleepHours ?? null,
      mernMinutes: finalMinutes,
      craftMinutes: finalMinutes,
    };
    if (taskOrder !== undefined && taskOrder !== null)
      updateData.taskOrder = taskOrder;
    if (customTasks !== undefined && customTasks !== null)
      updateData.customTasks = customTasks;
    if (pinnedTimes !== undefined && pinnedTimes !== null)
      updateData.pinnedTimes = pinnedTimes;
    if (lateEntries !== undefined && lateEntries !== null)
      updateData.lateEntries = lateEntries;
    if (studyLogs !== undefined && studyLogs !== null)
      updateData.studyLogs = studyLogs;

    const day = await HabitDay.findOneAndUpdate(
      { date: req.params.date },
      updateData,
      { new: true, upsert: true },
    );
    res.json(day);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/habits", async (req, res) => {
  try {
    await HabitDay.deleteMany({});
    res.json({ message: "All habit data deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Stats Routes ─────────────────────────────────────────────

app.get("/api/stats/streaks", async (req, res) => {
  try {
    const settings = await Settings.findOne({ key: "main" });
    const startDate = settings?.startDate || "2026-08-24";
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const past = new Date(today);
    past.setDate(past.getDate() - 400);
    const pastStr = past.toISOString().slice(0, 10);
    const todayStr = today.toISOString().slice(0, 10);
    const days = await HabitDay.find({
      date: { $lte: todayStr, $gte: startDate },
    }).sort({ date: -1 });
    const dayMap = {};
    days.forEach((d) => {
      dayMap[d.date] = d;
    });

    const calcStreak = (checkFn) => {
      let streak = 0;
      for (let i = 0; i < 400; i++) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        const ds = d.toISOString().slice(0, 10);
        if (ds < startDate) break; // Don't count before launch date
        const data = dayMap[ds];
        if (data && checkFn(data.habits || {})) streak++;
        else break;
      }
      return streak;
    };

    const checks = {
      all: (h) => {
        const k = Object.keys(h);
        return k.length > 0 && k.every((x) => h[x] === true);
      },
      exercise: (h) => h.exercise === true,
      pooja: (h) => h.pooja === true,
      gov: (h) =>
        h.govMorning === true ||
        h.govSecond === true ||
        h.govDrill === true ||
        h.govNight === true ||
        h.govRevision === true,
      mern: (h) =>
        h.mern === true ||
        h.mernMorning === true ||
        h.mernDsa === true ||
        h.mernBackend === true ||
        h.mernNight === true ||
        h.mernProject === true ||
        h.mernClass === true ||
        h.mernMock === true ||
        h.crafting === true,
      genai: (h) =>
        h.genai === true ||
        h.genaiSession === true ||
        h.genaiAgent === true ||
        h.genaiRag === true ||
        h.genaiNight === true,
      detox: (h) =>
        h.screenTimeDetox === true ||
        h.noInstagram === true ||
        h.digitalDetox === true ||
        h.phoneLockout === true,
      reading: (h) => h.reading === true || h.bookReading === true,
      sleep: (h) => h.sleepGoal === true,
    };

    const streaks = {};
    for (const [key, fn] of Object.entries(checks))
      streaks[key] = calcStreak(fn);
    res.json(streaks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const getMernMinutesAggregation = async (req, res) => {
  try {
    const settings = await Settings.findOne({ key: "main" });
    const startDate = settings?.startDate || "2026-08-24";
    const result = await HabitDay.aggregate([
      { $match: { date: { $gte: startDate } } },
      {
        $project: {
          minutes: { $ifNull: ["$mernMinutes", "$craftMinutes"] },
        },
      },
      { $match: { minutes: { $ne: null, $gt: 0 } } },
      { $group: { _id: null, total: { $sum: "$minutes" } } },
    ]);
    res.json({ totalMinutes: result.length > 0 ? result[0].total : 0 });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

app.get("/api/stats/mern-total", getMernMinutesAggregation);
app.get("/api/stats/craft-total", getMernMinutesAggregation);

// ── Generative AI & Agentic AI Curriculum Tracker Routes ────────

app.get("/api/genai-tracker", async (req, res) => {
  try {
    let tracker = await GenaiTracker.findOne({ key: "main" });
    if (!tracker) {
      tracker = await GenaiTracker.create({
        key: "main",
        subjects: DEFAULT_GENAI_SUBJECTS,
      });
    }
    res.json(tracker);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/api/genai-tracker", async (req, res) => {
  try {
    const { subjects } = req.body;
    const tracker = await GenaiTracker.findOneAndUpdate(
      { key: "main" },
      { subjects: subjects || [] },
      { new: true, upsert: true },
    );
    res.json(tracker);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/genai-tracker", async (req, res) => {
  try {
    await GenaiTracker.deleteMany({});
    res.json({ message: "GenAI tracker reset" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Exam Tracker Routes (Backward Compatibility with GenAI Fallback) ──

app.get("/api/exam-tracker", async (req, res) => {
  try {
    // If client calls exam-tracker, gracefully return GenaiTracker if preferred or ExamTracker
    let genai = await GenaiTracker.findOne({ key: "main" });
    if (genai) return res.json(genai);

    let tracker = await ExamTracker.findOne({ key: "main" });
    if (!tracker) {
      tracker = await ExamTracker.create({
        key: "main",
        subjects: DEFAULT_GOV_SUBJECTS,
      });
    }
    res.json(tracker);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/api/exam-tracker", async (req, res) => {
  try {
    const { subjects } = req.body;
    const tracker = await ExamTracker.findOneAndUpdate(
      { key: "main" },
      { subjects: subjects || [] },
      { new: true, upsert: true },
    );
    res.json(tracker);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/exam-tracker", async (req, res) => {
  try {
    await ExamTracker.deleteMany({});
    res.json({ message: "Exam tracker reset" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Study Slot & New Schedule Models ─────────────────────────

const { BATCH_VERSION, SUBJECT_METADATA, generateSeedSlots, generateReactPrepSlots } = require("./scheduleSeed");

const StudySlotSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  date: { type: String, required: true }, // current assigned date YYYY-MM-DD
  originalDate: { type: String, required: true },
  subjectId: { type: String, required: true },
  subject: { type: String, required: true },
  teacher: { type: String, default: "" },
  timeSlot: { type: String, default: "" },
  topic: { type: String, required: true },
  category: { type: String, default: "gov" },
  track: { type: String, default: "gov" }, // 'gov' | 'mern'
  status: { type: String, default: "scheduled" }, // 'scheduled' | 'completed' | 'rescheduled' | 'cancelled'
  isNoteTaken: { type: Boolean, default: false },
  understanding: { type: String, default: "pending" }, // 'understood' | 'partially' | 'doubt' | 'pending'
  notes: { type: String, default: "" },
  rescheduledToDate: { type: String, default: "" },
  rescheduledToTime: { type: String, default: "" },
  rescheduledReason: { type: String, default: "" },
  rescheduledFromDate: { type: String, default: "" },
  isImportant: { type: Boolean, default: false },
  updatedAt: { type: Date, default: Date.now },
});
const StudySlot = mongoose.model("StudySlot", StudySlotSchema);

const CustomTopicSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  subjectId: { type: String, required: true },
  topic: { type: String, required: true },
  teacher: { type: String, default: "" },
  date: { type: String, default: "" },
  understanding: { type: String, default: "pending" }, // understood, partially, doubt, pending
  isNoteTaken: { type: Boolean, default: false },
  notes: { type: String, default: "" },
  status: { type: String, default: "scheduled" },
  createdAt: { type: Date, default: Date.now },
});
const CustomTopic = mongoose.model("CustomTopic", CustomTopicSchema);

const BookReadingLogSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  date: { type: String, required: true },
  bookTitle: { type: String, default: "Atomic Habits" },
  pagesRead: { type: Number, default: 0 },
  pageRange: { type: String, default: "" },
  takeaway: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});
const BookReadingLog = mongoose.model("BookReadingLog", BookReadingLogSchema);

// Auto-seed helper (upgrades old batch once when BATCH_VERSION changes)
let isSeeding = false;
async function ensureScheduleSeeded() {
  if (isSeeding) return;
  isSeeding = true;
  try {
    const settings = await Settings.findOne({ key: "main" });
    const count = await StudySlot.countDocuments();
    const needsBatchUpgrade = !settings || settings.batchVersion !== BATCH_VERSION;

    if (count === 0 || needsBatchUpgrade) {
      await StudySlot.deleteMany({});
      const defaultSlots = generateSeedSlots();
      await StudySlot.insertMany(defaultSlots, { ordered: false });
      await Settings.findOneAndUpdate(
        { key: "main" },
        {
          startDate: "2026-12-23",
          targetDate: "2027-08-20",
          birthdayDate: "2027-08-20",
          batchVersion: BATCH_VERSION,
        },
        { upsert: true, new: true }
      );
      console.log(`✅ Seeded ${defaultSlots.length} schedule slots (${BATCH_VERSION})`);
    }

    // Safely add Dec 28 - Jan 3 React Lecture Prep slots once without touching SSC slots
    const hasReactPrep = await StudySlot.exists({ id: { $regex: /^slot_react_prep_/ } });
    if (!hasReactPrep) {
      const prepSlots = generateReactPrepSlots();
      await StudySlot.insertMany(prepSlots, { ordered: false });
      console.log(`✅ Added ${prepSlots.length} React Lecture Prep slots (Dec 28 – Jan 3)`);
    }
  } catch (err) {
    console.warn("Seed note:", err.message);
  } finally {
    isSeeding = false;
  }
}


// ── Schedule & Reschedule API Routes ─────────────────────────

// Get all schedule slots (with optional ?date=YYYY-MM-DD or ?startDate & ?endDate)
app.get("/api/schedule", async (req, res) => {
  try {
    await ensureScheduleSeeded();
    const { date, startDate, endDate, subjectId, status } = req.query;
    const filter = {};
    if (date) filter.date = date;
    if (startDate && endDate) filter.date = { $gte: startDate, $lte: endDate };
    else if (startDate) filter.date = { $gte: startDate };
    if (subjectId) filter.subjectId = subjectId;
    if (status) filter.status = status;

    const slots = await StudySlot.find(filter).sort({ date: 1, timeSlot: 1 });
    res.json(slots);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get slots for single day
app.get("/api/schedule/day/:date", async (req, res) => {
  try {
    await ensureScheduleSeeded();
    const slots = await StudySlot.find({ date: req.params.date }).sort({ timeSlot: 1 });
    res.json(slots);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update single slot (status, timeSlot, topic, teacher, isNoteTaken, understanding, notes, isImportant, date)
app.put("/api/schedule/slot/:id", async (req, res) => {
  try {
    const {
      status,
      isNoteTaken,
      understanding,
      notes,
      isImportant,
      date,
      timeSlot,
      topic,
      teacher,
      rescheduledReason,
      rescheduledToDate,
      rescheduledToTime,
      rescheduledFromDate,
    } = req.body;
    const updateData = { updatedAt: new Date() };
    if (status !== undefined) updateData.status = status;
    if (isNoteTaken !== undefined) updateData.isNoteTaken = isNoteTaken;
    if (understanding !== undefined) updateData.understanding = understanding;
    if (notes !== undefined) updateData.notes = notes;
    if (isImportant !== undefined) updateData.isImportant = isImportant;
    if (date !== undefined) updateData.date = date;
    if (timeSlot !== undefined) updateData.timeSlot = timeSlot;
    if (topic !== undefined) updateData.topic = topic;
    if (teacher !== undefined) updateData.teacher = teacher;
    if (rescheduledReason !== undefined) updateData.rescheduledReason = rescheduledReason;
    if (rescheduledToDate !== undefined) updateData.rescheduledToDate = rescheduledToDate;
    if (rescheduledToTime !== undefined) updateData.rescheduledToTime = rescheduledToTime;
    if (rescheduledFromDate !== undefined) updateData.rescheduledFromDate = rescheduledFromDate;

    const updated = await StudySlot.findOneAndUpdate(
      { id: req.params.id },
      { $set: updateData },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: "Slot not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a new / extra class slot manually
app.post("/api/schedule/slot", async (req, res) => {
  try {
    const { date, subjectId, timeSlot, topic, teacher } = req.body;
    if (!date || !subjectId || !topic) {
      return res.status(400).json({ error: "date, subjectId, and topic are required" });
    }
    const meta = SUBJECT_METADATA[subjectId] || {};
    const slot = await StudySlot.create({
      id: `slot_custom_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      date,
      originalDate: date,
      subjectId,
      subject: meta.name || subjectId,
      teacher: teacher || meta.teacher || "",
      timeSlot: timeSlot || meta.timeSlot || "09:00 AM - 10:00 AM",
      topic: topic.trim(),
      category: meta.category || "gov",
      track: subjectId === "mern_dsa" ? "mern" : "gov",
      status: "scheduled",
    });
    res.json(slot);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Reschedule slot: changes date/time, marks as rescheduled, records original date
app.post("/api/schedule/reschedule", async (req, res) => {
  try {
    const { slotId, newDate, newTime, reason, newTopic } = req.body;
    if (!slotId || !newDate) {
      return res.status(400).json({ error: "slotId and newDate are required" });
    }

    const slot = await StudySlot.findOne({ id: slotId });
    if (!slot) return res.status(404).json({ error: "Slot not found" });

    const oldDate = slot.date;

    slot.status = "rescheduled";
    slot.rescheduledToDate = newDate;
    slot.rescheduledToTime = newTime || slot.timeSlot;
    slot.rescheduledReason = reason || "Postponed / Shifted to another day";
    slot.rescheduledFromDate = oldDate;
    slot.date = newDate;
    if (newTime) slot.timeSlot = newTime;
    if (newTopic) slot.topic = newTopic;
    slot.updatedAt = new Date();

    await slot.save();
    res.json({ message: "Slot rescheduled successfully", slot });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Cascade-shift a subject forward by 1 scheduled class day (no collision with next day's class!)
function nextBatchWeekday(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(y, m - 1, d, 12, 0, 0);
  do {
    dt.setDate(dt.getDate() + 1);
  } while (dt.getDay() === 0 || dt.getDay() === 6);
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, "0");
  const dd = String(dt.getDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

app.post("/api/schedule/cascade-subject", async (req, res) => {
  try {
    const { slotId, reason } = req.body;
    if (!slotId) {
      return res.status(400).json({ error: "slotId is required" });
    }

    const startSlot = await StudySlot.findOne({ id: slotId });
    if (!startSlot) return res.status(404).json({ error: "Slot not found" });

    const upcoming = await StudySlot.find({
      subjectId: startSlot.subjectId,
      date: { $gte: startSlot.date },
      $or: [
        { id: slotId },
        { status: { $nin: ["completed", "cancelled"] } },
      ],
    }).sort({ date: 1, id: 1 });

    if (upcoming.length === 0) {
      return res.json({ message: "No upcoming slots to shift", updatedCount: 0 });
    }

    const uniqueDates = Array.from(new Set(upcoming.map((s) => s.date))).sort();
    const afterLastDate = nextBatchWeekday(uniqueDates[uniqueDates.length - 1]);
    const finalReason = reason || "Class cancelled / batch shifted +1 lecture";

    const ops = upcoming.map((s) => {
      const idx = uniqueDates.indexOf(s.date);
      const targetDate =
        idx >= 0 && idx + 1 < uniqueDates.length ? uniqueDates[idx + 1] : afterLastDate;

      return {
        updateOne: {
          filter: { id: s.id },
          update: {
            $set: {
              date: targetDate,
              status: "rescheduled",
              rescheduledFromDate: s.date,
              rescheduledToDate: targetDate,
              rescheduledReason: finalReason,
              updatedAt: new Date(),
            },
          },
        },
      };
    });

    await StudySlot.bulkWrite(ops);
    const firstMovedTo = uniqueDates.length > 1 ? uniqueDates[1] : afterLastDate;

    res.json({
      message: `Shifted ${upcoming.length} upcoming ${startSlot.subject} classes forward by 1 lecture (starts ${firstMovedTo})`,
      updatedCount: upcoming.length,
      firstMovedTo,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Revert rescheduled or cancelled slot back to original date & timing
app.post("/api/schedule/revert-reschedule", async (req, res) => {
  try {
    const { slotId } = req.body;
    const slot = await StudySlot.findOne({ id: slotId });
    if (!slot) return res.status(404).json({ error: "Slot not found" });

    const meta = SUBJECT_METADATA[slot.subjectId] || {};
    slot.date = slot.originalDate || slot.date;
    if (!slot.id.startsWith("slot_react_prep_") && meta.timeSlot) {
      slot.timeSlot = meta.timeSlot;
    }
    slot.status = "scheduled";
    slot.rescheduledToDate = "";
    slot.rescheduledToTime = "";
    slot.rescheduledReason = "";
    slot.rescheduledFromDate = "";
    slot.updatedAt = new Date();

    await slot.save();
    res.json({ message: "Slot restored to original schedule", slot });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Reset past data and start fresh from today
app.post("/api/schedule/reset-all", async (req, res) => {
  try {
    const fromDate = req.body.fromDate || "2026-12-23";
    
    // 1. Wipe past habits
    await HabitDay.deleteMany({});
    
    // 2. Wipe study slots and re-seed new batch
    await StudySlot.deleteMany({});
    await CustomTopic.deleteMany({});
    
    const freshSlots = [...generateSeedSlots(), ...generateReactPrepSlots()];
    await StudySlot.insertMany(freshSlots);

    // 3. Update settings start date to today
    await Settings.findOneAndUpdate(
      { key: "main" },
      {
        startDate: fromDate,
        targetDate: "2027-08-20",
        birthdayDate: "2027-08-20",
        batchVersion: BATCH_VERSION,
      },
      { upsert: true, new: true }
    );

    res.json({
      message: `System reset fresh from ${fromDate}. New SSC CGL batch timetable initialized!`,
      totalSlots: freshSlots.length,
      startDate: fromDate,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Daily Book Reading & Key Learnings Routes (Atomic Habits) ─

app.get("/api/reading-logs", async (req, res) => {
  try {
    const logs = await BookReadingLog.find({}).sort({ date: -1, createdAt: -1 });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/reading-logs", async (req, res) => {
  try {
    const { date, bookTitle, pagesRead, pageRange, takeaway } = req.body;
    if (!takeaway || !takeaway.trim()) {
      return res.status(400).json({ error: "Please write at least one line about what you learned." });
    }
    const entry = await BookReadingLog.create({
      id: `read_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      date: date || new Date().toISOString().slice(0, 10),
      bookTitle: (bookTitle || "Atomic Habits").trim(),
      pagesRead: Number(pagesRead) || 0,
      pageRange: (pageRange || "").trim(),
      takeaway: takeaway.trim(),
    });
    res.json(entry);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/reading-logs/:id", async (req, res) => {
  try {
    await BookReadingLog.deleteOne({ id: req.params.id });
    res.json({ message: "Reading log deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Subject-Wise Tracker & Doubt Vault Routes ────────────────

// Get summary for all subjects (total, completed, doubts, notes taken)
app.get("/api/subjects/summary", async (req, res) => {
  try {
    await ensureScheduleSeeded();
    const allSlots = await StudySlot.find({});
    const customTopics = await CustomTopic.find({});

    const summaryMap = {};
    for (const [key, meta] of Object.entries(SUBJECT_METADATA)) {
      summaryMap[key] = {
        subjectId: key,
        name: meta.name,
        teacher: meta.teacher,
        timeSlot: meta.timeSlot,
        category: meta.category,
        icon: meta.icon,
        color: meta.color,
        bgGradient: meta.bgGradient,
        accentBorder: meta.accentBorder,
        badgeColor: meta.badgeColor,
        totalTopics: 0,
        completedCount: 0,
        notesTakenCount: 0,
        doubtsCount: 0,
        rescheduledCount: 0,
        topics: [],
      };
    }

    allSlots.forEach((slot) => {
      const sId = slot.subjectId;
      if (!summaryMap[sId]) {
        summaryMap[sId] = {
          subjectId: sId,
          name: slot.subject,
          teacher: slot.teacher,
          timeSlot: slot.timeSlot,
          category: slot.category,
          totalTopics: 0,
          completedCount: 0,
          notesTakenCount: 0,
          doubtsCount: 0,
          rescheduledCount: 0,
          topics: [],
        };
      }
      const s = summaryMap[sId];
      s.totalTopics++;
      if (slot.status === "completed") s.completedCount++;
      if (slot.isNoteTaken) s.notesTakenCount++;
      if (slot.understanding === "doubt") s.doubtsCount++;
      if (slot.status === "rescheduled") s.rescheduledCount++;
      s.topics.push(slot);
    });

    customTopics.forEach((ct) => {
      const sId = ct.subjectId;
      if (summaryMap[sId]) {
        const s = summaryMap[sId];
        s.totalTopics++;
        if (ct.status === "completed") s.completedCount++;
        if (ct.isNoteTaken) s.notesTakenCount++;
        if (ct.understanding === "doubt") s.doubtsCount++;
        s.topics.push({
          id: ct.id,
          date: ct.date || "Custom",
          originalDate: ct.date || "Custom",
          subjectId: ct.subjectId,
          subject: s.name,
          teacher: ct.teacher || s.teacher,
          timeSlot: s.timeSlot,
          topic: ct.topic,
          status: ct.status,
          isNoteTaken: ct.isNoteTaken,
          understanding: ct.understanding,
          notes: ct.notes,
          isCustom: true,
        });
      }
    });

    res.json(Object.values(summaryMap));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add custom topic or doubt to a subject
app.post("/api/subjects/topic", async (req, res) => {
  try {
    const { subjectId, topic, notes, understanding, isNoteTaken, date } = req.body;
    if (!subjectId || !topic) {
      return res.status(400).json({ error: "subjectId and topic are required" });
    }
    const newTopic = await CustomTopic.create({
      id: `custom_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      subjectId,
      topic,
      notes: notes || "",
      understanding: understanding || "pending",
      isNoteTaken: !!isNoteTaken,
      date: date || new Date().toISOString().slice(0, 10),
      status: "scheduled",
    });
    res.json(newTopic);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update custom topic
app.put("/api/subjects/topic/:id", async (req, res) => {
  try {
    const { topic, notes, understanding, isNoteTaken, status } = req.body;
    const updated = await CustomTopic.findOneAndUpdate(
      { id: req.params.id },
      { $set: { topic, notes, understanding, isNoteTaken, status } },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: "Topic not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ── Error Handler ────────────────────────────────────────────

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use((err, req, res, next) => {
  console.error("❌ Server error:", err.message);
  res.status(500).json({ error: err.message });
});

process.on("unhandledRejection", (err) => {
  console.error("⚠️ Unhandled rejection:", err?.message || err);
});
process.on("uncaughtException", (err) => {
  console.error("⚠️ Uncaught exception:", err?.message || err);
});

// ── Start Server ─────────────────────────────────────────────

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("\n  ERROR: MONGO_URI not set in .env file\n");
  process.exit(1);
}

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log("✅ Connected to MongoDB");
    await ensureScheduleSeeded();
    console.log(`🚀 Server running on port ${PORT}\n`);
    app.listen(PORT);
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });

