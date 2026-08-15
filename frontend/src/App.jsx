import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { TodoStats } from './components/TodoStats';
import { TodoForm } from './components/TodoForm';
import { TodoFilters } from './components/TodoFilters';
import { TodoItem } from './components/TodoItem';
import { api } from './services/api';
import { CheckCircle, Inbox, Loader2, Sparkles } from 'lucide-react';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    active: 0,
    highPriority: 0,
    completionRate: 0
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(true);
  const [toastMessage, setToastMessage] = useState(null);

  // Filters & Search
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Show Toast helper
  const showToast = (message, type = 'success') => {
    setToastMessage({ message, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Fetch data
  const fetchData = useCallback(async () => {
    try {
      const [todosRes, statsRes] = await Promise.all([
        api.getTodos({
          filter: activeFilter,
          search: searchQuery,
          priority: priorityFilter,
          sort: sortBy
        }),
        api.getStats()
      ]);

      if (todosRes.success) {
        setTodos(todosRes.data);
      }
      if (statsRes.success) {
        setStats(statsRes.data);
      }
      setIsOnline(true);
    } catch (err) {
      console.error('Error fetching data:', err);
      setIsOnline(false);
      showToast('Could not reach backend server', 'error');
    } finally {
      setIsLoading(false);
    }
  }, [activeFilter, searchQuery, priorityFilter, sortBy]);

  // Initial load and on filter changes
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Add todo
  const handleAddTodo = async (todoData) => {
    try {
      const res = await api.createTodo(todoData);
      if (res.success) {
        showToast('Task added successfully');
        await fetchData();
      }
    } catch (err) {
      console.error(err);
      showToast('Failed to add task', 'error');
    }
  };

  // Toggle todo
  const handleToggleTodo = async (id) => {
    // Optimistic UI update
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );

    try {
      const res = await api.toggleTodo(id);
      if (res.success) {
        // Refresh full stats
        const statsRes = await api.getStats();
        if (statsRes.success) setStats(statsRes.data);
      }
    } catch (err) {
      console.error(err);
      showToast('Failed to update status', 'error');
      fetchData(); // Rollback
    }
  };

  // Update todo
  const handleUpdateTodo = async (id, updateData) => {
    try {
      const res = await api.updateTodo(id, updateData);
      if (res.success) {
        showToast('Task updated');
        await fetchData();
      }
    } catch (err) {
      console.error(err);
      showToast('Failed to update task', 'error');
    }
  };

  // Delete todo
  const handleDeleteTodo = async (id) => {
    // Optimistic UI update
    setTodos((prev) => prev.filter((t) => t.id !== id));

    try {
      const res = await api.deleteTodo(id);
      if (res.success) {
        showToast('Task removed');
        const statsRes = await api.getStats();
        if (statsRes.success) setStats(statsRes.data);
      }
    } catch (err) {
      console.error(err);
      showToast('Failed to delete task', 'error');
      fetchData();
    }
  };

  // Clear completed
  const handleClearCompleted = async () => {
    try {
      const res = await api.clearCompleted();
      if (res.success) {
        showToast(`${res.clearedCount} completed task(s) removed`);
        await fetchData();
      }
    } catch (err) {
      console.error(err);
      showToast('Failed to clear tasks', 'error');
    }
  };

  const hasCompletedTodos = stats.completed > 0;

  return (
    <div className="app-container">
      {/* Header */}
      <Header isOnline={isOnline} />

      {/* Stats / Progress */}
      <TodoStats stats={stats} />

      {/* New Todo Form */}
      <TodoForm onAddTodo={handleAddTodo} />

      {/* Filter and Search Bar */}
      <TodoFilters
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        priorityFilter={priorityFilter}
        onPriorityFilterChange={setPriorityFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {/* Todo List Area */}
      {isLoading ? (
        <div className="loading-spinner">
          <Loader2 className="animate-spin" size={32} />
        </div>
      ) : todos.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon-box">
            <Inbox size={26} />
          </div>
          <h3 className="empty-title">
            {searchQuery
              ? 'No matching tasks found'
              : activeFilter === 'completed'
              ? 'No completed tasks yet'
              : 'No tasks on your list'}
          </h3>
          <p className="empty-desc">
            {searchQuery
              ? 'Try modifying your search or filter criteria'
              : 'Add your first task above to keep your workflow organized.'}
          </p>
        </div>
      ) : (
        <div className="todo-list-wrapper">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggleTodo}
              onUpdate={handleUpdateTodo}
              onDelete={handleDeleteTodo}
            />
          ))}

          {/* List Footer with bulk clear option */}
          <div className="list-footer">
            <span>
              Showing {todos.length} {todos.length === 1 ? 'task' : 'tasks'}
            </span>
            {hasCompletedTodos && (
              <button
                type="button"
                className="btn-clear-completed"
                onClick={handleClearCompleted}
                id="btn-clear-completed"
              >
                Clear completed ({stats.completed})
              </button>
            )}
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className={`toast ${toastMessage.type}`} role="alert">
          {toastMessage.type === 'error' ? (
            <Sparkles size={16} color="var(--accent-rose)" />
          ) : (
            <CheckCircle size={16} color="var(--accent-emerald)" />
          )}
          <span>{toastMessage.message}</span>
        </div>
      )}
    </div>
  );
}
