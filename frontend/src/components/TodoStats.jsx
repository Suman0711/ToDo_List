import React from 'react';
import { CheckCheck, Clock, Flame, ListTodo } from 'lucide-react';

export function TodoStats({ stats }) {
  const {
    total = 0,
    completed = 0,
    active = 0,
    highPriority = 0,
    completionRate = 0
  } = stats || {};

  return (
    <section className="stats-card" aria-label="Task Statistics">
      <div className="stats-grid">
        <div className="stat-item">
          <span className="stat-label">Total Tasks</span>
          <div className="stat-value-group">
            <ListTodo size={18} color="var(--accent-cyan)" />
            <span className="stat-number">{total}</span>
          </div>
        </div>

        <div className="stat-item">
          <span className="stat-label">In Progress</span>
          <div className="stat-value-group">
            <Clock size={18} color="var(--accent-sky)" />
            <span className="stat-number">{active}</span>
          </div>
        </div>

        <div className="stat-item">
          <span className="stat-label">Completed</span>
          <div className="stat-value-group">
            <CheckCheck size={18} color="var(--accent-emerald)" />
            <span className="stat-number">{completed}</span>
            <span className="stat-sub">/ {total}</span>
          </div>
        </div>

        <div className="stat-item">
          <span className="stat-label">High Priority</span>
          <div className="stat-value-group">
            <Flame size={18} color="var(--accent-rose)" />
            <span className="stat-number">{highPriority}</span>
          </div>
        </div>
      </div>

      <div className="progress-container">
        <div className="progress-header">
          <span>Overall Completion</span>
          <span>{completionRate}%</span>
        </div>
        <div className="progress-bar-bg" role="progressbar" aria-valuenow={completionRate} aria-valuemin={0} aria-valuemax={100}>
          <div
            className="progress-bar-fill"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>
    </section>
  );
}
