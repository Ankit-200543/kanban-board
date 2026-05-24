# Kanban Task Manager

A drag-and-drop task management board built with React.js — no UI libraries, no component frameworks. Just React, CSS, and the browser's native Drag & Drop API.

🔗 **Live Demo:** [kanban-board-ankit.netlify.app](https://kanban-board-ankit.netlify.app/)

---

## Features

- Drag and drop tasks across **To Do**, **In Progress**, and **Done** columns
- Add new tasks via a modal form
- Edit and delete existing tasks inline
- Persistent state with **localStorage** — tasks survive page refresh
- Fully custom CSS with design tokens — no Tailwind, no UI library

## Tech Stack

- **React.js** — useState, useEffect, component architecture
- **HTML5 Drag & Drop API** — native browser drag events
- **CSS3** — custom properties, flexbox, transitions
- **localStorage** — client-side persistence
- **Vite** — development and build tooling

## Getting Started

```bash
git clone https://github.com/your-username/kanban-board.git
cd kanban-board
npm install
npm run dev
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Section.jsx
│   └── AddTask.jsx
├── constants/
│   └── taskData.js
├── App.jsx
└── App.css
```