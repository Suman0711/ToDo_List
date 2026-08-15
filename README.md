# ⚡ TaskFlow — Modern Full-Stack Todo Application

> A sleek, high-performance Todo & Task Management workspace built with **React 18 + Vite** and an **Express** REST API, styled in a bespoke dark-themed glassmorphism aesthetic.

---

## 🌟 Features

- **🎨 Modern Dark Theme Design**: Crafted with an emerald, cyan, and slate palette with glassmorphism cards, glowing status indicators, and smooth micro-animations.
- **⚡ Full CRUD Functionality**: Create, edit, toggle completion status, and delete tasks with instant UI updates.
- **📊 Real-Time Metrics & Analytics**: Live overview cards showing Total, Active, Completed, and High-Priority task counters with an animated progress bar.
- **🔍 Advanced Search & Filtering**:
  - Search by task title or description in real time.
  - Filter by status (`All`, `Active`, `Completed`).
  - Filter by priority (`High`, `Medium`, `Low`).
  - Sort by `Newest First`, `Oldest First`, or `Highest Priority`.
- **✏️ Inline & Modal Task Editing**: Update task title, description, priority, and due dates effortlessly.
- **🧹 Bulk Task Management**: One-click action to clear all completed tasks.
- **🚀 Zero-Config In-Memory Backend**: Fast Express REST API with pre-populated sample tasks and no external database setup required.
- **📱 Fully Responsive**: Optimized layouts for mobile, tablet, and desktop viewports.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React 18](https://react.dev/) + [Vite 6](https://vite.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Typography**: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) & [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)
- **Styling**: Vanilla CSS3 with CSS Custom Properties (Variables), Flexbox, CSS Grid, and Glassmorphism effects

### Backend
- **Runtime**: [Node.js](https://nodejs.org/) (ES Modules)
- **Framework**: [Express 4](https://expressjs.com/)
- **Middleware**: `cors`, `express.json`
- **Data Store**: In-Memory Store with unique ID generation and filtering

---

## 📁 Project Structure

```text
ToDo_List/
├── .gitignore              # Git ignore rules for node_modules, build artifacts, etc.
├── package.json            # Root scripts for running frontend and backend
├── README.md               # Project documentation
├── backend/
│   ├── package.json        # Backend dependencies (express, cors)
│   └── server.js           # Express REST API server & in-memory store
└── frontend/
    ├── index.html          # HTML entry point with Google Fonts
    ├── package.json        # Frontend dependencies (react, vite, lucide-react)
    ├── vite.config.js      # Vite configuration with API proxy (/api -> :5000)
    └── src/
        ├── App.jsx         # Main dashboard layout & state management
        ├── main.jsx        # React root rendering
        ├── index.css       # Global design system & theme tokens
        ├── components/
        │   ├── Header.jsx       # App header with branding and action buttons
        │   ├── TodoStats.jsx    # Analytics cards & completion rate progress bar
        │   ├── TodoFilters.jsx  # Search bar, status tabs, priority & sort selectors
        │   ├── TodoForm.jsx     # Task creation modal with priority & date pickers
        │   └── TodoItem.jsx     # Individual task card with inline edit & actions
        └── services/
            └── api.js      # Centralized API service layer (fetch-based)
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) (v9 or higher)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Suman0711/ToDo_List.git
   cd ToDo_List
   ```

2. **Install Backend Dependencies:**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies:**
   ```bash
   cd ../frontend
   npm install
   ```

---

## 🏃 Running the Application

You can run the backend and frontend in separate terminal windows.

### 1. Start the Backend Server (Port `5000`)
```bash
# From the backend directory
npm run dev
# OR from the root directory
npm run dev:backend
```
> Server will start at: `http://localhost:5000`

### 2. Start the Frontend Development Server (Port `5173`)
```bash
# From the frontend directory
npm run dev
# OR from the root directory
npm run dev:frontend
```
> Open your browser and navigate to: `http://localhost:5173`

*(The Vite frontend is pre-configured to proxy `/api` requests directly to `http://localhost:5000`)*

---

## 📡 REST API Reference

All endpoints are prefixed with `/api`.

| Method | Endpoint | Description | Query / Body Parameters |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/todos` | Fetch all tasks with optional filters | `?filter=all\|active\|completed`<br>`?priority=all\|high\|medium\|low`<br>`?search=keyword`<br>`?sort=newest\|oldest\|priority` |
| `GET` | `/api/todos/stats` | Get overview metrics & completion rate | — |
| `POST` | `/api/todos` | Create a new task | `{ "title": "Task name", "description": "...", "priority": "high", "dueDate": "YYYY-MM-DD" }` |
| `PUT` | `/api/todos/:id` | Update an existing task | `{ "title", "description", "priority", "completed", "dueDate" }` |
| `PATCH` | `/api/todos/:id/toggle` | Toggle completion status | — |
| `DELETE` | `/api/todos/:id` | Delete a single task by ID | — |
| `DELETE` | `/api/todos/bulk/completed` | Clear all completed tasks | — |
| `GET` | `/api/health` | Health check endpoint | — |

---

## 📜 Available NPM Scripts

### Root Directory
- `npm run dev:backend` — Starts the Express backend server
- `npm run dev:frontend` — Starts the Vite frontend dev server

### Backend Directory (`cd backend`)
- `npm start` — Starts server using standard Node runtime
- `npm run dev` — Starts server with automatic file watching (`node --watch`)

### Frontend Directory (`cd frontend`)
- `npm run dev` — Starts Vite dev server with HMR on `http://localhost:5173`
- `npm run build` — Compiles production bundle to `frontend/dist/`
- `npm run preview` — Locally preview the production build

---

## 📄 License

This project is licensed under the [ISC License](LICENSE).