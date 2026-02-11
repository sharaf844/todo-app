const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory database
let todos = [
  { id: 1, title: 'Learn Node.js', completed: false },
  { id: 2, title: 'Build a Todo App', completed: false }
];

let nextId = 3;

// =====================
// CREATE - POST /todos
// =====================
app.post('/todos', (req, res) => {
  const { title, completed } = req.body;

  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required' });
  }

  const newTodo = {
    id: nextId++,
    title: title.trim(),
    completed: completed || false
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// =====================
// READ - GET /todos
// =====================
app.get('/todos', (req, res) => {
  res.json(todos);
});

// =====================
// READ - GET /todos/:id
// =====================
app.get('/todos/:id', (req, res) => {
  const { id } = req.params;
  const todo = todos.find(t => t.id === parseInt(id));

  if (!todo) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  res.json(todo);
});

// =====================
// UPDATE - PUT /todos/:id
// =====================
app.put('/todos/:id', (req, res) => {
  const { id } = req.params;
  const { title, completed } = req.body;

  const todo = todos.find(t => t.id === parseInt(id));

  if (!todo) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  if (title !== undefined && title.trim() !== '') {
    todo.title = title.trim();
  }

  if (completed !== undefined) {
    todo.completed = completed;
  }

  res.json(todo);
});

// =====================
// DELETE - DELETE /todos/:id
// =====================
app.delete('/todos/:id', (req, res) => {
  const { id } = req.params;
  const index = todos.findIndex(t => t.id === parseInt(id));

  if (index === -1) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  const deletedTodo = todos.splice(index, 1);
  res.json(deletedTodo[0]);
});

// =====================
// DELETE ALL TODOS
// =====================
app.delete('/todos', (req, res) => {
  todos = [];
  res.json({ message: 'All todos deleted' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Todo App Server is running on http://localhost:${PORT}`);
  console.log('\nAvailable endpoints:');
  console.log('  GET    http://localhost:3000/todos         - Get all todos');
  console.log('  GET    http://localhost:3000/todos/:id     - Get specific todo');
  console.log('  POST   http://localhost:3000/todos         - Create new todo');
  console.log('  PUT    http://localhost:3000/todos/:id     - Update a todo');
  console.log('  DELETE http://localhost:3000/todos/:id     - Delete a todo');
  console.log('  DELETE http://localhost:3000/todos         - Delete all todos');
});
