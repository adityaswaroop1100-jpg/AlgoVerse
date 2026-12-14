export type CompanyCategory =
  | "Big Tech"
  | "Product & FinTech"
  | "Campus & Enterprise";

export interface CompanyRound {
  round: string;
  format: string;
  focus: string;
}

export interface CompanyTopic {
  topic: string;
  frequency: "Very High" | "High" | "Core";
  whyAsked: string;
}

export interface SignaturePattern {
  problemTheme: string;
  pattern: string;
  note: string;
}

export interface CompanyPlacementProfile {
  slug: string;
  name: string;
  category: CompanyCategory;
  accentColor: string;
  rolesTargeted: string;
  difficultyBand: string;
  overview: string;
  interviewRounds: CompanyRound[];
  topTopics: CompanyTopic[];
  mustMasterAlgorithmSlugs: string[];
  mustSolveScenarioIds: number[];
  signaturePatterns: SignaturePattern[];
  insiderTips: string[];
}

export const COMPANY_PLACEMENTS: CompanyPlacementProfile[] = [
  {
    slug: "google",
    name: "Google",
    category: "Big Tech",
    accentColor: "#38BDF8",
    rolesTargeted: "SWE Intern / New Grad (L3)",
    difficultyBand: "Medium – Hard",
    overview:
      "Google focuses heavily on structural optimization, graph modeling, and clean algorithmic reasoning. Expect Medium-to-Hard problems where interviewers push beyond your first O(N^2) or O(N log N) idea toward O(N) or O(1) space.",
    interviewRounds: [
      {
        round: "Online Assessment",
        format: "2 coding problems (60–90 mins)",
        focus: "Greedy, DP, Sliding Window, Graphs, or Binary Search on Answer",
      },
      {
        round: "Technical Phone / Screening",
        format: "1–2 coding problems (45 mins)",
        focus: "Live coding in Google Doc-style editor; edge cases & dry runs",
      },
      {
        round: "Onsite Loop (3–4 Rounds)",
        format: "45 mins each: DSA + Googleyness",
        focus: "Graphs, Trees, Monotonic Stack, DP, and constraint follow-ups",
      },
    ],
    topTopics: [
      {
        topic: "Graphs (BFS, DFS, Topological Sort, Dijkstra, Union-Find)",
        frequency: "Very High",
        whyAsked: "Models dependencies, shortest routes, and implicit state spaces (like Word Ladder or Accounts Merge).",
      },
      {
        topic: "Dynamic Programming & Memoization",
        frequency: "Very High",
        whyAsked: "Tests state formulation on strings, grids, intervals, and subsequence optimization.",
      },
      {
        topic: "Sliding Window & Monotonic Stack / Deque",
        frequency: "High",
        whyAsked: "Frequently used when interviewers ask to optimize O(N^2) subarray/range queries down to O(N).",
      },
      {
        topic: "Trees, Tries & Binary Search on Answer",
        frequency: "High",
        whyAsked: "Tests recursion invariants, LCA, prefix lookup, and monotonic feasibility checks.",
      },
    ],
    mustMasterAlgorithmSlugs: [
      "bfs",
      "dfs",
      "dijkstra",
      "topological-sort",
      "union-find",
      "binary-search",
      "sliding-window",
      "monotonic-stack",
      "lcs",
      "lis",
      "trie",
    ],
    mustSolveScenarioIds: [19, 24, 46, 49, 55, 71, 75, 83, 106, 121, 122, 127],
    signaturePatterns: [
      {
        problemTheme: "Course Schedule / Alien Dictionary",
        pattern: "Topological Sort (Kahn's BFS / DFS)",
        note: "Always check for cycles when total visited nodes < V.",
      },
      {
        problemTheme: "Minimum Speed / Capacity to Ship Within D Days",
        pattern: "Binary Search on the Answer",
        note: "Pair a monotonic feasibility check with log(range) binary search.",
      },
      {
        problemTheme: "Accounts Merge / Dynamic Connectivity",
        pattern: "Union-Find (Path Compression + Union by Rank)",
        note: "Standard follow-up asks how to merge components incrementally.",
      },
    ],
    insiderTips: [
      "Clarify constraints (negative weights, duplicates, max N) before writing a single line.",
      "State time and space complexity of your optimal approach before coding.",
      "Expect a follow-up that changes input scale (e.g. 'What if the stream is infinite?').",
    ],
  },
  {
    slug: "microsoft",
    name: "Microsoft",
    category: "Big Tech",
    accentColor: "#60A5FA",
    rolesTargeted: "SWE Intern / SDE-1 (L59–L60)",
    difficultyBand: "Medium",
    overview:
      "Microsoft interviews test balanced computer science fundamentals across Strings, Linked Lists, Trees, and Dynamic Programming, often framed around practical utilities like text parsing, caching, or hierarchy manipulation.",
    interviewRounds: [
      {
        round: "Online Assessment (Codility / HackerRank)",
        format: "2–3 coding questions (70–90 mins)",
        focus: "Arrays, Strings, Hash Maps, Greedy, and clean edge-case handling",
      },
      {
        round: "Technical Rounds (2–3 Rounds)",
        format: "45–60 mins live coding",
        focus: "Trees, Linked Lists, DP, plus OOP / Low-Level Design basics",
      },
      {
        round: "As Appropriate (AA) / Hiring Manager",
        format: "45 mins technical + behavioral",
        focus: "Project architecture, debugging, system trade-offs, and ownership",
      },
    ],
    topTopics: [
      {
        topic: "Strings, Arrays & Matrix Manipulation",
        frequency: "Very High",
        whyAsked: "Tests index discipline, palindrome/anagram logic, and in-place matrix transforms.",
      },
      {
        topic: "Trees & Binary Search Trees",
        frequency: "Very High",
        whyAsked: "LCA, tree serialization, BST validation, and level-order traversals are staples.",
      },
      {
        topic: "Linked Lists & Custom Structures (LRU Cache)",
        frequency: "High",
        whyAsked: "Checks pointer safety, cycle detection, and Hash Map + Doubly Linked List design.",
      },
      {
        topic: "Dynamic Programming (Edit Distance, Coin Change, Word Break)",
        frequency: "High",
        whyAsked: "Verifies ability to turn recursive branching into clean memoized tables.",
      },
    ],
    mustMasterAlgorithmSlugs: [
      "two-pointers",
      "kadanes-algorithm",
      "tree-traversals",
      "bst-ops",
      "bfs",
      "dfs",
      "edit-distance",
      "coin-change",
      "merge-sort",
      "hash-tables",
    ],
    mustSolveScenarioIds: [8, 12, 16, 22, 31, 33, 42, 54, 55, 58, 85, 89, 131],
    signaturePatterns: [
      {
        problemTheme: "LRU Cache / Design Key-Value Store",
        pattern: "Hash Map + Doubly Linked List",
        note: "Guarantees O(1) get and put; watch pointer updates at head/tail.",
      },
      {
        problemTheme: "Lowest Common Ancestor / Serialize Binary Tree",
        pattern: "Tree DFS / Preorder with Null Markers",
        note: "Always discuss null nodes and skewed-tree recursion depth.",
      },
      {
        problemTheme: "Reverse Nodes in K-Group / Cycle Detection",
        pattern: "Fast & Slow Pointers + In-place Reversal",
        note: "Trace 2-node and odd-length edge cases carefully.",
      },
    ],
    insiderTips: [
      "Microsoft interviewers care deeply about null checks, empty inputs, and integer overflows.",
      "Be ready to walk through your code line-by-line on a custom test case.",
      "Know your resume projects thoroughly — the AA round often probes system bottlenecks you faced.",
    ],
  },
  {
    slug: "amazon",
    name: "Amazon",
    category: "Big Tech",
    accentColor: "#F59E0B",
    rolesTargeted: "SDE Intern / SDE-1 (L4)",
    difficultyBand: "Medium – Hard",
    overview:
      "Amazon pairs high-frequency DSA (especially Arrays, Hash Maps, Trees, Graphs, and Heaps) with strict evaluation of Amazon Leadership Principles (LPs) in every single interview round, including the Bar Raiser.",
    interviewRounds: [
      {
        round: "Online Assessment",
        format: "2 coding questions + Work Style / LP simulation",
        focus: "Sliding Window, Greedy, BFS/DFS, Heap, and behavioral alignment",
      },
      {
        round: "Technical Rounds (2–3 Rounds)",
        format: "25 mins LPs + 35 mins coding",
        focus: "Arrays/Maps, Trees (LCA), Graphs (Rotten Oranges), Heaps",
      },
      {
        round: "Bar Raiser Round",
        format: "Deep LP behavioral + 1 coding/design problem",
        focus: "Ownership, Customer Obsession, Dive Deep, and optimal coding",
      },
    ],
    topTopics: [
      {
        topic: "Arrays, Hash Maps & Intervals",
        frequency: "Very High",
        whyAsked: "Roughly half of Amazon SDE-1 questions boil down to hashing, prefix sums, or sorting intervals.",
      },
      {
        topic: "Trees & Graphs (BFS / Multi-Source BFS / Topological Sort)",
        frequency: "Very High",
        whyAsked: "Classic warehouse/delivery routing, Rotten Oranges, Number of Islands, and LCA.",
      },
      {
        topic: "Heaps / Priority Queues & Greedy Scheduling",
        frequency: "High",
        whyAsked: "Merge K Sorted Lists, Top-K Frequent Items, Meeting Rooms, and Task Scheduler.",
      },
      {
        topic: "Dynamic Programming & Monotonic Stack",
        frequency: "High",
        whyAsked: "Trapping Rain Water, Largest Rectangle, Knapsack/Subset Sum, and House Robber.",
      },
    ],
    mustMasterAlgorithmSlugs: [
      "hash-tables",
      "sliding-window",
      "two-pointers",
      "bfs",
      "dfs",
      "topological-sort",
      "binary-heap",
      "activity-selection",
      "tree-traversals",
      "monotonic-stack",
      "knapsack-01",
    ],
    mustSolveScenarioIds: [1, 7, 8, 17, 42, 46, 51, 55, 73, 94, 121, 123],
    signaturePatterns: [
      {
        problemTheme: "Rotten Oranges / Shortest Path in Warehouse Grid",
        pattern: "Multi-Source BFS",
        note: "Push all initial sources into the queue at t = 0 before expanding.",
      },
      {
        problemTheme: "Merge K Sorted Streams / K Closest Points",
        pattern: "Min-Heap / Max-Heap of size K",
        note: "Cuts sorting O(N log N) down to O(N log K).",
      },
      {
        problemTheme: "Trapping Rain Water / Next Greater Element",
        pattern: "Two Pointers or Monotonic Stack",
        note: "Explain both O(N) space stack and O(1) space two-pointer versions.",
      },
    ],
    insiderTips: [
      "Prepare 6–8 STAR-format behavioral stories mapped to Customer Obsession, Ownership, Bias for Action, and Dive Deep.",
      "Never skip the LP questions — strong coding alone will not pass an Amazon loop.",
      "Write clean, modular helper functions and explicitly state time/space trade-offs.",
    ],
  },
  {
    slug: "atlassian",
    name: "Atlassian",
    category: "Product & FinTech",
    accentColor: "#2563EB",
    rolesTargeted: "New Grad (P30) / Software Engineer (P40)",
    difficultyBand: "Medium",
    overview:
      "Atlassian evaluates clean, extensible Code Design (LLD) alongside practical DSA. Campus/P30 candidates typically start with a 90-min HackerRank OA and skip HLD, while experienced/P40 loops often use a 60-min Karat screen and include System Design.",
    interviewRounds: [
      {
        round: "Online Assessment / Karat Screen",
        format: "HackerRank 3 Qs (90 mins, P30) or Karat 60 mins (P40)",
        focus: "Arrays, Maps, Strings, Intervals + rapid-fire caching/scaling Q&A in Karat",
      },
      {
        round: "DSA / Problem Solving Round",
        format: "60 mins live coding",
        focus: "Graphs, Intervals, Running Ratings/Heaps, Snake-game/grid traversal",
      },
      {
        round: "Code Design / LLD (Signature Round)",
        format: "60 mins runnable code in IDE",
        focus: "Build working Rate Limiter, Trie Route Matcher, or Tagging System with mid-round requirement shifts",
      },
      {
        round: "Values & Management Round",
        format: "45–60 mins behavioral",
        focus: "Atlassian 5 Values ('Open company, no bullshit', 'Play, as a team', etc.) via STAR stories",
      },
    ],
    topTopics: [
      {
        topic: "Hash Maps, Custom Comparators & Frequency Design",
        frequency: "Very High",
        whyAsked: "Powers real-world problems like Rank Teams by Votes, Rate Limiter, and Stock Fluctuation.",
      },
      {
        topic: "Trees & Graphs (LCA with N-ary / Multi-Org Hierarchies)",
        frequency: "Very High",
        whyAsked: "Models Jira hierarchies, department trees, and issue blocker graphs.",
      },
      {
        topic: "Intervals, Heaps & Sliding Window",
        frequency: "High",
        whyAsked: "Used in log-window rate limiting, meeting scheduling, and merging timelines.",
      },
    ],
    mustMasterAlgorithmSlugs: [
      "hash-tables",
      "quick-sort",
      "merge-sort",
      "sliding-window",
      "bfs",
      "dfs",
      "topological-sort",
      "binary-heap",
      "tree-traversals",
    ],
    mustSolveScenarioIds: [8, 16, 17, 42, 49, 51, 55, 71, 94, 123],
    signaturePatterns: [
      {
        problemTheme: "Token Bucket / Sliding Window Rate Limiter",
        pattern: "Queue / Sliding Window + Hash Map per User",
        note: "Discuss thread safety and cleanup of expired timestamps.",
      },
      {
        problemTheme: "Closest Common Department / Org Hierarchy LCA",
        pattern: "N-ary Tree / Graph Parent Pointers + Hash Set",
        note: "Expect follow-up: 'What if a team belongs to multiple parents (DAG)?'",
      },
      {
        problemTheme: "Rank Teams / Leaderboard Voting",
        pattern: "Hash Map + Custom Multi-Key Sorting",
        note: "Break ties cleanly and write unit-testable code.",
      },
    ],
    insiderTips: [
      "Code readability, modularity, and naming matter as much as passing test cases.",
      "Always leave room for extension — interviewers love adding a 2nd requirement at minute 25.",
      "Study Atlassian's 5 core values explicitly before the Values round.",
    ],
  },
  {
    slug: "adobe",
    name: "Adobe",
    category: "Product & FinTech",
    accentColor: "#FB7185",
    rolesTargeted: "Member of Technical Staff (MTS-1 / Product Intern)",
    difficultyBand: "Medium",
    overview:
      "Adobe emphasizes strong computer science fundamentals: Arrays, Matrices, Strings (including KMP/Tries), Dynamic Programming, Trees, and OS/OOP depth alongside classic puzzles.",
    interviewRounds: [
      {
        round: "Online Assessment (HackerRank / CodeSignal)",
        format: "60–90 mins: 2–3 Easy–Med coding + 10–15 CS MCQs",
        focus: "Arrays, Strings, Hash Maps, OOPs, OS, DBMS, and C++/Java output tracing",
      },
      {
        round: "Round 1: Core CS + Problem Solving",
        format: "45–60 mins",
        focus: "OOPs (polymorphism, Singleton), OS/DBMS basics + Linked Lists/Matrices",
      },
      {
        round: "Round 2: Advanced DSA & Optimization",
        format: "45–60 mins",
        focus: "Trees, Graphs (Number of Islands), Heaps (Top-K), DP, and LRU Cache",
      },
      {
        round: "Round 3: Hiring Manager / LLD & Projects",
        format: "30–45 mins",
        focus: "Resume project architecture, small component LLD, and collaboration",
      },
    ],
    topTopics: [
      {
        topic: "Arrays, Matrices & Bit Manipulation",
        frequency: "Very High",
        whyAsked: "Pixel/grid manipulation, Rotate Matrix, Set Matrix Zeroes, and bit-level optimizations.",
      },
      {
        topic: "Strings & Pattern Matching (KMP, Rabin-Karp, Trie)",
        frequency: "High",
        whyAsked: "Document/PDF text search, autocompletion, and palindrome partitioning.",
      },
      {
        topic: "Dynamic Programming & Backtracking",
        frequency: "High",
        whyAsked: "Edit Distance, LCS, Wildcard Matching, and N-Queens.",
      },
      {
        topic: "Trees & Linked Lists",
        frequency: "Core",
        whyAsked: "Tree views, diameter, cycle detection, and flattening lists.",
      },
    ],
    mustMasterAlgorithmSlugs: [
      "kmp",
      "rabin-karp",
      "trie",
      "bit-manipulation",
      "edit-distance",
      "lcs",
      "dutch-national-flag",
      "binary-search",
      "n-queens",
      "tree-traversals",
    ],
    mustSolveScenarioIds: [12, 18, 22, 29, 30, 57, 84, 85, 111, 112, 128, 131],
    signaturePatterns: [
      {
        problemTheme: "Find Pattern / Wildcard Matching in Document",
        pattern: "KMP / 2D String DP",
        note: "Be ready to explain LPS array construction or DP transitions.",
      },
      {
        problemTheme: "Rotate Image / Set Matrix Zeroes In-Place",
        pattern: "Transpose + Reverse / First-Row-Col Markers",
        note: "Achieve O(1) auxiliary space without allocating a copy matrix.",
      },
      {
        problemTheme: "Single Non-Repeating Elements / Bit Tricks",
        pattern: "XOR Bit Manipulation",
        note: "Great for O(1) space follow-ups.",
      },
    ],
    insiderTips: [
      "Revise OS concepts (virtual memory, paging, mutex vs semaphore) — Adobe asks them often.",
      "Know C++/Java memory layout (stack vs heap, pointers/references) for MTS interviews.",
    ],
  },
  {
    slug: "linkedin",
    name: "LinkedIn",
    category: "Product & FinTech",
    accentColor: "#0EA5E9",
    rolesTargeted: "SWE Intern / Software Engineer (New Grad)",
    difficultyBand: "Medium – Hard",
    overview:
      "LinkedIn's interviews mirror its social graph and real-time feed architecture: expect Graph traversals (degrees of separation), Trees, Custom O(1) Data Structures, Heaps, and clean OOP.",
    interviewRounds: [
      {
        round: "Online Assessment",
        format: "2–3 coding questions (HackerRank)",
        focus: "Strings, Intervals, Sliding Window, Graphs",
      },
      {
        round: "Technical Phone Screen",
        format: "45–60 mins live coding",
        focus: "1–2 Medium DSA problems with clean modular code",
      },
      {
        round: "Onsite Loop (3–4 Rounds)",
        format: "Coding + Architecture/Concurrency + Host Manager",
        focus: "Graphs, Trees, Design Data Structures, Concurrency",
      },
    ],
    topTopics: [
      {
        topic: "Graphs (BFS Shortest Path, Union-Find, Connected Components)",
        frequency: "Very High",
        whyAsked: "Degrees of separation, network connections, and Word Ladder-style BFS.",
      },
      {
        topic: "Custom Data Structures (All O(1), LRU Cache, Max Stack)",
        frequency: "Very High",
        whyAsked: "Tests HashMap + Doubly Linked List / Heap mastery under O(1) constraints.",
      },
      {
        topic: "Intervals, Greedy & Two Pointers",
        frequency: "High",
        whyAsked: "Merge Intervals, Can Place Flowers, Text Justification, and feed ranking.",
      },
      {
        topic: "Trees & Recursion",
        frequency: "High",
        whyAsked: "Nested List Weight Sum, LCA, and Binary Tree level/leaf extraction.",
      },
    ],
    mustMasterAlgorithmSlugs: [
      "bfs",
      "dfs",
      "union-find",
      "hash-tables",
      "binary-heap",
      "two-pointers",
      "sliding-window",
      "binary-search",
      "tree-traversals",
    ],
    mustSolveScenarioIds: [8, 17, 24, 37, 42, 47, 51, 55, 70, 94, 121, 122],
    signaturePatterns: [
      {
        problemTheme: "Degrees of Separation / Word Ladder",
        pattern: "BFS (or Bidirectional BFS)",
        note: "Bidirectional BFS cuts search space drastically on large social graphs.",
      },
      {
        problemTheme: "Max Stack / Min Stack / LRU Cache",
        pattern: "Auxiliary Stack / HashMap + Doubly Linked List",
        note: "Explain amortized vs strict worst-case O(1).",
      },
      {
        problemTheme: "Nested Weight Sum / Tree Leaves",
        pattern: "DFS with Depth Parameter",
        note: "Clean recursion + iterative BFS comparison.",
      },
    ],
    insiderTips: [
      "Write clean, object-oriented helper classes rather than dumping everything in one function.",
      "Be prepared to discuss time/space trade-offs for concurrent read-heavy workloads.",
    ],
  },
  {
    slug: "goldman-sachs",
    name: "Goldman Sachs",
    category: "Product & FinTech",
    accentColor: "#FBBF24",
    rolesTargeted: "Engineering Analyst / Summer Analyst",
    difficultyBand: "Medium",
    overview:
      "Goldman Sachs combines HackerRank OAs and live CoderPad sessions with rigorous edge-case testing, Stock/DP variations, Sliding Window string problems, and occasional math/probability puzzles.",
    interviewRounds: [
      {
        round: "Online Assessment (HackerRank)",
        format: "2 coding questions + CS/Quant MCQs (60–90 mins)",
        focus: "Strings, Arrays, DP, Math/Probability; all test cases must pass",
      },
      {
        round: "CoderPad Technical Screen",
        format: "60 mins executable live coding",
        focus: "2 Medium DSA problems compiled & run live with custom tests",
      },
      {
        round: "Superday (2–4 Rounds)",
        format: "DSA + Core CS (OOP, SQL) + Hiring Manager",
        focus: "Stock DP, Multi-source BFS, Heaps, clean production code",
      },
    ],
    topTopics: [
      {
        topic: "Strings, Subarrays & Prefix Sums",
        frequency: "Very High",
        whyAsked: "Financial feed parsing, Trapping Rain Water, First Unique Char, and Subarray Sum K.",
      },
      {
        topic: "Dynamic Programming (Stock Buy/Sell, Coin Change, House Robber)",
        frequency: "Very High",
        whyAsked: "Models trading profit maximization and grid/path optimization.",
      },
      {
        topic: "Heaps, Running Median & LRU Cache",
        frequency: "High",
        whyAsked: "Real-time stream median and top-K analytics.",
      },
      {
        topic: "Graphs & Math/GCD Puzzles",
        frequency: "High",
        whyAsked: "Shortest paths in named graphs, Rotten Oranges, and number-theory edge cases.",
      },
    ],
    mustMasterAlgorithmSlugs: [
      "sliding-window",
      "two-pointers",
      "kadanes-algorithm",
      "coin-change",
      "knapsack-01",
      "bfs",
      "dijkstra",
      "binary-heap",
      "hash-tables",
    ],
    mustSolveScenarioIds: [4, 7, 15, 19, 24, 42, 45, 51, 52, 73, 81, 82, 92],
    signaturePatterns: [
      {
        problemTheme: "Best Time to Buy & Sell Stock (All Variations)",
        pattern: "Greedy / State-Machine DP",
        note: "Know single, unlimited, cooldown, and at-most-K transactions.",
      },
      {
        problemTheme: "Median from Data Stream",
        pattern: "Two Heaps (Max-Heap + Min-Heap)",
        note: "Keep sizes balanced within 1 for O(1) median and O(log n) insert.",
      },
      {
        problemTheme: "Trapping Rain Water / Fraction to Decimal",
        pattern: "Two Pointers / HashMap Remainder Tracking",
        note: "CoderPad interviewers will test negative numbers, 0, and overflow.",
      },
    ],
    insiderTips: [
      "In CoderPad, your code MUST compile and pass your own unit tests — write clean edge-case tests proactively.",
      "Brush up on probability puzzles (dice/cards) and GCD/modular arithmetic.",
    ],
  },
  {
    slug: "oracle",
    name: "Oracle",
    category: "Campus & Enterprise",
    accentColor: "#EF4444",
    rolesTargeted: "Member of Technical Staff (MTS) / Server Tech / OCI",
    difficultyBand: "Medium",
    overview:
      "Oracle blends solid LeetCode-Medium DSA (Matrices, Linked Lists, Trees, DP, Heaps) with non-negotiable depth in SQL/DBMS query optimization and Java/OOP concurrency.",
    interviewRounds: [
      {
        round: "Online Assessment (HackerRank / Mettl)",
        format: "2 coding questions + CS/SQL/Aptitude MCQs",
        focus: "Arrays, Strings, Linked Lists, SQL queries, OS/DBMS",
      },
      {
        round: "Technical Rounds (2–3 Rounds)",
        format: "45–60 mins live coding + CS deep dive",
        focus: "DSA, Java internals (HashMap, Threads), SQL JOINs & Indexes",
      },
      {
        round: "Hiring Manager / System Round",
        format: "45 mins",
        focus: "ACID transactions, caching, LLD/HLD, and project ownership",
      },
    ],
    topTopics: [
      {
        topic: "Arrays, 2D Matrices & Kadane's / Sliding Window",
        frequency: "Very High",
        whyAsked: "Search in 2D Matrix, Spiral/Rotate Matrix, and Kadane's Maximum Subarray.",
      },
      {
        topic: "Linked Lists & Trees (Floyd Cycle, Merge Lists, LCA)",
        frequency: "Very High",
        whyAsked: "Memory/pointer fundamentals and converting/traversing hierarchies.",
      },
      {
        topic: "Heaps, Graphs & Classical DP",
        frequency: "High",
        whyAsked: "Merge K Sorted Streams, Dijkstra, 0/1 Knapsack, and Edit Distance.",
      },
      {
        topic: "SQL Queries & Java Internals (Non-Negotiable)",
        frequency: "Core",
        whyAsked: "Window functions (Nth highest salary), indexing, and HashMap/thread safety.",
      },
    ],
    mustMasterAlgorithmSlugs: [
      "kadanes-algorithm",
      "binary-search",
      "merge-sort",
      "dijkstra",
      "binary-heap",
      "knapsack-01",
      "edit-distance",
      "tree-traversals",
      "hash-tables",
    ],
    mustSolveScenarioIds: [4, 12, 30, 31, 34, 37, 51, 55, 75, 85, 107, 131],
    signaturePatterns: [
      {
        problemTheme: "Floyd's Cycle Detection & Removal / Merge K Lists",
        pattern: "Fast & Slow Pointers / Min-Heap",
        note: "Classic Oracle pointer + heap questions.",
      },
      {
        problemTheme: "Search in Row/Col Sorted Matrix",
        pattern: "Staircase Search / Binary Search",
        note: "Start from top-right corner for O(M + N) elimination.",
      },
      {
        problemTheme: "0/1 Knapsack & Edit Distance",
        pattern: "2D Dynamic Programming",
        note: "Explain space optimization from 2D table to 1D array.",
      },
    ],
    insiderTips: [
      "Practice SQL window functions (`ROW_NUMBER()`, `DENSE_RANK()`) and B-Tree indexing concepts.",
      "If interviewing in Java, know how `HashMap` handles collisions (chaining -> red-black tree in Java 8+).",
    ],
  },
  {
    slug: "tcs",
    name: "TCS",
    category: "Campus & Enterprise",
    accentColor: "#14B8A6",
    rolesTargeted: "TCS NQT — Ninja (3.5 LPA) / Digital (7 LPA) / Prime (9–11.5+ LPA)",
    difficultyBand: "Easy – Hard (Tiered)",
    overview:
      "TCS NQT uses a 190-minute Integrated Test Pattern: Part A Foundation (75 mins, 65 Qs) + Part B Advanced (Quant/Reasoning + 90-min Advanced Coding with 2–3 problems & partial marking) to route candidates into Ninja, Digital, or Prime.",
    interviewRounds: [
      {
        round: "Part A: NQT Foundation Section",
        format: "65 MCQs in 75 mins (Numerical, Verbal, Reasoning)",
        focus: "Mandatory preliminary filter; no backtracking between sections",
      },
      {
        round: "Part B: NQT Advanced + Coding",
        format: "Adv. Quant/Reasoning (25–35 mins) + 2–3 Coding Qs (90 mins)",
        focus: "Digital needs strong Foundation + ~1 coding; Prime needs 2+ optimal coding solutions",
      },
      {
        round: "Technical + Managerial + HR Panel",
        format: "30–45 mins",
        focus: "Walkthrough of NQT code, OOP, DBMS/SQL, and academic project depth",
      },
    ],
    topTopics: [
      {
        topic: "Arrays, Strings, Sliding Window & Subarray Logic",
        frequency: "Very High",
        whyAsked: "Makes up the majority of NQT Q1 and Digital-level coding problems.",
      },
      {
        topic: "Number Theory & Basic Math (Primes, GCD, Sieve, Bits)",
        frequency: "Very High",
        whyAsked: "TCS NQT frequently wraps prime checks, GCD, or base conversions inside word stories.",
      },
      {
        topic: "Greedy, Binary Search & Recursion/Backtracking",
        frequency: "High",
        whyAsked: "Common in Q2 for Digital/Prime differentiation.",
      },
      {
        topic: "DP & Graphs (Required for TCS Prime)",
        frequency: "High",
        whyAsked: "Knapsack, Coin Change, Edit Distance, and BFS/Dijkstra appear in Prime slots.",
      },
    ],
    mustMasterAlgorithmSlugs: [
      "linear-search",
      "binary-search",
      "two-pointers",
      "sliding-window",
      "kadanes-algorithm",
      "bubble-sort",
      "merge-sort",
      "bfs",
      "dijkstra",
      "knapsack-01",
      "coin-change",
    ],
    mustSolveScenarioIds: [4, 15, 19, 20, 79, 82, 109, 110, 113, 115, 117, 118],
    signaturePatterns: [
      {
        problemTheme: "Subarray with Given Sum / Max Subarray",
        pattern: "Sliding Window / Prefix Sum + Hash Map / Kadane's",
        note: "Avoid O(N^2) nested loops — hidden test cases have N = 10^5.",
      },
      {
        problemTheme: "Prime / GCD / Missing Number Word Problems",
        pattern: "Sieve of Eratosthenes / Euclid GCD / XOR",
        note: "TCS loves real-world stories around number properties.",
      },
      {
        problemTheme: "Prime-Tier Optimization (Coins / Grid Paths)",
        pattern: "1D/2D Dynamic Programming or BFS",
        note: "Solving Q2 cleanly is the fastest path to a Prime shortlist.",
      },
    ],
    insiderTips: [
      "Don't neglect input parsing in stdin/stdout — many NQT failures come from formatting bugs.",
      "In the interview, expect to explain your exact NQT submission and optimize any O(N^2) solution.",
    ],
  },
  {
    slug: "infosys",
    name: "Infosys",
    category: "Campus & Enterprise",
    accentColor: "#8B5CF6",
    rolesTargeted: "HackWithInfy / DSE (6.25–8 LPA) / SP (9.5–21 LPA)",
    difficultyBand: "Easy – Hard (3-Question Tiered)",
    overview:
      "Infosys hires Digital Specialist Engineers (DSE) and Specialist Programmers (SP) via a 3-hour, 3-question coding assessment (Q1 ~50 pts, Q2 ~75 pts, Q3 ~100 pts). Solving 1–1.5 unlocks DSE; solving 2–3 unlocks SP.",
    interviewRounds: [
      {
        round: "HackWithInfy / SP-DSE Coding Test",
        format: "3 Coding Questions in 3 hours (180 mins)",
        focus: "Q1 (50 pts): Arrays/Greedy; Q2 (75 pts): DP/Binary Search; Q3 (100 pts): Graphs/Bitmask",
      },
      {
        round: "HackWithInfy Grand Finale (Top Rankers)",
        format: "Competitive programming round",
        focus: "High-speed optimal problem solving for Power Programmer roles",
      },
      {
        round: "Technical + HR Interview",
        format: "40–60 mins",
        focus: "OA code walkthrough, OOP, DBMS, OS, and live DSA problem solving",
      },
    ],
    topTopics: [
      {
        topic: "Greedy Algorithms & Array/String Manipulation (Q1)",
        frequency: "Very High",
        whyAsked: "Securing Q1 quickly locks in the baseline DSE interview cutoff.",
      },
      {
        topic: "Dynamic Programming (Coin Change, Knapsack, LCS, LIS) (Q2)",
        frequency: "Very High",
        whyAsked: "Q2 is almost always a Medium DP, Tree, or Graph problem separating SP from DSE.",
      },
      {
        topic: "Graphs (BFS/DFS, Topological Sort, Dijkstra, Kruskal MST) (Q2–Q3)",
        frequency: "High",
        whyAsked: "Shortest path, MST, and DAG DP appear regularly in Q2 and Q3.",
      },
      {
        topic: "Binary Search on Answer & Bit Manipulation (Q2–Q3)",
        frequency: "High",
        whyAsked: "Classic HackWithInfy optimization patterns for large constraints (N = 10^5+).",
      },
    ],
    mustMasterAlgorithmSlugs: [
      "activity-selection",
      "fractional-knapsack",
      "sliding-window",
      "binary-search",
      "knapsack-01",
      "coin-change",
      "lcs",
      "lis",
      "bfs",
      "dijkstra",
      "kruskal",
      "bit-manipulation",
    ],
    mustSolveScenarioIds: [19, 75, 77, 82, 83, 84, 86, 95, 96, 106, 126, 130],
    signaturePatterns: [
      {
        problemTheme: "HackWithInfy Q1: Resource / Interval Optimization",
        pattern: "Greedy Sorting + Two Pointers / Sliding Window",
        note: "Solve Q1 cleanly in the first 30–40 minutes to secure DSE.",
      },
      {
        problemTheme: "HackWithInfy Q2: Subset / Coin / Grid DP",
        pattern: "Pick / Not-Pick DP or 2D Tabulation",
        note: "Solving Q2 unlocks the Specialist Programmer (SP) interview.",
      },
      {
        problemTheme: "HackWithInfy Q3: Weighted Network / MST / Allocation",
        pattern: "Dijkstra / Kruskal MST / Binary Search on Answer",
        note: "Even partial test cases on Q3 boost your overall percentile.",
      },
    ],
    insiderTips: [
      "Read all 3 questions in the first 10 minutes and lock Q1 before spending time on Q3.",
      "Always use 64-bit integers (`long` / `long long`) for sums in HackWithInfy to avoid hidden overflow.",
      "During the SP interview, be ready to prove why your OA solution is O(N log N) or O(N) instead of O(N^2).",
    ],
  },
];
