const API_BASE = '/api';

export const api = {
  // Fetch todos with optional query filters
  async getTodos({ filter = 'all', search = '', priority = 'all', sort = 'newest' } = {}) {
    const params = new URLSearchParams();
    if (filter && filter !== 'all') params.append('filter', filter);
    if (search) params.append('search', search);
    if (priority && priority !== 'all') params.append('priority', priority);
    if (sort) params.append('sort', sort);

    const res = await fetch(`${API_BASE}/todos?${params.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch todos');
    return res.json();
  },

  // Fetch stats overview
  async getStats() {
    const res = await fetch(`${API_BASE}/todos/stats`);
    if (!res.ok) throw new Error('Failed to fetch stats');
    return res.json();
  },

  // Create a new todo
  async createTodo(todoData) {
    const res = await fetch(`${API_BASE}/todos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(todoData)
    });
    if (!res.ok) throw new Error('Failed to create todo');
    return res.json();
  },

  // Toggle todo status
  async toggleTodo(id) {
    const res = await fetch(`${API_BASE}/todos/${id}/toggle`, {
      method: 'PATCH'
    });
    if (!res.ok) throw new Error('Failed to toggle todo status');
    return res.json();
  },

  // Update todo details
  async updateTodo(id, updateData) {
    const res = await fetch(`${API_BASE}/todos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updateData)
    });
    if (!res.ok) throw new Error('Failed to update todo');
    return res.json();
  },

  // Delete a todo
  async deleteTodo(id) {
    const res = await fetch(`${API_BASE}/todos/${id}`, {
      method: 'DELETE'
    });
    if (!res.ok) throw new Error('Failed to delete todo');
    return res.json();
  },

  // Clear completed todos
  async clearCompleted() {
    const res = await fetch(`${API_BASE}/todos/bulk/completed`, {
      method: 'DELETE'
    });
    if (!res.ok) throw new Error('Failed to clear completed todos');
    return res.json();
  },

  // Check health
  async checkHealth() {
    try {
      const res = await fetch(`${API_BASE}/health`);
      return res.ok;
    } catch {
      return false;
    }
  }
};
