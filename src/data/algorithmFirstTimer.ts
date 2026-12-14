export interface VerifiedLecture {
  /** Only populated when verified against YouTube oEmbed */
  youtubeId?: string;
  title: string;
  channel: string;
  watchUrl: string;
  playlistTitle?: string;
  playlistUrl?: string;
}

export interface FirstTimerGuide {
  /** One jargon-free sentence explaining what this algorithm does */
  plainEnglish: string;
  /** How to picture it in your head */
  mentalPicture: string;
  /** Concrete step-by-step trace on tiny numbers */
  tinyDryRun: string[];
  /** What naive approach this beats and why */
  whyNotBruteForce: string;
  /** The #1 mistake beginners make when first learning it */
  beginnerMistake: string;
  /** Verified YouTube lecture or playlist */
  lecture: VerifiedLecture;
}

const YT_SEARCH = (q: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;

const PLAYLISTS = {
  abdulBari: {
    title: "Abdul Bari — Algorithms Complete Playlist",
    url: "https://www.youtube.com/playlist?list=PLDN4rrl48XKpZkf03iYFl-O29szjTrs_O",
  },
  striverGraph: {
    title: "Striver (take U forward) — Graph Series",
    url: "https://www.youtube.com/playlist?list=PLgUwDviBIf0rGEWe64KWas0Nryn7SCRWw",
  },
  striverDP: {
    title: "Striver (take U forward) — Dynamic Programming Series",
    url: "https://www.youtube.com/playlist?list=PLgUwDviBIf0qUlt5H_kiKYaNSqJ81PMMY",
  },
  neetcodeDP: {
    title: "NeetCode — Dynamic Programming Playlist",
    url: "https://www.youtube.com/playlist?list=PLot-Xpze53lcvx_tjrr_m2lgD2NsRHlNO",
  },
  jennyDSA: {
    title: "Jenny's Lectures — Data Structures & Algorithms",
    url: "https://www.youtube.com/playlist?list=PLdo5W4Nhv31bbKJzrsKfMpo_grxuLl8LU",
  },
};

export const FIRST_TIMER_GUIDES: Record<string, FirstTimerGuide> = {
  "bubble-sort": {
    plainEnglish:
      "Walk down a line of numbers, compare two neighbors at a time, and swap them if the left one is bigger.",
    mentalPicture:
      "Imagine air bubbles rising in water: after each full walk from left to right, the largest remaining number floats all the way to the right end.",
    tinyDryRun: [
      "Start with [5, 1, 4, 2].",
      "Pass 1: compare (5,1) -> swap -> [1, 5, 4, 2]; compare (5,4) -> swap -> [1, 4, 5, 2]; compare (5,2) -> swap -> [1, 4, 2, 5]. (5 is now locked!)",
      "Pass 2: compare (1,4) ok; compare (4,2) -> swap -> [1, 2, 4, 5].",
      "Pass 3: zero swaps happen -> stop early! Done.",
    ],
    whyNotBruteForce:
      "Bubble Sort IS the simplest comparison sort — its only trick is the 'zero swaps = already sorted' early stop.",
    beginnerMistake:
      "Forgetting to shrink the inner loop by `i` (re-checking already locked elements at the end) or skipping the `swapped` flag.",
    lecture: {
      title: "Bubble Sort Algorithm — Jenny's Lectures / Abdul Bari",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("Bubble Sort algorithm explained Abdul Bari Jenny"),
      playlistTitle: PLAYLISTS.jennyDSA.title,
      playlistUrl: PLAYLISTS.jennyDSA.url,
    },
  },
  "insertion-sort": {
    plainEnglish:
      "Build a sorted group on the left, one card at a time, by sliding each new number left until it lands in the right spot.",
    mentalPicture:
      "Just like sorting playing cards in your hand: your left hand holds sorted cards, and you pick up one new card and slide it between smaller and bigger cards.",
    tinyDryRun: [
      "Start with [8, 3, 5, 2]. First card [8] is already sorted.",
      "Pick 3: 8 > 3, slide 8 right -> [3, 8, 5, 2].",
      "Pick 5: 8 > 5, slide 8 right; 3 < 5, stop -> [3, 5, 8, 2].",
      "Pick 2: slide 8, 5, 3 right -> [2, 3, 5, 8]. Done!",
    ],
    whyNotBruteForce:
      "Unlike Bubble/Selection Sort, Insertion Sort barely does any work if the list is already almost sorted.",
    beginnerMistake:
      "Using swaps inside the inner loop instead of shifting — or writing `arr[j] = key` instead of `arr[j + 1] = key` after the loop ends.",
    lecture: {
      title: "Insertion Sort Algorithm Explained",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("Insertion Sort algorithm explained Jenny Abdul Bari"),
      playlistTitle: PLAYLISTS.jennyDSA.title,
      playlistUrl: PLAYLISTS.jennyDSA.url,
    },
  },
  "selection-sort": {
    plainEnglish:
      "Repeatedly scan the unsorted part to find the smallest number and swap it into the next open slot on the left.",
    mentalPicture:
      "Imagine picking the shortest student in a class photo, putting them first, then picking the shortest of the remaining students for second place.",
    tinyDryRun: [
      "Start with [29, 10, 14, 37].",
      "Pass 1: smallest in [29, 10, 14, 37] is 10 -> swap 29 and 10 -> [10, 29, 14, 37].",
      "Pass 2: smallest in [29, 14, 37] is 14 -> swap 29 and 14 -> [10, 14, 29, 37].",
      "Pass 3: smallest in [29, 37] is 29 -> already in place. Done!",
    ],
    whyNotBruteForce:
      "It guarantees at most n - 1 swaps total — great when writing to memory (like flash/EEPROM) is expensive.",
    beginnerMistake:
      "Swapping every time you see a smaller number instead of just remembering `minIdx` and swapping once per pass.",
    lecture: {
      title: "Selection Sort Algorithm Explained",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("Selection Sort algorithm explained Jenny Abdul Bari"),
      playlistTitle: PLAYLISTS.jennyDSA.title,
      playlistUrl: PLAYLISTS.jennyDSA.url,
    },
  },
  "merge-sort": {
    plainEnglish:
      "Split the array in half over and over until every piece has size 1, then zip sorted halves back together in order.",
    mentalPicture:
      "Two friends each sort half a deck of cards, then you merge them by repeatedly picking whichever top card is smaller.",
    tinyDryRun: [
      "Start with [6, 3, 8, 2].",
      "Split in half: [6, 3] and [8, 2]. Split again: [6], [3], [8], [2].",
      "Merge [6] + [3] -> [3, 6]. Merge [8] + [2] -> [2, 8].",
      "Merge [3, 6] + [2, 8]: pick 2, then 3, then 6, then 8 -> [2, 3, 6, 8].",
    ],
    whyNotBruteForce:
      "Splitting halves creates only log2(n) levels, turning n^2 comparisons into n log n — huge for 100,000+ items.",
    beginnerMistake:
      "Forgetting to copy the leftover elements when one half finishes before the other during the merge step.",
    lecture: {
      title: "Merge Sort Algorithm — Abdul Bari",
      channel: "Abdul Bari",
      watchUrl: YT_SEARCH("2.7.2 Merge Sort Algorithm Abdul Bari"),
      playlistTitle: PLAYLISTS.abdulBari.title,
      playlistUrl: PLAYLISTS.abdulBari.url,
    },
  },
  "quick-sort": {
    plainEnglish:
      "Pick one number as a 'pivot', put everything smaller on its left and everything larger on its right, then repeat on both sides.",
    mentalPicture:
      "Imagine a teacher picking one student's height as the benchmark: shorter students stand left, taller students stand right — that student is now in their exact final spot!",
    tinyDryRun: [
      "Start with [4, 1, 5, 2, 3]. Pick pivot = 3 (last element).",
      "Move smaller items left of 3 -> [1, 2] | 3 | [5, 4]. (3 is now locked forever!)",
      "Sort left [1, 2] -> already sorted. Sort right [5, 4] with pivot 4 -> [4, 5].",
      "Combined: [1, 2, 3, 4, 5].",
    ],
    whyNotBruteForce:
      "Instead of comparing every pair (n^2), each partition splits the problem roughly in half without needing an extra array like Merge Sort.",
    beginnerMistake:
      "Always picking the first/last element as pivot on an already sorted array — that triggers the O(n^2) worst case. Randomize the pivot!",
    lecture: {
      youtubeId: "7h1s2SojIRw",
      title: "2.8.1 QuickSort Algorithm",
      channel: "Abdul Bari",
      watchUrl: "https://www.youtube.com/watch?v=7h1s2SojIRw",
      playlistTitle: PLAYLISTS.abdulBari.title,
      playlistUrl: PLAYLISTS.abdulBari.url,
    },
  },
  "heap-sort": {
    plainEnglish:
      "Turn the array into a Max-Heap (a family tree where parents are always bigger than kids), then repeatedly pull the root to the end.",
    mentalPicture:
      "A tournament bracket where the champion is always at the top: crown the champion, move them to the end of the array, and let the runner-up bubble to the top.",
    tinyDryRun: [
      "Start with [3, 9, 2, 5].",
      "Heapify into Max-Heap -> [9, 5, 2, 3] (9 is biggest at index 0).",
      "Swap 9 to the end -> [3, 5, 2 | 9]. Re-heapify [3, 5, 2] -> [5, 3, 2 | 9].",
      "Repeat until [2, 3, 5, 9].",
    ],
    whyNotBruteForce:
      "Finding the max normally takes O(n) each time; a Max-Heap finds and fixes the new max in only O(log n) steps, using O(1) extra memory.",
    beginnerMistake:
      "Forgetting that heap indices are 0-based (`left = 2*i + 1`, `right = 2*i + 2`) and building the heap top-down instead of bottom-up.",
    lecture: {
      youtubeId: "HqPJF2L5h9U",
      title: "2.6.3 Heap - Heap Sort - Heapify - Priority Queues",
      channel: "Abdul Bari",
      watchUrl: "https://www.youtube.com/watch?v=HqPJF2L5h9U",
      playlistTitle: PLAYLISTS.abdulBari.title,
      playlistUrl: PLAYLISTS.abdulBari.url,
    },
  },
  "counting-sort": {
    plainEnglish:
      "When numbers are small non-negative integers, don't compare them at all — just count how many times each value appears and print them out.",
    mentalPicture:
      "Sorting exam scores from 0 to 100 by putting tally marks in 101 buckets, then reading the buckets from 0 up to 100.",
    tinyDryRun: [
      "Input: [4, 2, 2, 1, 4]. Max value is 4.",
      "Count array [0..4]: count[1]=1, count[2]=2, count[4]=2.",
      "Prefix sums (for stability) or emit counts in order: one 1, two 2s, two 4s.",
      "Result: [1, 2, 2, 4, 4].",
    ],
    whyNotBruteForce:
      "Comparison sorts hit a mathematical wall at O(n log n); Counting Sort skips comparisons completely to run in O(n + k) linear time.",
    beginnerMistake:
      "Using Counting Sort when numbers can be up to 10^9 — that would try to allocate a billion-element count array and crash memory.",
    lecture: {
      title: "Counting Sort Algorithm & Analysis",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("Counting Sort algorithm explained Abdul Bari Jenny"),
      playlistTitle: PLAYLISTS.jennyDSA.title,
      playlistUrl: PLAYLISTS.jennyDSA.url,
    },
  },
  "radix-sort": {
    plainEnglish:
      "Sort multi-digit numbers one digit column at a time — starting from the rightmost (ones) digit up to the leftmost digit.",
    mentalPicture:
      "Sorting 3-digit zip codes by putting letters into 10 bins (0-9) by last digit, collecting them in order, then repeating for tens, then hundreds.",
    tinyDryRun: [
      "Input: [170, 45, 75, 90].",
      "Sort by 1s digit (0,5,5,0): [170, 90, 45, 75].",
      "Sort by 10s digit (7,9,4,7): [45, 170, 75, 90].",
      "Sort by 100s digit (0,1,0,0): [45, 75, 90, 170].",
    ],
    whyNotBruteForce:
      "Counting Sort breaks if values are up to 10^9; Radix Sort breaks a 9-digit number into 9 tiny Counting Sorts of base 10.",
    beginnerMistake:
      "Sorting from the most-significant digit first without recursion, OR using an unstable digit sort (stability is mandatory so earlier digits stay ordered!).",
    lecture: {
      title: "Radix Sort Algorithm Explained",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("Radix Sort algorithm explained Jenny Abdul Bari"),
      playlistTitle: PLAYLISTS.jennyDSA.title,
      playlistUrl: PLAYLISTS.jennyDSA.url,
    },
  },
  "linear-search": {
    plainEnglish:
      "Check items one by one from start to finish until you find the target or reach the end.",
    mentalPicture:
      "Looking for your keys in a row of 10 closed boxes by opening box 1, then box 2, then box 3...",
    tinyDryRun: [
      "Array: [12, 5, 8, 19], target = 8.",
      "i=0: 12 != 8. i=1: 5 != 8. i=2: 8 == 8! Return index 2.",
    ],
    whyNotBruteForce:
      "When the list is unsorted, you HAVE to check every element — no algorithm can skip elements without sorting or hashing first.",
    beginnerMistake:
      "Returning -1 inside the `else` branch of the very first mismatch instead of waiting until the entire loop finishes!",
    lecture: {
      title: "Linear Search Explained",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("Linear Search algorithm explained DSA"),
    },
  },
  "binary-search": {
    plainEnglish:
      "In a sorted list, look at the middle item; if it's too small, throw away the entire left half — otherwise throw away the right half.",
    mentalPicture:
      "Guessing a number from 1 to 100 when your friend says 'higher' or 'lower': always guess 50 first to cut the possibilities in half.",
    tinyDryRun: [
      "Sorted: [2, 5, 8, 12, 16], target = 12.",
      "low=0, high=4 -> mid=2 (value 8). 8 < 12 -> search right half [12, 16].",
      "low=3, high=4 -> mid=3 (value 12). Found at index 3!",
    ],
    whyNotBruteForce:
      "Checking 1 billion sorted items one by one takes 1 billion steps; Binary Search takes at most 30 steps.",
    beginnerMistake:
      "Infinite loops from `low = mid` instead of `low = mid + 1`, or integer overflow `(low + high) / 2` in C++/Java (use `low + (high - low) / 2`).",
    lecture: {
      youtubeId: "s4DPM8ct1pI",
      title: "Binary Search - Leetcode 704 - Python",
      channel: "NeetCode",
      watchUrl: "https://www.youtube.com/watch?v=s4DPM8ct1pI",
    },
  },
  "jump-search": {
    plainEnglish:
      "In a sorted list, leap forward by fixed block sizes (sqrt(n)) until you pass the target, then walk back through that one small block.",
    mentalPicture:
      "Flipping through a dictionary 50 pages at a time until you pass 'M', then flipping page-by-page inside those 50 pages.",
    tinyDryRun: [
      "Array of 9 sorted items: [1, 3, 5, 7, 9, 11, 13, 15, 17], target = 11. Block size = sqrt(9) = 3.",
      "Jump: idx 0 (1) -> idx 3 (7) -> idx 6 (13 > 11, overshot!).",
      "Linear scan block [3..5]: idx 3 (7), idx 4 (9), idx 5 (11 == target!).",
    ],
    whyNotBruteForce:
      "It beats Linear Search's O(n) down to O(sqrt(n)), and unlike Binary Search it only jumps forward (handy on tapes/linked skips).",
    beginnerMistake:
      "Going out of bounds on the last jump — always clamp the jump index with `Math.min(step, n) - 1`.",
    lecture: {
      title: "Jump Search Algorithm Explained",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("Jump Search algorithm explained"),
    },
  },
  "interpolation-search": {
    plainEnglish:
      "Instead of always guessing the exact middle like Binary Search, guess proportionally closer to where the target should sit.",
    mentalPicture:
      "Looking up 'Zebra' in a phonebook: you don't open the middle ('M') — you jump straight near the back (~95% of the book).",
    tinyDryRun: [
      "Uniform array [10, 20, 30, 40, 50], target = 40.",
      "Formula estimates pos = 0 + ((40-10)*(4-0))/(50-10) = 3.",
      "Check arr[3] == 40 -> found in 1 probe!",
    ],
    whyNotBruteForce:
      "On uniformly spaced data, it improves Binary Search from O(log n) down to O(log log n) probes.",
    beginnerMistake:
      "Dividing by zero when `arr[high] == arr[low]`, or using it on skewed/clustered data where it degrades to O(n).",
    lecture: {
      title: "Interpolation Search Algorithm Explained",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("Interpolation Search algorithm with example"),
    },
  },
  bfs: {
    plainEnglish:
      "Explore a graph layer by layer outward from the start node using a Queue (first-in, first-out).",
    mentalPicture:
      "Dropping a stone in a pond: ripples reach all distance-1 nodes first, then all distance-2 nodes, then distance-3.",
    tinyDryRun: [
      "Edges: A-B, A-C, B-D. Start at A.",
      "Queue: [A]. Pop A, push neighbors B, C -> Queue: [B, C].",
      "Pop B, push unvisited neighbor D -> Queue: [C, D]. Pop C, pop D. Order: A, B, C, D.",
    ],
    whyNotBruteForce:
      "In an unweighted graph, the FIRST time BFS touches any node is guaranteed to be the shortest path in number of edges.",
    beginnerMistake:
      "Marking a node `visited` when POPPING instead of when PUSHING — that pushes the same node into the queue multiple times!",
    lecture: {
      youtubeId: "-tgVpUgsQ5k",
      title: "G-5. Breadth-First Search (BFS) | C++ and Java | Traversal Technique in Graphs",
      channel: "take U forward",
      watchUrl: "https://www.youtube.com/watch?v=-tgVpUgsQ5k",
      playlistTitle: PLAYLISTS.striverGraph.title,
      playlistUrl: PLAYLISTS.striverGraph.url,
    },
  },
  dfs: {
    plainEnglish:
      "Pick one path and walk as deep as possible until you hit a dead end, then backtrack to the last fork and try the next branch.",
    mentalPicture:
      "Exploring a maze with chalk: keep turning into new corridors until you hit a wall, then walk back to the last junction.",
    tinyDryRun: [
      "Edges: A-B, A-C, B-D. Start at A.",
      "Visit A -> go to neighbor B -> go to neighbor D (dead end!).",
      "Backtrack to B (done) -> backtrack to A -> visit C. Order: A, B, D, C.",
    ],
    whyNotBruteForce:
      "DFS cleanly detects cycles, finds connected components, and builds topological orders without storing whole level-layers in memory.",
    beginnerMistake:
      "Forgetting a `visited` set on graphs with cycles — your recursion will loop forever and throw a Stack Overflow.",
    lecture: {
      title: "Depth First Search (DFS) — Striver Graph Series",
      channel: "take U forward",
      watchUrl: YT_SEARCH("Depth First Search DFS Striver take U forward"),
      playlistTitle: PLAYLISTS.striverGraph.title,
      playlistUrl: PLAYLISTS.striverGraph.url,
    },
  },
  dijkstra: {
    plainEnglish:
      "Find the cheapest path from one start node to all others by always locking in the closest unvisited node next (using a Min-Heap).",
    mentalPicture:
      "Water flowing through weighted pipes: whichever junction the water reaches FIRST is guaranteed to be its shortest route — as long as no pipe has negative length.",
    tinyDryRun: [
      "A->B (4), A->C (1), C->B (2). Start at A: dist = {A:0, B:inf, C:inf}.",
      "Pop A(0): update C=1, B=4.",
      "Pop closest C(1): path A->C->B costs 1+2=3 < 4, so update B=3!",
      "Pop B(3). Final distances: A:0, C:1, B:3.",
    ],
    whyNotBruteForce:
      "Trying every possible path takes exponential time; Dijkstra visits each edge at most once in O((V + E) log V) time.",
    beginnerMistake:
      "Using Dijkstra when edges have negative weights — a negative shortcut later can beat an already-locked distance!",
    lecture: {
      youtubeId: "XB4MIexjvY0",
      title: "3.6 Dijkstra Algorithm - Single Source Shortest Path - Greedy Method",
      channel: "Abdul Bari",
      watchUrl: "https://www.youtube.com/watch?v=XB4MIexjvY0",
      playlistTitle: PLAYLISTS.striverGraph.title,
      playlistUrl: PLAYLISTS.striverGraph.url,
    },
  },
  "bellman-ford": {
    plainEnglish:
      "Relax every single edge in the graph V - 1 times; if an edge can STILL be shortened on pass V, there is a negative-weight cycle.",
    mentalPicture:
      "Instead of smartly guessing which road to take next, just re-check EVERY road V - 1 times so improvements propagate even through negative tolls.",
    tinyDryRun: [
      "3 nodes (V=3): A->B (5), A->C (2), C->B (-4).",
      "Init dist = {A:0, B:inf, C:inf}.",
      "Pass 1: B=5, C=2, then C->B updates B = 2 + (-4) = -2.",
      "Pass 2: no changes. Pass 3 (cycle check): no changes -> safe!",
    ],
    whyNotBruteForce:
      "Dijkstra fails on negative edges; Bellman-Ford handles negative weights AND catches infinite negative-cost loops.",
    beginnerMistake:
      "Running only 1 pass over edges, or forgetting the extra V-th pass to detect negative cycles.",
    lecture: {
      youtubeId: "9PHkk0UavIM",
      title: "Bellman-Ford in 4 minutes — Theory",
      channel: "Michael Sambol",
      watchUrl: "https://www.youtube.com/watch?v=9PHkk0UavIM",
      playlistTitle: PLAYLISTS.striverGraph.title,
      playlistUrl: PLAYLISTS.striverGraph.url,
    },
  },
  "floyd-warshall": {
    plainEnglish:
      "Find the shortest path between EVERY pair of nodes by asking: 'Is going i -> k -> j shorter than my current i -> j?' for every intermediate node k.",
    mentalPicture:
      "Building a city-to-city mileage table: first only direct flights are allowed, then we allow layovers via City 1, then City 2, and so on.",
    tinyDryRun: [
      "Direct table: A->B=3, B->C=2, A->C=10.",
      "Allow layover via k=B: dist[A][C] = min(10, dist[A][B] + dist[B][C]) = min(10, 3+2) = 5.",
      "Repeat for every node k as the middleman.",
    ],
    whyNotBruteForce:
      "Running Bellman-Ford from every single vertex takes O(V^2 * E); Floyd-Warshall is a clean 4-line triple loop in O(V^3).",
    beginnerMistake:
      "Putting the `k` (intermediate node) loop INSIDE `i` and `j`! `k` MUST be the outermost loop.",
    lecture: {
      title: "Floyd-Warshall Algorithm — Striver Graph Series",
      channel: "take U forward",
      watchUrl: YT_SEARCH("Floyd Warshall algorithm Striver Abdul Bari"),
      playlistTitle: PLAYLISTS.striverGraph.title,
      playlistUrl: PLAYLISTS.striverGraph.url,
    },
  },
  prim: {
    plainEnglish:
      "Grow a Minimum Spanning Tree starting from one node: always add the cheapest edge that connects a new unvisited node to your growing tree.",
    mentalPicture:
      "Connecting houses to a power grid starting from House 1: at each step, string cable to whichever unconnected house is closest to the already-powered network.",
    tinyDryRun: [
      "Graph: A-B(1), A-C(4), B-C(2). Start at A.",
      "Cheapest edge out of {A}: A-B (cost 1). Tree = {A, B}.",
      "Cheapest edge out of {A, B} to {C}: B-C (cost 2 < A-C=4). Tree = {A, B, C}. Total = 3.",
    ],
    whyNotBruteForce:
      "Testing all spanning trees is exponential; Prim greedily picks the minimum cut edge using a Min-Heap in O(E log V).",
    beginnerMistake:
      "Confusing Prim's key (`edge weight` to tree) with Dijkstra's distance (`total path cost` from start).",
    lecture: {
      youtubeId: "k_CVX5DgCzE",
      title: "Topological Sort, Union-Find, Kruskal & Prim | DSA Course Part 8",
      channel: "Geek's Lesson",
      watchUrl: "https://www.youtube.com/watch?v=k_CVX5DgCzE",
      playlistTitle: PLAYLISTS.striverGraph.title,
      playlistUrl: PLAYLISTS.striverGraph.url,
    },
  },
  kruskal: {
    plainEnglish:
      "Sort all edges from cheapest to most expensive, then add each edge as long as it doesn't create a closed loop (checked via Union-Find).",
    mentalPicture:
      "Building bridges between islands: build the shortest bridge first, then the next shortest, skipping any bridge that connects two islands already reachable from each other.",
    tinyDryRun: [
      "Edges sorted: A-B(1), B-C(2), A-C(4).",
      "Add A-B(1) -> ok. Add B-C(2) -> ok.",
      "Check A-C(4): A and C are already connected via B -> skip! Total = 3.",
    ],
    whyNotBruteForce:
      "Union-Find checks for cycles in practically O(1) time instead of running a full DFS on every edge.",
    beginnerMistake:
      "Forgetting to stop once `V - 1` edges are added, or forgetting Union-Find path compression.",
    lecture: {
      youtubeId: "k_CVX5DgCzE",
      title: "Topological Sort, Union-Find, Kruskal & Prim | DSA Course Part 8",
      channel: "Geek's Lesson",
      watchUrl: "https://www.youtube.com/watch?v=k_CVX5DgCzE",
      playlistTitle: PLAYLISTS.striverGraph.title,
      playlistUrl: PLAYLISTS.striverGraph.url,
    },
  },
  "topological-sort": {
    plainEnglish:
      "Line up tasks in a valid order so that every prerequisite comes before the task that depends on it (only works on graphs with no cycles).",
    mentalPicture:
      "Getting dressed: socks before shoes, shirt before jacket. Using Kahn's algorithm, always do any task that has 0 unfinished prerequisites left.",
    tinyDryRun: [
      "Deps: A->C, B->C, C->D. Indegrees: A:0, B:0, C:2, D:1.",
      "Queue starts with 0-indegree nodes [A, B].",
      "Pop A (C's indegree becomes 1). Pop B (C's indegree becomes 0 -> push C).",
      "Pop C (D becomes 0 -> push D). Pop D. Order: A, B, C, D.",
    ],
    whyNotBruteForce:
      "It resolves dependency chains in linear O(V + E) time AND automatically detects circular dependencies if fewer than V nodes are output.",
    beginnerMistake:
      "Trying to run topological sort on an undirected graph or forgetting to check `result.length === V` for cycles.",
    lecture: {
      youtubeId: "k_CVX5DgCzE",
      title: "Topological Sort, Union-Find, Kruskal & Prim | DSA Course Part 8",
      channel: "Geek's Lesson",
      watchUrl: "https://www.youtube.com/watch?v=k_CVX5DgCzE",
      playlistTitle: PLAYLISTS.striverGraph.title,
      playlistUrl: PLAYLISTS.striverGraph.url,
    },
  },
  "a-star": {
    plainEnglish:
      "Like Dijkstra, but smarter: it prioritizes nodes using `cost_so_far + estimated_distance_to_goal` so it heads straight toward the target.",
    mentalPicture:
      "GPS navigation: Dijkstra expands in a circle in all directions; A* uses a compass pointing toward the destination so it barely explores the wrong way.",
    tinyDryRun: [
      "Goal is at (3,0). From (0,0), neighbor East (1,0) has g=1, h=2 -> f=3; North (0,1) has g=1, h=4 -> f=5.",
      "A* picks East (f=3) first, marching straight toward (3,0).",
    ],
    whyNotBruteForce:
      "A good heuristic `h(n)` (that never overestimates the real distance) explores a tiny fraction of the nodes Dijkstra would visit.",
    beginnerMistake:
      "Using an inadmissible heuristic that overestimates distance — A* will run fast, but might miss the true shortest path.",
    lecture: {
      title: "A* Search Algorithm Explained Visually",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("A* search algorithm pathfinding explained visually"),
    },
  },
  "tree-traversals": {
    plainEnglish:
      "Four standard ways to visit every node in a binary tree: Root-first (Preorder), Left-Root-Right (Inorder), Kids-first (Postorder), or Row-by-row (Level-order).",
    mentalPicture:
      "Think of when you print the node: BEFORE children = Preorder, IN BETWEEN children = Inorder (gives sorted order on a BST!), AFTER children = Postorder.",
    tinyDryRun: [
      "Tree: root 2, left 1, right 3.",
      "Preorder (Root, L, R): [2, 1, 3].",
      "Inorder (L, Root, R): [1, 2, 3] (sorted!).",
      "Postorder (L, R, Root): [1, 3, 2]. Level-order (BFS): [2, 1, 3].",
    ],
    whyNotBruteForce:
      "Each traversal visits every node exactly once in O(n) time and gives you the exact sequence needed for copying, sorting, or deleting a tree.",
    beginnerMistake:
      "Mixing up Preorder and Postorder, or forgetting a `null` base case in recursive traversals.",
    lecture: {
      title: "Tree Traversals (Inorder, Preorder, Postorder) — Jenny's Lectures",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("Binary Tree Traversal Inorder Preorder Postorder Jenny"),
      playlistTitle: PLAYLISTS.jennyDSA.title,
      playlistUrl: PLAYLISTS.jennyDSA.url,
    },
  },
  "bst-ops": {
    plainEnglish:
      "In a Binary Search Tree, smaller values always go left and larger values always go right — so searching, inserting, and deleting follow a single path down.",
    mentalPicture:
      "A physical Binary Search: at every fork, you immediately eliminate half the tree just by asking 'is my number smaller or bigger?'",
    tinyDryRun: [
      "Insert 10, 5, 15, 7: 10 is root -> 5 goes left -> 15 goes right -> 7 goes left of 10, right of 5.",
      "Search 7: 7 < 10 (left) -> 7 > 5 (right) -> Found!",
    ],
    whyNotBruteForce:
      "Arrays take O(n) to insert in sorted order; a balanced BST searches AND inserts in O(log n) time.",
    beginnerMistake:
      "Deleting a node with TWO children incorrectly — you must replace it with its inorder successor (smallest node in the right subtree).",
    lecture: {
      title: "Binary Search Tree (BST) Operations — Jenny's Lectures",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("Binary Search Tree insertion deletion Jenny Abdul Bari"),
      playlistTitle: PLAYLISTS.jennyDSA.title,
      playlistUrl: PLAYLISTS.jennyDSA.url,
    },
  },
  "avl-rotations": {
    plainEnglish:
      "An AVL Tree is a BST that refuses to get lopsided: whenever one side becomes 2+ levels deeper than the other, a quick rotation re-balances it.",
    mentalPicture:
      "Think of a hanging mobile: if you hang too many weights on the right branch, you twist the pivot node one notch left so both sides stay level.",
    tinyDryRun: [
      "Insert 10, 20, 30 into empty tree -> straight line right (Right-Right imbalance at 10!).",
      "Perform a single Left Rotation around 10 -> 20 becomes root, 10 is left, 30 is right. Perfectly balanced!",
    ],
    whyNotBruteForce:
      "Inserting sorted numbers into a plain BST turns it into a slow linked list (O(n)); AVL rotations guarantee O(log n) height forever.",
    beginnerMistake:
      "Applying a single rotation on a zig-zag (LR or RL) case instead of a double rotation (rotate child first, then parent).",
    lecture: {
      title: "AVL Tree Insertion & Rotations (LL, RR, LR, RL)",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("AVL Tree Insertion Rotations Abdul Bari Jenny"),
      playlistTitle: PLAYLISTS.abdulBari.title,
      playlistUrl: PLAYLISTS.abdulBari.url,
    },
  },
  "binary-heap": {
    plainEnglish:
      "A complete binary tree stored inside a plain array where every parent is smaller (Min-Heap) or larger (Max-Heap) than its children.",
    mentalPicture:
      "An ER triage queue: you don't sort everyone in the waiting room — you just make sure the most urgent patient is always sitting at index 0.",
    tinyDryRun: [
      "Min-Heap insert 10, 4, 7: put 10 -> put 4 (4 < 10, bubble up -> [4, 10]) -> put 7 ([4, 10, 7]).",
      "Pop min (4): move last element (7) to root -> [7, 10], bubble down -> [7, 10].",
    ],
    whyNotBruteForce:
      "Re-sorting an array after every insert costs O(n log n); a heap inserts and extracts the min/max in O(log n)!",
    beginnerMistake:
      "Assuming the entire heap array is sorted — only the root `arr[0]` is guaranteed to be the min/max!",
    lecture: {
      youtubeId: "HqPJF2L5h9U",
      title: "2.6.3 Heap - Heap Sort - Heapify - Priority Queues",
      channel: "Abdul Bari",
      watchUrl: "https://www.youtube.com/watch?v=HqPJF2L5h9U",
      playlistTitle: PLAYLISTS.abdulBari.title,
      playlistUrl: PLAYLISTS.abdulBari.url,
    },
  },
  trie: {
    plainEnglish:
      "A prefix tree that stores strings one character per edge, so words sharing the same prefix share the same path from the root.",
    mentalPicture:
      "Phone autocomplete: typing 'ca' takes you to node c -> a, and every branch below it ('cat', 'car', 'cake') is an instant suggestion.",
    tinyDryRun: [
      "Insert 'cat' and 'car': root -> 'c' -> 'a' -> branches to 't' (end=true) and 'r' (end=true).",
      "Prefix search 'ca': walk c -> a -> succeeds in just 2 steps regardless of how many million words exist!",
    ],
    whyNotBruteForce:
      "Checking all N dictionary words for a prefix takes O(N * L); a Trie answers in O(L) where L is just the word length.",
    beginnerMistake:
      "Forgetting the `isEndOfWord` boolean flag — otherwise searching 'ca' would falsely say 'ca' is a stored word just because 'cat' is in the Trie.",
    lecture: {
      title: "Trie Data Structure (Insert, Search, StartsWith)",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("Trie data structure Striver NeetCode"),
    },
  },
  "fibonacci-dp": {
    plainEnglish:
      "Instead of recalculating `fib(3)` dozens of times in recursion, remember each answer once in an array (or just two variables).",
    mentalPicture:
      "Climbing stairs where you can take 1 or 2 steps: ways to reach step `i` = ways to reach `i-1` + ways to reach `i-2`.",
    tinyDryRun: [
      "dp[0]=0, dp[1]=1.",
      "dp[2]=0+1=1, dp[3]=1+1=2, dp[4]=1+2=3, dp[5]=2+3=5.",
    ],
    whyNotBruteForce:
      "Naive recursion recalculates the same subproblems exponentially (O(2^n)); DP solves it in linear O(n) time and O(1) space.",
    beginnerMistake:
      "Off-by-one base cases (`fib(0) = 0, fib(1) = 1` vs `climbStairs(1) = 1, climbStairs(2) = 2`).",
    lecture: {
      title: "Introduction to Dynamic Programming — Fibonacci (Striver DP 1)",
      channel: "take U forward",
      watchUrl: YT_SEARCH("DP 1 Introduction to Dynamic Programming Striver"),
      playlistTitle: PLAYLISTS.striverDP.title,
      playlistUrl: PLAYLISTS.striverDP.url,
    },
  },
  "knapsack-01": {
    plainEnglish:
      "For each item, you have exactly two choices: TAKE it (if it fits) or SKIP it — pick whichever gives the higher total value.",
    mentalPicture:
      "Packing a backpack with weight limit W: at each item, ask 'is my bag better WITH this item + best value for remaining space, or WITHOUT it?'",
    tinyDryRun: [
      "Capacity W=4. Items: (w=3, v=30), (w=2, v=20), (w=2, v=20).",
      "Item 1 alone: 30. Item 2 + Item 3: weight 2+2=4, value 20+20=40 (wins!).",
    ],
    whyNotBruteForce:
      "Testing all 2^n subsets explodes past n=25; a DP table of size `n * W` reuses sub-capacities in O(n * W).",
    beginnerMistake:
      "Using Greedy (sorting by value/weight ratio) — that works for Fractional Knapsack, NOT 0/1 Knapsack where items can't be broken!",
    lecture: {
      youtubeId: "GqOmJHQZivw",
      title: "DP 19. 0/1 Knapsack | Recursion to Single Array Space Optimised Approach",
      channel: "take U forward",
      watchUrl: "https://www.youtube.com/watch?v=GqOmJHQZivw",
      playlistTitle: PLAYLISTS.striverDP.title,
      playlistUrl: PLAYLISTS.striverDP.url,
    },
  },
  lcs: {
    plainEnglish:
      "Compare two strings character by character: if the letters match, add 1 to the diagonal; otherwise take the better answer from skipping one letter from either string.",
    mentalPicture:
      "Lining up two DNA strands to find the longest matching sequence of letters in the same order (gaps allowed).",
    tinyDryRun: [
      "Strings 'ace' and 'abcde'.",
      "'a'=='a' (+1) -> skip 'b' -> 'c'=='c' (+1) -> skip 'd' -> 'e'=='e' (+1). LCS length = 3 ('ace').",
    ],
    whyNotBruteForce:
      "Checking all 2^n subsequences is exponential; the 2D DP grid fills in O(m * n) time.",
    beginnerMistake:
      "Confusing Subsequence (characters can have gaps) with Substring (characters must be adjacent).",
    lecture: {
      youtubeId: "NPZn9jBrX8U",
      title: "Dp 25. Longest Common Subsequence | Top Down | Bottom-Up | Space Optimised",
      channel: "take U forward",
      watchUrl: "https://www.youtube.com/watch?v=NPZn9jBrX8U",
      playlistTitle: PLAYLISTS.striverDP.title,
      playlistUrl: PLAYLISTS.striverDP.url,
    },
  },
  lis: {
    plainEnglish:
      "Find the longest subsequence going strictly uphill: for each number, look back at all smaller numbers before it and extend the longest chain.",
    mentalPicture:
      "Stepping stones across a river where you can only jump to a taller stone: each stone stores the longest jump-chain that can end on it.",
    tinyDryRun: [
      "Input: [10, 9, 2, 5, 3, 7].",
      "dp = [1, 1, 1, 2 (2->5), 2 (2->3), 3 (2->5->7 or 2->3->7)]. Max = 3.",
    ],
    whyNotBruteForce:
      "2^n subsets vs O(n^2) DP (and even O(n log n) with Patience Sorting + Binary Search!).",
    beginnerMistake:
      "Allowing equal numbers (`<=`) when the problem asks for *strictly* increasing (`<`), or returning `dp[n-1]` instead of `max(dp)`.",
    lecture: {
      title: "Longest Increasing Subsequence (LIS) — Striver DP Series",
      channel: "take U forward",
      watchUrl: YT_SEARCH("Longest Increasing Subsequence Striver DP 41"),
      playlistTitle: PLAYLISTS.striverDP.title,
      playlistUrl: PLAYLISTS.striverDP.url,
    },
  },
  "edit-distance": {
    plainEnglish:
      "Minimum single-letter edits (Insert, Delete, or Replace) to turn word A into word B.",
    mentalPicture:
      "Spellcheck: if the last two letters match, cost is 0! Otherwise try Insert, Delete, or Replace, add 1, and pick the cheapest.",
    tinyDryRun: [
      "Turn 'cat' -> 'cut': 'c'=='c' (0), 'a'!='u' -> replace 'a' with 'u' (+1), 't'=='t' (0). Cost = 1.",
    ],
    whyNotBruteForce:
      "Three choices at every character blows up exponentially; a `(m+1) x (n+1)` grid solves it in O(m * n).",
    beginnerMistake:
      "Forgetting the base-case row and column (`dp[i][0] = i`, `dp[0][j] = j` — turning a string into empty string takes `len` deletions).",
    lecture: {
      title: "Edit Distance DP — Striver / NeetCode",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("Edit Distance DP Striver NeetCode"),
      playlistTitle: PLAYLISTS.striverDP.title,
      playlistUrl: PLAYLISTS.striverDP.url,
    },
  },
  "matrix-chain": {
    plainEnglish:
      "Given matrices A x B x C x D, find where to place parentheses so you do the fewest total scalar multiplications.",
    mentalPicture:
      "Multiplying `(10x100) * (100x5) * (5x50)`: grouping the last two first can be 10x cheaper than multiplying left-to-right!",
    tinyDryRun: [
      "Dims [10, 30, 5, 60] (3 matrices). Try split k=1: (A*B)*C = 10*30*5 + 10*5*60 = 4500. Split k=2: A*(B*C) = 30*5*60 + 10*30*60 = 27000. Min = 4500!",
    ],
    whyNotBruteForce:
      "Checking every parenthesization is Catalan(n) (exponential); interval DP checks sub-chains of length 2, 3, ..., n in O(n^3).",
    beginnerMistake:
      "Filling the DP table row-by-row instead of by increasing chain length `L = 2..n`.",
    lecture: {
      title: "Matrix Chain Multiplication — Abdul Bari / Striver",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("Matrix Chain Multiplication Dynamic Programming Abdul Bari"),
      playlistTitle: PLAYLISTS.abdulBari.title,
      playlistUrl: PLAYLISTS.abdulBari.url,
    },
  },
  "coin-change": {
    plainEnglish:
      "Build up the minimum coins needed for amounts 1, 2, 3, ..., Target by trying every coin and taking `1 + dp[amount - coin]`.",
    mentalPicture:
      "Making 11 cents with coins [1, 5, 6]: greedy picks 6+5=2 coins, or if coins are [1, 3, 4] for 6 cents: greedy picks 4+1+1 (3 coins), DP finds 3+3 (2 coins!).",
    tinyDryRun: [
      "Coins [1, 3, 4], target = 6.",
      "dp[0]=0, dp[1]=1, dp[2]=2, dp[3]=1, dp[4]=1, dp[5]=2, dp[6]=min(1+dp[5], 1+dp[3], 1+dp[2]) = 2 (3+3).",
    ],
    whyNotBruteForce:
      "Greedy fails on arbitrary coin systems (like [1, 3, 4] -> 6); DP checks every coin for each sub-amount in O(amount * coins).",
    beginnerMistake:
      "Initializing `dp` with `0` instead of `Infinity` (or `amount + 1`) — `min` would always pick 0!",
    lecture: {
      youtubeId: "H9bfqozjoqs",
      title: "Coin Change - Dynamic Programming Bottom Up - Leetcode 322",
      channel: "NeetCode",
      watchUrl: "https://www.youtube.com/watch?v=H9bfqozjoqs",
      playlistTitle: PLAYLISTS.neetcodeDP.title,
      playlistUrl: PLAYLISTS.neetcodeDP.url,
    },
  },
  "activity-selection": {
    plainEnglish:
      "To fit the maximum number of non-overlapping meetings into one room, always pick the meeting that FINISHES earliest.",
    mentalPicture:
      "Booking a conference room: picking the shortest or earliest-starting meeting can block the whole day, but picking the earliest FINISH leaves maximum time left!",
    tinyDryRun: [
      "Meetings: (1,4), (3,5), (0,6), (5,7), (8,9). Already sorted by end time.",
      "Pick (1,4) -> skip (3,5) and (0,6) (overlap) -> pick (5,7) -> pick (8,9). Total = 3!",
    ],
    whyNotBruteForce:
      "Sort once by end time in O(n log n) and scan in O(n) — no DP table needed.",
    beginnerMistake:
      "Sorting by START time or DURATION instead of END time.",
    lecture: {
      youtubeId: "HzeK7g8cD0Y",
      title: "Introduction to Greedy Algorithms | GeeksforGeeks",
      channel: "GeeksforGeeks",
      watchUrl: "https://www.youtube.com/watch?v=HzeK7g8cD0Y",
      playlistTitle: PLAYLISTS.abdulBari.title,
      playlistUrl: PLAYLISTS.abdulBari.url,
    },
  },
  "huffman-coding": {
    plainEnglish:
      "Give frequent characters tiny binary codes (like `0`) and rare characters longer codes by repeatedly merging the two rarest symbols in a Min-Heap.",
    mentalPicture:
      "Morse code logic: 'E' is the most common letter so it gets a single dot (`.`), while rare 'Q' gets `--.-`.",
    tinyDryRun: [
      "Freqs: A:5, B:9, C:12, D:13.",
      "Merge two smallest (A:5 + B:9 = 14) -> remaining {12, 13, 14}.",
      "Merge 12 + 13 = 25 -> merge 14 + 25 = 39. Read 0/1 edges down to each leaf!",
    ],
    whyNotBruteForce:
      "Fixed 8-bit ASCII wastes space; Huffman guarantees the shortest possible prefix-free compression in O(n log n).",
    beginnerMistake:
      "Forgetting to push the merged internal node back into the Min-Heap.",
    lecture: {
      youtubeId: "co4_ahEDCho",
      title: "3.4 Huffman Coding - Greedy Method",
      channel: "Abdul Bari",
      watchUrl: "https://www.youtube.com/watch?v=co4_ahEDCho",
      playlistTitle: PLAYLISTS.abdulBari.title,
      playlistUrl: PLAYLISTS.abdulBari.url,
    },
  },
  "fractional-knapsack": {
    plainEnglish:
      "Unlike 0/1 Knapsack, you CAN cut items into fractions here — so simply sort by `value / weight` and take the highest-density items first.",
    mentalPicture:
      "Filling a bag with gold dust, silver dust, and sand: scoop 100% of the gold dust first, then silver, then fill any remaining grams with sand.",
    tinyDryRun: [
      "Capacity W=50. Items: (w=10,v=60 -> 6/kg), (w=20,v=100 -> 5/kg), (w=30,v=120 -> 4/kg).",
      "Take full 10kg (60) + full 20kg (100) + 20/30 of third item (80) = 240.",
    ],
    whyNotBruteForce:
      "Because items can be split, greedy by value/weight ratio is 100% optimal in O(n log n) — faster than DP!",
    beginnerMistake:
      "Sorting by raw value instead of `value / weight`, or using `integer division` in C++/Java when computing the ratio!",
    lecture: {
      youtubeId: "oTTzNMHM05I",
      title: "3.1 Knapsack Problem - Greedy Method",
      channel: "Abdul Bari",
      watchUrl: "https://www.youtube.com/watch?v=oTTzNMHM05I",
      playlistTitle: PLAYLISTS.abdulBari.title,
      playlistUrl: PLAYLISTS.abdulBari.url,
    },
  },
  "job-sequencing": {
    plainEnglish:
      "Sort jobs by highest profit first, and schedule each job as LATE as possible on or before its deadline so earlier slots stay free.",
    mentalPicture:
      "Doing assignments worth the most points first, and scheduling each one on its due date (or the latest open day before it) so urgent tasks still fit earlier.",
    tinyDryRun: [
      "Jobs: J1(d=2, p=100), J2(d=1, p=19), J3(d=2, p=27).",
      "Pick J1(p=100, d=2) -> put in slot 2. Pick J3(p=27, d=2) -> slot 2 taken, put in slot 1. Total = 127!",
    ],
    whyNotBruteForce:
      "Putting the highest-profit job in its latest possible slot never blocks jobs with tighter deadlines.",
    beginnerMistake:
      "Putting a job in slot 1 instead of its latest free slot `min(n, deadline)`.",
    lecture: {
      title: "Job Sequencing with Deadlines — Abdul Bari",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("3.2 Job Sequencing with Deadlines Abdul Bari"),
      playlistTitle: PLAYLISTS.abdulBari.title,
      playlistUrl: PLAYLISTS.abdulBari.url,
    },
  },
  "n-queens": {
    plainEnglish:
      "Place N queens row by row; whenever a column or diagonal is already attacked, skip it immediately — and if a row gets stuck, undo (backtrack) the previous queen.",
    mentalPicture:
      "Placing chess queens one row at a time with instant 'danger sensors' on columns and diagonals so you never waste time on dead boards.",
    tinyDryRun: [
      "4x4 board: Row 0 try col 0 -> Row 1 can't use col 0 or 1, try col 2 -> Row 2 has NO safe spot -> Backtrack!",
      "Row 0 try col 1 -> Row 1 col 3 -> Row 2 col 0 -> Row 3 col 2 -> Valid solution!",
    ],
    whyNotBruteForce:
      "Checking all N^N board placements for N=8 is 16 million+ boards; backtracking prunes bad branches early to check only ~2,000 states.",
    beginnerMistake:
      "Checking diagonal attacks with an O(N) loop every time instead of O(1) sets for `row - col` and `row + col`.",
    lecture: {
      youtubeId: "xFv_Hl4B83A",
      title: "6.1 N Queens Problem using Backtracking",
      channel: "Abdul Bari",
      watchUrl: "https://www.youtube.com/watch?v=xFv_Hl4B83A",
      playlistTitle: PLAYLISTS.abdulBari.title,
      playlistUrl: PLAYLISTS.abdulBari.url,
    },
  },
  "sudoku-solver": {
    plainEnglish:
      "Find the next empty cell, try digits 1–9 that don't clash in its row, column, or 3x3 box, recurse, and erase the digit if it hits a dead end.",
    mentalPicture:
      "Solving Sudoku with a pencil and eraser: write a legal digit, keep going, and erase it the moment a future cell has no valid digits left.",
    tinyDryRun: [
      "Empty cell (0,2): row has {5,3}, col has {7}, box has {6,9}.",
      "Try 1 -> recurse -> if later cell fails, erase 1 and try 2.",
    ],
    whyNotBruteForce:
      "Empty-cell constraint checking eliminates invalid digits immediately rather than filling the whole 9x9 grid blindly.",
    beginnerMistake:
      "Using `(row / 3) * 3 + col / 3` without integer floor, or forgetting to reset the cell back to `'.'` on backtrack.",
    lecture: {
      title: "Sudoku Solver Backtracking — Striver / NeetCode",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("Sudoku Solver backtracking Striver NeetCode"),
    },
  },
  "subset-sum": {
    plainEnglish:
      "Decide for each number whether to include it in your running sum or skip it, stopping early if the running sum hits or exceeds the target.",
    mentalPicture:
      "Making exact change from a handful of unique coins: either put the current coin in your hand or leave it on the table.",
    tinyDryRun: [
      "Nums [2, 3, 5], target = 5.",
      "Include 2 -> include 3 -> sum=5 (Found!). Also skip 2 -> skip 3 -> include 5 (Found!).",
    ],
    whyNotBruteForce:
      "Pruning branches where `sum > target` (for positive numbers) or memoizing `(index, remaining)` avoids redundant work.",
    beginnerMistake:
      "Forgetting to pop the element from your current list after the 'include' recursive call returns.",
    lecture: {
      youtubeId: "fWX9xDmIzRI",
      title: "DP 14. Subset Sum Equals to Target | Identify DP on Subsequences",
      channel: "take U forward",
      watchUrl: "https://www.youtube.com/watch?v=fWX9xDmIzRI",
      playlistTitle: PLAYLISTS.striverDP.title,
      playlistUrl: PLAYLISTS.striverDP.url,
    },
  },
  "rat-in-a-maze": {
    plainEnglish:
      "Start at (0,0), try moving Down/Left/Right/Up into open unvisited cells, mark cells visited while on the path, and unmark them when backing out.",
    mentalPicture:
      "A mouse leaving breadcrumbs so it doesn't walk in circles, and picking the breadcrumbs back up when reversing out of a dead end so other paths can use that cell.",
    tinyDryRun: [
      "2x2 open grid: from (0,0) go Down (1,0) -> Right (1,1) => 'DR'.",
      "Backtrack to (0,0), go Right (0,1) -> Down (1,1) => 'RD'.",
    ],
    whyNotBruteForce:
      "Backtracking explores only valid open corridors instead of generating all 4^(N^2) random move sequences.",
    beginnerMistake:
      "Forgetting to unmark `visited[r][c] = false` on backtrack — then you'll miss other valid paths!",
    lecture: {
      title: "Rat in a Maze Backtracking — Striver",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("Rat in a Maze backtracking Striver"),
    },
  },
  "hash-tables": {
    plainEnglish:
      "Convert any key (like a name or huge number) into an array index using a hash function so you can look it up in O(1) instant time.",
    mentalPicture:
      "Library coat check: instead of searching 1,000 coats, your ticket number tells the attendant the exact hook #42.",
    tinyDryRun: [
      "Table size 7. Hash(key) = key % 7.",
      "Insert 15 -> 15 % 7 = 1 -> slot 1. Lookup 15 -> check slot 1 -> instant hit!",
    ],
    whyNotBruteForce:
      "Linear search takes O(n) and Binary Search needs sorting + O(log n); Hash Tables give O(1) average lookup.",
    beginnerMistake:
      "Assuming a Hash Table keeps items in sorted order (it doesn't — use a BST/TreeMap if you need sorted keys).",
    lecture: {
      title: "Hash Tables & Hashing Explained",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("Hash Tables hashing explained data structures"),
    },
  },
  "collision-handling": {
    plainEnglish:
      "When two different keys hash to the same array slot, either hang a linked list there (Chaining) or probe forward for the next empty slot (Open Addressing).",
    mentalPicture:
      "Two guests assigned to hotel room #42: Chaining puts bunk beds in #42; Linear Probing checks #43, #44 until an empty room is found.",
    tinyDryRun: [
      "Size 5, h(k) = k % 5. Insert 7 (slot 2), then 12 (slot 2 -> collision!).",
      "Chaining: slot 2 holds [7 -> 12]. Linear Probing: 12 moves to slot 3.",
    ],
    whyNotBruteForce:
      "Without collision resolution, new keys would silently overwrite old data.",
    beginnerMistake:
      "In Linear Probing, deleting an element by setting it to `null` instead of a `DELETED` tombstone — that breaks searches for keys probed past it!",
    lecture: {
      title: "Collision Resolution: Chaining vs Linear Probing",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("Collision resolution chaining linear probing hashing Jenny"),
      playlistTitle: PLAYLISTS.jennyDSA.title,
      playlistUrl: PLAYLISTS.jennyDSA.url,
    },
  },
  kmp: {
    plainEnglish:
      "Precompute a small `LPS` table for the pattern so that after a mismatch, you never move backwards in the main text.",
    mentalPicture:
      "If you matched 'ABAB' and failed on the 5th letter, you already know the last 'AB' matches the start of 'ABAB', so slide the pattern straight there!",
    tinyDryRun: [
      "Pattern 'ABABC': LPS = [0, 0, 1, 2, 0].",
      "Text 'ABABABABC': match 'ABAB', mismatch 'A' vs 'C' -> jump pattern index `j` from 4 to `LPS[3] = 2`, keep `i` moving forward!",
    ],
    whyNotBruteForce:
      "Naive matching rewinds `i` on every mismatch (O(n * m)); KMP never rewinds `i`, guaranteeing O(n + m) linear time.",
    beginnerMistake:
      "Resetting `i` backwards on mismatch or miscomputing `LPS` when `len = LPS[len - 1]` falls back.",
    lecture: {
      youtubeId: "V5-7GzOfADQ",
      title: "9.1 Knuth-Morris-Pratt KMP String Matching Algorithm",
      channel: "Abdul Bari",
      watchUrl: "https://www.youtube.com/watch?v=V5-7GzOfADQ",
    },
  },
  "rabin-karp": {
    plainEnglish:
      "Turn the pattern into a number (rolling hash) and slide a window across the text, updating the window's hash in O(1) and only checking characters when hashes match.",
    mentalPicture:
      "Comparing fingerprints instead of reading whole paragraphs: only compare the full text word-for-word when the fingerprints are identical.",
    tinyDryRun: [
      "Pattern '34' (hash=34). Text '1345'.",
      "Window '13' (13 != 34) -> slide: drop '1', add '4' -> '34' (34 == 34 -> verify chars -> Match!).",
    ],
    whyNotBruteForce:
      "Recomputing a window's hash from scratch takes O(m); rolling hash updates in O(1), making multi-pattern search super fast.",
    beginnerMistake:
      "Forgetting to verify the actual characters when hashes match (hash collisions!) or letting negative mod values happen after subtracting.",
    lecture: {
      title: "Rabin-Karp String Matching Algorithm — Abdul Bari",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("9.2 Rabin Karp String Matching Abdul Bari"),
      playlistTitle: PLAYLISTS.abdulBari.title,
      playlistUrl: PLAYLISTS.abdulBari.url,
    },
  },
  "kadanes-algorithm": {
    plainEnglish:
      "Walk through the array keeping a running sum; if your running sum ever drops below 0, throw it away and start fresh at 0.",
    mentalPicture:
      "Walking through a profit/loss ledger: carrying a negative balance into tomorrow can only hurt tomorrow's sum, so reset to 0 whenever you go negative.",
    tinyDryRun: [
      "Array: [-2, 1, -3, 4, -1, 2, 1].",
      "sum=-2 (reset 0) -> 1 (best=1) -> -2 (reset 0) -> 4 (best=4) -> 3 -> 5 (best=5) -> 6 (best=6!).",
    ],
    whyNotBruteForce:
      "Checking all subarrays takes O(n^2); Kadane's finds the maximum sum in a single O(n) pass with O(1) space.",
    beginnerMistake:
      "Initializing `best = 0` when all numbers in the array can be negative — initialize `best = arr[0]`!",
    lecture: {
      youtubeId: "AHZpyENo7k4",
      title: "Kadane's Algorithm | Maximum Subarray Sum | Finding and Printing",
      channel: "take U forward",
      watchUrl: "https://www.youtube.com/watch?v=AHZpyENo7k4",
    },
  },
  "sliding-window": {
    plainEnglish:
      "Maintain a moving `[left .. right]` window over an array/string: expand `right` to add elements, and shrink `left` whenever the window breaks the rule.",
    mentalPicture:
      "Looking through a magnifying glass sliding across a sentence: instead of re-reading the whole window every time, just add the 1 new letter on the right and drop the 1 old letter on the left.",
    tinyDryRun: [
      "Max sum of size k=3 in [2, 1, 5, 1, 3, 2].",
      "First window [2,1,5]=8 -> slide: +1 -2 -> [1,5,1]=7 -> slide: +3 -1 -> [5,1,3]=9 (Best!).",
    ],
    whyNotBruteForce:
      "Re-summing every k-length window takes O(n * k); sliding updates in O(1) per step for O(n) total.",
    beginnerMistake:
      "Forgetting to update the window state (sum/map count) before incrementing `left`.",
    lecture: {
      title: "Sliding Window & Two Pointers Patterns — Striver / NeetCode",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("Sliding Window pattern Striver NeetCode"),
    },
  },
  "two-pointers": {
    plainEnglish:
      "Place two indices (usually at opposite ends or slow/fast) and move them based on a comparison so each element is visited at most once.",
    mentalPicture:
      "In a sorted list, put one finger on the smallest number and one on the biggest: if their sum is too big, move the right finger left; if too small, move the left finger right.",
    tinyDryRun: [
      "Sorted [1, 2, 4, 6, 8], target = 10.",
      "1+8=9 < 10 (move left->2) -> 2+8=10 == 10! Found!",
    ],
    whyNotBruteForce:
      "Testing every pair `(i, j)` takes O(n^2); two pointers converge in O(n) with O(1) extra space.",
    beginnerMistake:
      "Using opposite-end two pointers on an UNSORTED array (sort first, or use a Hash Map instead!).",
    lecture: {
      title: "Two Pointers Technique Explained — NeetCode / Striver",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("Two Pointers technique NeetCode Striver"),
    },
  },
  "dutch-national-flag": {
    plainEnglish:
      "Sort an array of only 0s, 1s, and 2s in one single pass using three pointers: `low` (next 0 spot), `mid` (current), and `high` (next 2 spot).",
    mentalPicture:
      "Sorting red, white, and blue balls into three zones in one walk: throw 0s to the left, throw 2s to the right, and leave 1s in the middle.",
    tinyDryRun: [
      "[2, 0, 1, 0]: mid=0 sees 2 -> swap with high -> [0, 0, 1, 2] (don't advance mid yet!).",
      "mid=0 sees 0 -> swap with low, advance both -> [0, 0, 1, 2]. Done in 1 pass!",
    ],
    whyNotBruteForce:
      "General sorting takes O(n log n) and Counting Sort takes 2 passes; Dutch National Flag finishes in 1 pass and O(1) space.",
    beginnerMistake:
      "Incrementing `mid` after swapping with `high` — the new element from `high` hasn't been inspected yet!",
    lecture: {
      title: "Sort Colors / Dutch National Flag Algorithm — Striver",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("Dutch National Flag Sort 0 1 2 Striver NeetCode"),
    },
  },
  "union-find": {
    plainEnglish:
      "Group elements into connected clubs where each club has one 'leader'; merge two clubs in O(1) or check if two items share the same leader.",
    mentalPicture:
      "Friend circles: instead of listing everyone's friends, just ask 'who is your group leader?' Path compression makes everyone point straight to the top leader.",
    tinyDryRun: [
      "Init parents: [0, 1, 2, 3]. Union(0,1) -> 1's leader is 0.",
      "Union(1,2) -> 2's leader becomes 0. Find(2) == Find(0) -> true (same group)!",
    ],
    whyNotBruteForce:
      "Running BFS/DFS after every new edge takes O(V + E) per query; Union-Find answers in ~O(1) amortized time.",
    beginnerMistake:
      "Connecting `u` to `v` directly instead of connecting `find(u)` to `find(v)` (their roots!).",
    lecture: {
      youtubeId: "aBxjDBC4M1U",
      title: "G-46. Disjoint Set | Union by Rank | Union by Size | Path Compression",
      channel: "take U forward",
      watchUrl: "https://www.youtube.com/watch?v=aBxjDBC4M1U",
      playlistTitle: PLAYLISTS.striverGraph.title,
      playlistUrl: PLAYLISTS.striverGraph.url,
    },
  },
  "monotonic-stack": {
    plainEnglish:
      "Keep a stack in strictly increasing (or decreasing) order: whenever a new element breaks the order, pop smaller items and record this new element as their 'Next Greater Element'.",
    mentalPicture:
      "People standing in a line looking right: a tall person arriving blocks everyone shorter behind them, so those shorter people get their answer right away and leave the stack.",
    tinyDryRun: [
      "Next Greater for [2, 1, 5]: push 2 -> push 1 (1 < 2, ok) -> see 5: 5 > 1 (ans[1]=5, pop 1), 5 > 2 (ans[0]=5, pop 2) -> push 5.",
      "Result: [5, 5, -1].",
    ],
    whyNotBruteForce:
      "Scanning right for every element takes O(n^2); each element is pushed and popped at most once for O(n) total!",
    beginnerMistake:
      "Storing values on the stack instead of indices when you need distances (like Daily Temperatures or Histogram width).",
    lecture: {
      title: "Monotonic Stack Pattern — Striver / NeetCode",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("Monotonic Stack Next Greater Element Striver NeetCode"),
    },
  },
  quickselect: {
    plainEnglish:
      "Like QuickSort, partition around a pivot — but only recurse into the ONE half that contains the k-th smallest/largest index.",
    mentalPicture:
      "If 30 students are left of the pivot and you want the 10th shortest student, you completely ignore the 70 students on the right!",
    tinyDryRun: [
      "Find 2nd smallest (idx 1) in [7, 2, 5, 1, 8]. Pivot=5 -> [2, 1] | 5(idx 2) | [7, 8].",
      "Target idx 1 < 2 -> ignore [7, 8] and only search [2, 1]!",
    ],
    whyNotBruteForce:
      "Sorting the whole array takes O(n log n); throwing away half each time averages O(n) linear time!",
    beginnerMistake:
      "Confusing k-th LARGEST with k-th SMALLEST (`k`-th largest in 0-indexed sorted array is index `n - k`).",
    lecture: {
      youtubeId: "XEmy13g1Qxc",
      title: "Kth Largest Element in an Array - Quick Select - Leetcode 215 - Python",
      channel: "NeetCode",
      watchUrl: "https://www.youtube.com/watch?v=XEmy13g1Qxc",
    },
  },
  "bit-manipulation": {
    plainEnglish:
      "Use binary bit tricks (`XOR ^`, `AND &`, shifts `<< >>`) to cancel duplicates, count set bits, or generate subsets in O(1) per operation.",
    mentalPicture:
      "Think of XOR (`^`) as a light switch: flipping it twice brings you right back to OFF (`x ^ x = 0`, `x ^ 0 = x`), so paired numbers cancel out!",
    tinyDryRun: [
      "Find single number in [4, 1, 2, 1, 2]:",
      "4 ^ 1 ^ 2 ^ 1 ^ 2 = 4 ^ (1^1) ^ (2^2) = 4 ^ 0 ^ 0 = 4!",
      "Power of two check: `n > 0 && (n & (n - 1)) === 0`.",
    ],
    whyNotBruteForce:
      "Counting frequencies in a Hash Map takes O(n) extra space; XOR finds the unique number in O(1) space!",
    beginnerMistake:
      "Operator precedence! In C++/Java/JS, `==` binds tighter than `&`, so write `(n & 1) == 0`, NEVER `n & 1 == 0`.",
    lecture: {
      title: "Bit Manipulation Complete Guide — Striver",
      channel: "YouTube DSA Search",
      watchUrl: YT_SEARCH("Bit Manipulation Striver take U forward"),
    },
  },
};
