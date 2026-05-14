export const ALL_MODULES = [
  "React Basics",
  "Node Basics", 
  "MongoDB Essentials",
  "Express Routes",
  "Authentication",
  "Deployment",
  "Testing",
  "Performance",
  "State Management",
  "Advanced Hooks"
] as const;

export type ModuleName = typeof ALL_MODULES[number];
