# Student Management System

## Full Stack Overview
Complete system with Node.js/MySQL backend + Tailwind frontend.

## Quick Start
```
# Backend
cd student-management-system/backend
copy .env.example .env # Edit DB
npm install
npm start # localhost:5000

# Frontend (separate)
start student-management-system/frontend/index.html
```

## Features
**Backend**: REST API (GET/POST/DELETE students), MySQL, validation
**Frontend**: Responsive dashboard, table, form, notifications

## Files
- `backend/server.js` - Express API
- `backend/package.json` - Dependencies
- `frontend/index.html` - UI
- `dummy-data.sql` - Sample data
- `.env.example` - Config

## API
`GET/POST/DELETE http://localhost:5000/api/students`

## DB Setup
MySQL `student_db`, run `dummy-data.sql`, table auto-created.

**Production-ready!**
