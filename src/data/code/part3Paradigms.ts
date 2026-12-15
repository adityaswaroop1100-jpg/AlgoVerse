import type { AlgoCodeBundle } from "./part1Basics";

export const PART3_PARADIGMS_CODE: Record<string, AlgoCodeBundle> = {
  "fibonacci-dp": {
    python: `def fib(n):
    if n <= 1:
        return n
    prev2, prev1 = 0, 1
    for _ in range(2, n + 1):
        prev2, prev1 = prev1, prev2 + prev1
    return prev1

if __name__ == "__main__":
    print("F(10):", fib(10))`,
    cpp: `#include <iostream>
using namespace std;

long long fib(int n) {
    if (n <= 1) return n;
    long long prev2 = 0, prev1 = 1;
    for (int i = 2; i <= n; i++) {
        long long cur = prev2 + prev1;
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}

int main() {
    cout << "F(10): " << fib(10) << endl;
    return 0;
}`,
    java: `public class Main {
    static long fib(int n) {
        if (n <= 1) return n;
        long prev2 = 0, prev1 = 1;
        for (int i = 2; i <= n; i++) {
            long cur = prev2 + prev1;
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }

    public static void main(String[] args) {
        System.out.println("F(10): " + fib(10));
    }
}`,
  },

  "knapsack-01": {
    python: `def knapsack_01(weights, values, capacity):
    dp = [0] * (capacity + 1)
    # Iterate capacity backwards so each item is used at most once
    for w, v in zip(weights, values):
        for c in range(capacity, w - 1, -1):
            dp[c] = max(dp[c], v + dp[c - w])
    return dp[capacity]

if __name__ == "__main__":
    print("Max value:", knapsack_01([1, 3, 4, 5], [1, 4, 5, 7], 7))`,
    cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int knapsack01(const vector<int>& wt, const vector<int>& val, int W) {
    vector<int> dp(W + 1, 0);
    for (int i = 0; i < (int)wt.size(); i++) {
        for (int c = W; c >= wt[i]; c--) {
            dp[c] = max(dp[c], val[i] + dp[c - wt[i]]);
        }
    }
    return dp[W];
}

int main() {
    cout << "Max value: " << knapsack01({1, 3, 4, 5}, {1, 4, 5, 7}, 7) << endl;
    return 0;
}`,
    java: `public class Main {
    static int knapsack01(int[] wt, int[] val, int W) {
        int[] dp = new int[W + 1];
        for (int i = 0; i < wt.length; i++) {
            for (int c = W; c >= wt[i]; c--) {
                dp[c] = Math.max(dp[c], val[i] + dp[c - wt[i]]);
            }
        }
        return dp[W];
    }

    public static void main(String[] args) {
        System.out.println("Max value: " + knapsack01(new int[]{1, 3, 4, 5}, new int[]{1, 4, 5, 7}, 7));
    }
}`,
  },

  lcs: {
    python: `def lcs(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = 1 + dp[i - 1][j - 1]
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]

if __name__ == "__main__":
    print("LCS length:", lcs("ABCBDAB", "BDCABA"))`,
    cpp: `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int lcs(const string& a, const string& b) {
    int m = a.size(), n = b.size();
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            dp[i][j] = (a[i - 1] == b[j - 1]) ? 1 + dp[i - 1][j - 1] : max(dp[i - 1][j], dp[i][j - 1]);
    return dp[m][n];
}

int main() {
    cout << "LCS length: " << lcs("ABCBDAB", "BDCABA") << endl;
    return 0;
}`,
    java: `public class Main {
    static int lcs(String a, String b) {
        int m = a.length(), n = b.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 1; i <= m; i++)
            for (int j = 1; j <= n; j++)
                dp[i][j] = (a.charAt(i - 1) == b.charAt(j - 1))
                    ? 1 + dp[i - 1][j - 1]
                    : Math.max(dp[i - 1][j], dp[i][j - 1]);
        return dp[m][n];
    }

    public static void main(String[] args) {
        System.out.println("LCS length: " + lcs("ABCBDAB", "BDCABA"));
    }
}`,
  },

  lis: {
    python: `import bisect

def lis_length(nums):
    tails = []  # tails[k] = smallest tail of any LIS of length k + 1
    for x in nums:
        pos = bisect.bisect_left(tails, x)
        if pos == len(tails):
            tails.append(x)
        else:
            tails[pos] = x
    return len(tails)

if __name__ == "__main__":
    print("LIS length:", lis_length([10, 9, 2, 5, 3, 7, 101, 18]))`,
    cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int lisLength(const vector<int>& nums) {
    vector<int> tails;
    for (int x : nums) {
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    return tails.size();
}

int main() {
    cout << "LIS length: " << lisLength({10, 9, 2, 5, 3, 7, 101, 18}) << endl;
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    static int lisLength(int[] nums) {
        List<Integer> tails = new ArrayList<>();
        for (int x : nums) {
            int idx = Collections.binarySearch(tails, x);
            if (idx < 0) idx = -(idx + 1);
            if (idx == tails.size()) tails.add(x);
            else tails.set(idx, x);
        }
        return tails.size();
    }

    public static void main(String[] args) {
        System.out.println("LIS length: " + lisLength(new int[]{10, 9, 2, 5, 3, 7, 101, 18}));
    }
}`,
  },

  "edit-distance": {
    python: `def edit_distance(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1): dp[i][0] = i
    for j in range(n + 1): dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
    return dp[m][n]

if __name__ == "__main__":
    print("Min edits:", edit_distance("horse", "ros"))`,
    cpp: `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int editDistance(const string& a, const string& b) {
    int m = a.size(), n = b.size();
    vector<vector<int>> dp(m + 1, vector<int>(n + 1));
    for (int i = 0; i <= m; i++) dp[i][0] = i;
    for (int j = 0; j <= n; j++) dp[0][j] = j;
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            dp[i][j] = (a[i - 1] == b[j - 1])
                ? dp[i - 1][j - 1]
                : 1 + min({dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]});
    return dp[m][n];
}

int main() {
    cout << "Min edits: " << editDistance("horse", "ros") << endl;
    return 0;
}`,
    java: `public class Main {
    static int editDistance(String a, String b) {
        int m = a.length(), n = b.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) dp[i][0] = i;
        for (int j = 0; j <= n; j++) dp[0][j] = j;
        for (int i = 1; i <= m; i++)
            for (int j = 1; j <= n; j++)
                dp[i][j] = (a.charAt(i - 1) == b.charAt(j - 1))
                    ? dp[i - 1][j - 1]
                    : 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));
        return dp[m][n];
    }

    public static void main(String[] args) {
        System.out.println("Min edits: " + editDistance("horse", "ros"));
    }
}`,
  },

  "matrix-chain": {
    python: `def matrix_chain_order(dims):
    n = len(dims) - 1
    dp = [[0] * n for _ in range(n)]
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            dp[i][j] = float("inf")
            for k in range(i, j):
                cost = dp[i][k] + dp[k + 1][j] + dims[i] * dims[k + 1] * dims[j + 1]
                dp[i][j] = min(dp[i][j], cost)
    return dp[0][n - 1]

if __name__ == "__main__":
    print("Min multiplications:", matrix_chain_order([10, 30, 5, 60]))`,
    cpp: `#include <iostream>
#include <vector>
#include <climits>
#include <algorithm>
using namespace std;

int matrixChainOrder(const vector<int>& dims) {
    int n = (int)dims.size() - 1;
    vector<vector<int>> dp(n, vector<int>(n, 0));
    for (int len = 2; len <= n; len++) {
        for (int i = 0; i <= n - len; i++) {
            int j = i + len - 1;
            dp[i][j] = INT_MAX;
            for (int k = i; k < j; k++) {
                dp[i][j] = min(dp[i][j], dp[i][k] + dp[k + 1][j] + dims[i] * dims[k + 1] * dims[j + 1]);
            }
        }
    }
    return dp[0][n - 1];
}

int main() {
    cout << "Min multiplications: " << matrixChainOrder({10, 30, 5, 60}) << endl;
    return 0;
}`,
    java: `public class Main {
    static int matrixChainOrder(int[] dims) {
        int n = dims.length - 1;
        int[][] dp = new int[n][n];
        for (int len = 2; len <= n; len++) {
            for (int i = 0; i <= n - len; i++) {
                int j = i + len - 1;
                dp[i][j] = Integer.MAX_VALUE;
                for (int k = i; k < j; k++) {
                    dp[i][j] = Math.min(dp[i][j], dp[i][k] + dp[k + 1][j] + dims[i] * dims[k + 1] * dims[j + 1]);
                }
            }
        }
        return dp[0][n - 1];
    }

    public static void main(String[] args) {
        System.out.println("Min multiplications: " + matrixChainOrder(new int[]{10, 30, 5, 60}));
    }
}`,
  },

  "coin-change": {
    python: `def coin_change(coins, amount):
    dp = [float("inf")] * (amount + 1)
    dp[0] = 0
    for coin in coins:
        for x in range(coin, amount + 1):
            dp[x] = min(dp[x], dp[x - coin] + 1)
    return dp[amount] if dp[amount] != float("inf") else -1

if __name__ == "__main__":
    print("Min coins:", coin_change([1, 2, 5], 11))`,
    cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int coinChange(const vector<int>& coins, int amount) {
    vector<int> dp(amount + 1, amount + 1);
    dp[0] = 0;
    for (int c : coins)
        for (int x = c; x <= amount; x++)
            dp[x] = min(dp[x], dp[x - c] + 1);
    return dp[amount] > amount ? -1 : dp[amount];
}

int main() {
    cout << "Min coins: " << coinChange({1, 2, 5}, 11) << endl;
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    static int coinChange(int[] coins, int amount) {
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);
        dp[0] = 0;
        for (int c : coins)
            for (int x = c; x <= amount; x++)
                dp[x] = Math.min(dp[x], dp[x - c] + 1);
        return dp[amount] > amount ? -1 : dp[amount];
    }

    public static void main(String[] args) {
        System.out.println("Min coins: " + coinChange(new int[]{1, 2, 5}, 11));
    }
}`,
  },

  "kadanes-algorithm": {
    python: `def max_subarray(nums):
    curr = best = nums[0]
    for x in nums[1:]:
        curr = max(x, curr + x)  # Extend or start fresh at x
        best = max(best, curr)
    return best

if __name__ == "__main__":
    print("Max subarray sum:", max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]))`,
    cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int maxSubarray(const vector<int>& nums) {
    int curr = nums[0], best = nums[0];
    for (int i = 1; i < (int)nums.size(); i++) {
        curr = max(nums[i], curr + nums[i]);
        best = max(best, curr);
    }
    return best;
}

int main() {
    cout << "Max sum: " << maxSubarray({-2, 1, -3, 4, -1, 2, 1, -5, 4}) << endl;
    return 0;
}`,
    java: `public class Main {
    static int maxSubarray(int[] nums) {
        int curr = nums[0], best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            curr = Math.max(nums[i], curr + nums[i]);
            best = Math.max(best, curr);
        }
        return best;
    }

    public static void main(String[] args) {
        System.out.println("Max sum: " + maxSubarray(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}));
    }
}`,
  },

  "activity-selection": {
    python: `def select_activities(intervals):
    # Sort by earliest finish time
    intervals.sort(key=lambda x: x[1])
    chosen = []
    last_end = float("-inf")
    for start, end in intervals:
        if start >= last_end:
            chosen.append((start, end))
            last_end = end
    return chosen

if __name__ == "__main__":
    print("Chosen:", select_activities([(1, 4), (3, 5), (0, 6), (5, 7), (8, 9), (5, 9)]))`,
    cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int maxActivities(vector<pair<int, int>> intervals) {
    sort(intervals.begin(), intervals.end(), [](auto& a, auto& b) { return a.second < b.second; });
    int count = 0, lastEnd = -1e9;
    for (auto [s, e] : intervals) {
        if (s >= lastEnd) { count++; lastEnd = e; }
    }
    return count;
}

int main() {
    cout << "Max activities: " << maxActivities({{1, 4}, {3, 5}, {0, 6}, {5, 7}, {8, 9}}) << endl;
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    static int maxActivities(int[][] intervals) {
        Arrays.sort(intervals, Comparator.comparingInt(a -> a[1]));
        int count = 0, lastEnd = Integer.MIN_VALUE;
        for (int[] iv : intervals) {
            if (iv[0] >= lastEnd) { count++; lastEnd = iv[1]; }
        }
        return count;
    }

    public static void main(String[] args) {
        System.out.println("Max activities: " + maxActivities(new int[][]{{1, 4}, {3, 5}, {5, 7}, {8, 9}}));
    }
}`,
  },

  "huffman-coding": {
    python: `import heapq

def huffman_codes(freqs):
    heap = [[w, [ch, ""]] for ch, w in freqs.items()]
    heapq.heapify(heap)
    while len(heap) > 1:
        lo = heapq.heappop(heap)
        hi = heapq.heappop(heap)
        for pair in lo[1:]: pair[1] = "0" + pair[1]
        for pair in hi[1:]: pair[1] = "1" + pair[1]
        heapq.heappush(heap, [lo[0] + hi[0]] + lo[1:] + hi[1:])
    return dict(sorted(heap[0][1:]))

if __name__ == "__main__":
    print("Codes:", huffman_codes({"a": 5, "b": 9, "c": 12, "d": 13, "e": 16, "f": 45}))`,
    cpp: `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int huffmanTotalCost(const vector<int>& freqs) {
    priority_queue<int, vector<int>, greater<int>> pq(freqs.begin(), freqs.end());
    int totalBits = 0;
    while (pq.size() > 1) {
        int a = pq.top(); pq.pop();
        int b = pq.top(); pq.pop();
        totalBits += a + b;
        pq.push(a + b);
    }
    return totalBits;
}

int main() {
    cout << "Encoded bits: " << huffmanTotalCost({5, 9, 12, 13, 16, 45}) << endl;
    return 0;
}`,
    java: `import java.util.PriorityQueue;

public class Main {
    static int huffmanTotalCost(int[] freqs) {
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        for (int f : freqs) pq.add(f);
        int totalBits = 0;
        while (pq.size() > 1) {
            int sum = pq.poll() + pq.poll();
            totalBits += sum;
            pq.add(sum);
        }
        return totalBits;
    }

    public static void main(String[] args) {
        System.out.println("Encoded bits: " + huffmanTotalCost(new int[]{5, 9, 12, 13, 16, 45}));
    }
}`,
  },

  "fractional-knapsack": {
    python: `def fractional_knapsack(items, capacity):
    # items = [(value, weight), ...] sorted by value/weight ratio descending
    items.sort(key=lambda x: x[0] / x[1], reverse=True)
    total_val = 0.0
    for val, wt in items:
        if capacity == 0:
            break
        take = min(wt, capacity)
        total_val += take * (val / wt)
        capacity -= take
    return total_val

if __name__ == "__main__":
    print("Max value:", fractional_knapsack([(60, 10), (100, 20), (120, 30)], 50))`,
    cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

double fractionalKnapsack(vector<pair<double, double>> items, double cap) {
    sort(items.begin(), items.end(), [](auto& a, auto& b) {
        return (a.first / a.second) > (b.first / b.second);
    });
    double total = 0.0;
    for (auto [v, w] : items) {
        double take = min(w, cap);
        total += take * (v / w);
        cap -= take;
    }
    return total;
}

int main() {
    cout << "Max value: " << fractionalKnapsack({{60, 10}, {100, 20}, {120, 30}}, 50) << endl;
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    static double fractionalKnapsack(double[][] items, double cap) {
        Arrays.sort(items, (a, b) -> Double.compare(b[0] / b[1], a[0] / a[1]));
        double total = 0.0;
        for (double[] it : items) {
            double take = Math.min(it[1], cap);
            total += take * (it[0] / it[1]);
            cap -= take;
        }
        return total;
    }

    public static void main(String[] args) {
        System.out.println("Max value: " + fractionalKnapsack(new double[][]{{60, 10}, {100, 20}, {120, 30}}, 50));
    }
}`,
  },

  "job-sequencing": {
    python: `def job_sequencing(jobs):
    # jobs = [(id, deadline, profit)]
    jobs.sort(key=lambda j: j[2], reverse=True)
    max_d = max(j[1] for j in jobs)
    slots = [None] * (max_d + 1)
    profit = 0
    for jid, d, p in jobs:
        for t in range(d, 0, -1):
            if slots[t] is None:
                slots[t] = jid
                profit += p
                break
    return profit, [s for s in slots[1:] if s]

if __name__ == "__main__":
    print("Result:", job_sequencing([("J1", 2, 100), ("J2", 1, 19), ("J3", 2, 27), ("J4", 1, 25), ("J5", 3, 15)]))`,
    cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int jobSequencing(vector<pair<int, int>> jobs) {
    // {profit, deadline}
    sort(jobs.rbegin(), jobs.rend());
    int maxD = 0;
    for (auto [p, d] : jobs) maxD = max(maxD, d);
    vector<bool> used(maxD + 1, false);
    int profit = 0;
    for (auto [p, d] : jobs) {
        for (int t = d; t >= 1; t--) {
            if (!used[t]) { used[t] = true; profit += p; break; }
        }
    }
    return profit;
}

int main() {
    cout << "Max profit: " << jobSequencing({{100, 2}, {19, 1}, {27, 2}, {25, 1}, {15, 3}}) << endl;
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    static int jobSequencing(int[][] jobs) {
        Arrays.sort(jobs, (a, b) -> Integer.compare(b[1], a[1])); // {deadline, profit}
        int maxD = 0;
        for (int[] j : jobs) maxD = Math.max(maxD, j[0]);
        boolean[] used = new boolean[maxD + 1];
        int profit = 0;
        for (int[] j : jobs) {
            for (int t = j[0]; t >= 1; t--) {
                if (!used[t]) { used[t] = true; profit += j[1]; break; }
            }
        }
        return profit;
    }

    public static void main(String[] args) {
        System.out.println("Max profit: " + jobSequencing(new int[][]{{2, 100}, {1, 19}, {2, 27}, {1, 25}, {3, 15}}));
    }
}`,
  },

  "n-queens": {
    python: `def solve_n_queens(n):
    solutions = []
    cols, diag1, diag2 = set(), set(), set()
    board = [["."] * n for _ in range(n)]

    def backtrack(r):
        if r == n:
            solutions.append(["".join(row) for row in board])
            return
        for c in range(n):
            if c in cols or (r - c) in diag1 or (r + c) in diag2:
                continue
            cols.add(c); diag1.add(r - c); diag2.add(r + c)
            board[r][c] = "Q"
            backtrack(r + 1)
            board[r][c] = "."
            cols.remove(c); diag1.remove(r - c); diag2.remove(r + c)

    backtrack(0)
    return solutions

if __name__ == "__main__":
    print("4-Queens solutions:", len(solve_n_queens(4)))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

void solve(int r, int n, vector<int>& cols, vector<int>& d1, vector<int>& d2, int& count) {
    if (r == n) { count++; return; }
    for (int c = 0; c < n; c++) {
        if (cols[c] || d1[r - c + n] || d2[r + c]) continue;
        cols[c] = d1[r - c + n] = d2[r + c] = 1;
        solve(r + 1, n, cols, d1, d2, count);
        cols[c] = d1[r - c + n] = d2[r + c] = 0;
    }
}

int main() {
    int n = 4, count = 0;
    vector<int> cols(n, 0), d1(2 * n, 0), d2(2 * n, 0);
    solve(0, n, cols, d1, d2, count);
    cout << "4-Queens solutions: " << count << endl;
    return 0;
}`,
    java: `public class Main {
    static int count = 0;
    static void solve(int r, int n, boolean[] cols, boolean[] d1, boolean[] d2) {
        if (r == n) { count++; return; }
        for (int c = 0; c < n; c++) {
            if (cols[c] || d1[r - c + n] || d2[r + c]) continue;
            cols[c] = d1[r - c + n] = d2[r + c] = true;
            solve(r + 1, n, cols, d1, d2);
            cols[c] = d1[r - c + n] = d2[r + c] = false;
        }
    }

    public static void main(String[] args) {
        int n = 4;
        solve(0, n, new boolean[n], new boolean[2 * n], new boolean[2 * n]);
        System.out.println("4-Queens solutions: " + count);
    }
}`,
  },

  "sudoku-solver": {
    python: `def solve_sudoku(board):
    for r in range(9):
        for c in range(9):
            if board[r][c] == ".":
                for ch in "123456789":
                    if valid(board, r, c, ch):
                        board[r][c] = ch
                        if solve_sudoku(board):
                            return True
                        board[r][c] = "."
                return False
    return True

def valid(b, r, c, ch):
    br, bc = 3 * (r // 3), 3 * (c // 3)
    for i in range(9):
        if b[r][i] == ch or b[i][c] == ch or b[br + i // 3][bc + i % 3] == ch:
            return False
    return True

if __name__ == "__main__":
    print("Sudoku solver ready (backtracks on '.')")`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

bool isValid(vector<vector<char>>& b, int r, int c, char ch) {
    for (int i = 0; i < 9; i++) {
        if (b[r][i] == ch || b[i][c] == ch || b[3 * (r / 3) + i / 3][3 * (c / 3) + i % 3] == ch)
            return false;
    }
    return true;
}

bool solveSudoku(vector<vector<char>>& b) {
    for (int r = 0; r < 9; r++)
        for (int c = 0; c < 9; c++)
            if (b[r][c] == '.') {
                for (char ch = '1'; ch <= '9'; ch++) {
                    if (isValid(b, r, c, ch)) {
                        b[r][c] = ch;
                        if (solveSudoku(b)) return true;
                        b[r][c] = '.';
                    }
                }
                return false;
            }
    return true;
}

int main() {
    cout << "Sudoku solver compiled." << endl;
    return 0;
}`,
    java: `public class Main {
    static boolean isValid(char[][] b, int r, int c, char ch) {
        for (int i = 0; i < 9; i++) {
            if (b[r][i] == ch || b[i][c] == ch || b[3 * (r / 3) + i / 3][3 * (c / 3) + i % 3] == ch)
                return false;
        }
        return true;
    }

    static boolean solveSudoku(char[][] b) {
        for (int r = 0; r < 9; r++)
            for (int c = 0; c < 9; c++)
                if (b[r][c] == '.') {
                    for (char ch = '1'; ch <= '9'; ch++) {
                        if (isValid(b, r, c, ch)) {
                            b[r][c] = ch;
                            if (solveSudoku(b)) return true;
                            b[r][c] = '.';
                        }
                    }
                    return false;
                }
        return true;
    }

    public static void main(String[] args) {
        System.out.println("Sudoku solver compiled.");
    }
}`,
  },

  "subset-sum": {
    python: `def subset_sum(nums, target):
    res = []
    def dfs(idx, cur_sum, path):
        if cur_sum == target:
            res.append(path[:])
            return
        if idx == len(nums) or cur_sum > target:
            return
        # Include nums[idx]
        dfs(idx + 1, cur_sum + nums[idx], path + [nums[idx]])
        # Exclude nums[idx]
        dfs(idx + 1, cur_sum, path)
    dfs(0, 0, [])
    return res

if __name__ == "__main__":
    print("Subsets summing to 9:", subset_sum([3, 34, 4, 12, 5, 2], 9))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

bool hasSubsetSum(const vector<int>& nums, int idx, int target) {
    if (target == 0) return true;
    if (idx == (int)nums.size() || target < 0) return false;
    return hasSubsetSum(nums, idx + 1, target - nums[idx]) ||
           hasSubsetSum(nums, idx + 1, target);
}

int main() {
    cout << "Exists sum 9: " << hasSubsetSum({3, 34, 4, 12, 5, 2}, 0, 9) << endl;
    return 0;
}`,
    java: `public class Main {
    static boolean hasSubsetSum(int[] nums, int idx, int target) {
        if (target == 0) return true;
        if (idx == nums.length || target < 0) return false;
        return hasSubsetSum(nums, idx + 1, target - nums[idx])
            || hasSubsetSum(nums, idx + 1, target);
    }

    public static void main(String[] args) {
        System.out.println("Exists sum 9: " + hasSubsetSum(new int[]{3, 34, 4, 12, 5, 2}, 0, 9));
    }
}`,
  },

  "rat-in-a-maze": {
    python: `def find_paths(maze):
    n = len(maze)
    paths = []
    if maze[0][0] == 0:
        return paths

    def dfs(r, c, path):
        if r == n - 1 and c == n - 1:
            paths.append(path)
            return
        maze[r][c] = 0  # Mark visited
        for dr, dc, move in [(1, 0, "D"), (0, -1, "L"), (0, 1, "R"), (-1, 0, "U")]:
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and maze[nr][nc] == 1:
                dfs(nr, nc, path + move)
        maze[r][c] = 1  # Backtrack

    dfs(0, 0, "")
    return paths

if __name__ == "__main__":
    m = [[1, 0, 0, 0], [1, 1, 0, 1], [1, 1, 0, 0], [0, 1, 1, 1]]
    print("Paths:", find_paths(m))`,
    cpp: `#include <iostream>
#include <vector>
#include <string>
using namespace std;

void dfs(vector<vector<int>>& m, int r, int c, string path, vector<string>& out) {
    int n = m.size();
    if (r == n - 1 && c == n - 1) { out.push_back(path); return; }
    m[r][c] = 0;
    int dr[] = {1, 0, 0, -1}, dc[] = {0, -1, 1, 0};
    char mv[] = {'D', 'L', 'R', 'U'};
    for (int d = 0; d < 4; d++) {
        int nr = r + dr[d], nc = c + dc[d];
        if (nr >= 0 && nr < n && nc >= 0 && nc < n && m[nr][nc] == 1)
            dfs(m, nr, nc, path + mv[d], out);
    }
    m[r][c] = 1;
}

int main() {
    vector<vector<int>> m = {{1, 0, 0, 0}, {1, 1, 0, 1}, {1, 1, 0, 0}, {0, 1, 1, 1}};
    vector<string> out;
    if (m[0][0] == 1) dfs(m, 0, 0, "", out);
    for (auto& p : out) cout << p << endl;
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    static void dfs(int[][] m, int r, int c, String path, List<String> out) {
        int n = m.length;
        if (r == n - 1 && c == n - 1) { out.add(path); return; }
        m[r][c] = 0;
        int[] dr = {1, 0, 0, -1}, dc = {0, -1, 1, 0};
        char[] mv = {'D', 'L', 'R', 'U'};
        for (int d = 0; d < 4; d++) {
            int nr = r + dr[d], nc = c + dc[d];
            if (nr >= 0 && nr < n && nc >= 0 && nc < n && m[nr][nc] == 1)
                dfs(m, nr, nc, path + mv[d], out);
        }
        m[r][c] = 1;
    }

    public static void main(String[] args) {
        int[][] m = {{1, 0, 0, 0}, {1, 1, 0, 1}, {1, 1, 0, 0}, {0, 1, 1, 1}};
        List<String> out = new ArrayList<>();
        if (m[0][0] == 1) dfs(m, 0, 0, "", out);
        System.out.println("Paths: " + out);
    }
}`,
  },
};
