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

## Application Architecture

```text
React.js (Frontend)
       |
       | Axios HTTP Requests
       |
Express.js + Node.js (Backend)
       |
       | Mongoose (ODM)
       |
MongoDB Atlas (Database)
```

### Architecture Explanation

- **React.js:** Provides the user interface and incident management dashboard.
- **Axios:** Sends HTTP requests from the frontend to the backend.
- **Node.js and Express.js:** Handle server-side logic and REST API requests.
- **Mongoose:** Provides object data modeling between Node.js and MongoDB.
- **MongoDB Atlas:** Stores incident information.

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

MongoDB Atlas is used to store incident information. Mongoose is used to define the incident schema and interact with the database.

## Deployment

The frontend and backend are deployed using Render, with MongoDB Atlas as the database.

## Screenshots

### 1. Dashboard
![CloudOps Desk Dashboard](dashboard.png)

### 2. Incident Management
![Incident Management](incidents.png)

### 3. Create New Incident
![Create Incident](create-incident.png)

### 4. Search Incidents
![Search Incident](search-incident.png)

### 5. Incident Status Management
![Incident Status](status-filter.png.png)


## AI Development Experience – Code0

The Code0 VS Code extension was used during the development of CloudOps Desk to assist with application understanding, code development, API integration and debugging.

### Development Activities Using Code0

**1. Axios API Configuration**

- **Task:** Configure frontend communication with the backend.
- **Code0 assistance:** Used prompts to help create and configure the reusable Axios API service.
- **Independent verification:** Reviewed the API base URL and tested frontend communication with the deployed backend.
- **Outcome:** Configured centralized API communication.

**2. MongoDB Incident Model**

- **Task:** Create the incident database model.
- **Code0 assistance:** Used prompts to help structure the Mongoose Incident schema.
- **Independent verification:** Reviewed the schema fields and incident status options.
- **Outcome:** Created a structured model for storing incident information.

**3. Express REST API Development**

- **Task:** Implement incident management API routes.
- **Code0 assistance:** Used prompts to assist with GET, POST, PUT and DELETE route development.
- **Independent verification:** Tested the API operations and checked the returned responses.
- **Outcome:** Implemented REST API operations for incident management.

**4. Backend Integration**

- **Task:** Connect the incident routes to the Express server.
- **Code0 assistance:** Used prompts to assist with integrating the routes into the backend server.
- **Independent verification:** Checked the server configuration and accessed the deployed API endpoints.
- **Outcome:** Connected the incident routes to the backend application.

**5. Debugging and Testing**

- **Task:** Identify and resolve application integration issues.
- **Code0 assistance:** Used AI-assisted guidance to understand configuration and debugging issues.
- **Independent verification:** Tested incident creation, viewing, status updates, deletion, search and filtering.
- **Outcome:** Verified the major incident management workflows.

### Learning and Verification

Code0 helped support the development process and understand different parts of the MERN stack. Its suggestions were reviewed and the resulting application functionality was tested independently.

## Known Limitations

- The current application focuses on incident management functionality.
- User authentication and role-based access control are not included.
- The application does not currently provide a complete cloud infrastructure monitoring system.

## Author

**Sandhya Rama**
