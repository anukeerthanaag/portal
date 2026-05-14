export interface QuizQuestion {
  question: string;
  options: string[];
  answer: number;
}

export interface ModuleData {
  id: string;
  title: string;
  duration: string;
  videoUrl: string;
  quiz: QuizQuestion[];
}

export const MODULES: ModuleData[] = [
  {
    id: "react-basics",
    title: "React Basics",
    duration: "30 mins",
    videoUrl: "https://www.youtube.com/embed/Ke90Tje7VS0",
    quiz: [
      {
        question: "What is React?",
        options: ["Library", "Framework", "Language"],
        answer: 0
      },
      {
        question: "Who developed React?",
        options: ["Google", "Facebook", "Microsoft"],
        answer: 1
      },
      {
        question: "What is JSX?",
        options: ["CSS preprocessor", "JavaScript syntax extension", "Database query language"],
        answer: 1
      }
    ]
  },
  {
    id: "node-basics",
    title: "Node.js Basics",
    duration: "25 mins",
    videoUrl: "https://www.youtube.com/embed/TlB_eWDS5h4",
    quiz: [
      {
        question: "What is Node.js?",
        options: ["Browser", "JavaScript runtime", "Framework"],
        answer: 1
      },
      {
        question: "Node.js uses which JavaScript engine?",
        options: ["V8", "SpiderMonkey", "Chakra"],
        answer: 0
      }
    ]
  },
  {
    id: "mongodb",
    title: "MongoDB Essentials",
    duration: "35 mins",
    videoUrl: "https://www.youtube.com/embed/ExcH55v5t_Y",
    quiz: [
      {
        question: "MongoDB stores data in?",
        options: ["Tables", "JSON-like documents", "Graphs"],
        answer: 1
      },
      {
        question: "MongoDB is a?",
        options: ["SQL", "NoSQL", "GraphQL"],
        answer: 1
      }
    ]
  },
  {
    id: "express",
    title: "Express Routes",
    duration: "28 mins",
    videoUrl: "https://www.youtube.com/embed/U9GH8W6Pl90",
    quiz: [
      {
        question: "Express is a?",
        options: ["Database", "Web framework", "Testing tool"],
        answer: 1
      },
      {
        question: "app.get() handles?",
        options: ["POST", "GET", "PUT"],
        answer: 1
      }
    ]
  },
  {
    id: "auth",
    title: "Authentication",
    duration: "32 mins",
    videoUrl: "https://www.youtube.com/embed/Op9do9CuA2A",
    quiz: [
      {
        question: "JWT stands for?",
        options: ["JSON Web Token", "Java Web Token", "JavaScript Web Token"],
        answer: 0
      },
      {
        question: "bcrypt is used for?",
        options: ["Encryption", "Hashing", "Encoding"],
        answer: 1
      }
    ]
  }
];
