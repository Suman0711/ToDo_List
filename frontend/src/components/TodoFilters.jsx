import React from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';

export function TodoFilters({
  activeFilter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  priorityFilter,
  onPriorityFilterChange,
  sortBy,
  onSortChange
}) {
  return (
    <div className="controls-card">
      <div className="filter-tabs">
        <button
          className={`tab-btn ${activeFilter === 'all' ? 'active' : ''}`}
          onClick={() => onFilterChange('all')}
          id="filter-all"
        >
          All
        </button>
        <button
          className={`tab-btn ${activeFilter === 'active' ? 'active' : ''}`}
          onClick={() => onFilterChange('active')}
          id="filter-active"
        >
          Active
        </button>
        <button
          className={`tab-btn ${activeFilter === 'completed' ? 'active' : ''}`}
          onClick={() => onFilterChange('completed')}
          id="filter-completed"
        >
          Completed
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap', flexGrow: 1, justifyContent: 'flex-end' }}>
        {/* Search */}
        <div className="search-box">
          <Search size={16} />
          <input
            type="text"
            className="search-input"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            id="search-input"
          />
          {searchQuery && (
            <button
              type="button"
              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              onClick={() => onSearchChange('')}
              title="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Priority Filter */}
        <div className="priority-selector" style={{ padding: '0.2rem 0.5rem' }}>
          <select
            value={priorityFilter}
            onChange={(e) => onPriorityFilterChange(e.target.value)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-secondary)',
              fontSize: '0.8rem',
              outline: 'none',
              cursor: 'pointer'
            }}
            id="priority-filter-select"
          >
            <option value="all" style={{ background: '#111827', color: '#f8fafc' }}>All Priorities</option>
            <option value="high" style={{ background: '#111827', color: '#f43f5e' }}>High Priority</option>
            <option value="medium" style={{ background: '#111827', color: '#f59e0b' }}>Medium Priority</option>
            <option value="low" style={{ background: '#111827', color: '#38bdf8' }}>Low Priority</option>
          </select>
        </div>

        {/* Sort */}
        <div className="priority-selector" style={{ padding: '0.2rem 0.5rem' }}>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-secondary)',
              fontSize: '0.8rem',
              outline: 'none',
              cursor: 'pointer'
            }}
            id="sort-select"
          >
            <option value="newest" style={{ background: '#111827', color: '#f8fafc' }}>Newest First</option>
            <option value="oldest" style={{ background: '#111827', color: '#f8fafc' }}>Oldest First</option>
            <option value="priority" style={{ background: '#111827', color: '#f8fafc' }}>By Priority</option>
          </select>
        </div>
      </div>
    </div>
  );
}
