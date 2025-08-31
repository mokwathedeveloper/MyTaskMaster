# MyTaskMaster - Task Management API

A backend-only Task Management Application (To-Do App) built with Node.js, Express, and MongoDB.

## Features

- User registration and login with secure password hashing (bcrypt) and JWT-based authentication.
- CRUD operations for tasks: create, read, update, delete.
- Each task includes: Title, Description, Category (e.g., Work, Personal, Urgent), Deadline (date & time), and Status (Complete / Incomplete).
- Tasks are user-specific; a user can only see their own tasks.
- Task categorization and filtering (by category, status, and deadlines).
- Highlight overdue tasks in API responses (e.g., add `isOverdue` flag).

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB (with Mongoose)
- **Authentication:** JSON Web Tokens (JWT)
- **Password Hashing:** bcrypt.js
- **Validation:** express-validator

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/mokwathedeveloper/MyTaskMaster.git
   ```
2. Navigate to the project directory:
   ```bash
   cd MyTaskMaster
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a `.env` file in the root directory and add the following environment variables:
   ```
   MONGO_URI=your_mongodb_connection_string
   PORT=3000
   JWT_SECRET=your_jwt_secret
   ```

## Running the Project Locally

To run the server, use the following command:

```bash
node server.js
```

The server will start on `http://localhost:3000`.

## API Endpoints

### Authentication

- **`POST /api/users/register`**: Register a new user.
  - **Body:** `{ "username": "testuser", "password": "password123" }`
- **`POST /api/users/login`**: Login a user and get a JWT token.
  - **Body:** `{ "username": "testuser", "password": "password123" }`

### Tasks

*All task routes require a valid JWT token in the `Authorization` header.* 

- **`GET /api/tasks`**: Get all tasks for the logged-in user. 
  - **Query Params (optional):** `category`, `status`, `deadline`
- **`POST /api/tasks`**: Create a new task.
  - **Body:** `{ "title": "My Task", "description": "Task description", "category": "Work", "deadline": "2025-12-31T23:59:59.000Z" }`
- **`GET /api/tasks/:id`**: Get a single task by ID.
- **`PUT /api/tasks/:id`**: Update a task by ID.
- **`DELETE /api/tasks/:id`**: Delete a task by ID.

## License

This project is licensed under the ISC License.
