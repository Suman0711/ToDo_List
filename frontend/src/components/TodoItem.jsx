import React, { useState } from 'react';
import { Check, Trash2, Edit3, Calendar, Clock, AlertCircle, X } from 'lucide-react';

export function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDesc, setEditDesc] = useState(todo.description || '');
  const [editPriority, setEditPriority] = useState(todo.priority);
  const [editDueDate, setEditDueDate] = useState(todo.dueDate || '');

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editTitle.trim()) return;

    await onUpdate(todo.id, {
      title: editTitle.trim(),
      description: editDesc.trim(),
      priority: editPriority,
      dueDate: editDueDate
    });
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditTitle(todo.title);
    setEditDesc(todo.description || '');
    setEditPriority(todo.priority);
    setEditDueDate(todo.dueDate || '');
    setIsEditing(false);
  };

  // Format date helper
  const formatDate = (dateString) => {
    if (!dateString) return null;
    try {
      const d = new Date(dateString);
      return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    } catch {
      return dateString;
    }
  };

  if (isEditing) {
    return (
      <div className="todo-item" style={{ borderColor: 'var(--accent-cyan)' }}>
        <form className="edit-form-wrapper" onSubmit={handleSaveEdit}>
          <input
            type="text"
            className="input-primary"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="Task title"
            autoFocus
            required
          />
          <textarea
            className="input-description"
            value={editDesc}
            onChange={(e) => setEditDesc(e.target.value)}
            placeholder="Add description..."
            rows={2}
          />
          <div className="form-controls-row">
            <div className="options-group">
              <div className="priority-selector">
                <button
                  type="button"
                  className={`priority-btn ${editPriority === 'low' ? 'active low' : ''}`}
                  onClick={() => setEditPriority('low')}
                >
                  Low
                </button>
                <button
                  type="button"
                  className={`priority-btn ${editPriority === 'medium' ? 'active medium' : ''}`}
                  onClick={() => setEditPriority('medium')}
                >
                  Med
                </button>
                <button
                  type="button"
                  className={`priority-btn ${editPriority === 'high' ? 'active high' : ''}`}
                  onClick={() => setEditPriority('high')}
                >
                  High
                </button>
              </div>

              <div className="date-input-wrapper">
                <Calendar size={13} />
                <input
                  type="date"
                  className="date-input"
                  value={editDueDate}
                  onChange={(e) => setEditDueDate(e.target.value)}
                />
              </div>
            </div>

            <div className="edit-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={handleCancelEdit}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-save"
                disabled={!editTitle.trim()}
              >
                Save
              </button>
            </div>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`} id={`todo-item-${todo.id}`}>
      {/* Checkbox button */}
      <button
        type="button"
        className={`custom-checkbox ${todo.completed ? 'checked' : ''}`}
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        <Check size={14} strokeWidth={3.5} />
      </button>

      {/* Todo main body */}
      <div className="todo-body">
        <div className="todo-header-line">
          <span className="todo-title">{todo.title}</span>
          <span className={`badge-priority ${todo.priority}`}>
            {todo.priority}
          </span>
        </div>

        {todo.description && (
          <p className="todo-desc">{todo.description}</p>
        )}

        <div className="todo-meta">
          {todo.dueDate && (
            <span className="meta-chip" title="Due Date">
              <Calendar size={13} color="var(--accent-sky)" />
              <span>Due {formatDate(todo.dueDate)}</span>
            </span>
          )}
          <span className="meta-chip" title="Created date">
            <Clock size={13} />
            <span>{formatDate(todo.createdAt)}</span>
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="todo-actions">
        <button
          type="button"
          className="action-icon-btn"
          onClick={() => setIsEditing(true)}
          title="Edit task"
          aria-label="Edit task"
        >
          <Edit3 size={15} />
        </button>
        <button
          type="button"
          className="action-icon-btn delete"
          onClick={() => onDelete(todo.id)}
          title="Delete task"
          aria-label="Delete task"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
}
