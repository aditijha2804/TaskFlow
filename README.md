# TaskFlow – MERN Stack Task Management Application

TaskFlow is a full-stack task management application built using the MERN stack. It allows users to create, view, update, delete, search, and filter tasks through a simple and user-friendly dashboard.

## Features

- Create new tasks with a title, description, priority, status, and due date.
- View all saved tasks.
- Edit existing tasks.
- Delete tasks.
- Search tasks by title or description.
- Filter tasks by status.
- Navigate between Dashboard, My Tasks, Pending, and Completed.
- View colour-coded priority labels (High, Medium, Low).
- Dashboard summary showing total, pending, and completed tasks.
- Store task data in MongoDB Atlas.

## Application Screenshot

### TaskFlow Dashboard

![TaskFlow Dashboard](screenshots/TaskFlow-Dashboard.png)

## Tech Stack

**Frontend**
- React.js
- Vite
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- Mongoose

**Database**
- MongoDB Atlas

**Development Tools**
- Visual Studio Code
- Git and GitHub
- Postman
- Code0

## Project Structure

```text
TaskFlow/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── api.js
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/aditijha2804/TaskFlow.git
cd TaskFlow
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Set up the frontend

Open a second terminal from the TaskFlow root folder:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API status |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a task by ID |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Task Data Model

Each task contains:

- `title` – Task title (required)
- `description` – Task description
- `priority` – Low, Medium, or High
- `status` – Pending, In Progress, or Completed
- `dueDate` – Task due date
- `createdAt` and `updatedAt` – Automatically generated timestamps

## AI-Assisted Development and Code0

AI-assisted development tools were used during the development process.

- Used Code0 to assist with backend implementation and code exploration.
- Reviewed and tested the generated backend components.
- Independently verified API functionality using Postman.
- Integrated the React frontend with the Express backend using Axios.
- Tested task creation, retrieval, updating, deletion, searching, and filtering.

AI-generated suggestions were reviewed and tested during development.

## Known Limitations

- **No user authentication:** The application does not currently support user registration or login. Tasks are stored in a shared collection rather than being associated with individual users.
- **No live deployment:** The application is currently configured to run locally. A deployed version and public live demo are not available.
- **Basic task management:** The current version focuses on core CRUD operations, search, and status filtering. Advanced features such as task reminders, notifications, and analytics are not implemented.
- **No automated test suite:** API functionality and major workflows have been manually tested using Postman and the application interface. Automated unit and integration tests are future improvements.

## Future Improvements

- Add secure user authentication and user-specific task management.
- Deploy the frontend, backend, and database-connected application.
- Introduce task reminders and notifications.
- Add automated unit and integration tests.
- Build analytics and productivity reports.


## Author

**Aditi Jha**

GitHub: [@aditijha2804](https://github.com/aditijha2804)

---

This project was developed as a full-stack MERN application to practise frontend development, backend API integration, database operations, and version control.
