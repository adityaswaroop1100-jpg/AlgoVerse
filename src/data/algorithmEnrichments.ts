import type { ExamQuestion, PlacementQuestion } from "./algorithms";

export interface AlgorithmEnrichment {
  coreSteps: [string, string, string];
  workedExample: string;
  clueWords: string[];
  commonTrap: string;
  recurrenceOrProof: string;
  code: {
    python: string;
    cpp: string;
    java: string;
  };
  examQuestions?: ExamQuestion[];
  placementQuestions?: PlacementQuestion[];
}

export const ALGORITHM_ENRICHMENTS: Record<string, Partial<AlgorithmEnrichment>> = {
  "bubble-sort": {
    coreSteps: [
      "Walk left to right comparing adjacent elements arr[j] and arr[j+1].",
      "Swap whenever the left item is larger, bubbling the max value to the end.",
      "Stop early if an entire pass completes with zero swaps (already sorted!).",
    ],
    workedExample: "[5, 1, 4, 2] → Pass 1: [1, 4, 2, 5] → Pass 2: [1, 2, 4, 5] → Pass 3: 0 swaps, exit early!",
    clueWords: ["adjacent swaps only", "detect already sorted in O(n)", "pass 1 / pass 2 dry run"],
    commonTrap: "Forgetting the early-exit `swapped` flag turns the best case from O(n) into O(n²).",
    recurrenceOrProof: "Comparisons = (n-1) + (n-2) + ... + 1 = n(n-1)/2 = Θ(n²).",
  },
  "insertion-sort": {
    coreSteps: [
      "Treat index 0 as a 1-element sorted hand on the left.",
      "Pick the next unsorted element `key = arr[i]`.",
      "Shift larger sorted elements one slot right and drop `key` into the open slot.",
    ],
    workedExample: "[8, 3, 5, 2] → i=1: [3, 8, 5, 2] → i=2: [3, 5, 8, 2] → i=3: [2, 3, 5, 8].",
    clueWords: ["nearly sorted", "k-sorted array", "online streaming input", "small subarray"],
    commonTrap: "Placing `arr[j] = key` instead of `arr[j + 1] = key` after the while loop exits (overwrites the wrong index!).",
    recurrenceOrProof: "Number of shifts equals the exact number of inversions in the array: O(n + inversions).",
  },
  "selection-sort": {
    coreSteps: [
      "Divide the array into a sorted left side [0..i-1] and unsorted right side [i..n-1].",
      "Scan the entire unsorted side to find the index `minIdx` of the smallest value.",
      "Swap `arr[i]` with `arr[minIdx]` once per pass — at most n - 1 swaps total.",
    ],
    workedExample: "[29, 10, 14, 37] → min=10 swaps with 29 → [10, 29, 14, 37] → min=14 swaps with 29 → [10, 14, 29, 37].",
    clueWords: ["minimum number of swaps", "expensive memory writes", "predictable O(n²)"],
    commonTrap: "Assuming Selection Sort is stable — long-distance swaps can jump equal elements past each other.",
    recurrenceOrProof: "Always performs n(n-1)/2 comparisons regardless of input order, but <= n - 1 swaps.",
    code: {
      python: `def selection_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr`,
      cpp: `void selectionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++)
            if (arr[j] < arr[minIdx]) minIdx = j;
        swap(arr[i], arr[minIdx]);
    }
}`,
      java: `void selectionSort(int[] arr) {
    for (int i = 0; i < arr.length - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < arr.length; j++)
            if (arr[j] < arr[minIdx]) minIdx = j;
        int tmp = arr[i]; arr[i] = arr[minIdx]; arr[minIdx] = tmp;
    }
}`,
    },
    placementQuestions: [
      {
        question: "Which sorting algorithm performs at most n - 1 swaps in the worst case?",
        options: ["Bubble Sort", "Insertion Sort", "Selection Sort", "Quick Sort"],
        correctIndex: 2,
        explanation: "Selection Sort swaps only once per outer iteration, capping total swaps at n - 1.",
        companies: ["TCS", "Wipro", "Cognizant"],
      },
      {
        question: "What is the best-case time complexity of Selection Sort on an already sorted array?",
        options: ["O(1)", "O(n)", "O(n log n)", "O(n²)"],
        correctIndex: 3,
        explanation: "Selection Sort must still scan the entire remaining suffix to be certain it found the minimum, taking O(n²).",
        companies: ["Infosys", "Capgemini"],
      },
    ],
  },
  "merge-sort": {
    coreSteps: [
      "Divide the array at `mid = (l + r) // 2` into two halves.",
      "Recursively sort the left half and right half until subarrays have size 1.",
      "Merge both sorted halves with two pointers in O(n) time, preserving stability.",
    ],
    workedExample: "[38, 27, 43, 3] → split [38, 27] & [43, 3] → merge [27, 38] & [3, 43] → [3, 27, 38, 43].",
    clueWords: ["guaranteed O(n log n)", "stable sort", "linked list sorting", "count inversions", "external sort"],
    commonTrap: "Forgetting that Merge Sort needs O(n) auxiliary space on arrays (though only O(log n) stack space on linked lists).",
    recurrenceOrProof: "T(n) = 2T(n/2) + O(n) → By Master Theorem Case 2, T(n) = Θ(n log n) in best, average, and worst cases.",
    code: {
      python: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    res, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            res.append(left[i]); i += 1
        else:
            res.append(right[j]); j += 1
    return res + left[i:] + right[j:]`,
      cpp: `void merge(vector<int>& a, int l, int m, int r) {
    vector<int> tmp;
    int i = l, j = m + 1;
    while (i <= m && j <= r) tmp.push_back(a[i] <= a[j] ? a[i++] : a[j++]);
    while (i <= m) tmp.push_back(a[i++]);
    while (j <= r) tmp.push_back(a[j++]);
    for (int k = 0; k < (int)tmp.size(); k++) a[l + k] = tmp[k];
}
void mergeSort(vector<int>& a, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(a, l, m); mergeSort(a, m + 1, r);
    merge(a, l, m, r);
}`,
      java: `void mergeSort(int[] a, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(a, l, m); mergeSort(a, m + 1, r);
    int[] tmp = new int[r - l + 1];
    int i = l, j = m + 1, k = 0;
    while (i <= m && j <= r) tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
    while (i <= m) tmp[k++] = a[i++];
    while (j <= r) tmp[k++] = a[j++];
    System.arraycopy(tmp, 0, a, l, tmp.length);
}`,
    },
    placementQuestions: [
      {
        question: "Which algorithm is preferred for sorting a singly linked list in O(n log n) time?",
        options: ["Quick Sort", "Heap Sort", "Merge Sort", "Binary Insertion Sort"],
        correctIndex: 2,
        explanation: "Merge Sort accesses nodes sequentially and merges by relinking pointers without random access or O(n) extra arrays.",
        companies: ["Amazon", "Google", "Microsoft"],
      },
      {
        question: "What recurrence describes Merge Sort's time complexity?",
        options: ["T(n) = T(n-1) + O(n)", "T(n) = 2T(n/2) + O(n)", "T(n) = 2T(n/2) + O(1)", "T(n) = T(n/2) + O(1)"],
        correctIndex: 1,
        explanation: "Two half-sized recursive calls plus an O(n) linear merge yields T(n) = 2T(n/2) + O(n) = Θ(n log n).",
        companies: ["Flipkart", "Oracle"],
      },
    ],
  },
  "quick-sort": {
    coreSteps: [
      "Choose a pivot element (randomized or median-of-3 to avoid worst-case sorted input).",
      "Partition so elements <= pivot sit left and elements > pivot sit right, locking pivot in place.",
      "Recursively Quick Sort the left and right partitions in-place.",
    ],
    workedExample: "[10, 7, 8, 9, 1, 5] (pivot=5) → [1, 5, 8, 9, 10, 7] → pivot 5 locked at index 1!",
    clueWords: ["fastest in-memory sort", "in-place O(log n) stack", "k-th smallest (Quickselect)", "cache friendly"],
    commonTrap: "Picking the first or last element on an already-sorted array causes unbalanced partitions and O(n²) worst-case time!",
    recurrenceOrProof: "Balanced: T(n) = 2T(n/2) + O(n) = O(n log n). Worst-case skewed: T(n) = T(n-1) + O(n) = O(n²).",
    code: {
      python: `def quick_sort(arr, lo=0, hi=None):
    if hi is None: hi = len(arr) - 1
    if lo >= hi: return arr
    pivot, i = arr[hi], lo
    for j in range(lo, hi):
        if arr[j] <= pivot:
            arr[i], arr[j] = arr[j], arr[i]
            i += 1
    arr[i], arr[hi] = arr[hi], arr[i]
    quick_sort(arr, lo, i - 1)
    quick_sort(arr, i + 1, hi)
    return arr`,
      cpp: `int partition(vector<int>& a, int lo, int hi) {
    int pivot = a[hi], i = lo;
    for (int j = lo; j < hi; j++)
        if (a[j] <= pivot) swap(a[i++], a[j]);
    swap(a[i], a[hi]);
    return i;
}
void quickSort(vector<int>& a, int lo, int hi) {
    if (lo >= hi) return;
    int p = partition(a, lo, hi);
    quickSort(a, lo, p - 1);
    quickSort(a, p + 1, hi);
}`,
      java: `void quickSort(int[] a, int lo, int hi) {
    if (lo >= hi) return;
    int pivot = a[hi], i = lo;
    for (int j = lo; j < hi; j++) {
        if (a[j] <= pivot) { int t = a[i]; a[i] = a[j]; a[j] = t; i++; }
    }
    int t = a[i]; a[i] = a[hi]; a[hi] = t;
    quickSort(a, lo, i - 1);
    quickSort(a, i + 1, hi);
}`,
    },
    placementQuestions: [
      {
        question: "When does Quick Sort with a fixed last-element pivot hit its O(n²) worst case?",
        options: ["Randomly shuffled array", "Already sorted or reverse-sorted array", "Array of size power of 2", "Array with distinct primes"],
        correctIndex: 1,
        explanation: "On sorted or reverse-sorted inputs, the last element is always the max or min, producing (n-1, 0) splits every time.",
        companies: ["Amazon", "Adobe", "Goldman Sachs"],
      },
    ],
  },
  "binary-search": {
    coreSteps: [
      "Maintain search boundaries `low = 0` and `high = n - 1` on a sorted array.",
      "Probe `mid = low + (high - low) // 2` (avoids integer overflow in C++/Java!).",
      "Discard the half where the target cannot live; repeat until found or `low > high`.",
    ],
    workedExample: "Find 50 in [10, 20, 30, 40, 50, 60, 70] → mid=40 (<50) → low=4 → mid=60 (>50) → high=4 → mid=50 found!",
    clueWords: ["sorted array", "O(log n)", "monotonic predicate", "minimize the maximum", "first/last occurrence"],
    commonTrap: "Writing `low = mid` instead of `low = mid + 1` inside `while (low <= high)` causes an infinite loop!",
    recurrenceOrProof: "T(n) = T(n/2) + O(1) → Θ(log₂ n). Even 1 billion items take at most 30 comparisons!",
    code: {
      python: `def binary_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1`,
      cpp: `int binarySearch(const vector<int>& arr, int target) {
    int low = 0, high = (int)arr.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
      java: `int binarySearch(int[] arr, int target) {
    int low = 0, high = arr.length - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
    },
  },
  bfs: {
    coreSteps: [
      "Enqueue the starting vertex and mark it visited immediately.",
      "Dequeue the front vertex `u` from the FIFO queue.",
      "Visit every unvisited neighbor `v`, record `dist[v] = dist[u] + 1`, and enqueue `v`.",
    ],
    workedExample: "From A: Level 0 = {A}, Level 1 = {B, C}, Level 2 = {D, E}, Level 3 = {F}.",
    clueWords: ["fewest hops", "unweighted shortest path", "level-order", "grid minimum steps", "bipartite"],
    commonTrap: "Marking nodes visited on pop instead of push causes duplicate entries in the queue and blows up memory!",
    recurrenceOrProof: "Each vertex is enqueued once and every adjacency edge is inspected once -> Θ(V + E).",
    code: {
      python: `from collections import deque

def bfs(adj, start):
    dist = {start: 0}
    q = deque([start])
    while q:
        u = q.popleft()
        for v in adj[u]:
            if v not in dist:
                dist[v] = dist[u] + 1
                q.append(v)
    return dist`,
      cpp: `vector<int> bfs(const vector<vector<int>>& adj, int start) {
    vector<int> dist(adj.size(), -1);
    queue<int> q;
    dist[start] = 0; q.push(start);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : adj[u])
            if (dist[v] == -1) { dist[v] = dist[u] + 1; q.push(v); }
    }
    return dist;
}`,
      java: `int[] bfs(List<List<Integer>> adj, int start) {
    int[] dist = new int[adj.size()];
    Arrays.fill(dist, -1);
    Queue<Integer> q = new ArrayDeque<>();
    dist[start] = 0; q.add(start);
    while (!q.isEmpty()) {
        int u = q.poll();
        for (int v : adj.get(u))
            if (dist[v] == -1) { dist[v] = dist[u] + 1; q.add(v); }
    }
    return dist;
}`,
    },
  },
  dfs: {
    coreSteps: [
      "Mark the current vertex `u` as visited.",
      "Recursively dive into the first unvisited neighbor `v`.",
      "Backtrack to `u` once a branch finishes and explore remaining edges.",
    ],
    workedExample: "From A: A → B → D → F → backtrack → C → E.",
    clueWords: ["connected components", "cycle detection", "path existence", "topological order", "bridges"],
    commonTrap: "Using DFS to find shortest paths in an unweighted graph — DFS finds *a* path, not necessarily the shortest!",
    recurrenceOrProof: "Every vertex is visited once and every edge traversed at most twice (undirected) -> Θ(V + E).",
    code: {
      python: `def dfs(adj, u, visited=None):
    if visited is None: visited = set()
    visited.add(u)
    for v in adj[u]:
        if v not in visited:
            dfs(adj, v, visited)
    return visited`,
      cpp: `void dfs(const vector<vector<int>>& adj, int u, vector<bool>& vis) {
    vis[u] = true;
    for (int v : adj[u])
        if (!vis[v]) dfs(adj, v, vis);
}`,
      java: `void dfs(List<List<Integer>> adj, int u, boolean[] vis) {
    vis[u] = true;
    for (int v : adj.get(u))
        if (!vis[v]) dfs(adj, v, vis);
}`,
    },
  },
  dijkstra: {
    coreSteps: [
      "Set `dist[start] = 0`, all others `∞`, and push `(0, start)` into a min-heap.",
      "Pop the unsettled vertex `u` with the smallest tentative distance.",
      "Relax every outgoing edge `(u, v, w)`: if `dist[u] + w < dist[v]`, update and push `(dist[v], v)`.",
    ],
    workedExample: "A(0) → C(2) → D(5) → F(7) beats A→B(4)→D(9)!",
    clueWords: ["shortest path", "non-negative weights", "fastest route", "minimum network latency"],
    commonTrap: "Running Dijkstra on graphs with negative edge weights — once a node is settled, Dijkstra never re-checks it!",
    recurrenceOrProof: "At most E heap pushes and V heap pops -> O((V + E) log V) with a binary min-heap.",
    code: {
      python: `import heapq

def dijkstra(adj, start):
    dist = {start: 0}
    pq = [(0, start)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist.get(u, float('inf')): continue
        for v, w in adj[u]:
            if d + w < dist.get(v, float('inf')):
                dist[v] = d + w
                heapq.heappush(pq, (d + w, v))
    return dist`,
      cpp: `vector<int> dijkstra(const vector<vector<pair<int,int>>>& adj, int src) {
    vector<int> dist(adj.size(), INT_MAX);
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
    dist[src] = 0; pq.push({0, src});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u])
            if (d + w < dist[v]) { dist[v] = d + w; pq.push({dist[v], v}); }
    }
    return dist;
}`,
      java: `int[] dijkstra(List<List<int[]>> adj, int src) {
    int[] dist = new int[adj.size()];
    Arrays.fill(dist, Integer.MAX_VALUE);
    PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
    dist[src] = 0; pq.add(new int[]{0, src});
    while (!pq.isEmpty()) {
        int[] cur = pq.poll();
        if (cur[0] > dist[cur[1]]) continue;
        for (int[] e : adj.get(cur[1])) {
            if (cur[0] + e[1] < dist[e[0]]) {
                dist[e[0]] = cur[0] + e[1];
                pq.add(new int[]{dist[e[0]], e[0]});
            }
        }
    }
    return dist;
}`,
    },
  },
  "knapsack-01": {
    coreSteps: [
      "Define state `dp[i][w]` = max value using first `i` items within weight `w`.",
      "For each item, choose max of skipping it (`dp[i-1][w]`) or taking it (`val[i] + dp[i-1][w-wt[i]]`).",
      "Optimize space to a 1D array by iterating `w` BACKWARD from `W` down to `wt[i]`.",
    ],
    workedExample: "Items (w=1,v=15), (w=3,v=40), (w=4,v=50) with W=5 → take Item1 + Item3 = 65!",
    clueWords: ["indivisible items", "capacity / budget W", "maximum value", "subset partition"],
    commonTrap: "Iterating `w` forward in 1D DP turns 0/1 Knapsack into Unbounded Knapsack (reusing the same item multiple times!).",
    recurrenceOrProof: "dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w - wt[i]]) → Θ(nW) time, O(W) space.",
    code: {
      python: `def knapsack_01(weights, values, W):
    dp = [0] * (W + 1)
    for wt, val in zip(weights, values):
        for w in range(W, wt - 1, -1):
            dp[w] = max(dp[w], val + dp[w - wt])
    return dp[W]`,
      cpp: `int knapsack01(const vector<int>& wt, const vector<int>& val, int W) {
    vector<int> dp(W + 1, 0);
    for (int i = 0; i < (int)wt.size(); i++)
        for (int w = W; w >= wt[i]; w--)
            dp[w] = max(dp[w], val[i] + dp[w - wt[i]]);
    return dp[W];
}`,
      java: `int knapsack01(int[] wt, int[] val, int W) {
    int[] dp = new int[W + 1];
    for (int i = 0; i < wt.length; i++)
        for (int w = W; w >= wt[i]; w--)
            dp[w] = Math.max(dp[w], val[i] + dp[w - wt[i]]);
    return dp[W];
}`,
    },
  },
};
