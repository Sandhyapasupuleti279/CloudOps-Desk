# CloudOps Desk – Cloud Infrastructure Management System

CloudOps Desk is a full-stack web application designed to manage infrastructure incidents, monitor service health, and track incident status through an interactive dashboard.

## Live Application

- **Frontend:** https://cloudops-desk-frontend.onrender.com
- **Backend:** https://cloudops-desk-backend.onrender.com
- **GitHub Repository:** https://github.com/Sandhyapasupuleti279/CloudOps-Desk

## Features

- Dashboard with incident statistics
- Create and view incidents
- Search and filter incidents
- Update incident status
- Delete incidents
- REST API integration
- MongoDB database persistence

## Technology Stack

- **Frontend:** React.js, Vite, JavaScript, CSS, Axios
- **Backend:** Node.js, Express.js, Mongoose
- **Database:** MongoDB Atlas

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

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Sandhyapasupuleti279/CloudOps-Desk.git
cd CloudOps-Desk
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

Open a separate terminal from the project root:

```bash
cd client/server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside `client/server/`.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Never upload your actual `.env` file to GitHub.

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

Open http://localhost:5173/ in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/incidents` | Fetch all incidents |
| GET | `/api/incidents/:id` | Fetch one incident |
| POST | `/api/incidents` | Create an incident |
| PUT | `/api/incidents/:id` | Update an incident |
| DELETE | `/api/incidents/:id` | Delete an incident |

## Database

MongoDB Atlas is used to store incident information.

## Deployment

The frontend and backend are deployed using Render, with MongoDB Atlas as the database.

## Author

**Sandhya Rama**
