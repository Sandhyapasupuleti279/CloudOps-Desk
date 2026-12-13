# CloudOps Desk – Cloud Infrastructure Management System

CloudOps Desk is a full-stack MERN web application designed to manage infrastructure incidents, monitor service health, and track incident status through an interactive dashboard.

## Live Application

- **Frontend:** https://cloudops-desk-frontend.onrender.com
- **Backend:** https://cloudops-desk-backend.onrender.com
- **GitHub Repository:** https://github.com/Sandhyapasupuleti279/CloudOps-Desk

## Features

- Dashboard with incident statistics
- Create and view infrastructure incidents
- Search incidents by title, service, or ID
- Filter incidents by status
- Update incident status
- Delete incidents
- REST API integration
- MongoDB database persistence
- Required field validation
- Incident severity and status validation
- Invalid MongoDB ID validation
- Update request validation
- Loading indicators and error messages
- Confirmation before deleting incidents

## Technology Stack

- **Frontend:** React.js, Vite, JavaScript, CSS, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **ODM:** Mongoose
- **API Testing:** Postman
- **AI Development Tool:** Code0 VS Code Extension
- **Deployment:** Render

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
│   │   │   └── Incident.js
│   │   ├── routes/
│   │   │   └── incidents.js
│   │   ├── server.js
│   │   └── package.json
│   ├── src/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Sandhyapasupuleti279/CloudOps-Desk.git
cd CloudOps-Desk
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

### 3. Install Backend Dependencies

Open a separate terminal from the project root:

```bash
cd client/server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside `client/server/`.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB connection string with your MongoDB Atlas connection string.

**Important:** Never upload your actual `.env` file or database credentials to GitHub.

### 5. Start the Backend

From the `client/server` directory:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

### 6. Start the Frontend

Open another terminal:

```bash
cd client
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

## API Endpoints

The backend provides the following REST API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/incidents` | Fetch all incidents |
| GET | `/api/incidents/:id` | Fetch one incident by ID |
| POST | `/api/incidents` | Create a new incident |
| PUT | `/api/incidents/:id` | Update an existing incident |
| DELETE | `/api/incidents/:id` | Delete an incident |

## Database

MongoDB Atlas is used to store incident information. Mongoose is used to define the Incident schema and interact with the database.

### Incident Model Fields

- **Title:** Incident title (required).
- **Service:** Affected service (required).
- **Severity:** Critical, High, Medium, or Low.
- **Status:** Open, In Progress, or Resolved.
- **Assignee:** Assigned engineer; defaults to Unassigned.
- **Date:** Incident creation date; defaults to the current date.

## Validation and Error Handling

The backend implements validation and error handling to maintain data consistency and handle invalid requests.

### Backend Validation

- Checks that incident title and service are provided when creating an incident.
- Uses Mongoose enum validation for severity and status.
- Validates MongoDB ObjectIds before fetching, updating, or deleting individual incidents.
- Rejects update requests that contain no valid fields.
- Allows only approved fields to be saved or updated.
- Checks whether an incident exists before updating or deleting it.
- Uses Mongoose update validators when updating incident records.

### Error Handling

- Handles MongoDB connection errors.
- Handles unsuccessful database operations.
- Returns appropriate HTTP status codes for invalid requests and missing incidents.
- Provides error responses for invalid incident data.
- Displays an error message in the frontend when incident loading fails.
- Uses error alerts for unsuccessful create, update, and delete operations.

## Testing and Validation

The application was tested using Postman, the local development environment, MongoDB Atlas, and the deployed Render application.

### 1. Backend API Testing – Postman

The following API operations were executed and their responses verified.

| Test Case | HTTP Method | Expected Result | Actual Result |
|---|---|---|---|
| Fetch all incidents | GET | 200 OK | Passed |
| Create a new incident | POST | 201 Created | Passed |
| Update incident status | PUT | 200 OK | Passed |
| Delete an incident | DELETE | 200 OK | Passed |
| Fetch incidents after deletion | GET | 200 OK | Passed |

### 2. Frontend Functional Testing

The frontend was tested to verify that users can manage incidents through the dashboard.

| Test Case | Test Description | Result |
|---|---|---|
| Dashboard | Verify incident statistics and records | Passed |
| Create Incident | Create a new incident through the form | Passed |
| Search Incidents | Search using an incident title | Passed |
| Status Filter | Filter incidents by status | Passed |
| Update Status | Change an incident status | Passed |
| Delete Incident | Delete an incident | Passed |

### 3. Database Testing

The following database operations were verified:

- Successfully connected the backend to MongoDB Atlas.
- Retrieved existing incident records from MongoDB.
- Verified that newly created incidents were saved.
- Verified that updated incident status persisted after refreshing the application.
- Verified that deleted test incidents were removed from the incident list.

### 4. Deployment Testing

The deployed application was tested using Render.

- Verified that the deployed frontend loads successfully.
- Verified communication between the frontend and backend.
- Created a new incident through the live application.
- Updated the incident status through the live application.
- Refreshed the browser and verified that the updated status remained saved.

### 5. Additional Validation Scenarios

The implementation includes handling for invalid incident IDs, missing required fields, invalid severity or status values, empty update requests, and incidents that do not exist.

These validation and failure scenarios are implemented in the backend but have not all been independently tested.

### Testing Summary

The major incident management workflows were successfully verified in both local and deployed environments. Postman was used for backend API testing, and the browser was used for frontend functional and deployment testing.

## Deployment

The application is deployed using Render, with MongoDB Atlas as the database.

- **Frontend:** Render Static Site
- **Backend:** Render Web Service
- **Database:** MongoDB Atlas

The frontend communicates with the deployed backend using Axios, while MongoDB Atlas provides persistent data storage.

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

![Incident Status](status-filter.png)

## AI Development Experience – Code0

The Code0 VS Code extension was used during the development of CloudOps Desk to assist with application understanding, code development, API integration, and debugging.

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
- **Code0 assistance:** Used prompts to assist with GET, POST, PUT, and DELETE route development.
- **Independent verification:** Tested API operations and checked the returned responses using Postman.
- **Outcome:** Implemented REST API operations for incident management.

**4. Backend Integration**

- **Task:** Connect the incident routes to the Express server.
- **Code0 assistance:** Used prompts to assist with integrating the routes into the backend server.
- **Independent verification:** Checked the server configuration and accessed the API endpoints.
- **Outcome:** Connected the incident routes to the backend application.

**5. Debugging and Testing**

- **Task:** Identify and resolve application integration issues.
- **Code0 assistance:** Used AI-assisted guidance to understand configuration and debugging issues.
- **Independent verification:** Tested incident creation, viewing, status updates, deletion, search, and filtering.
- **Outcome:** Verified the major incident management workflows.

### Learning and Verification

Code0 supported the development process and helped with understanding different parts of the MERN stack. Its suggestions were reviewed, and the resulting application functionality was tested independently.

## Known Limitations

- The current application focuses on incident management functionality.
- User authentication and role-based access control are not included.
- The application does not currently provide a complete cloud infrastructure monitoring system.

## Author

**Sandhya Rama**
