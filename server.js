const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// In-memory dummy data
let tasks = [
  { id: 1, title: 'Learn React Hooks', completed: true },
  { id: 2, title: 'Set up Express server', completed: false }
];

// --- ROUTES ---

// Get all tasks
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

// Create a new task
// TODO: This route should be protected by JWT auth! Right now anyone can create tasks.
app.post('/api/tasks', (req, res) => {
  const { title } = req.body;
  
  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }

  const newTask = {
    id: tasks.length + 1,
    title,
    completed: false
  };
  
  tasks.push(newTask);
  
  // TODO: We need to broadcast the new task to all connected clients using WebSockets here.
  
  res.status(201).json(newTask);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
