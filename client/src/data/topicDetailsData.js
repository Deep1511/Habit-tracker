/**
 * Topic Details & Actionable Syllabus Guidance Knowledge Base
 * Provides: What you need to cover, Core concepts, Action checklist, Shortcuts & Tricks, Exam traps, and Recommended YouTube Video/Playlist
 */

export const TOPIC_KNOWLEDGE_BASE = {
  // ── MERN Full-Stack & Machine Coding ──
  "Full-Stack Architecture": {
    syllabus: [
      "Monorepo / Client-Server structure (Clean folder architecture: routes, controllers, models, middleware)",
      "Environment variables management (.env with dotenv, gitignore security)",
      "Express server initialization with CORS, helmet, and body-parser middleware",
      "Mongoose connection lifecycle: connecting, connected, disconnected, error events",
      "Vite React client with proxy configuration for seamless local development",
    ],
    whatToDo: [
      "Set up clean folder architecture: /server (routes, controllers, models) and /client",
      "Test database connectivity with auto-reconnection and graceful shutdown",
      "Configure ESLint and Prettier for uniform code formatting",
      "Push clean initial commit to GitHub with descriptive README and architecture diagram",
    ],
    shortcuts: "Always structure controllers as async functions with a centralized asyncHandler wrapper to avoid try-catch boilerplate in every endpoint.",
    examTraps: "Never commit .env files to GitHub! Add .env.example with dummy values for recruiters and team members.",
    youtube: {
      channel: "Chai aur Code",
      creator: "Hitesh Choudhary",
      title: "Chai aur Backend (Ep 1-4: Folder Architecture & Setup)",
      url: "https://www.youtube.com/playlist?list=PLu71SKxNbfoBGh_8p_vP43_5W_g32Tfl4",
      icon: "fa-mug-hot",
      tip: "Watch Ep 1-4 to master production Express folder structure, custom ApiError, and clean MongoDB Mongoose connection.",
    },
  },
  "User Auth System with JWT": {
    syllabus: [
      "User model with bcrypt password hashing (pre-save middleware, salt rounds = 10)",
      "JWT generation: Payload (userId, role), signing secret, and expiration time",
      "Access Token (short-lived: 15m) vs Refresh Token (long-lived: 7d) rotation",
      "Securing tokens with HttpOnly, Secure, SameSite=Strict cookies to prevent XSS",
      "Auth verification middleware: extracting cookie, verifying token, and attaching user to req.user",
    ],
    whatToDo: [
      "Implement register and login endpoints with validation (validator.js or Zod)",
      "Store hashed password only; never return password field in API responses (select: false)",
      "Store refresh token in HTTP-only cookie to prevent token theft via malicious browser scripts",
      "Create client AuthContext with persistent login check on page refresh",
    ],
    shortcuts: "Set `select: false` on password in Mongoose schema so queries like `User.find()` never accidentally leak hashed passwords.",
    examTraps: "Storing JWTs in localStorage leaves your application vulnerable to Cross-Site Scripting (XSS) attacks. Always use HttpOnly cookies.",
    youtube: {
      channel: "Chai aur Code",
      creator: "Hitesh Choudhary",
      title: "JWT Access & Refresh Token Rotation with HttpOnly Cookies",
      url: "https://www.youtube.com/playlist?list=PLu71SKxNbfoBGh_8p_vP43_5W_g32Tfl4",
      icon: "fa-mug-hot",
      tip: "Watch the JWT authentication and token rotation video to implement bcrypt password hashing and secure cookies.",
    },
  },
  "Payment Gateway": {
    syllabus: [
      "Payment lifecycle: Order Creation on Server -> Frontend Checkout SDK -> Payment Verification -> Webhook Handlers",
      "Razorpay / Stripe API authentication with Key ID and Key Secret",
      "Cryptographic signature verification using HMAC-SHA256 for payment tamper protection",
      "Idempotency: Ensuring duplicate webhook events don't charge customers twice or create duplicate orders",
      "Order status state machine: created -> pending -> captured / failed -> refunded",
    ],
    whatToDo: [
      "Initialize Razorpay/Stripe client with secure server-side environment variables",
      "Create `/api/payment/create-order` returning orderId and currency amount in paise/cents",
      "Verify payment signature with `crypto.createHmac('sha256', secret).update(body).digest('hex')`",
      "Test failed transactions and refund handling in test/sandbox mode",
    ],
    shortcuts: "Never calculate total order price on the client side! Calculate total server-side by fetching real product prices from the database.",
    examTraps: "Failing to verify webhooks using cryptographic signature leaves the server open to fake payment approval exploits.",
    youtube: {
      channel: "Lama Dev",
      creator: "Safak K.",
      title: "MERN Stack E-Commerce & Stripe/Razorpay Payment Flow",
      url: "https://www.youtube.com/results?search_query=lama+dev+mern+ecommerce+stripe",
      icon: "fa-credit-card",
      tip: "Watch the Stripe/Razorpay payment intent creation and webhook signature verification implementation.",
    },
  },
  "Autocomplete Search Bar": {
    syllabus: [
      "Custom `useDebounce` hook to delay API calls by 300ms while user is typing",
      "In-memory LRU or Map caching to prevent redundant network requests for identical queries",
      "Keyboard accessibility: ArrowDown, ArrowUp, Enter to select, and Escape to dismiss",
      "AbortController / cancellation token to cancel pending fetch requests when a newer query is fired",
      "Highlighting matching substring characters in dropdown suggestions",
    ],
    whatToDo: [
      "Build custom useDebounce hook and test with rapid typing",
      "Implement dropdown list with full keyboard navigation and ARIA attributes (role='listbox')",
      "Cancel in-flight requests using `AbortController.signal`",
      "Deploy live demo on Vercel and record 15-second screen capture for portfolio",
    ],
    shortcuts: "Use `useRef` for LRU cache so cache state persists across component re-renders without triggering extra render cycles.",
    examTraps: "Race condition bug: If query 'Rea' responds slower than 'React', old data could overwrite newer results. Always cancel stale requests with AbortController.",
    youtube: {
      channel: "RoadsideCoder",
      creator: "Piyush Agarwal",
      title: "Autocomplete Search Bar with Debounce & Cache (Machine Coding)",
      url: "https://www.youtube.com/playlist?list=PLKhlp2qtUcSaX2v1h5y6wAepz_X5jW5F8",
      icon: "fa-laptop-code",
      tip: "Watch the Autocomplete machine coding video to implement custom useDebounce, LRU cache, and arrow navigation.",
    },
  },
  "Infinite Scroll": {
    syllabus: [
      "IntersectionObserver API vs traditional scroll event listeners (passive: true)",
      "Cursor-based pagination (using _id or timestamp) vs offset/limit pagination in MongoDB",
      "Loading states, skeleton loaders, and end-of-feed boundary condition handling",
      "Virtualization concepts: windowing visible elements to maintain 60 FPS performance",
      "Preserving scroll position when navigating back from item detail pages",
    ],
    whatToDo: [
      "Create a sentinel `ref` element at bottom of list observed by IntersectionObserver",
      "Implement backend cursor pagination endpoint: `/api/feed?cursor=lastId&limit=10`",
      "Handle edge cases: empty list, error retry button, reached end of records",
      "Benchmark rendering 500+ items without DOM lag",
    ],
    shortcuts: "Always disconnect observer in cleanup return function of useEffect to prevent memory leaks and zombie observers.",
    examTraps: "Using `scroll` event listener with `getBoundingClientRect()` triggers layout thrashing / browser reflow on every pixel scrolled. Always use IntersectionObserver.",
    youtube: {
      channel: "RoadsideCoder",
      creator: "Piyush Agarwal",
      title: "High-Performance Infinite Scroll with IntersectionObserver",
      url: "https://www.youtube.com/playlist?list=PLKhlp2qtUcSaX2v1h5y6wAepz_X5jW5F8",
      icon: "fa-laptop-code",
      tip: "Watch the Infinite Scroll machine coding video to build sentinel ref observers and cursor pagination.",
    },
  },
  "Real-Time Chat Engine": {
    syllabus: [
      "WebSocket handshake protocol (HTTP 101 Switching Protocols) vs HTTP polling",
      "Socket.io architecture: Namespaces, Rooms, and Broadcast events",
      "Redis Pub/Sub adapter for horizontal scaling across multiple Node.js server instances",
      "Typing indicators with debounce timeouts and real-time online/offline presence status",
      "Heartbeats, reconnection backoff strategies, and message delivery acknowledgments (acks)",
    ],
    whatToDo: [
      "Set up Socket.io server attached to Node HTTP server instance",
      "Implement `join_room`, `send_message`, `receive_message`, and `typing` events",
      "Persist messages to MongoDB asynchronously with room references",
      "Build clean responsive chat UI with auto-scroll to bottom on new incoming message",
    ],
    shortcuts: "Use Socket.io Acknowledgments: `socket.emit('message', data, (response) => { ... })` for instant delivery confirmation without separate event listeners.",
    examTraps: "In production multi-server deployments, WebSockets fail without sticky sessions or a Redis adapter because connections land on different server instances.",
    youtube: {
      channel: "Piyush Garg",
      creator: "Piyush Garg",
      title: "WebSockets & Socket.io Deep Dive (Scale to Millions)",
      url: "https://www.youtube.com/playlist?list=PLinedj3B308A89k9-y_c9r37v5a8m26sV",
      icon: "fa-server",
      tip: "Watch the Socket.io room management and Redis pub/sub adapter tutorial to scale real-time chat.",
    },
  },
  "Redis Cache-Aside Layer": {
    syllabus: [
      "In-memory data structures: Strings, Hashes, Lists, Sets, Sorted Sets (ZSET)",
      "Cache-Aside pattern (Lazy Loading): Check Redis -> Hit? Return. Miss? Query MongoDB -> Store in Redis -> Return",
      "TTL (Time to Live) and eviction policies (volatile-lru, allkeys-lru)",
      "Express API Rate Limiting using Redis to prevent DDoS and brute-force attacks",
      "Cache stampede prevention & cache invalidation triggers on PUT/POST/DELETE operations",
    ],
    whatToDo: [
      "Set up local or cloud Redis instance (Upstash / Redis Cloud)",
      "Create Redis client wrapper with get/set/del helpers and error handling",
      "Apply rate limiting middleware on auth and sensitive checkout endpoints",
      "Benchmark response time: 200ms (MongoDB) drops to <10ms (Redis)",
    ],
    shortcuts: "Always set a sensible TTL (e.g. 3600 seconds) on cached keys so stale data expires automatically.",
    examTraps: "Don't cache volatile user balances or real-time inventory counts without write-through invalidation.",
    youtube: {
      channel: "Piyush Garg",
      creator: "Piyush Garg",
      title: "Redis Crash Course & Caching Architecture",
      url: "https://www.youtube.com/watch?v=kYJzXv8U2iI",
      icon: "fa-database",
      tip: "Watch how to implement the Cache-Aside pattern, set TTL, and build Express rate-limiter middleware.",
    },
  },
  "10% Logic: Two-Pointer Pair Sum": {
    syllabus: [
      "Two Pointers on sorted arrays (left = 0, right = n-1)",
      "Time complexity O(N) vs brute force O(N²)",
      "Finding target sum pairs, triplets, and closest sums",
      "Detecting palindromes in strings and removing duplicates in-place",
      "Fast-Slow pointer pattern (Floyd's cycle detection)",
    ],
    whatToDo: [
      "Solve Two Sum II (Input Array Is Sorted) on LeetCode",
      "Implement valid palindrome check with alphanumeric filter",
      "Dry-run pointers on physical notepad under 15 minutes",
    ],
    shortcuts: "If sum < target, increment left pointer; if sum > target, decrement right pointer.",
    examTraps: "Two-pointer optimization only works on SORTED arrays. For unsorted arrays, use Hash Map.",
    youtube: {
      channel: "take U forward",
      creator: "Striver (Raj Vikramaditya)",
      title: "Striver A2Z DSA — Step 3.2 Arrays Medium (Two Sum & 2-Pointer)",
      url: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/",
      icon: "fa-puzzle-piece",
      tip: "Watch Step 3.2 on Two-Pointer optimization. Keep strictly within a 30-min window.",
    },
  },
  "10% Logic: Sliding Window": {
    syllabus: [
      "Fixed size window vs Dynamic variable size window",
      "Expanding window with right pointer and shrinking with left pointer when condition violates",
      "Maximum sum subarray of size K, Longest substring without repeating characters",
      "Character frequency hash map tracking inside the current window",
    ],
    whatToDo: [
      "Solve Longest Substring Without Repeating Characters (LeetCode #3)",
      "Write window template code with while loop and state updates",
      "Test edge cases: empty string, all repeating characters, all unique characters",
    ],
    shortcuts: "Store the last seen index of characters in a Map so you can jump left pointer directly to `lastIndex + 1`.",
    examTraps: "Ensure the left pointer only moves forward: `left = Math.max(left, map.get(char) + 1)`.",
    youtube: {
      channel: "take U forward",
      creator: "Striver (Raj Vikramaditya)",
      title: "Striver A2Z DSA — Step 10 Sliding Window & Two Pointers",
      url: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/",
      icon: "fa-puzzle-piece",
      tip: "Watch Step 10 on Sliding Window essentials. Focus purely on standard screening questions.",
    },
  },

  // ── Arithmetic Maths ──
  "Simplification": {
    syllabus: [
      "BODMAS / VBODMAS priority rule (Vinculum, Brackets, Of, Division, Multiplication, Addition, Subtraction)",
      "Digital Root / Digital Sum technique for lightning-fast option verification",
      "Fraction conversions (Percentages to Fractions: 1/6 = 16.66%, 1/7 = 14.28%, 1/8 = 12.5%, 1/9 = 11.11%, 1/12 = 8.33%)",
      "Algebraic identities applied to arithmetic: (a³ + b³)/(a² - ab + b²) = a + b",
      "Surd approximations and nested square root cancellations: √(a + √(b))",
    ],
    whatToDo: [
      "Watch lecture and write down 5 mental calculation rules",
      "Memorize squares up to 40 and cubes up to 25",
      "Solve at least 25 speed-math simplification questions under 30s each",
      "Apply digital sum method to check long arithmetic calculations",
    ],
    shortcuts: [
      "Digital root of 9 or multiples of 9 is treated as 0 or 9 in addition/multiplication.",
      "To multiply any 2-digit number by 11: add the digits and place in between (e.g. 35 × 11 = 3 [3+5] 5 = 385).",
      "Square of number ending in 5: n5² = n × (n + 1) followed by 25 (e.g. 75² = 7×8 | 25 = 5625).",
    ],
    examTraps: "Watch out for 'Of' vs 'Division' order. (e.g., 24 ÷ 6 of 2 = 24 ÷ 12 = 2, NOT 4 × 2 = 8).",
    youtube: {
      channel: "Tarun Pratap Singh Sir",
      creator: "Tarun Pratap Singh Sir",
      title: "Simplification & Speed Maths Complete Lecture",
      url: "https://www.youtube.com/results?search_query=Tarun+Pratap+Singh+Sir+Maths+Simplification",
      icon: "fa-calculator",
      tip: "Master the VBODMAS priority order and digital sum verification technique.",
    },
  },
  "Surds and Indices": {
    syllabus: [
      "Laws of indices: aᵐ × aⁿ = aᵐ⁺ⁿ, (aᵐ)ⁿ = aᵐⁿ, a⁻ⁿ = 1/aⁿ",
      "Rationalization of surds: 1/(√a - √b) = (√a + √b)/(a - b)",
      "Comparing irrational numbers (e.g., comparing ∛4 vs ∜6 vs ⁶√15 by equalizing index to LCM)",
      "Infinite nested roots: √(x + √(x + √(x...))) = (√(4x + 1) + 1)/2",
      "Product infinite roots: √(x · √(x · √(x...))) = x",
    ],
    whatToDo: [
      "Practice rationalization of complex denominators with conjugate surds",
      "Solve 15 comparison problems by finding LCM of radical exponents",
      "Note down infinite series formulas for nested radicals",
    ],
    shortcuts: "If x = √(12 + √(12 + ...)), factor 12 into consecutive integers 3 × 4. Plus sign gives larger factor (4); minus sign gives smaller factor (3).",
    examTraps: "Do not add surds directly: √a + √b ≠ √(a + b). Always simplify radical factors first.",
    youtube: {
      channel: "Tarun Pratap Singh Sir",
      creator: "Tarun Pratap Singh Sir",
      title: "Surds and Indices Complete Conceptual Lecture",
      url: "https://www.youtube.com/results?search_query=Tarun+Pratap+Singh+Sir+Surds+and+Indices",
      icon: "fa-calculator",
      tip: "Focus on comparing radical values using index LCM method and infinite root shortcuts.",
    },
  },
  "Percentage": {
    syllabus: [
      "Base percentage fractions table (1/2 to 1/20)",
      "Successive percentage change formula: a + b + (ab)/100",
      "Expenditure = Price × Consumption relation (If price rises by r%, consumption must reduce by [r/(100 + r)] × 100%)",
      "Population growth and depreciation: P(1 ± r/100)ⁿ",
      "Voting, election, and examination marks distribution problems",
    ],
    whatToDo: [
      "Recite percentage-fraction table until instantaneous",
      "Solve 20 problems on Price × Consumption constant product rule",
      "Practice election vote-share equations without using 100x equations",
    ],
    shortcuts: "If price increases by 25% (+1/4), consumption must decrease by 1/(4+1) = 1/5 = 20% to keep expenditure constant.",
    examTraps: "Be careful whether percentage change is calculated on initial value or remaining value (e.g. spent 20% of remaining).",
    youtube: {
      channel: "Tarun Pratap Singh Sir",
      creator: "Tarun Pratap Singh Sir",
      title: "Percentage Complete Masterclass (Fraction to Percentage)",
      url: "https://www.youtube.com/results?search_query=Tarun+Pratap+Singh+Sir+Percentage",
      icon: "fa-calculator",
      tip: "Recite fraction equivalents up to 1/20 for instant calculation in the exam.",
    },
  },
  "Ratio & Proportion": {
    syllabus: [
      "Combining compound ratios: A:B and B:C to find A:B:C",
      "Mean proportional (√(ab)), Third proportional (b²/a), Fourth proportional (bc/a)",
      "Inversely proportional relations and coin-denomination problems",
      "Cross-multiplication method for income-expenditure-savings problems",
      "Addition / subtraction of constant k from both terms",
    ],
    whatToDo: [
      "Master the inverted N-method for combining A:B and B:C:D",
      "Solve 10 coin-box problems (converting count ratio to value ratio)",
      "Practice cross-multiplication method for age & income ratios",
    ],
    shortcuts: "For A:B = 2:3 and B:C = 4:5, multiply A:B by 4 and B:C by 3 to get A:B:C = 8:12:15 directly.",
    examTraps: "Always check units in coin problems: convert rupee coins and paise coins to identical unit before equating.",
    youtube: {
      channel: "Tarun Pratap Singh Sir",
      creator: "Tarun Pratap Singh Sir",
      title: "Ratio & Proportion Concepts and Practice",
      url: "https://www.youtube.com/results?search_query=Tarun+Pratap+Singh+Sir+Ratio+and+Proportion",
      icon: "fa-calculator",
      tip: "Practice the cross-multiplication method for income, savings, and coin questions.",
    },
  },
  "Time & Work": {
    syllabus: [
      "LCM method for total work units calculation",
      "Individual efficiency calculation (Efficiency = Total Work / Days)",
      "Alternate days work pattern and remainder work allocation",
      "Leaving before or joining after certain days equations",
      "Man-Days-Hours-Efficiency formula: (M₁ × D₁ × H₁ × E₁) / W₁ = (M₂ × D₂ × H₂ × E₂) / W₂",
      "Men, women and children equivalence ratios",
    ],
    whatToDo: [
      "Never use 1/x fraction method! Always take LCM of given days as total work units",
      "Solve 15 alternate day working questions",
      "Solve 10 questions on 'A left 3 days before completion' (add A's 3-day work to total)",
    ],
    shortcuts: "If a person leaves x days BEFORE work completes, add their x days' potential work to total work and divide by combined efficiency.",
    examTraps: "In alternate day problems, watch whose turn comes on the last partial day.",
    youtube: {
      channel: "Tarun Pratap Singh Sir",
      creator: "Tarun Pratap Singh Sir",
      title: "Time & Work LCM Efficiency Method",
      url: "https://www.youtube.com/results?search_query=Tarun+Pratap+Singh+Sir+Time+and+Work",
      icon: "fa-calculator",
      tip: "Always use the LCM total work approach rather than fraction additions.",
    },
  },

  // ── History ──
  "Pre-Historic Age + Indus Valley Civilization": {
    syllabus: [
      "Chronology: Paleolithic, Mesolithic, Neolithic, Chalcolithic, Bronze Age",
      "Harappan Sites & Geographical distribution (Harappa, Mohenjo-Daro, Lothal, Kalibangan, Dholavira, Rakhigarhi)",
      "Town Planning: Grid system, burnt bricks, Great Bath, Granary, drainage architecture",
      "Society, Economy & Trade: Steatite seals, bronze dancing girl, bearded priest, Mesopotamian trade (Meluhha)",
      "Religion & Burial: Pashupati seal, Mother Goddess, fire altars at Kalibangan, dockyard at Lothal",
      "Decline Theories: Floods, Aryan invasion theory, ecological changes / Saraswati river drying",
    ],
    whatToDo: [
      "Draw a quick map marking Harappa (Ravi), Mohenjo-daro (Indus), Lothal (Bhogava), Kalibangan (Ghaggar)",
      "Make a table of key excavation finds for each major site",
      "Solve 20 previous years' MCQs on Harappan civilization",
      "Note down 5 distinctive features of Harappan drainage & sanitation",
    ],
    shortcuts: "Mnemonic for major sites & rivers: 'MoInLoBhHaRa' -> Mohenjo-daro/Indus, Lothal/Bhogava, Harappa/Ravi.",
    examTraps: "Indus Valley people knew bronze, copper, lead, gold and silver, but DID NOT know Iron! Horse remains at Surkotada are debated but not commonly domesticated.",
    youtube: {
      channel: "Arun Tanwar Sir",
      creator: "Arun Tanwar Sir",
      title: "Indus Valley Civilization Complete History Lecture",
      url: "https://www.youtube.com/results?search_query=Arun+Tanwar+Sir+History+Indus+Valley+Civilization",
      icon: "fa-landmark",
      tip: "Revise archaeological sites, rivers, and unique findings (Great Bath, Dockyard, Ploughed field).",
    },
  },
  "Vedic Age (Early + Later)": {
    syllabus: [
      "Rig Vedic (Early) vs Later Vedic social structure, status of women, Varna system evolution",
      "Vedic literature: 4 Vedas (Rig, Sama, Yajur, Atharva), Brahmanas, Aranyakas, Upanishads",
      "Rig Vedic rivers and ancient names (Vitasta=Jhelum, Asikni=Chenab, Parushni=Ravi, Vipas=Beas, Sutudri=Satluj)",
      "Political units: Kula, Grama, Vis, Jana, Rashtra; Sabha and Samiti",
      "Religious changes: Early deities (Indra, Agni, Varuna) vs Later Vedic triad (Prajapati, Vishnu, Rudra)",
    ],
    whatToDo: [
      "Compare Early Vedic vs Later Vedic society across 5 parameters (women, pottery, iron, sacrifices, polity)",
      "Memorize ancient names of Punjab rivers",
      "Understand core philosophy of Upanishads (Satya Mev Jayate from Mundaka Upanishad)",
    ],
    shortcuts: "Ancient river names: Ravi was fought on Parushni (Battle of Ten Kings); Jhelum was Vitasta.",
    examTraps: "Iron (Syama Ayas) was discovered during the LATER Vedic period (~1000 BC at Atranjikhera), NOT during Early Rig Vedic period.",
    youtube: {
      channel: "Arun Tanwar Sir",
      creator: "Arun Tanwar Sir",
      title: "Vedic Age Early & Later Society & Literature",
      url: "https://www.youtube.com/results?search_query=Arun+Tanwar+Sir+History+Vedic+Age",
      icon: "fa-landmark",
      tip: "Note down the ancient names of Rig Vedic rivers and the evolution of political assemblies.",
    },
  },
  "Buddhism + Jainism + Other Sects": {
    syllabus: [
      "Gautama Buddha life events: Mahabhinishkramana, Nirvana, Dharmachakrapravartana, Mahaparinirvana",
      "Four Noble Truths (Arya Satya) & Eightfold Path (Ashtangika Marga), Triratna of Buddhism",
      "4 Buddhist Councils (Venues, Kings, Presidents, Key Texts: Sutta/Vinaya/Abhidhamma Pitaka, Mahayana/Hinayana split)",
      "Vardhamana Mahavira life, 24 Tirthankaras (Rishabhanatha, Parshvanatha, Mahavira), Digambara vs Svetambara",
      "Jain Philosophy: Anekantavada, Syadvada, Triratnas (Right Faith, Knowledge, Conduct)",
    ],
    whatToDo: [
      "Memorize the 4 Buddhist Councils table: R-V-P-K (Rajgriha, Vaishali, Pataliputra, Kundalvana) & Kings: A-K-A-K (Ajatashatru, Kalasoka, Ashoka, Kanishka)",
      "Review symbol associated with Buddha's 5 life milestones",
      "Solve 20 questions on Hinayana vs Mahayana differences",
    ],
    shortcuts: "Buddhist Councils venue mnemonic: **R**aja **V**aishali ko **P**atane **K**ashmir gaya (Rajgriha, Vaishali, Pataliputra, Kundalvana).",
    examTraps: "Ashoka presided over 3rd Council at Pataliputra (Moggaliputta Tissa presided), NOT the 4th Council. 4th council under Kanishka caused Mahayana/Hinayana split.",
    youtube: {
      channel: "Arun Tanwar Sir",
      creator: "Arun Tanwar Sir",
      title: "Buddhism & Jainism Philosophy & Buddhist Councils",
      url: "https://www.youtube.com/results?search_query=Arun+Tanwar+Sir+History+Buddhism+Jainism",
      icon: "fa-landmark",
      tip: "Master the 4 Buddhist councils (Kings, Venues, and Presidents) and Tirthankara symbols.",
    },
  },

  // ── Reasoning ──
  "Clock": {
    syllabus: [
      "Speed of hands: Hour hand moves 0.5° per min (30°/hr); Minute hand moves 6° per min",
      "Angle between hands formula: θ = |30H - (11/2)M|",
      "Hands coincide (0°): 11 times in 12 hours (22 times in 24 hours)",
      "Hands in opposite direction (180°): 11 times in 12 hours (22 times in 24 hours)",
      "Hands at right angle (90°): 22 times in 12 hours (44 times in 24 hours)",
      "Faulty clock (gaining or losing time) equations",
    ],
    whatToDo: [
      "Apply θ = |30H - 5.5M| formula to 10 angle questions",
      "Memorize 0°, 90°, and 180° occurrence counts in 12h and 24h",
      "Solve 5 slow/fast clock error problems",
    ],
    shortcuts: "Angle at H:M is given instantly by |30 × H - 5.5 × M|. Reflex angle is 360° - θ.",
    examTraps: "Between 11 and 1 o'clock, hands coincide only once at exactly 12:00. This is why 11 times in 12 hours, NOT 12 times.",
    youtube: {
      channel: "Sahil Tiwari Sir",
      creator: "Sahil Tiwari Sir",
      title: "Clock Reasoning Tricks & Formulas",
      url: "https://www.youtube.com/results?search_query=Sahil+Tiwari+Sir+Reasoning+Clock",
      icon: "fa-brain",
      tip: "Use the angle formula θ = |30H - (11/2)M| and memorize the 11-in-12-hours coincidence rule.",
    },
  },
  "Calendar": {
    syllabus: [
      "Odd days calculation: Ordinary year (365 days) has 1 odd day; Leap year (366 days) has 2 odd days",
      "Century odd days: 100 yrs = 5 odd days, 200 yrs = 3, 300 yrs = 1, 400 yrs = 0",
      "Finding day of week for any historical date using Century + Year + Month + Date codes",
      "Repetition of calendars: Leap yr repeats after 28 yrs; Leap+1 repeats after 6 yrs; Leap+2/3 repeats after 11 yrs",
    ],
    whatToDo: [
      "Memorize month codes and century codes",
      "Calculate today's day of week from scratch to verify your mental formula",
      "Practice calendar repetition questions",
    ],
    shortcuts: "Repetition trick: Year / 4 remainder 0 -> +28 yrs; rem 1 -> +6 yrs; rem 2 or 3 -> +11 yrs.",
    examTraps: "Century years like 1900, 1800, 1700 are NOT leap years (must be divisible by 400). Only 1600, 2000, 2400 are leap centuries.",
    youtube: {
      channel: "Sahil Tiwari Sir",
      creator: "Sahil Tiwari Sir",
      title: "Calendar Reasoning Odd Days & Repetition Tricks",
      url: "https://www.youtube.com/results?search_query=Sahil+Tiwari+Sir+Reasoning+Calendar",
      icon: "fa-brain",
      tip: "Remember that century years must be divisible by 400 to qualify as leap years.",
    },
  },

  // ── English ──
  "Subject Verb Agreement": {
    syllabus: [
      "Singular subject takes singular verb; plural subject takes plural verb",
      "Rules for 'Either... or', 'Neither... nor', 'Not only... but also' (Verb agrees with NEAREST subject)",
      "Rules for 'As well as', 'Along with', 'Together with', 'In addition to', 'Accompanied by' (Verb agrees with FIRST subject)",
      "Words like 'Each', 'Every', 'Everyone', 'Someone', 'Nobody' take singular verb",
      "Collective nouns: singular when acting as one body; plural when divided in opinion",
      "Expressions of quantity, time, distance, money take singular verb (e.g. Ten miles is a long distance)",
    ],
    whatToDo: [
      "Write down the 12 Golden Rules of Subject-Verb Agreement",
      "Solve 30 error-spotting sentences",
      "Practice distinguishing 'Along with' (first subject) vs 'Neither... nor' (nearest subject)",
    ],
    shortcuts: "First Subject Rule: The captain, along with all his players, **was** (not were) present.",
    examTraps: "'A number of students' takes PLURAL verb; 'THE number of students' takes SINGULAR verb.",
    youtube: {
      channel: "Bharti Ma'am",
      creator: "Bharti Ma'am",
      title: "Subject Verb Agreement 12 Golden Rules",
      url: "https://www.youtube.com/results?search_query=Bharti+Maam+English+Subject+Verb+Agreement",
      icon: "fa-book-open",
      tip: "Watch out for 'Along with' (first subject) vs 'Neither... nor' (nearest subject) rules.",
    },
  },
};

/**
 * Generate intelligent topic guidance dynamically if topic is not explicitly listed in static dictionary
 */
export function getTopicGuidance(topicTitle = "", subjectName = "", teacher = "") {
  const lowerTitle = topicTitle.toLowerCase();

  // Search exact or partial match in knowledge base
  for (const [key, details] of Object.entries(TOPIC_KNOWLEDGE_BASE)) {
    if (lowerTitle.includes(key.toLowerCase()) || key.toLowerCase().includes(lowerTitle)) {
      return {
        topic: topicTitle,
        subject: subjectName,
        teacher,
        ...details,
      };
    }
  }

  // Dynamic YouTube recommender based on subject and keywords
  let dynamicYoutube;

  if (lowerTitle.includes("machine coding") || lowerTitle.includes("infinite scroll") || lowerTitle.includes("autocomplete") || lowerTitle.includes("kanban") || lowerTitle.includes("hooks")) {
    dynamicYoutube = {
      channel: "RoadsideCoder",
      creator: "Piyush Agarwal",
      title: "Frontend Machine Coding & React Interview Problems",
      url: "https://www.youtube.com/@RoadsideCoder",
      icon: "fa-laptop-code",
      tip: "Watch RoadsideCoder's Machine Coding playlist for interview-tested React component implementations.",
    };
  } else if (lowerTitle.includes("socket.io") || lowerTitle.includes("redis") || lowerTitle.includes("scale") || lowerTitle.includes("docker") || lowerTitle.includes("system design") || lowerTitle.includes("chat engine")) {
    dynamicYoutube = {
      channel: "Piyush Garg",
      creator: "Piyush Garg",
      title: "WebSockets, Redis & High-Scale Systems Masterclass",
      url: "https://www.youtube.com/@piyushgargdev",
      icon: "fa-server",
      tip: "Watch Piyush Garg's WebSockets & Redis videos to implement high-throughput real-time systems.",
    };
  } else if (lowerTitle.includes("javascript") || lowerTitle.includes("engine") || lowerTitle.includes("closure") || lowerTitle.includes("event loop") || lowerTitle.includes("fiber")) {
    dynamicYoutube = {
      channel: "NamasteDev",
      creator: "Akshay Saini",
      title: "Namaste JavaScript & React Internals",
      url: "https://www.youtube.com/@akshaymarch7",
      icon: "fa-brain",
      tip: "Watch Akshay Saini's Namaste JavaScript for deep JS engine runtime and closure explanations.",
    };
  } else if (lowerTitle.includes("10% logic") || lowerTitle.includes("two-pointer") || lowerTitle.includes("sliding window") || lowerTitle.includes("parentheses") || lowerTitle.includes("binary search")) {
    dynamicYoutube = {
      channel: "take U forward",
      creator: "Striver (Raj Vikramaditya)",
      title: "Striver A2Z DSA Sheet (Arrays & Screening Drills)",
      url: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/",
      icon: "fa-puzzle-piece",
      tip: "Solve the core logic drill from Striver's A2Z sheet. Strictly keep to 30 mins.",
    };
  } else if (subjectName?.toLowerCase().includes("mern") || lowerTitle.includes("mern") || lowerTitle.includes("project") || lowerTitle.includes("mongodb") || lowerTitle.includes("express") || lowerTitle.includes("node") || lowerTitle.includes("auth")) {
    dynamicYoutube = {
      channel: "Chai aur Code",
      creator: "Hitesh Choudhary",
      title: "Chai aur Backend (Mega Series) & Full-Stack Projects",
      url: "https://www.youtube.com/playlist?list=PLu71SKxNbfoBGh_8p_vP43_5W_g32Tfl4",
      icon: "fa-mug-hot",
      tip: "Watch Hitesh Choudhary's Mega Backend Series for clean Express MVC, MongoDB aggregations, and JWT cookies.",
    };
  } else {
    // SSC CGL Coaching teacher mapping
    const cleanTeacher = teacher || "Faculty Mentor";
    dynamicYoutube = {
      channel: cleanTeacher,
      creator: cleanTeacher,
      title: `${topicTitle} by ${cleanTeacher}`,
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(cleanTeacher + " " + topicTitle)}`,
      icon: "fa-graduation-cap",
      tip: `Watch ${cleanTeacher}'s detailed lecture and write down 5 key formulas/rules in your notebook.`,
    };
  }

  // Fallback intelligent generator based on subject
  return {
    topic: topicTitle,
    subject: subjectName,
    teacher,
    syllabus: [
      `Core theoretical principles and definitions of ${topicTitle}`,
      `Derivations, fundamental theorems, and foundational formulas`,
      `Standard problem-solving patterns frequently tested in competitive exams`,
      `Speed-math shortcuts, memory tricks, and elimination tactics`,
      `Previous Year Questions (PYQs) analysis and high-frequency variations`,
    ],
    whatToDo: [
      `Watch ${teacher || "mentor"}'s lecture attentively and prepare concise handwritten notes`,
      `Highlight 3 critical formulas / conceptual points in your notebook`,
      `Solve a minimum of 15-20 practice questions from this topic today`,
      `Flag any confusing step as a Doubt using the button below to ask in next session`,
    ],
    shortcuts: [
      `Look for symmetry and elimination of impossible options first`,
      `Verify edge cases (0, 1, negatives, extreme limits) before finalizing answer`,
      `Use visual diagrams or flowcharts for faster mental recall`,
    ],
    examTraps: `Pay close attention to wording constraints (e.g. 'inclusive vs exclusive', 'not true', 'except', units conversion).`,
    youtube: dynamicYoutube,
  };
}
