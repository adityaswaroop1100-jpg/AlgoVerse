// Verbatim reference tables & guides from "120 Placement Scenarios" handbook (Sections 2, 3, 5, 6)

export const FIVE_STEP_METHOD = [
  {
    step: "1. Read",
    question: "What is given and what exactly is asked?",
    action:
      "Restate the problem in your own words; clarify the input size, duplicates, negatives, empty input and the expected output.",
  },
  {
    step: "2. Clues",
    question: "Which words or properties point to a technique?",
    action:
      "Sorted? Contiguous? Shortest? All possibilities? Top K? Prefix? Dependencies? Match the clue to a pattern (Section 4).",
  },
  {
    step: "3. Constraints",
    question: "How big is the input, and what time is allowed?",
    action:
      "Use the size table (Section 5) to decide which complexity is acceptable.",
  },
  {
    step: "4. Shortlist and eliminate",
    question: "Which candidates remain after checking constraints?",
    action:
      "Name two or three candidate techniques, and say why you reject each one that fails.",
  },
  {
    step: "5. Solve and verify",
    question: "Does it work on a tiny example, and what is the cost?",
    action:
      "Dry run on a five-element example, include an edge case, state time and space complexity.",
  },
] as const;

export const BRUTE_FORCE_HABIT = [
  {
    phase: "1. Brute force",
    detail: "State the simplest correct solution, even if slow, and its cost.",
  },
  {
    phase: "2. Bottleneck",
    detail:
      'Point at the exact repeated work: "for each element I search the whole array again".',
  },
  {
    phase: "3. Insight",
    detail:
      "Name the idea that removes that work: a hash map, a sorted order, a two-pointer move, memoisation, a heap, a monotonic structure.",
  },
  {
    phase: "4. Optimised",
    detail: "Write it, then compare its cost with the brute force.",
  },
] as const;

export const INTERVIEW_PHRASES = [
  {
    moment: "Start",
    say: '"Let me restate the problem and check a few edge cases."',
  },
  {
    moment: "Example",
    say: '"Let me walk through a small example to see the pattern."',
  },
  {
    moment: "Brute force",
    say: '"The simple approach is X, which costs Y. Can we do better?"',
  },
  {
    moment: "Insight",
    say: '"The slow part is Z. If I store/sort/track W, I can avoid it."',
  },
  {
    moment: "Code",
    say: 'Narrate invariants briefly: "left always points at the next unique value".',
  },
  {
    moment: "Test",
    say: '"I\'ll test with an empty input, a single element and a case with duplicates."',
  },
  {
    moment: "Close",
    say: '"Time is O(..), space is O(..). If the input were sorted, I could use ..."',
  },
] as const;

export const EIGHT_PART_LESSON = [
  {
    part: "1. Hook",
    time: "2 min",
    action:
      "Tell the real-world story (the Scenario row). Ask the learner what they would do by hand.",
  },
  {
    part: "2. Brute force",
    time: "3 min",
    action:
      "Have the learner or class write the slow solution. Count its steps on a small input.",
  },
  {
    part: "3. Bottleneck",
    time: "2 min",
    action:
      "Ask: where is the same work repeated? Highlight it physically on the board.",
  },
  {
    part: "4. Insight",
    time: "4 min",
    action:
      'Use the analogy from the "How to teach it" row. Let the learner say the key idea before you do.',
  },
  {
    part: "5. Dry run",
    time: "4 min",
    action:
      "Trace the optimised method on a small example in a table, step by step, one variable per column.",
  },
  {
    part: "6. Code and complexity",
    time: "2 min",
    action: "Write the code (short), then state time and space cost and why.",
  },
  {
    part: "7. Twist",
    time: "2 min",
    action:
      "Change one condition (Twist row) and ask what breaks and what changes.",
  },
  {
    part: "8. Recall",
    time: "1 min",
    action:
      "Ask the learner to explain it back in one sentence, using the clue words.",
  },
] as const;

export const CLASS_PLAN_60_MIN = [
  {
    block: "Warm-up",
    minutes: "5",
    activity:
      "Two quick recall questions from last session; one pattern-recognition flash round (clue words to technique).",
  },
  {
    block: "Scenario A (easy)",
    minutes: "15",
    activity: "Full eight-part template. Learner leads the dry run.",
  },
  {
    block: "Scenario B (medium)",
    minutes: "20",
    activity:
      "Same pattern as A with more constraints. Learners predict the next step before it is shown.",
  },
  {
    block: "Scenario C (twist)",
    minutes: "10",
    activity:
      "Give only the story and the twist; learners decide between two techniques and defend the choice.",
  },
  {
    block: "Recap and error log",
    minutes: "10",
    activity: "Each learner writes one sentence per scenario and logs any mistake.",
  },
] as const;

export const TEACHING_LEVELS = [
  {
    level: "Story level",
    audience: "Complete beginner or a non-coder",
    style:
      'Pure analogy, no code: "you keep a list of what you have already seen".',
  },
  {
    level: "Student level",
    audience: "Typical learner or exam candidate",
    style:
      "Steps, dry run, complexity, one example, and the standard definition for exams.",
  },
  {
    level: "Interview level",
    audience: "Placement candidate",
    style:
      "Brute force to optimal, edge cases, trade-offs, alternatives and follow-up twists.",
  },
] as const;

export const EXAM_ANSWER_STRUCTURE = [
  { marks: "2 marks", structure: "Definition or one-line idea, plus complexity." },
  {
    marks: "5 marks",
    structure: "Idea in two lines, algorithm steps, small example, time and space complexity.",
  },
  {
    marks: "10 marks",
    structure:
      "Problem statement, idea and why it works, pseudocode, dry-run table on given input, complexity analysis (with recurrence if recursive), advantages and limits, and a short conclusion.",
  },
] as const;

export const COMPLEXITY_BY_INPUT_SIZE = [
  {
    inputSize: "up to 10 to 12",
    aimFor: "O(n!) or O(2^n * n)",
    techniques: "Permutations, brute-force backtracking",
  },
  {
    inputSize: "up to 20 to 25",
    aimFor: "O(2^n)",
    techniques: "Subsets, bitmask DP, meet in the middle",
  },
  {
    inputSize: "up to 100 to 500",
    aimFor: "O(n^3)",
    techniques: "Floyd-Warshall, matrix chain DP",
  },
  {
    inputSize: "up to 5,000",
    aimFor: "O(n^2)",
    techniques: "Simple DP (LCS, edit distance), expand around centre",
  },
  {
    inputSize: "up to 100,000",
    aimFor: "O(n log n)",
    techniques: "Sorting, heaps, binary search, segment ideas",
  },
  {
    inputSize: "up to 1,000,000",
    aimFor: "O(n) or O(n log n)",
    techniques: "Hashing, two pointers, sliding window, prefix sums",
  },
  {
    inputSize: "up to 10^9 or more",
    aimFor: "O(log n) or O(sqrt n)",
    techniques: "Binary search, fast exponentiation, number theory",
  },
] as const;

export const QUICK_COMPLEXITY_REMINDERS = [
  { structure: "Hash map insert, lookup", cost: "O(1) average" },
  { structure: "Heap push, pop", cost: "O(log n)" },
  { structure: "Binary search", cost: "O(log n)" },
  { structure: "Merge sort, heap sort", cost: "O(n log n)" },
  { structure: "Quick sort", cost: "O(n log n) average, O(n^2) worst" },
  { structure: "BFS, DFS", cost: "O(V + E)" },
  { structure: "Dijkstra with a heap", cost: "O((V + E) log V)" },
  { structure: "Bellman-Ford", cost: "O(V * E)" },
  { structure: "Union-find with path compression", cost: "nearly O(1) amortised" },
  { structure: "Trie operation", cost: "O(length of word)" },
] as const;

export const SEVEN_DAY_PLAN = [
  { day: 1, focus: "Arrays and hashing core", scenarioIds: [1, 2, 3, 4, 5, 8, 15, 16, 17] },
  { day: 2, focus: "Strings and windows", scenarioIds: [19, 20, 23, 24, 25, 29] },
  { day: 3, focus: "Linked list and stack", scenarioIds: [30, 32, 34, 36, 42, 44, 45] },
  { day: 4, focus: "Trees", scenarioIds: [53, 54, 55, 57, 59, 66] },
  { day: 5, focus: "Graphs", scenarioIds: [67, 68, 69, 70, 73, 75, 77, 79] },
  { day: 6, focus: "Dynamic programming", scenarioIds: [80, 81, 82, 83, 84, 85, 86, 87] },
  { day: 7, focus: "Greedy, backtracking, search; mock test", scenarioIds: [94, 95, 99, 100, 102, 104, 106] },
] as const;

export const THIRTY_DAY_PLAN = [
  { week: 1, focus: "Arrays, hashing and strings", range: [1, 29] as [number, number] },
  { week: 2, focus: "Linked list, stack, queue, heap and trees", range: [30, 66] as [number, number] },
  { week: 3, focus: "Graphs and dynamic programming", range: [67, 93] as [number, number] },
  { week: 4, focus: "Greedy, backtracking, search, math, fundamentals; revision and mocks", range: [94, 120] as [number, number] },
] as const;

export const SIXTY_DAY_PLAN = [
  {
    phase: "Days 1 to 40",
    detail: "Learn three scenarios per day in handbook order, using the eight-part template.",
  },
  {
    phase: "Days 41 to 55",
    detail: "Revision rounds (day 1/3/7/21 schedule), error-log review, and two timed mocks per week.",
  },
  {
    phase: "Days 56 to 60",
    detail: "Mixed scenario shuffle with only the story shown; identify technique and complexity out loud.",
  },
] as const;
