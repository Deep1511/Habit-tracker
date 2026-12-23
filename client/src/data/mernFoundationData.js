/**
 * Shared From-Zero MERN Stack Curriculum
 * Designed for 45-min evening sessions (cover 2-3 small topics per day, zero rush).
 */

export const MERN_FOUNDATION_TRACKS = [
  {
    id: "mern_js",
    name: "1. JavaScript (From Zero)",
    topics: [
      { id: "js_z1", name: "What is JavaScript & How Browser / Node Runs JS (console.log)" },
      { id: "js_z2", name: "Variables (let, const, var) & Naming Rules" },
      { id: "js_z3", name: "Data Types (String, Number, Boolean, null, undefined) & typeof" },
      { id: "js_z4", name: "Operators (+, -, *, %, === vs ==, &&, ||, !)" },
      { id: "js_z5", name: "Conditionals (if, else if, else, switch, Ternary ?:)" },
      { id: "js_z6", name: "Loops (for, while, for...of, break & continue)" },
      { id: "js_z7", name: "Functions (Parameters, return, Arrow Functions =>)" },
      { id: "js_z8", name: "Arrays Basics (index, push, pop, length, looping)" },
      { id: "js_z9", name: "Array Methods (map, filter, find, reduce, forEach)" },
      { id: "js_z10", name: "Objects Basics (key-value, dot/bracket, Destructuring, Spread ...)" },
      { id: "js_z11", name: "Scope (Global, Function, Block) & Hoisting" },
      { id: "js_z12", name: "Closures & Execution Context (How JS remembers variables)" },
      { id: "js_z13", name: "this Keyword, Callbacks & setTimeout (Async Basics)" },
      { id: "js_z14", name: "Promises (.then/.catch), async/await & try/catch" },
      { id: "js_z15", name: "Event Loop, DOM Basics & Fetch API" },
    ],
  },
  {
    id: "mern_react",
    name: "2. React.js (From Zero)",
    topics: [
      { id: "react_z1", name: "What is React, Virtual DOM & Creating a Vite React App" },
      { id: "react_z2", name: "JSX Rules & Your First Functional Component" },
      { id: "react_z3", name: "Props (Parent -> Child) & Rendering Lists (map + key)" },
      { id: "react_z4", name: "Conditional Rendering (&&, ?:) & Events (onClick, onChange)" },
      { id: "react_z5", name: "useState Hook (Counter, Toggle, Updating Arrays/Objects)" },
      { id: "react_z6", name: "Controlled Forms & Basic Input Validation" },
      { id: "react_z7", name: "useEffect Hook (API Fetch on Mount, Dependencies & Cleanup)" },
      { id: "react_z8", name: "useRef & Lifting State Up Between Components" },
      { id: "react_z9", name: "React Router Basics (Pages, Link, useParams, useNavigate)" },
      { id: "react_z10", name: "Context API (Sharing Global State) & Redux Toolkit Basics" },
      { id: "react_z11", name: "useMemo, useCallback, React.memo & Custom Hooks" },
    ],
  },
  {
    id: "mern_node",
    name: "3. Node.js & Express (From Zero)",
    topics: [
      { id: "node_z1", name: "What is Node.js, npm, package.json & Modules (require/import)" },
      { id: "node_z2", name: "Core Modules (fs, path, http) & .env Variables" },
      { id: "node_z3", name: "What is Express.js, First Server & Basic GET Route" },
      { id: "node_z4", name: "HTTP Methods (GET, POST, PUT, DELETE) & Status Codes" },
      { id: "node_z5", name: "Reading Request Data (req.params, req.query, req.body)" },
      { id: "node_z6", name: "Middleware (How next() Works, CORS & Logging)" },
      { id: "node_z7", name: "Routes/Controllers Folder Structure & Error Handling" },
      { id: "node_z8", name: "Password Hashing (bcrypt) & JWT Authentication Basics" },
    ],
  },
  {
    id: "mern_mongo",
    name: "4. MongoDB (From Zero)",
    topics: [
      { id: "db_z1", name: "What is NoSQL (Documents & Collections vs SQL Tables)" },
      { id: "db_z2", name: "Connecting Node.js to MongoDB using Mongoose" },
      { id: "db_z3", name: "Creating a Mongoose Schema & Model (Types, required, default)" },
      { id: "db_z4", name: "CRUD Operations (create, find, findById, update, delete)" },
      { id: "db_z5", name: "Query Filters ($gt, $in), Sorting & Pagination (skip/limit)" },
      { id: "db_z6", name: "Relations in MongoDB (Embedding vs ref + .populate())" },
      { id: "db_z7", name: "Indexing & Basic Aggregation ($match, $group, $sort)" },
    ],
  },
];
