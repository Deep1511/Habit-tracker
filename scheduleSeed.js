/**
 * Comprehensive Timetable & Schedule Master Seed
 * Extracted with 100% precision from the 2-page Study Plan PDF
 * Dual-Track Preparation: Govt Competitive Exam (9 Subjects + Teachers) + MERN Stack & DSA
 */

const SUBJECT_METADATA = {
  arithmetic_maths: {
    id: "arithmetic_maths",
    name: "Arithmetic Maths",
    teacher: "Tarun Pratap Singh Sir",
    timeSlot: "09:45 AM - 11:15 AM",
    category: "maths",
    icon: "fa-calculator",
    color: "amber",
    bgGradient: "from-amber-500/20 to-orange-500/10",
    accentBorder: "border-amber-500/40",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  },
  advanced_maths: {
    id: "advanced_maths",
    name: "Advanced Maths",
    teacher: "Pushpendra Kr. Sharma Sir",
    timeSlot: "09:45 AM - 11:15 AM",
    category: "advanced_maths",
    icon: "fa-shapes",
    color: "sky",
    bgGradient: "from-sky-500/20 to-blue-500/10",
    accentBorder: "border-sky-500/40",
    badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/30",
  },
  reasoning: {
    id: "reasoning",
    name: "Reasoning",
    teacher: "Sahil Tiwari Sir",
    timeSlot: "11:30 AM - 01:00 PM",
    category: "reasoning",
    icon: "fa-brain",
    color: "indigo",
    bgGradient: "from-indigo-500/20 to-purple-500/10",
    accentBorder: "border-indigo-500/40",
    badgeColor: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
  },
  english: {
    id: "english",
    name: "English Grammar & Vocab",
    teacher: "Bharti Ma'am",
    timeSlot: "05:45 AM - 06:30 AM",
    category: "english",
    icon: "fa-book-open",
    color: "rose",
    bgGradient: "from-rose-500/20 to-pink-500/10",
    accentBorder: "border-rose-500/40",
    badgeColor: "bg-rose-500/20 text-rose-300 border-rose-500/30",
  },
  history: {
    id: "history",
    name: "History",
    teacher: "Arun Tanwar Sir",
    timeSlot: "09:45 AM - 11:15 AM",
    category: "history",
    icon: "fa-landmark",
    color: "emerald",
    bgGradient: "from-emerald-500/20 to-teal-500/10",
    accentBorder: "border-emerald-500/40",
    badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  },
  geography: {
    id: "geography",
    name: "Geography",
    teacher: "Navdeep Singh Sir",
    timeSlot: "11:30 AM - 01:00 PM",
    category: "geography",
    icon: "fa-earth-americas",
    color: "teal",
    bgGradient: "from-teal-500/20 to-emerald-500/10",
    accentBorder: "border-teal-500/40",
    badgeColor: "bg-teal-500/20 text-teal-300 border-teal-500/30",
  },
  polity: {
    id: "polity",
    name: "Polity",
    teacher: "Pawan Moral Sir",
    timeSlot: "09:45 AM - 11:15 AM",
    category: "polity",
    icon: "fa-scale-balanced",
    color: "blue",
    bgGradient: "from-blue-500/20 to-indigo-500/10",
    accentBorder: "border-blue-500/40",
    badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  },
  economy: {
    id: "economy",
    name: "Economy",
    teacher: "Somya Prakash Sir",
    timeSlot: "11:30 AM - 01:00 PM",
    category: "economy",
    icon: "fa-chart-line",
    color: "violet",
    bgGradient: "from-violet-500/20 to-purple-500/10",
    accentBorder: "border-violet-500/40",
    badgeColor: "bg-violet-500/20 text-violet-300 border-violet-500/30",
  },
  general_science: {
    id: "general_science",
    name: "General Science (Chem/Bio/Phys)",
    teacher: "Neeraj Kumawat Sir",
    timeSlot: "11:30 AM - 01:00 PM",
    category: "science",
    icon: "fa-flask-vial",
    color: "fuchsia",
    bgGradient: "from-fuchsia-500/20 to-rose-500/10",
    accentBorder: "border-fuchsia-500/40",
    badgeColor: "bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/30",
  },
  mern_dsa: {
    id: "mern_dsa",
    name: "MERN Dev & Projects (40%)",
    teacher: "Production Dev & Portfolio",
    timeSlot: "02:00 PM - 04:00 PM",
    category: "mern",
    icon: "fa-code",
    color: "cyan",
    bgGradient: "from-cyan-500/20 to-indigo-500/10",
    accentBorder: "border-cyan-500/40",
    badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
  },
};

// Raw Schedule entries from the PDF
const PDF_TIMETABLE_ENTRIES = [
  // 21-Oct-26 Wed
  { date: "2026-10-21", subjectId: "reasoning", topic: "Orientation" },

  // 22-Oct-26 Thu
  { date: "2026-10-22", subjectId: "polity", topic: "Introduction", customTime: "4:00 PM - 5:00 PM" },
  { date: "2026-10-22", subjectId: "english", topic: "Introduction & Subject Verb Agreement" },

  // 23-Oct-26 Fri
  { date: "2026-10-23", subjectId: "arithmetic_maths", topic: "Simplification 1" },
  { date: "2026-10-23", subjectId: "english", topic: "voice part-2" },

  // 24-Oct-26 Sat (Today)
  { date: "2026-10-24", subjectId: "mern_dsa", topic: "MERN Project 1: Full-Stack Architecture, Monorepo Setup & MongoDB Connection", customTime: "10:00 AM - 11:30 AM" },

  // 25-Oct-26 Sun
  { date: "2026-10-25", subjectId: "mern_dsa", topic: "MERN Project 1: User Auth System with JWT HttpOnly Cookies + 10% Logic: Two-Pointer Pair Sum", customTime: "10:00 AM - 11:30 AM" },

  // 26-Oct-26 Mon
  { date: "2026-10-26", subjectId: "english", topic: "spellings" },
  { date: "2026-10-26", subjectId: "history", topic: "Pre-Historic Age + Indus Valley Civilization" },
  { date: "2026-10-26", subjectId: "arithmetic_maths", topic: "Simplification 2" },
  { date: "2026-10-26", subjectId: "mern_dsa", topic: "MERN Project 1: Product Schema & MongoDB Compound Indexing + 10% Logic: Sliding Window Max Subarray" },

  // 27-Oct-26 Tue
  { date: "2026-10-27", subjectId: "english", topic: "vocabulary" },
  { date: "2026-10-27", subjectId: "arithmetic_maths", topic: "Simplification 3" },
  { date: "2026-10-27", subjectId: "mern_dsa", topic: "MERN Project 1: Cart State Management with Redux Toolkit + 10% Logic: Hash Map Frequency" },

  // 28-Oct-26 Wed
  { date: "2026-10-28", subjectId: "history", topic: "Vedic Age (Early + Later)" },
  { date: "2026-10-28", subjectId: "arithmetic_maths", topic: "Simplification 4" },
  { date: "2026-10-28", subjectId: "mern_dsa", topic: "MERN Project 1: Razorpay / Stripe Payment Gateway Integration & Webhook Security" },

  // 29-Oct-26 Thu
  { date: "2026-10-29", subjectId: "arithmetic_maths", topic: "Simplification 5" },
  { date: "2026-10-29", subjectId: "mern_dsa", topic: "MERN Project 1: Order Processing Pipeline & PDF Invoices + 10% Logic: Valid Parentheses" },

  // 30-Oct-26 Fri
  { date: "2026-10-30", subjectId: "english", topic: "vocabulary part-2" },
  { date: "2026-10-30", subjectId: "history", topic: "Buddhism + Jainism + Other Sects" },
  { date: "2026-10-30", subjectId: "arithmetic_maths", topic: "Simplification 6" },
  { date: "2026-10-30", subjectId: "reasoning", topic: "Clock" },
  { date: "2026-10-30", subjectId: "mern_dsa", topic: "MERN Machine Coding: Autocomplete Search Bar with Debounce & Keyboard Navigation" },

  // 02-Nov-26 Mon
  { date: "2026-11-02", subjectId: "english", topic: "narration part-1" },
  { date: "2026-11-02", subjectId: "history", topic: "Mahajanapadas + Mauryan Empire" },
  { date: "2026-11-02", subjectId: "arithmetic_maths", topic: "Simplification 7" },
  { date: "2026-11-02", subjectId: "reasoning", topic: "Clock" },
  { date: "2026-11-02", subjectId: "mern_dsa", topic: "MERN Machine Coding: High-Performance Infinite Scroll with IntersectionObserver" },

  // 03-Nov-26 Tue
  { date: "2026-11-03", subjectId: "english", topic: "narration part 2" },
  { date: "2026-11-03", subjectId: "arithmetic_maths", topic: "Simplification 8" },
  { date: "2026-11-03", subjectId: "reasoning", topic: "Clock" },
  { date: "2026-11-03", subjectId: "mern_dsa", topic: "MERN Project 2: Real-Time Chat Engine with Socket.io Rooms & Redis Pub/Sub" },

  // 04-Nov-26 Wed
  { date: "2026-11-04", subjectId: "english", topic: "narration final" },
  { date: "2026-11-04", subjectId: "history", topic: "Post-Mauryan (Shunga, Kushan, Satavahana) + Gupta Empire" },
  { date: "2026-11-04", subjectId: "arithmetic_maths", topic: "Simplification 9" },
  { date: "2026-11-04", subjectId: "reasoning", topic: "Calendar" },
  { date: "2026-11-04", subjectId: "mern_dsa", topic: "MERN Project 2: Offline Message Sync, Unread Badges & WebSockets Reconnection" },

  // 05-Nov-26 Thu
  { date: "2026-11-05", subjectId: "english", topic: "narration practise" },
  { date: "2026-11-05", subjectId: "arithmetic_maths", topic: "Simplification 10" },
  { date: "2026-11-05", subjectId: "general_science", topic: "Chemistry: Atomic structure-1" },
  { date: "2026-11-05", subjectId: "reasoning", topic: "Calendar" },
  { date: "2026-11-05", subjectId: "mern_dsa", topic: "MERN Performance: Redis Cache-Aside Layer & Express Rate Limiter Middleware" },

  // 06-Nov-26 Fri
  { date: "2026-11-06", subjectId: "english", topic: "homonyms" },
  { date: "2026-11-06", subjectId: "history", topic: "Post-Gupta + South Indian Kingdoms (Chola, Chalukya, Pallava)" },
  { date: "2026-11-06", subjectId: "arithmetic_maths", topic: "Surds and Indices 1" },
  { date: "2026-11-06", subjectId: "general_science", topic: "Chemistry: Periodic table--1" },
  { date: "2026-11-06", subjectId: "geography", topic: "Introduction" },
  { date: "2026-11-06", subjectId: "reasoning", topic: "Calendar" },
  { date: "2026-11-06", subjectId: "mern_dsa", topic: "MERN Deployment: Frontend to Vercel, Backend to Render/AWS, SSL & Custom Domains" },

  // 09-Nov-26 Mon
  { date: "2026-11-09", subjectId: "history", topic: "Delhi Sultanate — Slave + Khilji Dynasty" },
  { date: "2026-11-09", subjectId: "general_science", topic: "Chemistry: Periodic table--2" },
  { date: "2026-11-09", subjectId: "mern_dsa", topic: "Naukri & Portfolio Proof: Deploy Live App URLs & Write Recruiter-Facing READMEs" },

  // 10-Nov-26 Tue
  { date: "2026-11-10", subjectId: "english", topic: "preposition part 1" },
  { date: "2026-11-10", subjectId: "arithmetic_maths", topic: "Surds and Indices 2" },
  { date: "2026-11-10", subjectId: "general_science", topic: "Chemistry: Periodic table--3" },
  { date: "2026-11-10", subjectId: "reasoning", topic: "Figure Counting" },
  { date: "2026-11-10", subjectId: "mern_dsa", topic: "MERN Machine Coding: Interactive Kanban Board with Drag-and-Drop & LocalStorage" },

  // 11-Nov-26 Wed
  { date: "2026-11-11", subjectId: "english", topic: "preposition part -2" },
  { date: "2026-11-11", subjectId: "economy", topic: "Market Structure" },
  { date: "2026-11-11", subjectId: "history", topic: "Delhi Sultanate — Tughlaq, Sayyid, Lodi" },
  { date: "2026-11-11", subjectId: "arithmetic_maths", topic: "Surds and Indices 3" },
  { date: "2026-11-11", subjectId: "general_science", topic: "Chemistry: Chemical bonding -1" },
  { date: "2026-11-11", subjectId: "reasoning", topic: "Figure Counting" },
  { date: "2026-11-11", subjectId: "mern_dsa", topic: "MERN Project 3: Micro-SaaS AI Document/Resume Analyzer with OpenAI API Streaming" },

  // 12-Nov-26 Thu
  { date: "2026-11-12", subjectId: "english", topic: "phrasal verbs" },
  { date: "2026-11-12", subjectId: "economy", topic: "Types of Goods" },
  { date: "2026-11-12", subjectId: "arithmetic_maths", topic: "Surds and Indices 4" },
  { date: "2026-11-12", subjectId: "general_science", topic: "Chemistry: Chemical bonding -2" },
  { date: "2026-11-12", subjectId: "geography", topic: "Himalaya Mountains - 1" },
  { date: "2026-11-12", subjectId: "reasoning", topic: "Mirror Water Image" },
  { date: "2026-11-12", subjectId: "mern_dsa", topic: "MERN Backend: Advanced MongoDB Aggregation Pipelines ($lookup, $group, $facet)" },

  // 13-Nov-26 Fri
  { date: "2026-11-13", subjectId: "polity", topic: "Basics of Polity" },
  { date: "2026-11-13", subjectId: "english", topic: "preposition final" },
  { date: "2026-11-13", subjectId: "history", topic: "Mughal Empire — Babur, Humayun, Akbar" },
  { date: "2026-11-13", subjectId: "arithmetic_maths", topic: "Average 1" },
  { date: "2026-11-13", subjectId: "general_science", topic: "Chemistry: Metal, non-metal and alloys-1" },
  { date: "2026-11-13", subjectId: "geography", topic: "Himalaya Mountains - 2" },
  { date: "2026-11-13", subjectId: "reasoning", topic: "Paper Cutting" },
  { date: "2026-11-13", subjectId: "mern_dsa", topic: "MERN Project 4: Role-Based Access Control (RBAC) Admin Portal & Audit Logs" },


  // 16-Nov-26 Mon
  { date: "2026-11-16", subjectId: "polity", topic: "Making of the Constitution" },
  { date: "2026-11-16", subjectId: "english", topic: "conjunction" },
  { date: "2026-11-16", subjectId: "economy", topic: "Law of Demand & Supply" },
  { date: "2026-11-16", subjectId: "history", topic: "Mughal Empire — Jahangir, Shah Jahan, Aurangzeb" },
  { date: "2026-11-16", subjectId: "arithmetic_maths", topic: "Average 2" },
  { date: "2026-11-16", subjectId: "general_science", topic: "Chemistry: Metal, non-metal and alloys-2" },
  { date: "2026-11-16", subjectId: "geography", topic: "Peaks & Passes In Himalaya" },
  { date: "2026-11-16", subjectId: "reasoning", topic: "Embedded Figure" },
  { date: "2026-11-16", subjectId: "mern_dsa", topic: "MERN Machine Coding: Nested Comment/Review Tree with Recursive Components & Upvoting" },

  // 17-Nov-26 Tue
  { date: "2026-11-17", subjectId: "polity", topic: "Salient Features of the Constitution" },
  { date: "2026-11-17", subjectId: "english", topic: "conjunction part -2" },
  { date: "2026-11-17", subjectId: "economy", topic: "National Income" },
  { date: "2026-11-17", subjectId: "arithmetic_maths", topic: "Average 3" },
  { date: "2026-11-17", subjectId: "general_science", topic: "Chemistry: Acid, base and salt-1" },
  { date: "2026-11-17", subjectId: "geography", topic: "Mountains In India - 1" },
  { date: "2026-11-17", subjectId: "reasoning", topic: "Figure Series" },
  { date: "2026-11-17", subjectId: "mern_dsa", topic: "MERN Production: Centralized Error Handling Middleware & Custom API Error Classes" },

  // 18-Nov-26 Wed
  { date: "2026-11-18", subjectId: "polity", topic: "Union & its Territory" },
  { date: "2026-11-18", subjectId: "english", topic: "pronoun part -1" },
  { date: "2026-11-18", subjectId: "economy", topic: "Inflation" },
  { date: "2026-11-18", subjectId: "history", topic: "Bhakti-Sufi Movement + Regional Kingdoms (Marathas, Vijayanagara)" },
  { date: "2026-11-18", subjectId: "arithmetic_maths", topic: "Average 4" },
  { date: "2026-11-18", subjectId: "general_science", topic: "Chemistry: Acid, base and salt-2" },
  { date: "2026-11-18", subjectId: "geography", topic: "Mountains In India - 2" },
  { date: "2026-11-18", subjectId: "reasoning", topic: "Logical Reasoning" },
  { date: "2026-11-18", subjectId: "mern_dsa", topic: "MERN Backend: Scalable File Uploads with Multer, AWS S3 Pre-signed URLs & CDN" },

  // 19-Nov-26 Thu
  { date: "2026-11-19", subjectId: "polity", topic: "Citizenship" },
  { date: "2026-11-19", subjectId: "english", topic: "pronoun part -2" },
  { date: "2026-11-19", subjectId: "economy", topic: "Reserve Bank of India" },
  { date: "2026-11-19", subjectId: "arithmetic_maths", topic: "Practice Class 1" },
  { date: "2026-11-19", subjectId: "general_science", topic: "Chemistry: Organic chemistry-1" },
  { date: "2026-11-19", subjectId: "geography", topic: "Plateaus & Plains In India" },
  { date: "2026-11-19", subjectId: "advanced_maths", topic: "Number System - 1" },
  { date: "2026-11-19", subjectId: "reasoning", topic: "Logical Reasoning" },
  { date: "2026-11-19", subjectId: "mern_dsa", topic: "MERN Machine Coding: Custom Hooks Suite (useDebounce, useThrottle, useFetchWithCache)" },

  // 20-Nov-26 Fri
  { date: "2026-11-20", subjectId: "polity", topic: "Fundamental Rights -1" },
  { date: "2026-11-20", subjectId: "english", topic: "antonyms" },
  { date: "2026-11-20", subjectId: "economy", topic: "Monetray Policy" },
  { date: "2026-11-20", subjectId: "history", topic: "Advent of Europeans + Battle of Plassey & Buxar" },
  { date: "2026-11-20", subjectId: "arithmetic_maths", topic: "Practice Class 2" },
  { date: "2026-11-20", subjectId: "general_science", topic: "Chemistry: Organic chemistry-2" },
  { date: "2026-11-20", subjectId: "geography", topic: "Coasts & Islands In India" },
  { date: "2026-11-20", subjectId: "advanced_maths", topic: "Number System - 2" },
  { date: "2026-11-20", subjectId: "reasoning", topic: "Logical Reasoning" },
  { date: "2026-11-20", subjectId: "mern_dsa", topic: "MERN React 19: Fiber Tree, Reconciliation, Compiler & State Batching" },

  // 23-Nov-26 Mon
  { date: "2026-11-23", subjectId: "polity", topic: "Fundamental Rights -2" },
  { date: "2026-11-23", subjectId: "english", topic: "adjectives" },
  { date: "2026-11-23", subjectId: "economy", topic: "Banking System in India" },
  { date: "2026-11-23", subjectId: "history", topic: "British Expansion — Anglo-Mysore, Anglo-Maratha, Anglo-Sikh Wars" },
  { date: "2026-11-23", subjectId: "arithmetic_maths", topic: "Practice Class 3" },
  { date: "2026-11-23", subjectId: "general_science", topic: "Chemistry: Chemistry in everyday life-1" },
  { date: "2026-11-23", subjectId: "geography", topic: "River System of India" },
  { date: "2026-11-23", subjectId: "advanced_maths", topic: "Number System - 3" },
  { date: "2026-11-23", subjectId: "reasoning", topic: "Decision Making" },
  { date: "2026-11-23", subjectId: "mern_dsa", topic: "MERN Full-Stack: Redux Toolkit & RTK Query Global Cache Invalidation" },

  // 24-Nov-26 Tue
  { date: "2026-11-24", subjectId: "polity", topic: "Directive Principles of State Policy" },
  { date: "2026-11-24", subjectId: "english", topic: "adjectives" },
  { date: "2026-11-24", subjectId: "economy", topic: "Financial Market" },
  { date: "2026-11-24", subjectId: "arithmetic_maths", topic: "Ratio & Proportion 1" },
  { date: "2026-11-24", subjectId: "general_science", topic: "Chemistry: Chemistry in everyday life-2" },
  { date: "2026-11-24", subjectId: "geography", topic: "Himalayan River System - 1" },
  { date: "2026-11-24", subjectId: "advanced_maths", topic: "Number System - 4" },
  { date: "2026-11-24", subjectId: "reasoning", topic: "Data Sufficiency" },
  { date: "2026-11-24", subjectId: "mern_dsa", topic: "MERN Optimization: MongoDB Compound Indexes, ESR Rule & Explain Plan Optimization" },

  // 25-Nov-26 Wed
  { date: "2026-11-25", subjectId: "polity", topic: "Fundamental Duties" },
  { date: "2026-11-25", subjectId: "english", topic: "adverbs" },
  { date: "2026-11-25", subjectId: "economy", topic: "Poverty" },
  { date: "2026-11-25", subjectId: "history", topic: "British Policies — Subsidiary Alliance, Doctrine of Lapse" },
  { date: "2026-11-25", subjectId: "arithmetic_maths", topic: "Ratio & Proportion 2" },
  { date: "2026-11-25", subjectId: "general_science", topic: "Chemistry: Polymer" },
  { date: "2026-11-25", subjectId: "geography", topic: "Himalayan River System - 2" },
  { date: "2026-11-25", subjectId: "advanced_maths", topic: "Number System - 5" },
  { date: "2026-11-25", subjectId: "mern_dsa", topic: "MERN Security: JWT Refresh Token Rotation, CSRF Protection & Helmet Middleware" },

  // 26-Nov-26 Thu
  { date: "2026-11-26", subjectId: "polity", topic: "Amendment of the Constitution" },
  { date: "2026-11-26", subjectId: "english", topic: "adverbs" },
  { date: "2026-11-26", subjectId: "economy", topic: "Unemployment" },
  { date: "2026-11-26", subjectId: "arithmetic_maths", topic: "Ratio & Proportion 3" },
  { date: "2026-11-26", subjectId: "general_science", topic: "Chemistry: Chemical Reaction" },
  { date: "2026-11-26", subjectId: "geography", topic: "Himalayan River System - 3" },
  { date: "2026-11-26", subjectId: "advanced_maths", topic: "Number System - 6" },
  { date: "2026-11-26", subjectId: "mern_dsa", topic: "MERN Testing: Jest & Supertest Integration Tests for REST APIs" },

  // 27-Nov-26 Fri
  { date: "2026-11-27", subjectId: "polity", topic: "Parts of Constitution" },
  { date: "2026-11-27", subjectId: "english", topic: "vocabulary" },
  { date: "2026-11-27", subjectId: "economy", topic: "Planning in India - 1" },
  { date: "2026-11-27", subjectId: "history", topic: "Revolt of 1857" },
  { date: "2026-11-27", subjectId: "arithmetic_maths", topic: "Ratio & Proportion 4" },
  { date: "2026-11-27", subjectId: "general_science", topic: "Biology: Cell - 1" },
  { date: "2026-11-27", subjectId: "geography", topic: "Peninsular River System - 1" },
  { date: "2026-11-27", subjectId: "advanced_maths", topic: "Number System - 7" },
  { date: "2026-11-27", subjectId: "mern_dsa", topic: "MERN System Design: Microservices vs Monolith, Message Queues (BullMQ/RabbitMQ)" },

  // 30-Nov-26 Mon
  { date: "2026-11-30", subjectId: "polity", topic: "Articles -1" },
  { date: "2026-11-30", subjectId: "english", topic: "articles" },
  { date: "2026-11-30", subjectId: "economy", topic: "Planning in India - 2" },
  { date: "2026-11-30", subjectId: "history", topic: "Socio-Religious Reform Movements" },
  { date: "2026-11-30", subjectId: "arithmetic_maths", topic: "Ratio & Proportion 5" },
  { date: "2026-11-30", subjectId: "general_science", topic: "Biology: Cell - 2" },
  { date: "2026-11-30", subjectId: "geography", topic: "Peninsular River System - 2" },
  { date: "2026-11-30", subjectId: "advanced_maths", topic: "LCM & HCF - 1" },
  { date: "2026-11-30", subjectId: "reasoning", topic: "Alphabetical Series" },
  { date: "2026-11-30", subjectId: "mern_dsa", topic: "MERN Production: Dockerizing MERN Applications & Multi-Stage Builds" },

  // 01-Dec-26 Tue
  { date: "2026-12-01", subjectId: "polity", topic: "Articles -2" },
  { date: "2026-12-01", subjectId: "english", topic: "determiners" },
  { date: "2026-12-01", subjectId: "economy", topic: "Fiscal Policy & Budget - 1" },
  { date: "2026-12-01", subjectId: "arithmetic_maths", topic: "Ratio & Proportion 6" },
  { date: "2026-12-01", subjectId: "general_science", topic: "Biology: Tissue - 1" },
  { date: "2026-12-01", subjectId: "geography", topic: "Monsoon In India" },
  { date: "2026-12-01", subjectId: "advanced_maths", topic: "LCM & HCF - 2" },
  { date: "2026-12-01", subjectId: "reasoning", topic: "Alphabetical Series" },
  { date: "2026-12-01", subjectId: "mern_dsa", topic: "MERN Performance: Web Vitals Optimization, Code Splitting & Dynamic Imports" },

  // 02-Dec-26 Wed
  { date: "2026-12-02", subjectId: "polity", topic: "Schedules" },
  { date: "2026-12-02", subjectId: "english", topic: "collocations" },
  { date: "2026-12-02", subjectId: "economy", topic: "Fiscal Policy & Budget - 2" },
  { date: "2026-12-02", subjectId: "history", topic: "INC Formation + Moderate Phase + Partition of Bengal" },
  { date: "2026-12-02", subjectId: "arithmetic_maths", topic: "Ratio & Proportion 7" },
  { date: "2026-12-02", subjectId: "general_science", topic: "Biology: Tissue - 2" },
  { date: "2026-12-02", subjectId: "geography", topic: "Forest & Vegetation In India" },
  { date: "2026-12-02", subjectId: "advanced_maths", topic: "LCM & HCF - 3" },
  { date: "2026-12-02", subjectId: "reasoning", topic: "Alphabetical Series" },
  { date: "2026-12-02", subjectId: "mern_dsa", topic: "MERN Project 5: Multi-Tenant SaaS Workspace & Team Invite System" },

  // 03-Dec-26 Thu
  { date: "2026-12-03", subjectId: "polity", topic: "President" },
  { date: "2026-12-03", subjectId: "english", topic: "cloze test" },
  { date: "2026-12-03", subjectId: "economy", topic: "Miscellenous - 1" },
  { date: "2026-12-03", subjectId: "arithmetic_maths", topic: "Ratio & Proportion 8" },
  { date: "2026-12-03", subjectId: "general_science", topic: "Biology: Nutrient-1" },
  { date: "2026-12-03", subjectId: "geography", topic: "Soil In India" },
  { date: "2026-12-03", subjectId: "advanced_maths", topic: "Algebra - 1" },
  { date: "2026-12-03", subjectId: "reasoning", topic: "Coding Decoding" },
  { date: "2026-12-03", subjectId: "mern_dsa", topic: "MERN Backend: GraphQL vs REST APIs — Building Apollo Server with Express" },

  // 04-Dec-26 Fri
  { date: "2026-12-04", subjectId: "polity", topic: "Parliament- Lok Sabha" },
  { date: "2026-12-04", subjectId: "english", topic: "cloze test" },
  { date: "2026-12-04", subjectId: "economy", topic: "Miscellenous - 2" },
  { date: "2026-12-04", subjectId: "history", topic: "Extremist Phase + Home Rule Movement" },
  { date: "2026-12-04", subjectId: "arithmetic_maths", topic: "Partnership 1" },
  { date: "2026-12-04", subjectId: "general_science", topic: "Biology: Nutrient-2" },
  { date: "2026-12-04", subjectId: "geography", topic: "Farming In India" },
  { date: "2026-12-04", subjectId: "advanced_maths", topic: "Algebra - 2" },
  { date: "2026-12-04", subjectId: "reasoning", topic: "Coding Decoding" },
  { date: "2026-12-04", subjectId: "mern_dsa", topic: "MERN Full-Stack: TypeScript Migration for React Components & Express Routes" },

  // 07-Dec-26 Mon
  { date: "2026-12-07", subjectId: "polity", topic: "Parliament- Rajya Sabha" },
  { date: "2026-12-07", subjectId: "english", topic: "reading comprehension" },
  { date: "2026-12-07", subjectId: "economy", topic: "Miscellenous - 3" },
  { date: "2026-12-07", subjectId: "history", topic: "Gandhi's Entry + Non-Cooperation + Khilafat" },
  { date: "2026-12-07", subjectId: "arithmetic_maths", topic: "Partnership 2" },
  { date: "2026-12-07", subjectId: "general_science", topic: "Biology: Digestive system-1" },
  { date: "2026-12-07", subjectId: "geography", topic: "Minerals In India" },
  { date: "2026-12-07", subjectId: "advanced_maths", topic: "Algebra - 3" },
  { date: "2026-12-07", subjectId: "reasoning", topic: "Coding Decoding" },
  { date: "2026-12-07", subjectId: "mern_dsa", topic: "MERN Database: Database Migrations, Seeding & Prisma ORM Comparison" },

  // 08-Dec-26 Tue
  { date: "2026-12-08", subjectId: "polity", topic: "Supreme Court" },
  { date: "2026-12-08", subjectId: "english", topic: "reading comprehension" },
  { date: "2026-12-08", subjectId: "economy", topic: "Miscellenous - 4" },
  { date: "2026-12-08", subjectId: "arithmetic_maths", topic: "Partnership 3" },
  { date: "2026-12-08", subjectId: "general_science", topic: "Biology: Digestive system-2" },
  { date: "2026-12-08", subjectId: "geography", topic: "Transportation System of India -1" },
  { date: "2026-12-08", subjectId: "advanced_maths", topic: "Algebra - 4" },
  { date: "2026-12-08", subjectId: "reasoning", topic: "Coding Decoding" },
  { date: "2026-12-08", subjectId: "mern_dsa", topic: "MERN Machine Coding: Star Rating, Form Builder & Complex Validation System" },

  // 09-Dec-26 Wed
  { date: "2026-12-09", subjectId: "polity", topic: "High Court" },
  { date: "2026-12-09", subjectId: "english", topic: "parajumbles" },
  { date: "2026-12-09", subjectId: "economy", topic: "Fiscal Policy & Budget - 2" },
  { date: "2026-12-09", subjectId: "history", topic: "Simon Commission + Civil Disobedience + Round Table Conferences" },
  { date: "2026-12-09", subjectId: "arithmetic_maths", topic: "Partnership 4" },
  { date: "2026-12-09", subjectId: "general_science", topic: "Biology: Circulatory system-1" },
  { date: "2026-12-09", subjectId: "geography", topic: "Transportation System of India - 2" },
  { date: "2026-12-09", subjectId: "advanced_maths", topic: "Algebra - 5" },
  { date: "2026-12-09", subjectId: "reasoning", topic: "Analogy" },
  { date: "2026-12-09", subjectId: "mern_dsa", topic: "MERN Cloud Architecture: AWS EC2, S3, CloudFront CDN & CI/CD GitHub Actions" },

  // 10-Dec-26 Thu
  { date: "2026-12-10", subjectId: "polity", topic: "Municipalities Class 1" },
  { date: "2026-12-10", subjectId: "english", topic: "fillers" },
  { date: "2026-12-10", subjectId: "economy", topic: "Miscellenous - 1" },
  { date: "2026-12-10", subjectId: "arithmetic_maths", topic: "Problem on Ages 1" },
  { date: "2026-12-10", subjectId: "general_science", topic: "Biology: Circulatory system-2" },
  { date: "2026-12-10", subjectId: "advanced_maths", topic: "Trigonometry - 1" },
  { date: "2026-12-10", subjectId: "reasoning", topic: "Analogy" },
  { date: "2026-12-10", subjectId: "mern_dsa", topic: "MERN System Design: High-Throughput URL Shortener with Analytics & Redis Caching" },

  // 11-Dec-26 Fri
  { date: "2026-12-11", subjectId: "polity", topic: "Union Public Service Commission, Election Commision" },
  { date: "2026-12-11", subjectId: "english", topic: "sentence improvement" },
  { date: "2026-12-11", subjectId: "economy", topic: "Miscellenous - 2" },
  { date: "2026-12-11", subjectId: "history", topic: "Quit India + INA" },
  { date: "2026-12-11", subjectId: "arithmetic_maths", topic: "Problem on Ages 2" },
  { date: "2026-12-11", subjectId: "general_science", topic: "Biology: Respiratory system" },
  { date: "2026-12-11", subjectId: "advanced_maths", topic: "Trigonometry - 2" },
  { date: "2026-12-11", subjectId: "reasoning", topic: "Analogy" },
  { date: "2026-12-11", subjectId: "mern_dsa", topic: "MERN Portfolio Sprint: Live Demo Link Verification & Video Walkthrough Recordings" },

  // 14-Dec-26 Mon
  { date: "2026-12-14", subjectId: "polity", topic: "Advocate General, Finance Commision, CAG" },
  { date: "2026-12-14", subjectId: "economy", topic: "Miscellenous - 3" },
  { date: "2026-12-14", subjectId: "history", topic: "Revolutionary Movements" },
  { date: "2026-12-14", subjectId: "arithmetic_maths", topic: "Problem on Ages 3" },
  { date: "2026-12-14", subjectId: "general_science", topic: "Biology: Excretory system" },
  { date: "2026-12-14", subjectId: "advanced_maths", topic: "Trigonometry - 3" },
  { date: "2026-12-14", subjectId: "reasoning", topic: "Odd One Out" },
  { date: "2026-12-14", subjectId: "mern_dsa", topic: "MERN Interview Readiness: 50 Core JavaScript & React Technical Interview Questions" },

  // 15-Dec-26 Tue
  { date: "2026-12-15", subjectId: "polity", topic: "NITI Aayog, NDC" },
  { date: "2026-12-15", subjectId: "economy", topic: "Miscellenous - 4" },
  { date: "2026-12-15", subjectId: "arithmetic_maths", topic: "Problem on Ages 4" },
  { date: "2026-12-15", subjectId: "general_science", topic: "Biology: Reproductive system - 1" },
  { date: "2026-12-15", subjectId: "geography", topic: "Universe" },
  { date: "2026-12-15", subjectId: "advanced_maths", topic: "Trigonometry - 4" },
  { date: "2026-12-15", subjectId: "reasoning", topic: "Odd One Out" },
  { date: "2026-12-15", subjectId: "mern_dsa", topic: "MERN Interview Readiness: 50 Core Node.js, Express & MongoDB Technical Questions" },

  // 16-Dec-26 Wed
  { date: "2026-12-16", subjectId: "polity", topic: "Planning Commission, NCW" },
  { date: "2026-12-16", subjectId: "arithmetic_maths", topic: "Problem on Ages 5" },
  { date: "2026-12-16", subjectId: "general_science", topic: "Biology: Reproductive system -2" },
  { date: "2026-12-16", subjectId: "geography", topic: "Universe" },
  { date: "2026-12-16", subjectId: "advanced_maths", topic: "Trigonometry - 5" },
  { date: "2026-12-16", subjectId: "reasoning", topic: "Odd One Out" },
  { date: "2026-12-16", subjectId: "mern_dsa", topic: "MERN Machine Coding: Live 60-Minute Mock Machine Coding Round Practice" },

  // 17-Dec-26 Thu
  { date: "2026-12-17", subjectId: "polity", topic: "Emergency, Official Language" },
  { date: "2026-12-17", subjectId: "arithmetic_maths", topic: "Practice Class 1" },
  { date: "2026-12-17", subjectId: "general_science", topic: "Biology: Diseases-1" },
  { date: "2026-12-17", subjectId: "geography", topic: "Solar System" },
  { date: "2026-12-17", subjectId: "advanced_maths", topic: "Trigonometry - 6" },
  { date: "2026-12-17", subjectId: "reasoning", topic: "Series" },
  { date: "2026-12-17", subjectId: "mern_dsa", topic: "MERN System Design: Designing a Scalable E-Commerce Platform for 100K Users" },

  // 18-Dec-26 Fri
  { date: "2026-12-18", subjectId: "arithmetic_maths", topic: "Practice Class 2" },
  { date: "2026-12-18", subjectId: "general_science", topic: "Biology: Diseases-2" },
  { date: "2026-12-18", subjectId: "geography", topic: "Structure of Earth" },
  { date: "2026-12-18", subjectId: "advanced_maths", topic: "Height & Distance - 1" },
  { date: "2026-12-18", subjectId: "reasoning", topic: "Series" },
  { date: "2026-12-18", subjectId: "mern_dsa", topic: "MERN Recruiter Conversion: Custom InMail Outreaches to 20 Tech Leads on LinkedIn" },


  // 21-Dec-26 Mon
  { date: "2026-12-21", subjectId: "arithmetic_maths", topic: "Practice Class 3" },
  { date: "2026-12-21", subjectId: "general_science", topic: "Biology: Nervous System" },
  { date: "2026-12-21", subjectId: "advanced_maths", topic: "Height & Distance - 2" },
  { date: "2026-12-21", subjectId: "reasoning", topic: "Missing Number" },
  { date: "2026-12-21", subjectId: "mern_dsa", topic: "MERN Stack Backend: Node.js Architecture, Libuv & Streams" },

  // 22-Dec-26 Tue
  { date: "2026-12-22", subjectId: "arithmetic_maths", topic: "Percentage 1" },
  { date: "2026-12-22", subjectId: "general_science", topic: "Biology: Bones Joints and Muscle" },
  { date: "2026-12-22", subjectId: "advanced_maths", topic: "Permutation & Combination - 1" },
  { date: "2026-12-22", subjectId: "reasoning", topic: "Dictionary Words" },
  { date: "2026-12-22", subjectId: "mern_dsa", topic: "MERN Stack Backend: Express Middleware Chain & Central Error Handler" },

  // 23-Dec-26 Wed
  { date: "2026-12-23", subjectId: "arithmetic_maths", topic: "Percentage 2" },
  { date: "2026-12-23", subjectId: "geography", topic: "Volcanoes & Earthquake" },
  { date: "2026-12-23", subjectId: "advanced_maths", topic: "Permutation & Combination - 2" },
  { date: "2026-12-23", subjectId: "reasoning", topic: "Logical order" },
  { date: "2026-12-23", subjectId: "mern_dsa", topic: "MERN Stack Database: MongoDB Aggregation Pipeline ($lookup, $group)" },

  // 24-Dec-26 Thu
  { date: "2026-12-24", subjectId: "arithmetic_maths", topic: "Percentage 3" },
  { date: "2026-12-24", subjectId: "geography", topic: "Latitudes & Longitudes" },
  { date: "2026-12-24", subjectId: "advanced_maths", topic: "Permutation & Combination - 3" },
  { date: "2026-12-24", subjectId: "reasoning", topic: "Blood Relation" },
  { date: "2026-12-24", subjectId: "mern_dsa", topic: "MERN Security: JWT Refresh Token Rotation & HttpOnly Cookies" },

  // 25-Dec-26 Fri
  { date: "2026-12-25", subjectId: "english", topic: "Gerund" },
  { date: "2026-12-25", subjectId: "arithmetic_maths", topic: "Percentage 4" },
  { date: "2026-12-25", subjectId: "geography", topic: "Atmosphere" },
  { date: "2026-12-25", subjectId: "advanced_maths", topic: "Probability - 1" },
  { date: "2026-12-25", subjectId: "reasoning", topic: "Blood Relation" },
  { date: "2026-12-25", subjectId: "mern_dsa", topic: "MERN Frontend: React 19 Custom Hooks & Performance Optimization" },

  // 26-Dec-26 Sat
  { date: "2026-12-26", subjectId: "english", topic: "Infinitives" },
  { date: "2026-12-26", subjectId: "geography", topic: "Wind & Air Pressure Belts" },

  // 27-Dec-26 Sun
  { date: "2026-12-27", subjectId: "english", topic: "Participles" },

  // 28-Dec-26 Mon
  { date: "2026-12-28", subjectId: "english", topic: "Reading comprehension" },
  { date: "2026-12-28", subjectId: "arithmetic_maths", topic: "Percentage 5" },
  { date: "2026-12-28", subjectId: "general_science", topic: "Physics: General Physics - 1" },
  { date: "2026-12-28", subjectId: "advanced_maths", topic: "Probability - 2" },
  { date: "2026-12-28", subjectId: "reasoning", topic: "Blood Relation" },
  { date: "2026-12-28", subjectId: "mern_dsa", topic: "MERN Real-Time: WebSockets (Socket.io) vs SSE Implementation" },

  // 29-Dec-26 Tue
  { date: "2026-12-29", subjectId: "english", topic: "Reading comprehension practise" },
  { date: "2026-12-29", subjectId: "arithmetic_maths", topic: "Percentage 6" },
  { date: "2026-12-29", subjectId: "general_science", topic: "Physics: General Physics - 2" },
  { date: "2026-12-29", subjectId: "geography", topic: "Cyclones & Local Winds" },
  { date: "2026-12-29", subjectId: "advanced_maths", topic: "Probability - 3" },
  { date: "2026-12-29", subjectId: "reasoning", topic: "Ranking & Comparison" },
  { date: "2026-12-29", subjectId: "mern_dsa", topic: "MERN System Design: Redis Caching Layer & Invalidation Strategies" },

  // 30-Dec-26 Wed
  { date: "2026-12-30", subjectId: "arithmetic_maths", topic: "Percentage 7" },
  { date: "2026-12-30", subjectId: "geography", topic: "Hydrosphere" },
  { date: "2026-12-30", subjectId: "reasoning", topic: "Order & Ranking" },
  { date: "2026-12-30", subjectId: "mern_dsa", topic: "MERN Machine Coding: Virtualized Infinite Scroll Component" },

  // 31-Dec-26 Thu
  { date: "2026-12-31", subjectId: "geography", topic: "Bay, Gulf & Straits of World" },
  { date: "2026-12-31", subjectId: "reasoning", topic: "Order & Ranking" },
  { date: "2026-12-31", subjectId: "mern_dsa", topic: "Year-End Showcase: Full-Stack Live Projects Portfolio & Naukri Pro Campaign Review" },

  // 01-Jan-27 Fri
  { date: "2027-01-01", subjectId: "english", topic: "Cloze test-1" },
  { date: "2027-01-01", subjectId: "general_science", topic: "Physics: General Physics - 3" },
  { date: "2027-01-01", subjectId: "geography", topic: "Continents - 1" },
  { date: "2027-01-01", subjectId: "reasoning", topic: "Dice" },

  // 02-Jan-27 Sat
  { date: "2027-01-02", subjectId: "english", topic: "Cloze test-2" },
  { date: "2027-01-02", subjectId: "general_science", topic: "Physics: General Physics - 4" },
  { date: "2027-01-02", subjectId: "geography", topic: "Continents - 2" },

  // 03-Jan-27 Sun
  { date: "2027-01-03", subjectId: "english", topic: "Parajumbles" },
  { date: "2027-01-03", subjectId: "general_science", topic: "Physics: General Physics - 5" },

  // 04-Jan-27 Mon
  { date: "2027-01-04", subjectId: "english", topic: "Sentence improvement" },
  { date: "2027-01-04", subjectId: "arithmetic_maths", topic: "Percentage 8" },
  { date: "2027-01-04", subjectId: "general_science", topic: "Physics: General Physics - 6" },
  { date: "2027-01-04", subjectId: "advanced_maths", topic: "Quadratic Equation - 1" },

  // 05-Jan-27 Tue
  { date: "2027-01-05", subjectId: "english", topic: "Fill in the blanks" },
  { date: "2027-01-05", subjectId: "arithmetic_maths", topic: "Percentage 9" },
  { date: "2027-01-05", subjectId: "general_science", topic: "Physics: General Physics - 7" },
  { date: "2027-01-05", subjectId: "geography", topic: "Continents - 3" },
  { date: "2027-01-05", subjectId: "advanced_maths", topic: "Quadratic Equation - 2" },
  { date: "2027-01-05", subjectId: "reasoning", topic: "Cube" },

  // 06-Jan-27 Wed
  { date: "2027-01-06", subjectId: "arithmetic_maths", topic: "Percentage 10" },
  { date: "2027-01-06", subjectId: "advanced_maths", topic: "Sequence & Series - 1" },
  { date: "2027-01-06", subjectId: "reasoning", topic: "Direction" },

  // 07-Jan-27 Thu
  { date: "2027-01-07", subjectId: "arithmetic_maths", topic: "Simple Interest 1" },
  { date: "2027-01-07", subjectId: "advanced_maths", topic: "Sequence & Series - 2" },
  { date: "2027-01-07", subjectId: "reasoning", topic: "Direction" },

  // 08-Jan-27 Fri
  { date: "2027-01-08", subjectId: "english", topic: "one word substitution" },
  { date: "2027-01-08", subjectId: "arithmetic_maths", topic: "Simple Interest 2" },
  { date: "2027-01-08", subjectId: "advanced_maths", topic: "Sequence & Series - 3" },
  { date: "2027-01-08", subjectId: "reasoning", topic: "Direction" },

  // 09-Jan-27 Sat
  { date: "2027-01-09", subjectId: "english", topic: "noun types" },
  { date: "2027-01-09", subjectId: "general_science", topic: "Physics: General Physics - 8" },

  // 10-Jan-27 Sun
  { date: "2027-01-10", subjectId: "english", topic: "singular plural" },
  { date: "2027-01-10", subjectId: "general_science", topic: "Physics: General Physics - 9" },

  // 11-Jan-27 Mon
  { date: "2027-01-11", subjectId: "english", topic: "gender" },
  { date: "2027-01-11", subjectId: "arithmetic_maths", topic: "Simple Interest 3" },
  { date: "2027-01-11", subjectId: "general_science", topic: "Physics: General Physics - 10" },
  { date: "2027-01-11", subjectId: "advanced_maths", topic: "Co-ordinate Geometry - 1" },
  { date: "2027-01-11", subjectId: "reasoning", topic: "Seating Arrangement" },

  // 12-Jan-27 Tue
  { date: "2027-01-12", subjectId: "english", topic: "noun final" },
  { date: "2027-01-12", subjectId: "arithmetic_maths", topic: "Simple Interest 4" },
  { date: "2027-01-12", subjectId: "general_science", topic: "Physics: General Physics - 11" },
  { date: "2027-01-12", subjectId: "advanced_maths", topic: "Co-ordinate Geometry - 2" },
  { date: "2027-01-12", subjectId: "reasoning", topic: "Seating Arrangement" },

  // 13-Jan-27 Wed
  { date: "2027-01-13", subjectId: "english", topic: "case final" },
  { date: "2027-01-13", subjectId: "arithmetic_maths", topic: "Simple Interest 5" },
  { date: "2027-01-13", subjectId: "advanced_maths", topic: "Co-ordinate Geometry - 3" },
  { date: "2027-01-13", subjectId: "reasoning", topic: "Seating Arrangement" },

  // 14-Jan-27 Thu
  { date: "2027-01-14", subjectId: "arithmetic_maths", topic: "Compound Interest 1" },
  { date: "2027-01-14", subjectId: "advanced_maths", topic: "Geometry - 1" },
  { date: "2027-01-14", subjectId: "reasoning", topic: "Puzzle" },

  // 15-Jan-27 Fri
  { date: "2027-01-15", subjectId: "english", topic: "noun final" },
  { date: "2027-01-15", subjectId: "arithmetic_maths", topic: "Compound Interest 2" },
  { date: "2027-01-15", subjectId: "general_science", topic: "Physics: General Physics - 12" },
  { date: "2027-01-15", subjectId: "advanced_maths", topic: "Geometry - 2" },
  { date: "2027-01-15", subjectId: "reasoning", topic: "Puzzle" },

  // 16-Jan-27 Sat
  { date: "2027-01-16", subjectId: "english", topic: "forms of verb" },
  { date: "2027-01-16", subjectId: "general_science", topic: "Physics: General Physics - 13" },

  // 17-Jan-27 Sun
  { date: "2027-01-17", subjectId: "english", topic: "modals" },

  // 18-Jan-27 Mon
  { date: "2027-01-18", subjectId: "english", topic: "verb final" },
  { date: "2027-01-18", subjectId: "arithmetic_maths", topic: "Compound Interest 3" },
  { date: "2027-01-18", subjectId: "advanced_maths", topic: "Geometry - 3" },
  { date: "2027-01-18", subjectId: "reasoning", topic: "Puzzle" },

  // 19-Jan-27 Tue
  { date: "2027-01-19", subjectId: "english", topic: "advance verb" },
  { date: "2027-01-19", subjectId: "arithmetic_maths", topic: "Compound Interest 4" },
  { date: "2027-01-19", subjectId: "advanced_maths", topic: "Geometry - 4" },
  { date: "2027-01-19", subjectId: "reasoning", topic: "Inequality" },

  // 20-Jan-27 Wed
  { date: "2027-01-20", subjectId: "arithmetic_maths", topic: "Compound Interest 5" },
  { date: "2027-01-20", subjectId: "advanced_maths", topic: "Geometry - 5" },
  { date: "2027-01-20", subjectId: "reasoning", topic: "Inequality" },

  // 21-Jan-27 Thu
  { date: "2027-01-21", subjectId: "arithmetic_maths", topic: "Practice Class 1" },
  { date: "2027-01-21", subjectId: "advanced_maths", topic: "Geometry - 6" },
  { date: "2027-01-21", subjectId: "reasoning", topic: "Venn Diagram" },

  // 22-Jan-27 Fri
  { date: "2027-01-22", subjectId: "english", topic: "present tense" },
  { date: "2027-01-22", subjectId: "arithmetic_maths", topic: "Practice Class 2" },
  { date: "2027-01-22", subjectId: "advanced_maths", topic: "Geometry - 7" },
  { date: "2027-01-22", subjectId: "reasoning", topic: "Venn Diagram" },

  // 23-Jan-27 Sat
  { date: "2027-01-23", subjectId: "english", topic: "past tense" },

  // 24-Jan-27 Sun
  { date: "2027-01-24", subjectId: "english", topic: "future tense" },

  // 25-Jan-27 Mon
  { date: "2027-01-25", subjectId: "english", topic: "conditional sentence" },
  { date: "2027-01-25", subjectId: "arithmetic_maths", topic: "Practice Class 3" },
  { date: "2027-01-25", subjectId: "advanced_maths", topic: "Geometry - 8" },
  { date: "2027-01-25", subjectId: "reasoning", topic: "Syllogism" },

  // 26-Jan-27 Tue
  { date: "2027-01-26", subjectId: "english", topic: "idiom and phrases" },
  { date: "2027-01-26", subjectId: "arithmetic_maths", topic: "Profit & Loss 1" },
  { date: "2027-01-26", subjectId: "advanced_maths", topic: "Geometry - 9" },
  { date: "2027-01-26", subjectId: "reasoning", topic: "Syllogism" },

  // 27-Jan-27 Wed
  { date: "2027-01-27", subjectId: "arithmetic_maths", topic: "Profit & Loss 2" },
  { date: "2027-01-27", subjectId: "advanced_maths", topic: "Geometry - 10" },
  { date: "2027-01-27", subjectId: "reasoning", topic: "Syllogism" },

  // 28-Jan-27 Thu
  { date: "2027-01-28", subjectId: "arithmetic_maths", topic: "Profit & Loss 3" },
  { date: "2027-01-28", subjectId: "advanced_maths", topic: "Geometry - 11" },
  { date: "2027-01-28", subjectId: "reasoning", topic: "Mathematical Operation" },

  // 29-Jan-27 Fri
  { date: "2027-01-29", subjectId: "english", topic: "subject-verb agreement" },
  { date: "2027-01-29", subjectId: "arithmetic_maths", topic: "Profit & Loss 4" },
  { date: "2027-01-29", subjectId: "advanced_maths", topic: "Geometry - 12" },
  { date: "2027-01-29", subjectId: "reasoning", topic: "Arithmetical Reasoning" },

  // 30-Jan-27 Sat
  { date: "2027-01-30", subjectId: "english", topic: "subject-verb agreement" },

  // 31-Jan-27 Sun
  { date: "2027-01-31", subjectId: "english", topic: "synonyms" },

  // 01-Feb-27 Mon
  { date: "2027-02-01", subjectId: "arithmetic_maths", topic: "Profit & Loss 5" },
  { date: "2027-02-01", subjectId: "advanced_maths", topic: "Geometry - 13" },

  // 02-Feb-27 Tue
  { date: "2027-02-02", subjectId: "arithmetic_maths", topic: "Profit & Loss 6" },
  { date: "2027-02-02", subjectId: "advanced_maths", topic: "Geometry - 14" },

  // 03-Feb-27 Wed
  { date: "2027-02-03", subjectId: "arithmetic_maths", topic: "Profit & Loss 7" },
  { date: "2027-02-03", subjectId: "advanced_maths", topic: "Geometry - 15" },

  // 04-Feb-27 Thu
  { date: "2027-02-04", subjectId: "arithmetic_maths", topic: "Discount 1" },
  { date: "2027-02-04", subjectId: "advanced_maths", topic: "Geometry - 16" },

  // 05-Feb-27 Fri
  { date: "2027-02-05", subjectId: "arithmetic_maths", topic: "Discount 2" },
  { date: "2027-02-05", subjectId: "advanced_maths", topic: "Mensuration - 1" },

  // 08-Feb-27 Mon
  { date: "2027-02-08", subjectId: "arithmetic_maths", topic: "Discount 3" },
  { date: "2027-02-08", subjectId: "advanced_maths", topic: "Mensuration - 2" },

  // 09-Feb-27 Tue
  { date: "2027-02-09", subjectId: "arithmetic_maths", topic: "Discount 4" },
  { date: "2027-02-09", subjectId: "advanced_maths", topic: "Mensuration - 3" },

  // 10-Feb-27 Wed
  { date: "2027-02-10", subjectId: "arithmetic_maths", topic: "Time & Work 1" },
  { date: "2027-02-10", subjectId: "advanced_maths", topic: "Mensuration - 4" },

  // 11-Feb-27 Thu
  { date: "2027-02-11", subjectId: "arithmetic_maths", topic: "Time & Work 2" },
  { date: "2027-02-11", subjectId: "advanced_maths", topic: "Mensuration - 5" },

  // 12-Feb-27 Fri
  { date: "2027-02-12", subjectId: "arithmetic_maths", topic: "Time & Work 3" },
  { date: "2027-02-12", subjectId: "advanced_maths", topic: "Mensuration - 6" },

  // 15-Feb-27 Mon
  { date: "2027-02-15", subjectId: "arithmetic_maths", topic: "Time & Work 4" },
  { date: "2027-02-15", subjectId: "advanced_maths", topic: "Mensuration - 7" },

  // 16-Feb-27 Tue
  { date: "2027-02-16", subjectId: "arithmetic_maths", topic: "Time & Work 5" },
  { date: "2027-02-16", subjectId: "advanced_maths", topic: "Mensuration - 8" },

  // 17-Feb-27 Wed
  { date: "2027-02-17", subjectId: "arithmetic_maths", topic: "Pipe & Cistern 1" },
  { date: "2027-02-17", subjectId: "advanced_maths", topic: "Mensuration - 9" },

  // 18-Feb-27 Thu
  { date: "2027-02-18", subjectId: "arithmetic_maths", topic: "Pipe & Cistern 2" },
  { date: "2027-02-18", subjectId: "advanced_maths", topic: "Mensuration - 10" },

  // 19-Feb-27 Fri
  { date: "2027-02-19", subjectId: "arithmetic_maths", topic: "Pipe & Cistern 3" },

  // 22-Feb-27 Mon
  { date: "2027-02-22", subjectId: "arithmetic_maths", topic: "Practice Class 1" },

  // 23-Feb-27 Tue
  { date: "2027-02-23", subjectId: "arithmetic_maths", topic: "Practice Class 2" },

  // 24-Feb-27 Wed
  { date: "2027-02-24", subjectId: "arithmetic_maths", topic: "Practice Class 3" },

  // 25-Feb-27 Thu
  { date: "2027-02-25", subjectId: "arithmetic_maths", topic: "Time, Speed & Distance 1" },

  // 26-Feb-27 Fri
  { date: "2027-02-26", subjectId: "arithmetic_maths", topic: "Time, Speed & Distance 2" },

  // 01-Mar-27 Mon
  { date: "2027-03-01", subjectId: "arithmetic_maths", topic: "Time, Speed & Distance 3" },

  // 02-Mar-27 Tue
  { date: "2027-03-02", subjectId: "arithmetic_maths", topic: "Time, Speed & Distance 4" },

  // 03-Mar-27 Wed
  { date: "2027-03-03", subjectId: "arithmetic_maths", topic: "Time, Speed & Distance 5" },

  // 04-Mar-27 Thu
  { date: "2027-03-04", subjectId: "arithmetic_maths", topic: "Time, Speed & Distance 6" },

  // 05-Mar-27 Fri
  { date: "2027-03-05", subjectId: "arithmetic_maths", topic: "Boat & Stream 1" },

  // 08-Mar-27 Mon
  { date: "2027-03-08", subjectId: "arithmetic_maths", topic: "Boat & Stream 2" },

  // 09-Mar-27 Tue
  { date: "2027-03-09", subjectId: "arithmetic_maths", topic: "Boat & Stream 3" },

  // 10-Mar-27 Wed
  { date: "2027-03-10", subjectId: "arithmetic_maths", topic: "Boat & Stream 4" },

  // 11-Mar-27 Thu
  { date: "2027-03-11", subjectId: "arithmetic_maths", topic: "Mixture & Alligation 1" },

  // 12-Mar-27 Fri
  { date: "2027-03-12", subjectId: "arithmetic_maths", topic: "Mixture & Alligation 2" },

  // 15-Mar-27 Mon
  { date: "2027-03-15", subjectId: "arithmetic_maths", topic: "Mixture & Alligation 3" },

  // 16-Mar-27 Tue
  { date: "2027-03-16", subjectId: "arithmetic_maths", topic: "Mixture & Alligation 4" },

  // 17-Mar-27 Wed
  { date: "2027-03-17", subjectId: "arithmetic_maths", topic: "Mixture & Alligation 5" },

  // 18-Mar-27 Thu
  { date: "2027-03-18", subjectId: "arithmetic_maths", topic: "Mixture & Alligation 6" },

  // 19-Mar-27 Fri
  { date: "2027-03-19", subjectId: "arithmetic_maths", topic: "Practice Class 1" },

  // 22-Mar-27 Mon
  { date: "2027-03-22", subjectId: "arithmetic_maths", topic: "Practice Class 2" },

  // 23-Mar-27 Tue
  { date: "2027-03-23", subjectId: "arithmetic_maths", topic: "Practice Class 3" },

  // 24-Mar-27 Wed
  { date: "2027-03-24", subjectId: "arithmetic_maths", topic: "Practice Class 4" },
];

/**
 * Generate full slot items with default status, isNoteTaken, understanding and note options
 * Perfectly aligned with the 5:30 AM Circadian & Stealth Office Routine
 */
function generateSeedSlots() {
  // Group entries by date
  const dateGroups = {};
  PDF_TIMETABLE_ENTRIES.forEach((entry, idx) => {
    if (!dateGroups[entry.date]) dateGroups[entry.date] = [];
    dateGroups[entry.date].push({ ...entry, originalIndex: idx });
  });

  const slots = [];

  Object.keys(dateGroups).forEach((dateStr) => {
    const entries = dateGroups[dateStr];
    
    // Sort / assign aligned times for the day:
    // 1. English -> Golden Morning 05:45 AM - 06:30 AM
    // 2. MERN -> Office Afternoon 02:00 PM - 04:00 PM
    // 3. Other SSC subjects -> Office Morning 09:45 AM - 11:15 AM and 11:30 AM - 01:00 PM
    let officeMorningIdx = 0;
    const officeMorningTimes = [
      "09:45 AM - 11:15 AM",
      "11:30 AM - 01:00 PM",
      "04:30 PM - 05:30 PM",
    ];

    entries.forEach((entry) => {
      const meta = SUBJECT_METADATA[entry.subjectId] || {};
      let assignedTime = entry.customTime;

      if (!assignedTime) {
        if (entry.subjectId === "english") {
          assignedTime = "05:45 AM - 06:30 AM"; // Golden Morning Brahma Muhurta Slot
        } else if (entry.subjectId === "mern_dsa") {
          assignedTime = "02:00 PM - 04:00 PM"; // Stealth Office MERN Dev (40%)
        } else {
          assignedTime = officeMorningTimes[officeMorningIdx % officeMorningTimes.length] || "11:30 AM - 01:00 PM";
          officeMorningIdx++;
        }
      }

      const slotId = `slot_${entry.date}_${entry.subjectId}_${entry.originalIndex}`;
      slots.push({
        id: slotId,
        date: entry.date,
        originalDate: entry.date,
        subjectId: entry.subjectId,
        subject: meta.name || entry.subjectId,
        teacher: meta.teacher || "Coaching Mentor",
        timeSlot: assignedTime,
        topic: entry.topic,
        category: meta.category || "gov",
        track: entry.subjectId === "mern_dsa" ? "mern" : "gov",
        status: "scheduled",
        isNoteTaken: false,
        understanding: "pending",
        notes: "",
        rescheduledToDate: "",
        rescheduledToTime: "",
        rescheduledReason: "",
        rescheduledFromDate: "",
        isImportant: false,
      });
    });
  });

  return slots;
}

module.exports = {
  SUBJECT_METADATA,
  PDF_TIMETABLE_ENTRIES,
  generateSeedSlots,
};
