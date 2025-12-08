# Task Board Application

A task management board built with Next.js, TypeScript, and Tailwind CSS.

# Demo 

https://github.com/user-attachments/assets/851283ff-30a2-40aa-9f5a-cc00e9d7664d



## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## Features

- Task management across three columns (To Do, In Progress, Done)
- Search functionality to filter tasks
- Add, edit, update status and delete tasks
- Server-side in-memory persistence
- Responsive design

## Assumptions and Trade-offs

- **In-Memory Storage**: Used server-side in-memory storage (via `globalThis`) instead of a database. Data persists across requests while the server is running, but is lost on server restart. A production application would use a proper database (PostgreSQL, MongoDB, etc.).
- **Backend API**: Implemented Next.js API routes for CRUD operations, but without a persistent database layer (only persists while you have the server running).
- **Styling**: Used Tailwind CSS for rapid UI development with utility classes.
- **No Authentication**: The application doesn't include user authentication or multi-user support.

## What Would Be Improved With More Time

- **Backend Integration**: Add a proper backend API with database persistence
- **User Authentication**: Implement user accounts and authentication
- **Task Details**: Add more task properties (due date, priority, assignees, tags)
- **Filtering and Sorting**: Enhanced filtering options beyond search (by date, priority, etc.)
- **Task History**: Track task changes and show activity history
- **Keyboard Navigation**: Improve accessibility with keyboard shortcuts
- **Animations**: Add smoother transitions and micro-interactions
- **Testing**: Add comprehensive unit and integration tests
- **Optimistic Updates**: Better loading states and error handling
- **Internationalization**: Add support for multiple languages

## Approximate Time Spent

3 hours +

## Tech Stack

- [Next.js](https://nextjs.org) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
