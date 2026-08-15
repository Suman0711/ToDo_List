import React, { useState } from 'react';
import { Plus, Calendar, Flag, Sparkles } from 'lucide-react';

export function TodoForm({ onAddTodo }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || isSubmitting) return;

    try {
      setIsSubmitting(true);
      await onAddTodo({
        title: title.trim(),
        description: description.trim(),
        priority,
        dueDate
      });
      setTitle('');
      setDescription('');
      setPriority('medium');
      setDueDate('');
      setIsExpanded(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="form-card" onSubmit={handleSubmit} id="add-todo-form">
      <div className="form-layout">
        <input
          id="todo-title-input"
          type="text"
          className="input-primary"
          placeholder="What needs to be done? (e.g. Deploy release v2.0)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setIsExpanded(true)}
          required
        />

        {isExpanded && (
          <>
            <textarea
              id="todo-description-input"
              className="input-description"
              placeholder="Add extra details, notes, or subtasks (optional)..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
            />

            <div className="form-controls-row">
              <div className="options-group">
                {/* Priority Selector */}
                <div className="priority-selector" title="Set task priority">
                  <Flag size={14} color="var(--text-muted)" />
                  <button
                    type="button"
                    className={`priority-btn ${priority === 'low' ? 'active low' : ''}`}
                    onClick={() => setPriority('low')}
                  >
                    Low
                  </button>
                  <button
                    type="button"
                    className={`priority-btn ${priority === 'medium' ? 'active medium' : ''}`}
                    onClick={() => setPriority('medium')}
                  >
                    Med
                  </button>
                  <button
                    type="button"
                    className={`priority-btn ${priority === 'high' ? 'active high' : ''}`}
                    onClick={() => setPriority('high')}
                  >
                    High
                  </button>
                </div>

                {/* Due Date */}
                <div className="date-input-wrapper">
                  <Calendar size={14} />
                  <input
                    type="date"
                    className="date-input"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn-submit"
                id="btn-add-todo"
                disabled={!title.trim() || isSubmitting}
              >
                <Plus size={16} strokeWidth={3} />
                <span>{isSubmitting ? 'Adding...' : 'Add Task'}</span>
              </button>
            </div>
          </>
        )}

        {!isExpanded && title.trim().length > 0 && (
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button
              type="submit"
              className="btn-submit"
              id="btn-quick-add"
              disabled={isSubmitting}
            >
              <Plus size={16} strokeWidth={3} />
              <span>Add Task</span>
            </button>
          </div>
        )}
      </div>
    </form>
  );
}
