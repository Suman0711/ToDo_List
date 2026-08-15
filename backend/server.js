import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data store (No external database)
let todos = [
  {
    id: '1',
    title: 'Design the dark theme system architecture',
    description: 'Establish cohesive slate/cyan/emerald tokens with zero purple shades',
    completed: true,
    priority: 'high',
    dueDate: '2026-08-16',
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 12).toISOString(),
  },
  {
    id: '2',
    title: 'Implement Express in-memory REST API endpoints',
    description: 'Support CRUD operations, status toggling, and fast filtering',
    completed: true,
    priority: 'high',
    dueDate: '2026-08-16',
    createdAt: new Date(Date.now() - 3600000 * 10).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
  {
    id: '3',
    title: 'Build sleek React + Vite frontend interface',
    description: 'Add fluid animations, inline editing, task metrics, and search',
    completed: false,
    priority: 'medium',
    dueDate: '2026-08-17',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
  {
    id: '4',
    title: 'Review production responsiveness and accessibility',
    description: 'Ensure smooth interactions on all viewports and keyboard navigation',
    completed: false,
    priority: 'low',
    dueDate: '2026-08-18',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

// Helper to generate unique ID
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 7);
};

// GET /api/todos - Retrieve all todos with optional query filters (filter=all|active|completed, search, priority)
app.get('/api/todos', (req, res) => {
  const { filter, search, priority, sort } = req.query;
  let result = [...todos];

  // Filter by status
  if (filter === 'active') {
    result = result.filter(t => !t.completed);
  } else if (filter === 'completed') {
    result = result.filter(t => t.completed);
  }

  // Filter by priority
  if (priority && priority !== 'all') {
    result = result.filter(t => t.priority === priority.toLowerCase());
  }

  // Filter by search term in title or description
  if (search && search.trim()) {
    const q = search.toLowerCase().trim();
    result = result.filter(t =>
      t.title.toLowerCase().includes(q) ||
      (t.description && t.description.toLowerCase().includes(q))
    );
  }

  // Sort
  if (sort === 'oldest') {
    result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  } else if (sort === 'priority') {
    const weights = { high: 3, medium: 2, low: 1 };
    result.sort((a, b) => (weights[b.priority] || 0) - (weights[a.priority] || 0));
  } else {
    // Default newest first
    result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  res.json({
    success: true,
    count: result.length,
    totalCount: todos.length,
    data: result
  });
});

// GET /api/todos/stats - Overview metrics
app.get('/api/todos/stats', (req, res) => {
  const total = todos.length;
  const completed = todos.filter(t => t.completed).length;
  const active = total - completed;
  const highPriority = todos.filter(t => !t.completed && t.priority === 'high').length;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  res.json({
    success: true,
    data: {
      total,
      completed,
      active,
      highPriority,
      completionRate
    }
  });
});

// POST /api/todos - Create a new todo
app.post('/api/todos', (req, res) => {
  const { title, description = '', priority = 'medium', dueDate = '' } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({
      success: false,
      message: 'Title is required'
    });
  }

  const validPriorities = ['low', 'medium', 'high'];
  const sanitizedPriority = validPriorities.includes(priority.toLowerCase())
    ? priority.toLowerCase()
    : 'medium';

  const newTodo = {
    id: generateId(),
    title: title.trim(),
    description: description.trim(),
    completed: false,
    priority: sanitizedPriority,
    dueDate: dueDate || '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  todos.unshift(newTodo);

  res.status(201).json({
    success: true,
    message: 'Todo created successfully',
    data: newTodo
  });
});

// PUT /api/todos/:id - Update existing todo
app.put('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  const { title, description, priority, completed, dueDate } = req.body;

  const index = todos.findIndex(t => t.id === id);
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Todo with ID ${id} not found`
    });
  }

  const existing = todos[index];
  const validPriorities = ['low', 'medium', 'high'];

  const updatedTodo = {
    ...existing,
    title: title !== undefined && title.trim() ? title.trim() : existing.title,
    description: description !== undefined ? description.trim() : existing.description,
    priority: priority && validPriorities.includes(priority.toLowerCase())
      ? priority.toLowerCase()
      : existing.priority,
    completed: typeof completed === 'boolean' ? completed : existing.completed,
    dueDate: dueDate !== undefined ? dueDate : existing.dueDate,
    updatedAt: new Date().toISOString()
  };

  todos[index] = updatedTodo;

  res.json({
    success: true,
    message: 'Todo updated successfully',
    data: updatedTodo
  });
});

// PATCH /api/todos/:id/toggle - Toggle completion status
app.patch('/api/todos/:id/toggle', (req, res) => {
  const { id } = req.params;
  const index = todos.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Todo with ID ${id} not found`
    });
  }

  todos[index].completed = !todos[index].completed;
  todos[index].updatedAt = new Date().toISOString();

  res.json({
    success: true,
    message: `Todo marked as ${todos[index].completed ? 'completed' : 'active'}`,
    data: todos[index]
  });
});

// DELETE /api/todos/:id - Delete a todo
app.delete('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  const initialLength = todos.length;
  todos = todos.filter(t => t.id !== id);

  if (todos.length === initialLength) {
    return res.status(404).json({
      success: false,
      message: `Todo with ID ${id} not found`
    });
  }

  res.json({
    success: true,
    message: 'Todo deleted successfully',
    id
  });
});

// DELETE /api/todos/bulk/completed - Clear all completed todos
app.delete('/api/todos/bulk/completed', (req, res) => {
  const countBefore = todos.length;
  todos = todos.filter(t => !t.completed);
  const clearedCount = countBefore - todos.length;

  res.json({
    success: true,
    message: `${clearedCount} completed task(s) cleared`,
    clearedCount
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Start listening
app.listen(PORT, () => {
  console.log(`⚡ Express Server is running on http://localhost:${PORT}`);
});
