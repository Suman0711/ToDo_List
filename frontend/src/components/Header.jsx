import React from 'react';
import { CheckCircle2, Server } from 'lucide-react';

export function Header({ isOnline }) {
  return (
    <header className="app-header">
      <div className="logo-group">
        <div className="logo-icon-box">
          <CheckCircle2 size={24} strokeWidth={2.5} />
        </div>
        <div>
          <h1 className="brand-title">TaskFlow</h1>
          <p className="brand-subtitle">Express & React Minimal Dark Workspace</p>
        </div>
      </div>
      <div className="server-status" title={isOnline ? "Connected to Express Backend" : "Backend unreachable"}>
        <span className={`status-dot ${isOnline ? 'online' : 'offline'}`} />
        <Server size={14} />
        <span>{isOnline ? 'API Connected' : 'API Offline'}</span>
      </div>
    </header>
  );
}
