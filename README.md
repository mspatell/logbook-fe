# Logbook

A React frontend for managing activity log entries. Supports creating, editing, deleting, and strike-through toggling of log entries via a REST API.

## Requirements

- Node.js >= 22
- npm

## Setup

```bash
npm install
```

Create a `.env` file in the project root:

```
REACT_APP_API_BASE_URL=https://<your-api-gateway-url>/prod
```

## Scripts

| Command | Description |
|---|---|
| `npm start` | Start dev server at http://localhost:3000 |
| `npm run build` | Build for production into `build/` |
| `npm test` | Run tests in interactive watch mode |

## Project Structure

```
src/
├── pages/
│   ├── Home.js          # Log list with delete and strike-through
│   ├── CreateNote.js    # New log entry form
│   └── EditNote.js      # Edit existing log entry
├── services/
│   └── api.js           # Axios API calls
├── styles/
│   ├── CreateNote.css
│   └── NotesList.css
├── App.js               # Router
├── index.js
└── index.css            # Global styles and CSS variables
```

## Routes

| Path | Page |
|---|---|
| `/` | Home — view all log entries |
| `/create` | Create a new log entry |
| `/edit/:id` | Edit an existing log entry |

## Environment Variables

| Variable | Description |
|---|---|
| `REACT_APP_API_BASE_URL` | Base URL of the backend API |
