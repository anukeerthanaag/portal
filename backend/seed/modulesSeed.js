const mongoose = require('mongoose');
const Module = require('../models/Module');

const YT = (id) => `https://www.youtube.com/embed/${id}`;

const modules = [
  {
    title: 'React Basics',
    description: 'Learn the fundamentals of React including components, JSX, props, and state.',
    videoUrl: YT('Ke90Tje7VS0'),
    duration: '2h 15m',
    questions: [
      {
        question: 'What does JSX stand for?',
        options: ['JavaScript XML', 'JavaScript XSL', 'JSON XML', 'JavaScript eXtended Syntax'],
        correctAnswer: 0,
      },
      {
        question: 'In React, which hook is commonly used for managing state in a functional component?',
        options: ['useEffect', 'useMemo', 'useState', 'useReducer'],
        correctAnswer: 2,
      },
      {
        question: 'Props are used to...',
        options: ['Handle component side-effects', 'Pass data from parent to child', 'Create global styles', 'Mutate state directly'],
        correctAnswer: 1,
      },
      {
        question: 'What is a component in React?',
        options: ['A reusable UI building block', 'A database table', 'A routing configuration', 'A server-only function'],
        correctAnswer: 0,
      },
    ],
  },
  {
    title: 'Node Basics',
    description: 'Understand Node.js fundamentals, modules, and building simple APIs.',
    videoUrl: YT('TlB_eWDSWyY'),
    duration: '1h 45m',
    questions: [
      {
        question: 'Node.js is primarily built for...',
        options: ['Running JavaScript outside the browser', 'Compiling TypeScript', 'Managing databases', 'Designing CSS'],
        correctAnswer: 0,
      },
      {
        question: 'Which module system does Node.js use by default?',
        options: ['ES Modules', 'CommonJS', 'AMD', 'UMD'],
        correctAnswer: 1,
      },
      {
        question: 'What is the purpose of package.json?',
        options: ['Storing environment variables', 'Defining project dependencies and scripts', 'Configuring MongoDB users', 'Rendering templates'],
        correctAnswer: 1,
      },
      {
        question: 'In Express, middleware functions are...',
        options: ['Only for templates', 'Functions executed in the request-response cycle', 'Database queries', 'Front-end components'],
        correctAnswer: 1,
      },
    ],
  },
  {
    title: 'MongoDB',
    description: 'Get started with MongoDB collections, documents, and querying.',
    videoUrl: YT('RRqY4v9k4bY'),
    duration: '1h 30m',
    questions: [
      {
        question: 'In MongoDB, data is stored as...',
        options: ['Rows and columns', 'Documents', 'Tables', 'Blocks'],
        correctAnswer: 1,
      },
      {
        question: 'A MongoDB collection is similar to...',
        options: ['A database', 'A table in relational databases', 'A server', 'An index file'],
        correctAnswer: 1,
      },
      {
        question: 'Which command is commonly used to find documents?',
        options: ['SELECT', 'FIND', 'GET', 'SEARCH'],
        correctAnswer: 1,
      },
      {
        question: 'MongoDB uses which type of identifier for the default _id field?',
        options: ['UUID', 'Auto-increment integer', 'ObjectId', 'String'],
        correctAnswer: 2,
      },
      {
        question: 'An aggregation pipeline is used for...',
        options: ['Only inserts', 'Data transformation and analysis', 'Schema migrations', 'User authentication'],
        correctAnswer: 1,
      },
    ],
  },
  {
    title: 'Express & APIs',
    description: 'Build REST APIs using Express with routing and middleware.',
    videoUrl: YT('E71d7Qx1Q8c'),
    duration: '1h 10m',
    questions: [
      {
        question: 'Express is a...',
        options: ['Template engine', 'Web application framework', 'Database', 'Operating system'],
        correctAnswer: 1,
      },
      {
        question: 'Which HTTP method is typically used for creating a resource?',
        options: ['GET', 'PUT', 'POST', 'PATCH'],
        correctAnswer: 2,
      },
      {
        question: 'What does app.use() do in Express?',
        options: ['Starts the server', 'Registers middleware', 'Defines database indexes', 'Authenticates users'],
        correctAnswer: 1,
      },
      {
        question: 'req.params typically contains...',
        options: ['Query string values', 'Route parameters', 'Request headers', 'Cookies'],
        correctAnswer: 1,
      },
    ],
  },
  {
    title: 'Full-Stack Review',
    description: 'A quick review of key full-stack concepts and patterns.',
    videoUrl: YT('dQw4w9WgXcQ'),
    duration: '45m',
    questions: [
      {
        question: 'In a full-stack app, the front-end primarily handles...',
        options: ['UI and user interactions', 'Direct database access', 'Server-side authentication', 'System scheduling'],
        correctAnswer: 0,
      },
      {
        question: 'The backend typically handles...',
        options: ['Rendering HTML pages only', 'Business logic and data access', 'CSS styling', 'Browser caching'],
        correctAnswer: 1,
      },
      {
        question: 'REST APIs commonly use...',
        options: ['HTTP methods', 'File system operations', 'Clipboard access', 'Keyboard shortcuts'],
        correctAnswer: 0,
      },
      {
        question: 'CORS controls...',
        options: ['Which browsers can access your API', 'Which ports your server listens on', 'Which CPU core runs Node', 'Database backups'],
        correctAnswer: 0,
      },
    ],
  },
];

async function run() {
  await mongoose.connect('mongodb://127.0.0.1:27017/ttp_db');

  for (const m of modules) {
    const existing = await Module.findOne({ title: m.title });
    if (!existing) {
      await Module.create(m);
      console.log(`Inserted module: ${m.title}`);
    } else {
      console.log(`Skipped (exists): ${m.title}`);
    }
  }

  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

