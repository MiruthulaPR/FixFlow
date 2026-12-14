# FixFlow – Community-Powered Campus Problem Resolution

**One problem. Many voices. Faster solutions.**

FixFlow is a MERN-stack web application designed to help students report campus problems, support existing reports, share experiences, and help administrators prioritize issues based on community feedback.

## Problem Statement

Campus problems such as poor Wi-Fi connectivity, classroom equipment failures, electrical issues, and water or sanitation problems are often reported informally. It can be difficult to track these issues, understand how many students are affected, and monitor their resolution.

FixFlow provides a centralized platform for reporting, discussing, supporting, and managing campus issues.

## Features

### Student Features

- Student registration and login.
- Create and view campus issue reports.
- Browse issues reported by other students.
- Support an issue or withdraw support.
- View the number of students supporting each issue.
- Add comments and share experiences.
- Edit own comments and delete permitted comments.
- Receive duplicate awareness suggestions before submitting a report.

### Admin Features

- Secure administrator login.
- View campus issue statistics through the Campus Pulse dashboard.
- View issue counts by status, category, and location.
- Identify the most-supported issues.
- Update issue status and priority.
- View comment authors' identities.
- Moderate comments.

### Additional Features

- Role-based access control.
- Input validation and error handling.
- Password hashing.
- JWT-based authentication.
- API rate limiting.
- Security headers using Helmet.
- Restricted CORS configuration.
- MongoDB data persistence.

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React, JavaScript, HTML, CSS |
| Frontend tooling | Vite, React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JSON Web Token (JWT) |
| Password security | bcryptjs |
| Security | Helmet, express-rate-limit, CORS |
| Development tools | VS Code, Git, GitHub, Code0 |

## Project Architecture

The project follows a separate frontend and backend architecture.

```text
FixFlow/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── createAdmin.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   └── package.json
│
├── screenshots/
├── .gitignore
└── README.md
```

**Architecture overview:**

1. React provides the user interface.
2. React communicates with the backend through REST APIs.
3. Express handles API requests and application logic.
4. Middleware handles authentication, authorization, and security.
5. Mongoose communicates with MongoDB.
6. MongoDB stores users, issues, comments, and support records.

## Application Screenshots

### 1. Student Dashboard

Students can view reported campus issues, their status, priorities, and community support.

![Student Dashboard](screenshots/student-dashboard.png)

### 2. Report Issue

Students can submit new campus problems using the issue reporting form.

![Report Issue](screenshots/report-issue.png)

### 3. Duplicate Awareness

The application identifies potentially similar reports and suggests existing issues before a new report is submitted.

![Duplicate Awareness](screenshots/duplicate-awareness.png)

### 4. Admin Campus Pulse Dashboard

Administrators can monitor campus issues, view statistics, and prioritize problems.

![Admin Dashboard](screenshots/admin-dashboard.png)

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a local MongoDB installation
- Git
- VS Code

### 1. Clone the repository

```bash
git clone https://github.com/MiruthulaPR/FixFlow.git
cd FixFlow
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `backend` folder.

Use `.env.example` as a reference.

Configure the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
ADMIN_NAME=FixFlow Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_strong_admin_password
```

Replace the example values with your own configuration. Never upload your actual `.env` file or share database credentials.

### 4. Create the administrator account

From the backend directory, run:

```bash
node createAdmin.js
```

Use the administrator credentials configured in your environment variables.

### 5. Start the backend

```bash
npm start
```

The backend runs at:

`http://localhost:5000`

### 6. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 7. Start the frontend

```bash
npm run dev
```

Open the Vite development URL:

`http://localhost:5173`

## Application Roles

**Student:** Can register, log in, report issues, support reports, and participate in comments.

**Administrator:** Can access the administrative dashboard, monitor campus issues, update status and priority, and moderate comments.

Comment identity is displayed anonymously to students. Administrators can view the actual comment author's identity.

## Testing and Verification

The following workflows were manually tested during development:

- Student registration and login.
- Administrator login.
- Protected route and role-based access checks.
- Issue creation and retrieval.
- Issue status and priority updates.
- Supporting and withdrawing support.
- Comment creation, retrieval, editing, and deletion permissions.
- Anonymous comment identity for students.
- Duplicate issue suggestions.
- Campus Pulse dashboard statistics.
- Input validation and invalid request handling.
- Backend and frontend integration.

These are manual verification results; a complete automated test suite has not yet been added.

## AI-Assisted Development – Code0

Code0 was used as an AI-assisted development tool during project development.

### Activity 1 – Project Exploration

- Asked Code0 to examine the project architecture and understand the existing application.
- Independently reviewed its observations against the actual code.
- Corrected an inaccurate observation about administrator comment-editing permissions.
- No files were modified during this activity.

### Activity 2 – Backend Security Review

- Used Code0 to review backend security and identify potential issues.
- Independently checked the findings against the implementation.
- Distinguished intended community-support functionality from actual security concerns.
- Verified existing duplicate-search escaping and comment ownership restrictions.
- Used the review to guide improvements to input validation, rate limiting, CORS, security headers, and authentication checks.

### Activity 3 – Final Read-Only Review

- Asked Code0 to review the current backend APIs, authentication, authorization, validation, security middleware, and frontend-backend integration.
- Requested evidence-based findings, recommended fixes, and missing test cases.
- Independently examined the review findings and distinguished genuine issues from intended application behaviour and optional improvements.
- Confirmed that no files were modified during this final review.

Code0 suggestions were reviewed rather than accepted blindly. Changes were tested independently.

## Current Limitations

- Image upload for issue reports is not implemented.
- No real-time notifications are implemented.
- Automated backend and frontend test suites are not yet included.
- The application currently uses local development URLs and requires configuration changes for deployment.
- Duplicate awareness suggests potentially similar issues but does not guarantee that every duplicate is detected.

## Future Improvements

- Add issue image uploads.
- Implement real-time notifications.
- Add automated API and frontend tests.
- Deploy the application.
- Improve issue filtering and search.
- Add more detailed issue-resolution tracking.

## Repository

GitHub: https://github.com/MiruthulaPR/FixFlow

---

**FixFlow – One problem. Many voices. Faster solutions.**