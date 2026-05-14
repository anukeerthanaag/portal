
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const User = require('./models/User.js');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Progress = require('./models/Progress.js');
const Module = require('./models/Module.js');
const moduleRoutes = require('./routes/moduleRoutes.js');

const app = express();

const PORT = 5000;

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());

// Module routes
app.use('/api/modules', moduleRoutes);


// Middleware
const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }
  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }
  try {
    const decoded = jwt.verify(token, 'secret123');
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

const authorizeTeacher = (req, res, next) => {
  if (req.user.role !== 'teacher') {
    return res.status(403).json({ message: 'Teacher role required' });
  }
  next();
};

const authorizeAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin role required' });
  }
  next();
};

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'API running', db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

app.get('/debug/users', async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json({ count: users.length, users });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/debug/progress', async (req, res) => {
  try {
    const progress = await Progress.find().populate('teacherId', 'name email school');
    res.json({ count: progress.length, progress });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/signup', async (req, res) => {
  const { name, email, password, role } = req.body;
  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const user = new User({ name, email, password: hashedPassword, role: role || 'teacher' });
    await user.save();
    res.status(201).json({ message: 'User created successfully' });
  } catch (error) {
    if (error.code === 11000) {
      res.status(400).json({ message: 'Email already exists' });
    } else {
  res.status(500).json({ error: 'Server error' });
    }
  }
});

// LOGIN API
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).send("User not found");
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).send("Invalid password");
    }

    const token = jwt.sign({ id: user._id, role: user.role }, 'secret123');
    res.json({
      message: "Login successful",
      role: user.role,
      token
    });

  } catch (err) {
    res.status(500).json(err);
  }
});

// Progress API
app.post('/progress', protect, authorizeTeacher, async (req, res) => {
  try {
    const { moduleId, progress, completed, courseName } = req.body;

    if (!moduleId) {
      return res.status(400).json({ error: 'moduleId is required' });
    }

    const completedAt = completed === true ? new Date() : undefined;

    const newProgress = new Progress({
      teacherId: req.user.id,
      moduleId,
      // Keep courseName temporarily for backward compatibility (older clients)
      courseName,
      progress,
      completed,
      completedAt,
    });

    await newProgress.save();

    // Required by UI debugging
    return res.json({
      message: 'Progress saved successfully',
      progress: newProgress,
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});


// Teacher Progress API - USER SPECIFIC (only logged-in teacher)
app.get('/progress', protect, authorizeTeacher, async (req, res) => {
  try {
    const progress = await Progress.find({ teacherId: req.user.id })
      .populate('moduleId', 'title duration videoUrl')
      .sort({ createdAt: -1 });

    // Temporary: keep response shape simple; front-end relies on moduleId fields.
    return res.json(progress);
  } catch (err) {
    return res.status(500).json({ error: 'Server error' });
  }
});

// Admin All Progress API (all teachers)
app.get('/all-progress', protect, authorizeAdmin, async (req, res) => {
  try {
    const progress = await Progress.find()
      .populate('teacherId', 'name email school')
      .populate('moduleId', 'title duration videoUrl description')
      .sort({ createdAt: -1 });

    return res.json(progress);
  } catch (err) {
    return res.status(500).json({ error: 'Server error' });
  }
});


// Admin Teachers endpoint
app.get('/admin/teachers', protect, authorizeAdmin, async (req, res) => {
  try {
    const teachers = await User.find({ role: 'teacher' }).select('name email school');
    const teachersWithStats = await Promise.all(teachers.map(async (teacher) => {
      const completedCount = await Progress.countDocuments({ teacherId: teacher._id, completed: true });
      const lastActivity = await Progress.findOne({ teacherId: teacher._id }).sort({ createdAt: -1 }).select('createdAt');
      return {
        id: teacher._id,
        name: teacher.name,
        email: teacher.email,
        school: teacher.school,
        totalModules: 10,
        modulesCompleted: completedCount,
        completionRate: Math.round((completedCount / 10) * 100),
        lastActivity: lastActivity ? lastActivity.createdAt.toISOString().split('T')[0] : null
      };
    }));
    res.json(teachersWithStats);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

const seedUsers = async () => {
  const sampleUsers = [
    { name: 'Admin User', email: 'admin@xperi.com', password: 'admin123', role: 'admin', school: 'HQ' },
    { name: 'Maya Angelou', email: 'maya@sunrise.com', password: '1234', role: 'teacher', school: 'Sunrise School' },
    { name: 'John Doe', email: 'john@central.com', password: '1234', role: 'teacher', school: 'Central School' },
    { name: 'Jane Smith', email: 'jane@westside.com', password: '1234', role: 'teacher', school: 'Westside Academy' }
  ];

  for (const userData of sampleUsers) {
    const existing = await User.findOne({ email: userData.email });
    if (!existing) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(userData.password, salt);
      const user = new User({ ...userData, password: hashedPassword });
      await user.save();
      console.log(`Seeded user: ${userData.email}`);
    }
  }
};

const connectDB = async () => {
  try {
    const connStr = 'mongodb://127.0.0.1:27017/ttp_db';
    console.log('Connecting to MongoDB:', connStr);
    await mongoose.connect(connStr);
    const dbName = mongoose.connection.db.databaseName;
    console.log(`✅ Connected to MongoDB: ${dbName}`);
    console.log('Collections available:', Object.keys(mongoose.connection.collections));
    await seedUsers(); // Seed on startup
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
  }
};

startServer();

