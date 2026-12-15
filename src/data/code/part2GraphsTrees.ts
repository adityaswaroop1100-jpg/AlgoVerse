import type { AlgoCodeBundle } from "./part1Basics";

export const PART2_GRAPHS_TREES_CODE: Record<string, AlgoCodeBundle> = {
  bfs: {
    python: `from collections import deque

def bfs(graph, start):
    visited = {start}
    queue = deque([start])
    order = []
    while queue:
        node = queue.popleft()
        order.append(node)
        for nxt in graph[node]:
            if nxt not in visited:
                visited.add(nxt)
                queue.append(nxt)
    return order

if __name__ == "__main__":
    g = {0: [1, 2], 1: [0, 3, 4], 2: [0, 4], 3: [1], 4: [1, 2]}
    print("BFS order:", bfs(g, 0))`,
    cpp: `#include <iostream>
#include <vector>
#include <queue>
using namespace std;

vector<int> bfs(const vector<vector<int>>& graph, int start) {
    vector<bool> vis(graph.size(), false);
    queue<int> q;
    vector<int> order;
    vis[start] = true;
    q.push(start);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        order.push_back(u);
        for (int v : graph[u]) {
            if (!vis[v]) {
                vis[v] = true;
                q.push(v);
            }
        }
    }
    return order;
}

int main() {
    vector<vector<int>> g = {{1, 2}, {0, 3, 4}, {0, 4}, {1}, {1, 2}};
    for (int x : bfs(g, 0)) cout << x << " ";
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    static List<Integer> bfs(List<List<Integer>> graph, int start) {
        boolean[] vis = new boolean[graph.size()];
        Queue<Integer> q = new LinkedList<>();
        List<Integer> order = new ArrayList<>();
        vis[start] = true;
        q.add(start);
        while (!q.isEmpty()) {
            int u = q.poll();
            order.add(u);
            for (int v : graph.get(u)) {
                if (!vis[v]) {
                    vis[v] = true;
                    q.add(v);
                }
            }
        }
        return order;
    }

    public static void main(String[] args) {
        List<List<Integer>> g = Arrays.asList(
            Arrays.asList(1, 2), Arrays.asList(0, 3, 4),
            Arrays.asList(0, 4), Arrays.asList(1), Arrays.asList(1, 2)
        );
        System.out.println("BFS: " + bfs(g, 0));
    }
}`,
  },

  dfs: {
    python: `def dfs(graph, node, visited=None, order=None):
    if visited is None:
        visited, order = set(), []
    visited.add(node)
    order.append(node)
    for nxt in graph[node]:
        if nxt not in visited:
            dfs(graph, nxt, visited, order)
    return order

if __name__ == "__main__":
    g = {0: [1, 2], 1: [0, 3, 4], 2: [0, 4], 3: [1], 4: [1, 2]}
    print("DFS order:", dfs(g, 0))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

void dfsHelper(const vector<vector<int>>& g, int u, vector<bool>& vis, vector<int>& order) {
    vis[u] = true;
    order.push_back(u);
    for (int v : g[u]) {
        if (!vis[v]) dfsHelper(g, v, vis, order);
    }
}

int main() {
    vector<vector<int>> g = {{1, 2}, {0, 3, 4}, {0, 4}, {1}, {1, 2}};
    vector<bool> vis(g.size(), false);
    vector<int> order;
    dfsHelper(g, 0, vis, order);
    for (int x : order) cout << x << " ";
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    static void dfs(List<List<Integer>> g, int u, boolean[] vis, List<Integer> order) {
        vis[u] = true;
        order.add(u);
        for (int v : g.get(u)) {
            if (!vis[v]) dfs(g, v, vis, order);
        }
    }

    public static void main(String[] args) {
        List<List<Integer>> g = Arrays.asList(
            Arrays.asList(1, 2), Arrays.asList(0, 3, 4),
            Arrays.asList(0, 4), Arrays.asList(1), Arrays.asList(1, 2)
        );
        List<Integer> order = new ArrayList<>();
        dfs(g, 0, new boolean[5], order);
        System.out.println("DFS: " + order);
    }
}`,
  },

  dijkstra: {
    python: `import heapq

def dijkstra(n, graph, start):
    dist = [float("inf")] * n
    dist[start] = 0
    pq = [(0, start)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue  # Stale heap entry
        for v, w in graph[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist

if __name__ == "__main__":
    g = {0: [(1, 4), (2, 1)], 1: [(3, 1)], 2: [(1, 2), (3, 5)], 3: []}
    print("Shortest distances from 0:", dijkstra(4, g, 0))`,
    cpp: `#include <iostream>
#include <vector>
#include <queue>
#include <climits>
using namespace std;

vector<int> dijkstra(int n, const vector<vector<pair<int, int>>>& g, int start) {
    vector<int> dist(n, INT_MAX);
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq;
    dist[start] = 0;
    pq.push({0, start});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : g[u]) {
            if (d + w < dist[v]) {
                dist[v] = d + w;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}

int main() {
    vector<vector<pair<int, int>>> g = {
        {{1, 4}, {2, 1}}, {{3, 1}}, {{1, 2}, {3, 5}}, {}
    };
    for (int d : dijkstra(4, g, 0)) cout << d << " ";
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    static int[] dijkstra(int n, List<List<int[]>> g, int start) {
        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[start] = 0;
        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        pq.add(new int[]{0, start});
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            int d = cur[0], u = cur[1];
            if (d > dist[u]) continue;
            for (int[] edge : g.get(u)) {
                int v = edge[0], w = edge[1];
                if (d + w < dist[v]) {
                    dist[v] = d + w;
                    pq.add(new int[]{dist[v], v});
                }
            }
        }
        return dist;
    }

    public static void main(String[] args) {
        List<List<int[]>> g = Arrays.asList(
            Arrays.asList(new int[]{1, 4}, new int[]{2, 1}),
            Arrays.asList(new int[]{3, 1}),
            Arrays.asList(new int[]{1, 2}, new int[]{3, 5}),
            Collections.emptyList()
        );
        System.out.println(Arrays.toString(dijkstra(4, g, 0)));
    }
}`,
  },

  "bellman-ford": {
    python: `def bellman_ford(n, edges, start):
    dist = [float("inf")] * n
    dist[start] = 0
    # Relax all edges (n - 1) times
    for _ in range(n - 1):
        updated = False
        for u, v, w in edges:
            if dist[u] != float("inf") and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                updated = True
        if not updated:
            break
    # One extra pass detects negative-weight cycles
    for u, v, w in edges:
        if dist[u] != float("inf") and dist[u] + w < dist[v]:
            return None
    return dist

if __name__ == "__main__":
    edges = [(0, 1, 4), (0, 2, 5), (1, 2, -2), (2, 3, 3)]
    print("Distances:", bellman_ford(4, edges, 0))`,
    cpp: `#include <iostream>
#include <vector>
#include <tuple>
#include <climits>
using namespace std;

vector<int> bellmanFord(int n, const vector<tuple<int, int, int>>& edges, int start) {
    vector<int> dist(n, INT_MAX);
    dist[start] = 0;
    for (int i = 0; i < n - 1; i++) {
        for (auto [u, v, w] : edges) {
            if (dist[u] != INT_MAX && dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
            }
        }
    }
    return dist;
}

int main() {
    vector<tuple<int, int, int>> edges = {{0, 1, 4}, {0, 2, 5}, {1, 2, -2}, {2, 3, 3}};
    for (int d : bellmanFord(4, edges, 0)) cout << d << " ";
    return 0;
}`,
    java: `import java.util.Arrays;

public class Main {
    static int[] bellmanFord(int n, int[][] edges, int start) {
        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[start] = 0;
        for (int i = 0; i < n - 1; i++) {
            for (int[] e : edges) {
                int u = e[0], v = e[1], w = e[2];
                if (dist[u] != Integer.MAX_VALUE && dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                }
            }
        }
        return dist;
    }

    public static void main(String[] args) {
        int[][] edges = {{0, 1, 4}, {0, 2, 5}, {1, 2, -2}, {2, 3, 3}};
        System.out.println(Arrays.toString(bellmanFord(4, edges, 0)));
    }
}`,
  },

  "floyd-warshall": {
    python: `def floyd_warshall(matrix):
    n = len(matrix)
    dist = [row[:] for row in matrix]
    # Try every intermediate vertex k
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if dist[i][k] + dist[k][j] < dist[i][j]:
                    dist[i][j] = dist[i][k] + dist[k][j]
    return dist

if __name__ == "__main__":
    INF = 10**9
    g = [[0, 3, INF, 7], [8, 0, 2, INF], [5, INF, 0, 1], [2, INF, INF, 0]]
    print("All-pairs shortest paths:", floyd_warshall(g))`,
    cpp: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

void floydWarshall(vector<vector<int>>& dist) {
    int n = dist.size();
    for (int k = 0; k < n; k++)
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                if (dist[i][k] < 1e9 && dist[k][j] < 1e9)
                    dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);
}

int main() {
    const int INF = 1e9;
    vector<vector<int>> g = {{0, 3, INF, 7}, {8, 0, 2, INF}, {5, INF, 0, 1}, {2, INF, INF, 0}};
    floydWarshall(g);
    cout << "0->2 shortest: " << g[0][2] << endl;
    return 0;
}`,
    java: `public class Main {
    static void floydWarshall(int[][] dist) {
        int n = dist.length, INF = (int) 1e9;
        for (int k = 0; k < n; k++)
            for (int i = 0; i < n; i++)
                for (int j = 0; j < n; j++)
                    if (dist[i][k] < INF && dist[k][j] < INF)
                        dist[i][j] = Math.min(dist[i][j], dist[i][k] + dist[k][j]);
    }

    public static void main(String[] args) {
        int INF = (int) 1e9;
        int[][] g = {{0, 3, INF, 7}, {8, 0, 2, INF}, {5, INF, 0, 1}, {2, INF, INF, 0}};
        floydWarshall(g);
        System.out.println("0->2 shortest: " + g[0][2]);
    }
}`,
  },

  prim: {
    python: `import heapq

def prim_mst(n, graph):
    visited = [False] * n
    pq = [(0, 0)]  # (edge_weight, node)
    total_cost = 0
    while pq:
        w, u = heapq.heappop(pq)
        if visited[u]:
            continue
        visited[u] = True
        total_cost += w
        for v, edge_w in graph[u]:
            if not visited[v]:
                heapq.heappush(pq, (edge_w, v))
    return total_cost

if __name__ == "__main__":
    g = {0: [(1, 2), (3, 6)], 1: [(0, 2), (2, 3), (3, 8)], 2: [(1, 3), (3, 5)], 3: [(0, 6), (1, 8), (2, 5)]}
    print("MST Cost:", prim_mst(4, g))`,
    cpp: `#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int primMST(int n, const vector<vector<pair<int, int>>>& g) {
    vector<bool> vis(n, false);
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq;
    pq.push({0, 0});
    int cost = 0;
    while (!pq.empty()) {
        auto [w, u] = pq.top(); pq.pop();
        if (vis[u]) continue;
        vis[u] = true;
        cost += w;
        for (auto [v, ew] : g[u]) if (!vis[v]) pq.push({ew, v});
    }
    return cost;
}

int main() {
    vector<vector<pair<int, int>>> g = {
        {{1, 2}, {3, 6}}, {{0, 2}, {2, 3}, {3, 8}}, {{1, 3}, {3, 5}}, {{0, 6}, {1, 8}, {2, 5}}
    };
    cout << "MST Cost: " << primMST(4, g) << endl;
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    static int primMST(int n, List<List<int[]>> g) {
        boolean[] vis = new boolean[n];
        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        pq.add(new int[]{0, 0});
        int cost = 0;
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            if (vis[cur[1]]) continue;
            vis[cur[1]] = true;
            cost += cur[0];
            for (int[] e : g.get(cur[1])) if (!vis[e[0]]) pq.add(new int[]{e[1], e[0]});
        }
        return cost;
    }

    public static void main(String[] args) {
        List<List<int[]>> g = Arrays.asList(
            Arrays.asList(new int[]{1, 2}, new int[]{3, 6}),
            Arrays.asList(new int[]{0, 2}, new int[]{2, 3}, new int[]{3, 8}),
            Arrays.asList(new int[]{1, 3}, new int[]{3, 5}),
            Arrays.asList(new int[]{0, 6}, new int[]{1, 8}, new int[]{2, 5})
        );
        System.out.println("MST Cost: " + primMST(4, g));
    }
}`,
  },

  kruskal: {
    python: `class DSU:
    def __init__(self, n):
        self.parent = list(range(n))

    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        self.parent[rb] = ra
        return True

def kruskal_mst(n, edges):
    edges.sort(key=lambda e: e[2])
    dsu = DSU(n)
    cost = 0
    for u, v, w in edges:
        if dsu.union(u, v):
            cost += w
    return cost

if __name__ == "__main__":
    print("MST Cost:", kruskal_mst(4, [(0, 1, 10), (0, 2, 6), (0, 3, 5), (1, 3, 15), (2, 3, 4)]))`,
    cpp: `#include <iostream>
#include <vector>
#include <tuple>
#include <algorithm>
using namespace std;

struct DSU {
    vector<int> p;
    DSU(int n) : p(n) { for (int i = 0; i < n; i++) p[i] = i; }
    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        p[b] = a;
        return true;
    }
};

int kruskalMST(int n, vector<tuple<int, int, int>> edges) {
    sort(edges.begin(), edges.end(), [](auto& a, auto& b) { return get<2>(a) < get<2>(b); });
    DSU dsu(n);
    int cost = 0;
    for (auto [u, v, w] : edges) if (dsu.unite(u, v)) cost += w;
    return cost;
}

int main() {
    cout << "MST Cost: " << kruskalMST(4, {{0, 1, 10}, {0, 2, 6}, {0, 3, 5}, {1, 3, 15}, {2, 3, 4}}) << endl;
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    static int find(int[] p, int x) { return p[x] == x ? x : (p[x] = find(p, p[x])); }

    static int kruskalMST(int n, int[][] edges) {
        Arrays.sort(edges, Comparator.comparingInt(e -> e[2]));
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = i;
        int cost = 0;
        for (int[] e : edges) {
            int ra = find(p, e[0]), rb = find(p, e[1]);
            if (ra != rb) { p[rb] = ra; cost += e[2]; }
        }
        return cost;
    }

    public static void main(String[] args) {
        int[][] edges = {{0, 1, 10}, {0, 2, 6}, {0, 3, 5}, {1, 3, 15}, {2, 3, 4}};
        System.out.println("MST Cost: " + kruskalMST(4, edges));
    }
}`,
  },

  "topological-sort": {
    python: `from collections import deque

def kahn_topo_sort(n, edges):
    adj = [[] for _ in range(n)]
    indegree = [0] * n
    for u, v in edges:
        adj[u].append(v)
        indegree[v] += 1

    q = deque([i for i in range(n) if indegree[i] == 0])
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indegree[v] -= 1
            if indegree[v] == 0:
                q.append(v)
    return order if len(order) == n else []  # Empty if cycle exists

if __name__ == "__main__":
    print("Order:", kahn_topo_sort(6, [(5, 2), (5, 0), (4, 0), (4, 1), (2, 3), (3, 1)]))`,
    cpp: `#include <iostream>
#include <vector>
#include <queue>
using namespace std;

vector<int> topoSort(int n, const vector<pair<int, int>>& edges) {
    vector<vector<int>> adj(n);
    vector<int> indeg(n, 0), order;
    for (auto [u, v] : edges) { adj[u].push_back(v); indeg[v]++; }
    queue<int> q;
    for (int i = 0; i < n; i++) if (indeg[i] == 0) q.push(i);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        order.push_back(u);
        for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
    }
    return order;
}

int main() {
    for (int x : topoSort(6, {{5, 2}, {5, 0}, {4, 0}, {4, 1}, {2, 3}, {3, 1}}))
        cout << x << " ";
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    static List<Integer> topoSort(int n, int[][] edges) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        int[] indeg = new int[n];
        for (int[] e : edges) { adj.get(e[0]).add(e[1]); indeg[e[1]]++; }
        Queue<Integer> q = new LinkedList<>();
        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);
        List<Integer> order = new ArrayList<>();
        while (!q.isEmpty()) {
            int u = q.poll();
            order.add(u);
            for (int v : adj.get(u)) if (--indeg[v] == 0) q.add(v);
        }
        return order;
    }

    public static void main(String[] args) {
        System.out.println(topoSort(6, new int[][]{{5, 2}, {5, 0}, {4, 0}, {4, 1}, {2, 3}, {3, 1}}));
    }
}`,
  },

  "a-star": {
    python: `import heapq

def a_star(grid, start, goal):
    rows, cols = len(grid), len(grid[0])
    h = lambda a, b: abs(a[0] - b[0]) + abs(a[1] - b[1])
    pq = [(h(start, goal), 0, start)]
    g_score = {start: 0}
    while pq:
        _, g, cur = heapq.heappop(pq)
        if cur == goal:
            return g
        for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            nr, nc = cur[0] + dr, cur[1] + dc
            nxt = (nr, nc)
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 0:
                if g + 1 < g_score.get(nxt, float("inf")):
                    g_score[nxt] = g + 1
                    heapq.heappush(pq, (g + 1 + h(nxt, goal), g + 1, nxt))
    return -1

if __name__ == "__main__":
    g = [[0, 0, 0], [1, 1, 0], [0, 0, 0]]
    print("Shortest steps:", a_star(g, (0, 0), (2, 2)))`,
    cpp: `#include <iostream>
#include <vector>
#include <queue>
#include <cmath>
#include <climits>
using namespace std;

int aStar(const vector<vector<int>>& grid, pair<int, int> s, pair<int, int> goal) {
    int R = grid.size(), C = grid[0].size();
    auto h = [&](int r, int c) { return abs(r - goal.first) + abs(c - goal.second); };
    vector<vector<int>> dist(R, vector<int>(C, INT_MAX));
    priority_queue<tuple<int, int, int, int>, vector<tuple<int, int, int, int>>, greater<>> pq;
    dist[s.first][s.second] = 0;
    pq.push({h(s.first, s.second), 0, s.first, s.second});
    int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    while (!pq.empty()) {
        auto [f, g, r, c] = pq.top(); pq.pop();
        if (r == goal.first && c == goal.second) return g;
        for (auto& d : dirs) {
            int nr = r + d[0], nc = c + d[1];
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] == 0 && g + 1 < dist[nr][nc]) {
                dist[nr][nc] = g + 1;
                pq.push({g + 1 + h(nr, nc), g + 1, nr, nc});
            }
        }
    }
    return -1;
}

int main() {
    vector<vector<int>> g = {{0, 0, 0}, {1, 1, 0}, {0, 0, 0}};
    cout << "Shortest steps: " << aStar(g, {0, 0}, {2, 2}) << endl;
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    static int aStar(int[][] grid, int sr, int sc, int gr, int gc) {
        int R = grid.length, C = grid[0].length;
        int[][] dist = new int[R][C];
        for (int[] row : dist) Arrays.fill(row, Integer.MAX_VALUE);
        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        dist[sr][sc] = 0;
        pq.add(new int[]{Math.abs(sr - gr) + Math.abs(sc - gc), 0, sr, sc});
        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        while (!pq.isEmpty()) {
            int[] cur = pq.poll();
            int g = cur[1], r = cur[2], c = cur[3];
            if (r == gr && c == gc) return g;
            for (int[] d : dirs) {
                int nr = r + d[0], nc = c + d[1];
                if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] == 0 && g + 1 < dist[nr][nc]) {
                    dist[nr][nc] = g + 1;
                    pq.add(new int[]{g + 1 + Math.abs(nr - gr) + Math.abs(nc - gc), g + 1, nr, nc});
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[][] g = {{0, 0, 0}, {1, 1, 0}, {0, 0, 0}};
        System.out.println("Shortest steps: " + aStar(g, 0, 0, 2, 2));
    }
}`,
  },

  "union-find": {
    python: `class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [0] * n

    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])  # Path compression
        return self.parent[x]

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.rank[ra] < self.rank[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        if self.rank[ra] == self.rank[rb]:
            self.rank[ra] += 1
        return True

if __name__ == "__main__":
    uf = UnionFind(5)
    uf.union(0, 1)
    uf.union(1, 2)
    print("0 and 2 connected:", uf.find(0) == uf.find(2))`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

struct UnionFind {
    vector<int> parent, rankv;
    UnionFind(int n) : parent(n), rankv(n, 0) {
        for (int i = 0; i < n; i++) parent[i] = i;
    }
    int find(int x) { return parent[x] == x ? x : parent[x] = find(parent[x]); }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        if (rankv[a] < rankv[b]) swap(a, b);
        parent[b] = a;
        if (rankv[a] == rankv[b]) rankv[a]++;
        return true;
    }
};

int main() {
    UnionFind uf(5);
    uf.unite(0, 1); uf.unite(1, 2);
    cout << (uf.find(0) == uf.find(2)) << endl;
    return 0;
}`,
    java: `public class Main {
    static class UnionFind {
        int[] parent, rank;
        UnionFind(int n) {
            parent = new int[n]; rank = new int[n];
            for (int i = 0; i < n; i++) parent[i] = i;
        }
        int find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }
        boolean union(int a, int b) {
            int ra = find(a), rb = find(b);
            if (ra == rb) return false;
            if (rank[ra] < rank[rb]) { int t = ra; ra = rb; rb = t; }
            parent[rb] = ra;
            if (rank[ra] == rank[rb]) rank[ra]++;
            return true;
        }
    }

    public static void main(String[] args) {
        UnionFind uf = new UnionFind(5);
        uf.union(0, 1); uf.union(1, 2);
        System.out.println(uf.find(0) == uf.find(2));
    }
}`,
  },

  "tree-traversals": {
    python: `class Node:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def inorder(root):
    return inorder(root.left) + [root.val] + inorder(root.right) if root else []

def preorder(root):
    return [root.val] + preorder(root.left) + preorder(root.right) if root else []

def postorder(root):
    return postorder(root.left) + postorder(root.right) + [root.val] if root else []

if __name__ == "__main__":
    tree = Node(1, Node(2, Node(4), Node(5)), Node(3))
    print("Inorder:  ", inorder(tree))
    print("Preorder: ", preorder(tree))
    print("Postorder:", postorder(tree))`,
    cpp: `#include <iostream>
using namespace std;

struct Node {
    int val; Node *left, *right;
    Node(int v, Node* l = nullptr, Node* r = nullptr) : val(v), left(l), right(r) {}
};

void inorder(Node* r) { if (!r) return; inorder(r->left); cout << r->val << " "; inorder(r->right); }
void preorder(Node* r) { if (!r) return; cout << r->val << " "; preorder(r->left); preorder(r->right); }
void postorder(Node* r) { if (!r) return; postorder(r->left); postorder(r->right); cout << r->val << " "; }

int main() {
    Node* root = new Node(1, new Node(2, new Node(4), new Node(5)), new Node(3));
    inorder(root); cout << endl;
    return 0;
}`,
    java: `public class Main {
    static class Node {
        int val; Node left, right;
        Node(int v, Node l, Node r) { val = v; left = l; right = r; }
    }
    static void inorder(Node r) { if (r == null) return; inorder(r.left); System.out.print(r.val + " "); inorder(r.right); }
    public static void main(String[] args) {
        Node root = new Node(1, new Node(2, new Node(4, null, null), new Node(5, null, null)), new Node(3, null, null));
        inorder(root);
    }
}`,
  },

  "bst-ops": {
    python: `class BSTNode:
    def __init__(self, val):
        self.val, self.left, self.right = val, None, None

def insert(root, val):
    if not root:
        return BSTNode(val)
    if val < root.val:
        root.left = insert(root.left, val)
    elif val > root.val:
        root.right = insert(root.right, val)
    return root

def search(root, target):
    if not root or root.val == target:
        return root is not None
    return search(root.left if target < root.val else root.right, target)

if __name__ == "__main__":
    root = None
    for v in [50, 30, 70, 20, 40]:
        root = insert(root, v)
    print("Found 40:", search(root, 40))`,
    cpp: `#include <iostream>
using namespace std;

struct Node {
    int val; Node *left = nullptr, *right = nullptr;
    Node(int v) : val(v) {}
};

Node* insert(Node* r, int val) {
    if (!r) return new Node(val);
    if (val < r->val) r->left = insert(r->left, val);
    else if (val > r->val) r->right = insert(r->right, val);
    return r;
}

bool search(Node* r, int target) {
    if (!r) return false;
    if (r->val == target) return true;
    return search(target < r->val ? r->left : r->right, target);
}

int main() {
    Node* root = nullptr;
    for (int v : {50, 30, 70, 20, 40}) root = insert(root, v);
    cout << "Found 40: " << search(root, 40) << endl;
    return 0;
}`,
    java: `public class Main {
    static class Node { int val; Node left, right; Node(int v) { val = v; } }
    static Node insert(Node r, int val) {
        if (r == null) return new Node(val);
        if (val < r.val) r.left = insert(r.left, val);
        else if (val > r.val) r.right = insert(r.right, val);
        return r;
    }
    static boolean search(Node r, int target) {
        if (r == null) return false;
        if (r.val == target) return true;
        return search(target < r.val ? r.left : r.right, target);
    }
    public static void main(String[] args) {
        Node root = null;
        for (int v : new int[]{50, 30, 70, 20, 40}) root = insert(root, v);
        System.out.println("Found 40: " + search(root, 40));
    }
}`,
  },

  "avl-rotations": {
    python: `class AVLNode:
    def __init__(self, key):
        self.key, self.left, self.right, self.h = key, None, None, 1

def height(n):
    return n.h if n else 0

def right_rotate(y):
    x = y.left
    y.left = x.right
    x.right = y
    y.h = 1 + max(height(y.left), height(y.right))
    x.h = 1 + max(height(x.left), height(x.right))
    return x

def left_rotate(x):
    y = x.right
    x.right = y.left
    y.left = x
    x.h = 1 + max(height(x.left), height(x.right))
    y.h = 1 + max(height(y.left), height(y.right))
    return y

if __name__ == "__main__":
    root = AVLNode(30)
    root.left = AVLNode(20)
    root.left.left = AVLNode(10)
    root = right_rotate(root)
    print("Balanced root:", root.key)`,
    cpp: `#include <iostream>
#include <algorithm>
using namespace std;

struct AVLNode {
    int key, h = 1; AVLNode *left = nullptr, *right = nullptr;
    AVLNode(int k) : key(k) {}
};
int height(AVLNode* n) { return n ? n->h : 0; }
AVLNode* rightRotate(AVLNode* y) {
    AVLNode* x = y->left; y->left = x->right; x->right = y;
    y->h = 1 + max(height(y->left), height(y->right));
    x->h = 1 + max(height(x->left), height(x->right));
    return x;
}
int main() {
    AVLNode* root = new AVLNode(30);
    root->left = new AVLNode(20);
    root->left->left = new AVLNode(10);
    root = rightRotate(root);
    cout << "Balanced root: " << root->key << endl;
    return 0;
}`,
    java: `public class Main {
    static class AVLNode { int key, h = 1; AVLNode left, right; AVLNode(int k) { key = k; } }
    static int height(AVLNode n) { return n == null ? 0 : n.h; }
    static AVLNode rightRotate(AVLNode y) {
        AVLNode x = y.left; y.left = x.right; x.right = y;
        y.h = 1 + Math.max(height(y.left), height(y.right));
        x.h = 1 + Math.max(height(x.left), height(x.right));
        return x;
    }
    public static void main(String[] args) {
        AVLNode root = new AVLNode(30);
        root.left = new AVLNode(20);
        root.left.left = new AVLNode(10);
        root = rightRotate(root);
        System.out.println("Balanced root: " + root.key);
    }
}`,
  },

  "binary-heap": {
    python: `class MinHeap:
    def __init__(self):
        self.h = []

    def push(self, val):
        self.h.append(val)
        i = len(self.h) - 1
        while i > 0 and self.h[(i - 1) // 2] > self.h[i]:
            p = (i - 1) // 2
            self.h[p], self.h[i] = self.h[i], self.h[p]
            i = p

    def pop(self):
        top = self.h[0]
        last = self.h.pop()
        if self.h:
            self.h[0] = last
            i, n = 0, len(self.h)
            while True:
                small, l, r = i, 2 * i + 1, 2 * i + 2
                if l < n and self.h[l] < self.h[small]: small = l
                if r < n and self.h[r] < self.h[small]: small = r
                if small == i: break
                self.h[i], self.h[small] = self.h[small], self.h[i]
                i = small
        return top

if __name__ == "__main__":
    mh = MinHeap()
    for x in [10, 4, 15, 1]: mh.push(x)
    print("Min popped:", mh.pop())`,
    cpp: `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    priority_queue<int, vector<int>, greater<int>> minHeap;
    for (int x : {10, 4, 15, 1}) minHeap.push(x);
    cout << "Min popped: " << minHeap.top() << endl;
    return 0;
}`,
    java: `import java.util.PriorityQueue;

public class Main {
    public static void main(String[] args) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        for (int x : new int[]{10, 4, 15, 1}) minHeap.add(x);
        System.out.println("Min popped: " + minHeap.poll());
    }
}`,
  },

  trie: {
    python: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        cur = self.root
        for ch in word:
            cur = cur.children.setdefault(ch, TrieNode())
        cur.is_end = True

    def search(self, word):
        cur = self.root
        for ch in word:
            if ch not in cur.children:
                return False
            cur = cur.children[ch]
        return cur.is_end

if __name__ == "__main__":
    t = Trie()
    t.insert("algo")
    print("Found algo:", t.search("algo"))`,
    cpp: `#include <iostream>
#include <unordered_map>
#include <string>
using namespace std;

struct TrieNode {
    unordered_map<char, TrieNode*> children;
    bool isEnd = false;
};

class Trie {
    TrieNode* root = new TrieNode();
public:
    void insert(const string& word) {
        TrieNode* cur = root;
        for (char c : word) {
            if (!cur->children[c]) cur->children[c] = new TrieNode();
            cur = cur->children[c];
        }
        cur->isEnd = true;
    }
    bool search(const string& word) {
        TrieNode* cur = root;
        for (char c : word) {
            if (!cur->children.count(c)) return false;
            cur = cur->children[c];
        }
        return cur->isEnd;
    }
};

int main() {
    Trie t; t.insert("algo");
    cout << "Found algo: " << t.search("algo") << endl;
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    static class TrieNode {
        Map<Character, TrieNode> children = new HashMap<>();
        boolean isEnd;
    }
    static class Trie {
        TrieNode root = new TrieNode();
        void insert(String word) {
            TrieNode cur = root;
            for (char c : word.toCharArray())
                cur = cur.children.computeIfAbsent(c, k -> new TrieNode());
            cur.isEnd = true;
        }
        boolean search(String word) {
            TrieNode cur = root;
            for (char c : word.toCharArray()) {
                cur = cur.children.get(c);
                if (cur == null) return false;
            }
            return cur.isEnd;
        }
    }
    public static void main(String[] args) {
        Trie t = new Trie(); t.insert("algo");
        System.out.println("Found algo: " + t.search("algo"));
    }
}`,
  },

  "monotonic-stack": {
    python: `def next_greater_elements(nums):
    res = [-1] * len(nums)
    stack = []  # Stores indices with decreasing values
    for i, val in enumerate(nums):
        while stack and nums[stack[-1]] < val:
            idx = stack.pop()
            res[idx] = val
        stack.append(i)
    return res

if __name__ == "__main__":
    print("Next greater:", next_greater_elements([2, 1, 2, 4, 3]))`,
    cpp: `#include <iostream>
#include <vector>
#include <stack>
using namespace std;

vector<int> nextGreater(const vector<int>& nums) {
    vector<int> res(nums.size(), -1);
    stack<int> st;
    for (int i = 0; i < (int)nums.size(); i++) {
        while (!st.empty() && nums[st.top()] < nums[i]) {
            res[st.top()] = nums[i];
            st.pop();
        }
        st.push(i);
    }
    return res;
}

int main() {
    for (int x : nextGreater({2, 1, 2, 4, 3})) cout << x << " ";
    return 0;
}`,
    java: `import java.util.*;

public class Main {
    static int[] nextGreater(int[] nums) {
        int[] res = new int[nums.length];
        Arrays.fill(res, -1);
        Deque<Integer> st = new ArrayDeque<>();
        for (int i = 0; i < nums.length; i++) {
            while (!st.isEmpty() && nums[st.peek()] < nums[i]) {
                res[st.pop()] = nums[i];
            }
            st.push(i);
        }
        return res;
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(nextGreater(new int[]{2, 1, 2, 4, 3})));
    }
}`,
  },
};
