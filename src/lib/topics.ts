export const DSA_TOPICS = [
  { id: "array", name: "Array", icon: "📊", description: "Sequential data storage" },
  { id: "linked-list", name: "Linked List", icon: "🔗", description: "Dynamic node connections" },
  { id: "stack", name: "Stack", icon: "📚", description: "LIFO data structure" },
  { id: "queue", name: "Queue", icon: "🚶", description: "FIFO data structure" },
  { id: "hash-table", name: "Hash Table", icon: "🗂️", description: "Key-value mapping" },
  { id: "binary-tree", name: "Binary Tree", icon: "🌳", description: "Hierarchical structure" },
  { id: "binary-search-tree", name: "Binary Search Tree", icon: "🔍", description: "Ordered tree structure" },
  { id: "heap", name: "Heap", icon: "⛰️", description: "Priority-based structure" },
  { id: "graph", name: "Graph", icon: "🕸️", description: "Nodes and edges" },
  { id: "sorting", name: "Sorting Algorithms", icon: "📈", description: "Ordering elements" },
  { id: "searching", name: "Searching Algorithms", icon: "🔎", description: "Finding elements" },
  { id: "dynamic-programming", name: "Dynamic Programming", icon: "🧩", description: "Optimal substructure" },
  { id: "recursion", name: "Recursion", icon: "🔄", description: "Self-referential solutions" },
  { id: "two-pointers", name: "Two Pointers", icon: "👆", description: "Dual index technique" },
  { id: "sliding-window", name: "Sliding Window", icon: "🪟", description: "Subarray optimization" },
] as const;

export const PROGRAMMING_LANGUAGES = [
  { id: "python", name: "Python", icon: "🐍" },
  { id: "java", name: "Java", icon: "☕" },
  { id: "cpp", name: "C++", icon: "⚡" },
] as const;

export type DSATopic = typeof DSA_TOPICS[number];
export type ProgrammingLanguage = typeof PROGRAMMING_LANGUAGES[number];
