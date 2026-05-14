import { Module, User } from "./types";

export const users: User[] = [
  { email: "teacher@test.com", password: "1234", role: "TEACHER", name: "Maya", school: "Sunrise School" }
];

export const modules: Module[] = [

  {
    id: 1,
    title: "Module 1: Introduction to React",
    duration: 10,
    videoUrl: "https://www.youtube.com/embed/SqcY0GlETPk?rel=0&modestbranding=1&iv_load_policy=3",
    status: "Not Started",
    quiz: [
      { q: "What is React?", options: ["Library", "Framework", "Language"], answer: 0 },
      { q: "Tailwind is?", options: ["CSS framework", "JS library", "Database"], answer: 0 },
      { q: "React uses?", options: ["Virtual DOM", "Real DOM", "No DOM"], answer: 0 }
    ]
  },
  {
    id: 2,
    title: "Module 2: JSX Basics",
    duration: 12,
    videoUrl: "https://www.youtube.com/embed/JvC7aA24m4Q?rel=0&modestbranding=1&iv_load_policy=3",
status: "Not Started",
    quiz: [
      { q: "JSX stands for?", options: ["Java Syntax", "JavaScript XML", "JSON"], answer: 1 },
      { q: "React is maintained by?", options: ["Google", "Facebook", "Microsoft"], answer: 1 },
      { q: "React components return?", options: ["HTML", "JSX", "CSS"], answer: 1 }
    ]
  },
  {
    id: 3,
    title: "Module 3: React Hooks",
    duration: 15,
    videoUrl: "https://www.youtube.com/embed/YxkcMszKEYY?rel=0&modestbranding=1&iv_load_policy=3",
status: "Completed",
    completedAt: "2024-03-26",
    quiz: [
      { q: "Which hook is used for state?", options: ["useState", "useEffect", "useRef"], answer: 0 },
      { q: "Which hook runs after render?", options: ["useEffect", "useState", "useMemo"], answer: 0 },
      { q: "Which hook is used for refs?", options: ["useRef", "useState", "useEffect"], answer: 0 }
    ]
  },
  {
    id: 4,
    title: "Module 4: Component Lifecycle",
    duration: 20,
    videoUrl: "https://www.youtube.com/embed/qnN_FuFNq2g?rel=0&modestbranding=1&iv_load_policy=3",
    status: "Not Started",
    quiz: [
      { q: "Which hook replaces componentDidMount?", options: ["useEffect", "useState", "useRef"], answer: 0 },
      { q: "Lifecycle methods exist in?", options: ["Class components", "Functional components", "Both"], answer: 0 },
      { q: "Unmounting phase is handled by?", options: ["componentWillUnmount", "useUnmount", "useEffect"], answer: 0 }
    ]
  },
  {
    id: 5,
    title: "Module 5: Routing in React",
    duration: 18,
    videoUrl: "https://www.youtube.com/embed/ZP8QyCIUeIA?rel=0&modestbranding=1&iv_load_policy=3",
    status: "Not Started",
    quiz: [
      { q: "React Router is used for?", options: ["Routing", "Styling", "Database"], answer: 0 },
      { q: "Which component defines routes?", options: ["BrowserRouter", "Route", "Link"], answer: 1 },
      { q: "Which component is used for navigation?", options: ["Link", "Route", "Switch"], answer: 0 }
    ]
  },
  {
    id: 6,
    title: "Module 6: Context API",
    duration: 22,
    videoUrl: "https://www.youtube.com/embed/QEEz11ubRbs?rel=0&modestbranding=1&iv_load_policy=3",
    status: "Not Started",
    quiz: [
      { q: "What problem does Context solve?", options: ["Prop drilling", "State persistence", "Routing"], answer: 0 },
      { q: "Which hook consumes context?", options: ["useContext", "useState", "useReducer"], answer: 0 },
      { q: "Context is useful for?", options: ["Global state", "Local state", "Static files"], answer: 0 }
    ]
  },
  {
    id: 7,
    title: "Module 7: Advanced Forms",
    duration: 25,
    videoUrl: "https://www.youtube.com/embed/wB3Jf7yyvfU?rel=0&modestbranding=1&iv_load_policy=3",
    status: "Not Started",
    quiz: [
      { q: "Controlled components use?", options: ["State", "Refs", "Props"], answer: 0 },
      { q: "Uncontrolled components use?", options: ["Refs", "State", "Hooks"], answer: 0 },
      { q: "What is a popular form library?", options: ["React Hook Form", "Redux", "Axios"], answer: 0 }
    ]
  },
  {
    id: 8,
    title: "Module 8: External APIs",
    duration: 30,
    videoUrl: "https://www.youtube.com/embed/NxAwOjb_NlA?rel=0&modestbranding=1&iv_load_policy=3",
    status: "Not Started",
    quiz: [
      { q: "What is used for HTTP requests?", options: ["Fetch/Axios", "States", "Reducers"], answer: 0 },
      { q: "Where should API calls happen?", options: ["useEffect", "render", "Constructor"], answer: 0 },
      { q: "What is 'async'?", options: ["Non-blocking function", "Blocking function", "CSS property"], answer: 0 }
    ]
  },
  {
    id: 9,
    title: "Module 9: Performance",
    duration: 28,
    videoUrl: "https://www.youtube.com/embed/CaShN6mCJB0?rel=0&modestbranding=1&iv_load_policy=3",
    status: "Not Started",
    quiz: [
      { q: "What prevents re-renders?", options: ["React.memo", "useState", "useEffect"], answer: 0 },
      { q: "Which hook memos values?", options: ["useMemo", "useCallback", "useRef"], answer: 0 },
      { q: "Which hook memos functions?", options: ["useCallback", "useMemo", "useContext"], answer: 0 }
    ]
  },
  {
    id: 10,
    title: "Module 10: Testing Basics",
    duration: 35,
    videoUrl: "https://www.youtube.com/embed/8Xwq35cPwYg?rel=0&modestbranding=1&iv_load_policy=3",
    status: "Not Started",
    quiz: [
      { q: "What is a popular test runner?", options: ["Jest", "React", "Node"], answer: 0 },
      { q: "Testing Library focuses on?", options: ["User interaction", "Implementation details", "Styling"], answer: 0 },
      { q: "A 'unit test' tests?", options: ["Single function/part", "Entire app", "Database"], answer: 0 }
    ]
  }
];

