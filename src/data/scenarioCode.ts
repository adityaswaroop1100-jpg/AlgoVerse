import type { ScenarioItem } from "./scenariosTypes";
import { COMPLETE_ALGO_CODE } from "./algorithmCompleteCode";

export interface ScenarioCodeBundle {
  python: string;
  cpp: string;
  java: string;
}

export function resolveScenarioAlgoSlug(scenario: ScenarioItem): string {
  const hay = `${scenario.technique} ${scenario.title} ${scenario.clues.join(" ")}`.toLowerCase();
  if (hay.includes("sliding window")) return "sliding-window";
  if (hay.includes("two pointer")) return "two-pointers";
  if (hay.includes("kadane") || hay.includes("maximum subarray")) return "kadanes-algorithm";
  if (hay.includes("dutch") || hay.includes("3-way") || hay.includes("sort colors")) return "dutch-national-flag";
  if (hay.includes("quickselect") || hay.includes("kth")) return "quickselect";
  if (hay.includes("binary search") || hay.includes("rotated") || hay.includes("peak")) return "binary-search";
  if (hay.includes("monotonic stack") || hay.includes("next greater") || hay.includes("histogram")) return "monotonic-stack";
  if (hay.includes("heap") || hay.includes("priority queue")) return "binary-heap";
  if (hay.includes("trie") || hay.includes("prefix tree")) return "trie";
  if (hay.includes("dijkstra")) return "dijkstra";
  if (hay.includes("bellman")) return "bellman-ford";
  if (hay.includes("floyd")) return "floyd-warshall";
  if (hay.includes("topological") || hay.includes("kahn") || hay.includes("course")) return "topological-sort";
  if (hay.includes("kruskal")) return "kruskal";
  if (hay.includes("prim")) return "prim";
  if (hay.includes("union") || hay.includes("disjoint")) return "union-find";
  if (hay.includes("bfs") || hay.includes("level order") || hay.includes("shortest")) return "bfs";
  if (hay.includes("dfs") || hay.includes("island") || hay.includes("cycle")) return "dfs";
  if (hay.includes("knapsack")) return "knapsack-01";
  if (hay.includes("coin")) return "coin-change";
  if (hay.includes("common subsequence") || hay.includes("lcs")) return "lcs";
  if (hay.includes("increasing subsequence") || hay.includes("lis")) return "lis";
  if (hay.includes("edit distance") || hay.includes("levenshtein")) return "edit-distance";
  if (hay.includes("matrix chain")) return "matrix-chain";
  if (hay.includes("fibonacci") || hay.includes("climb") || hay.includes("robber")) return "fibonacci-dp";
  if (hay.includes("queen")) return "n-queens";
  if (hay.includes("sudoku")) return "sudoku-solver";
  if (hay.includes("maze")) return "rat-in-a-maze";
  if (hay.includes("subset") || hay.includes("combination") || hay.includes("permutation") || hay.includes("backtrack")) return "subset-sum";
  if (hay.includes("kmp")) return "kmp";
  if (hay.includes("rabin")) return "rabin-karp";
  if (hay.includes("xor") || hay.includes("bit")) return "bit-manipulation";
  if (hay.includes("bst")) return "bst-ops";
  if (hay.includes("avl")) return "avl-rotations";
  if (hay.includes("tree") || hay.includes("inorder") || hay.includes("preorder")) return "tree-traversals";
  if (hay.includes("interval") || hay.includes("meeting") || hay.includes("activity")) return "activity-selection";
  if (hay.includes("huffman")) return "huffman-coding";
  if (hay.includes("job")) return "job-sequencing";

  switch (scenario.group) {
    case "arrays-and-hashing": return "hash-tables";
    case "strings": return "sliding-window";
    case "linked-lists": return "two-pointers";
    case "stack-queue-heap": return "monotonic-stack";
    case "trees": return "tree-traversals";
    case "graphs": return "bfs";
    case "dynamic-programming": return "knapsack-01";
    case "greedy-and-intervals": return "activity-selection";
    case "backtracking": return "subset-sum";
    case "searching-math-bits": return "binary-search";
    default: return "merge-sort";
  }
}

const HANDCRAFTED_CODE: Record<number, ScenarioCodeBundle> = {
  1: {
    python: `def two_sum(nums, target):
    seen = {}  # value -> index
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:
            return [seen[need], i]
        seen[x] = i
    return []`,
    cpp: `vector<int> twoSum(const vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < (int)nums.size(); i++) {
        int need = target - nums[i];
        if (seen.count(need)) return {seen[need], i};
        seen[nums[i]] = i;
    }
    return {};
}`,
    java: `int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int need = target - nums[i];
        if (seen.containsKey(need)) return new int[]{seen.get(need), i};
        seen.put(nums[i], i);
    }
    return new int[]{};
}`,
  },
  2: {
    python: `def three_sum(nums):
    nums.sort()
    res, n = [], len(nums)
    for i in range(n - 2):
        if i > 0 and nums[i] == nums[i - 1]: continue
        l, r = i + 1, n - 1
        while l < r:
            s = nums[i] + nums[l] + nums[r]
            if s == 0:
                res.append([nums[i], nums[l], nums[r]])
                while l < r and nums[l] == nums[l + 1]: l += 1
                while l < r and nums[r] == nums[r - 1]: r -= 1
                l += 1; r -= 1
            elif s < 0: l += 1
            else: r -= 1
    return res`,
    cpp: `vector<vector<int>> threeSum(vector<int>& a) {
    sort(a.begin(), a.end());
    vector<vector<int>> res;
    int n = a.size();
    for (int i = 0; i < n - 2; i++) {
        if (i > 0 && a[i] == a[i - 1]) continue;
        int l = i + 1, r = n - 1;
        while (l < r) {
            int s = a[i] + a[l] + a[r];
            if (s == 0) {
                res.push_back({a[i], a[l], a[r]});
                while (l < r && a[l] == a[l + 1]) l++;
                while (l < r && a[r] == a[r - 1]) r--;
                l++; r--;
            } else if (s < 0) l++;
            else r--;
        }
    }
    return res;
}`,
    java: `List<List<Integer>> threeSum(int[] a) {
    Arrays.sort(a);
    List<List<Integer>> res = new ArrayList<>();
    for (int i = 0; i < a.length - 2; i++) {
        if (i > 0 && a[i] == a[i - 1]) continue;
        int l = i + 1, r = a.length - 1;
        while (l < r) {
            int s = a[i] + a[l] + a[r];
            if (s == 0) {
                res.add(List.of(a[i], a[l], a[r]));
                while (l < r && a[l] == a[l + 1]) l++;
                while (l < r && a[r] == a[r - 1]) r--;
                l++; r--;
            } else if (s < 0) l++;
            else r--;
        }
    }
    return res;
}`,
  },
  3: {
    python: `def max_area(height):
    l, r, best = 0, len(height) - 1, 0
    while l < r:
        best = max(best, (r - l) * min(height[l], height[r]))
        if height[l] < height[r]: l += 1
        else: r -= 1
    return best`,
    cpp: `int maxArea(const vector<int>& h) {
    int l = 0, r = (int)h.size() - 1, best = 0;
    while (l < r) {
        best = max(best, (r - l) * min(h[l], h[r]));
        if (h[l] < h[r]) l++; else r--;
    }
    return best;
}`,
    java: `int maxArea(int[] h) {
    int l = 0, r = h.length - 1, best = 0;
    while (l < r) {
        best = Math.max(best, (r - l) * Math.min(h[l], h[r]));
        if (h[l] < h[r]) l++; else r--;
    }
    return best;
}`,
  },
  4: {
    python: `def max_subarray(nums):
    cur = best = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best`,
    cpp: `int maxSubArray(const vector<int>& nums) {
    int cur = nums[0], best = nums[0];
    for (int i = 1; i < (int)nums.size(); i++) {
        cur = max(nums[i], cur + nums[i]);
        best = max(best, cur);
    }
    return best;
}`,
    java: `int maxSubArray(int[] nums) {
    int cur = nums[0], best = nums[0];
    for (int i = 1; i < nums.length; i++) {
        cur = Math.max(nums[i], cur + nums[i]);
        best = Math.max(best, cur);
    }
    return best;
}`,
  },
  5: {
    python: `def majority_element(nums):
    cand, count = None, 0
    for x in nums:
        if count == 0: cand = x
        count += 1 if x == cand else -1
    return cand`,
    cpp: `int majorityElement(const vector<int>& nums) {
    int cand = 0, count = 0;
    for (int x : nums) {
        if (count == 0) cand = x;
        count += (x == cand) ? 1 : -1;
    }
    return cand;
}`,
    java: `int majorityElement(int[] nums) {
    int cand = 0, count = 0;
    for (int x : nums) {
        if (count == 0) cand = x;
        count += (x == cand) ? 1 : -1;
    }
    return cand;
}`,
  },
  15: {
    python: `def subarray_sum(nums, k):
    counts = {0: 1}
    prefix = ans = 0
    for x in nums:
        prefix += x
        ans += counts.get(prefix - k, 0)
        counts[prefix] = counts.get(prefix, 0) + 1
    return ans`,
    cpp: `int subarraySum(const vector<int>& nums, int k) {
    unordered_map<int, int> counts{{0, 1}};
    int prefix = 0, ans = 0;
    for (int x : nums) {
        prefix += x;
        ans += counts[prefix - k];
        counts[prefix]++;
    }
    return ans;
}`,
    java: `int subarraySum(int[] nums, int k) {
    Map<Integer, Integer> counts = new HashMap<>();
    counts.put(0, 1);
    int prefix = 0, ans = 0;
    for (int x : nums) {
        prefix += x;
        ans += counts.getOrDefault(prefix - k, 0);
        counts.merge(prefix, 1, Integer::sum);
    }
    return ans;
}`,
  },
  19: {
    python: `def length_of_longest_substring(s):
    last, left, best = {}, 0, 0
    for right, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1
        last[ch] = right
        best = max(best, right - left + 1)
    return best`,
    cpp: `int lengthOfLongestSubstring(const string& s) {
    unordered_map<char, int> last;
    int left = 0, best = 0;
    for (int right = 0; right < (int)s.size(); right++) {
        if (last.count(s[right]) && last[s[right]] >= left)
            left = last[s[right]] + 1;
        last[s[right]] = right;
        best = max(best, right - left + 1);
    }
    return best;
}`,
    java: `int lengthOfLongestSubstring(String s) {
    Map<Character, Integer> last = new HashMap<>();
    int left = 0, best = 0;
    for (int right = 0; right < s.length(); right++) {
        char ch = s.charAt(right);
        if (last.containsKey(ch) && last.get(ch) >= left)
            left = last.get(ch) + 1;
        last.put(ch, right);
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
  },
  23: {
    python: `def is_valid(s):
    pairs = {')': '(', ']': '[', '}': '{'}
    stack = []
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)
    return not stack`,
    cpp: `bool isValid(const string& s) {
    unordered_map<char, char> p{{')','('},{']','['},{'}','{'}};
    stack<char> st;
    for (char c : s) {
        if (p.count(c)) {
            if (st.empty() || st.top() != p[c]) return false;
            st.pop();
        } else st.push(c);
    }
    return st.empty();
}`,
    java: `boolean isValid(String s) {
    Deque<Character> st = new ArrayDeque<>();
    for (char c : s.toCharArray()) {
        if (c == '(') st.push(')');
        else if (c == '[') st.push(']');
        else if (c == '{') st.push('}');
        else if (st.isEmpty() || st.pop() != c) return false;
    }
    return st.isEmpty();
}`,
  },
  30: {
    python: `def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False`,
    cpp: `bool hasCycle(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}`,
    java: `boolean hasCycle(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) return true;
    }
    return false;
}`,
  },
  32: {
    python: `def reverse_list(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev, curr = curr, nxt
    return prev`,
    cpp: `ListNode* reverseList(ListNode* head) {
    ListNode *prev = nullptr, *curr = head;
    while (curr) {
        ListNode* nxt = curr->next;
        curr->next = prev;
        prev = curr; curr = nxt;
    }
    return prev;
}`,
    java: `ListNode reverseList(ListNode head) {
    ListNode prev = null, curr = head;
    while (curr != null) {
        ListNode nxt = curr.next;
        curr.next = prev;
        prev = curr; curr = nxt;
    }
    return prev;
}`,
  },
  44: {
    python: `def next_greater(nums):
    ans, stack = [-1] * len(nums), []
    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] < x:
            ans[stack.pop()] = x
        stack.append(i)
    return ans`,
    cpp: `vector<int> nextGreater(const vector<int>& a) {
    vector<int> ans(a.size(), -1);
    stack<int> st;
    for (int i = 0; i < (int)a.size(); i++) {
        while (!st.empty() && a[st.top()] < a[i]) {
            ans[st.top()] = a[i]; st.pop();
        }
        st.push(i);
    }
    return ans;
}`,
    java: `int[] nextGreater(int[] a) {
    int[] ans = new int[a.length];
    Arrays.fill(ans, -1);
    Deque<Integer> st = new ArrayDeque<>();
    for (int i = 0; i < a.length; i++) {
        while (!st.isEmpty() && a[st.peek()] < a[i]) ans[st.pop()] = a[i];
        st.push(i);
    }
    return ans;
}`,
  },
  75: {
    python: `import heapq

def network_delay_time(adj, n, src):
    dist = {src: 0}
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist.get(u, float('inf')): continue
        for v, w in adj[u]:
            if d + w < dist.get(v, float('inf')):
                dist[v] = d + w
                heapq.heappush(pq, (d + w, v))
    return max(dist.values()) if len(dist) == n else -1`,
    cpp: `int networkDelayTime(const vector<vector<pair<int,int>>>& adj, int n, int src) {
    vector<int> dist(n, INT_MAX);
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
    dist[src] = 0; pq.push({0, src});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u])
            if (d + w < dist[v]) { dist[v] = d + w; pq.push({dist[v], v}); }
    }
    int ans = *max_element(dist.begin(), dist.end());
    return ans == INT_MAX ? -1 : ans;
}`,
    java: `int networkDelayTime(List<List<int[]>> adj, int n, int src) {
    int[] dist = new int[n];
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
    int ans = Arrays.stream(dist).max().getAsInt();
    return ans == Integer.MAX_VALUE ? -1 : ans;
}`,
  },
  82: {
    python: `def coin_change(coins, amount):
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return -1 if dp[amount] == float('inf') else dp[amount]`,
    cpp: `int coinChange(const vector<int>& coins, int amount) {
    vector<int> dp(amount + 1, amount + 1);
    dp[0] = 0;
    for (int a = 1; a <= amount; a++)
        for (int c : coins)
            if (c <= a) dp[a] = min(dp[a], dp[a - c] + 1);
    return dp[amount] > amount ? -1 : dp[amount];
}`,
    java: `int coinChange(int[] coins, int amount) {
    int[] dp = new int[amount + 1];
    Arrays.fill(dp, amount + 1);
    dp[0] = 0;
    for (int a = 1; a <= amount; a++)
        for (int c : coins)
            if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);
    return dp[amount] > amount ? -1 : dp[amount];
}`,
  },
  102: {
    python: `def solve_n_queens(n):
    cols, d1, d2, res = set(), set(), set(), []
    board = [['.'] * n for _ in range(n)]
    def backtrack(r):
        if r == n:
            res.append([''.join(row) for row in board]); return
        for c in range(n):
            if c in cols or (r - c) in d1 or (r + c) in d2: continue
            cols.add(c); d1.add(r - c); d2.add(r + c); board[r][c] = 'Q'
            backtrack(r + 1)
            cols.remove(c); d1.remove(r - c); d2.remove(r + c); board[r][c] = '.'
    backtrack(0)
    return res`,
    cpp: `void backtrack(int r, int n, vector<string>& b, vector<bool>& col,
               vector<bool>& d1, vector<bool>& d2, vector<vector<string>>& res) {
    if (r == n) { res.push_back(b); return; }
    for (int c = 0; c < n; c++) {
        if (col[c] || d1[r - c + n] || d2[r + c]) continue;
        col[c] = d1[r - c + n] = d2[r + c] = true; b[r][c] = 'Q';
        backtrack(r + 1, n, b, col, d1, d2, res);
        col[c] = d1[r - c + n] = d2[r + c] = false; b[r][c] = '.';
    }
}`,
    java: `void backtrack(int r, int n, char[][] b, boolean[] col, boolean[] d1, boolean[] d2, List<List<String>> res) {
    if (r == n) { /* record board */ return; }
    for (int c = 0; c < n; c++) {
        if (col[c] || d1[r - c + n] || d2[r + c]) continue;
        col[c] = d1[r - c + n] = d2[r + c] = true; b[r][c] = 'Q';
        backtrack(r + 1, n, b, col, d1, d2, res);
        col[c] = d1[r - c + n] = d2[r + c] = false; b[r][c] = '.';
    }
}`,
  },
  106: {
    python: `def ship_within_days(weights, days):
    lo, hi = max(weights), sum(weights)
    def feasible(cap):
        used, cur = 1, 0
        for w in weights:
            if cur + w > cap:
                used += 1; cur = 0
            cur += w
        return used <= days
    while lo < hi:
        mid = (lo + hi) // 2
        if feasible(mid): hi = mid
        else: lo = mid + 1
    return lo`,
    cpp: `int shipWithinDays(const vector<int>& w, int days) {
    int lo = *max_element(w.begin(), w.end());
    int hi = accumulate(w.begin(), w.end(), 0);
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2, used = 1, cur = 0;
        for (int x : w) {
            if (cur + x > mid) { used++; cur = 0; }
            cur += x;
        }
        if (used <= days) hi = mid; else lo = mid + 1;
    }
    return lo;
}`,
    java: `int shipWithinDays(int[] w, int days) {
    int lo = 0, hi = 0;
    for (int x : w) { lo = Math.max(lo, x); hi += x; }
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2, used = 1, cur = 0;
        for (int x : w) {
            if (cur + x > mid) { used++; cur = 0; }
            cur += x;
        }
        if (used <= days) hi = mid; else lo = mid + 1;
    }
    return lo;
}`,
  },
};

export function getScenarioCode(scenario: ScenarioItem): ScenarioCodeBundle {
  if (HANDCRAFTED_CODE[scenario.id]) {
    return HANDCRAFTED_CODE[scenario.id];
  }

  const matchedSlug = resolveScenarioAlgoSlug(scenario);
  const complete = COMPLETE_ALGO_CODE[matchedSlug];
  if (complete) {
    const pyHeader = `# Scenario #${scenario.id}: ${scenario.title}\n# Pattern: ${scenario.technique} | Target Cost: ${scenario.cost}\n# Watch out: ${scenario.watchOut}\n\n`;
    const cHeader = `// Scenario #${scenario.id}: ${scenario.title}\n// Pattern: ${scenario.technique} | Target Cost: ${scenario.cost}\n// Watch out: ${scenario.watchOut}\n\n`;
    return {
      python: `${pyHeader}${complete.python}`,
      cpp: `${cHeader}${complete.cpp}`,
      java: `${cHeader}${complete.java}`,
    };
  }

  const fnName = scenario.slug.replace(/-/g, "_");
  const camelName = scenario.slug.replace(/-([a-z0-9])/g, (_, ch: string) =>
    ch.toUpperCase()
  );
  const pySteps = scenario.steps
    .map((s, i) => `    # Step ${i + 1}: ${s}`)
    .join("\n");
  const cSteps = scenario.steps
    .map((s, i) => `    // Step ${i + 1}: ${s}`)
    .join("\n");

  return {
    python: `# #${scenario.id} ${scenario.title}
# Technique: ${scenario.technique} | Cost: ${scenario.cost}
def ${fnName}(data):
${pySteps}
    # Watch out: ${scenario.watchOut}
    return result`,
    cpp: `// #${scenario.id} ${scenario.title}
// Technique: ${scenario.technique} | Cost: ${scenario.cost}
auto ${camelName}(const auto& data) {
${cSteps}
    // Watch out: ${scenario.watchOut}
}`,
    java: `// #${scenario.id} ${scenario.title}
// Technique: ${scenario.technique} | Cost: ${scenario.cost}
public Object ${camelName}(Object data) {
${cSteps}
    // Watch out: ${scenario.watchOut}
    return result;
}`,
  };
}
