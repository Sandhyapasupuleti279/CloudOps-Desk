
# CloudOps Desk – Cloud Infrastructure Management System

CloudOps Desk is a full-stack web application designed to manage infrastructure incidents, monitor service health, and track incident status through an interactive dashboard.

## Features

- Dashboard with incident statistics
- Create and view incidents
- Search and filter incidents
- Update incident status
- Delete incidents
- REST API integration
- MongoDB database persistence

## Technology Stack

**Frontend:** React.js, Vite, JavaScript, CSS, Axios

**Backend:** Node.js, Express.js, Mongoose

**Database:** MongoDB Atlas

## Project Structure

```text
cloudops-desk/
├── client/
│   ├── server/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── server.js
│   │   └── package.json
│   ├── src/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
├── .gitignore
└── README.md
```

## Installation

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd cloudops-desk
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

```bash
cd server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside `client/server/`.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Never upload your actual `.env` file.

### 5. Start the backend

From `client/server`:

```bash
npm run dev
```

### 6. Start the frontend

Open another terminal:

```bash
cd client
npm run dev
```

Open http://localhost:5173/

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/incidents | Fetch all incidents |
| GET | /api/incidents/:id | Fetch one incident |
| POST | /api/incidents | Create incident |
| PUT | /api/incidents/:id | Update incident |
| DELETE | /api/incidents/:id | Delete incident |

## Database

MongoDB Atlas stores incident information.

## Author

Sandhya Rama
