# ApplyTrack – Job Application Management System

ApplyTrack is a full-stack MERN application designed to help students, graduates, and job seekers manage and monitor their job applications through a centralized dashboard.

## Problem Statement

Job seekers often apply to multiple companies and find it difficult to track application statuses, interview schedules, and recruitment progress using spreadsheets or manual notes.

ApplyTrack provides a centralized platform to organize job applications, monitor progress, and manage upcoming interviews efficiently.

## Features

- Interactive application dashboard
- Add, edit, and delete job applications
- Track application statuses: Applied, Assessment, Interview, Offer, and Rejected
- Search applications by company or job role
- Filter applications by status
- Sort applications by date
- Visual representation of application statistics
- Upcoming interview management
- MongoDB database persistence
- Input validation and error handling
- Responsive user interface

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| API Communication | Axios |
| Data Visualization | Recharts |
| Icons | Lucide React |
| Version Control | Git and GitHub |
| AI Development Tool | Code0 VS Code Extension |

## Application Architecture

The application follows a modular client-server architecture.

React Frontend → REST API → Express Backend → Mongoose → MongoDB Atlas

The frontend handles user interaction and visualization. The backend processes requests, validates application data, and communicates with MongoDB through Mongoose.

## Project Structure

```
ApplyTrack/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── test/
│   ├── utils/
│   ├── app.js
│   ├── index.js
│   └── package.json
├── docs/
│   ├── screenshots/
│   └── CODE0_USAGE.md
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js (developed using version 24)
- npm
- Git
- MongoDB Atlas account or compatible MongoDB instance

### 1. Clone the repository

```bash
git clone https://github.com/omkar-vxi/ApplyTrack.git
cd ApplyTrack
```

### 2. Install backend dependencies

```bash
npm --prefix server install
```

### 3. Install frontend dependencies

```bash
npm --prefix client install
```

### 4. Configure environment variables

Create a `.env` file inside the server directory.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Configure MongoDB database credentials and network access before starting the backend.

Actual database credentials are excluded from version control.

### 5. Start the backend

```bash
npm --prefix server run dev
```

### 6. Start the frontend

Open another terminal and execute:

```bash
npm --prefix client run dev
```

Open http://localhost:5173 in your browser.

Backend URL: http://localhost:5000

Health endpoint: http://localhost:5000/api/health

## Screenshots

### Application Dashboard

![Dashboard](docs/screenshots/dashboard.png)

### Add Application

![Add Application](docs/screenshots/add-application.png)

### Edit Application

![Edit Application](docs/screenshots/edit-application.png)

## Testing

The following workflows are included in the manual testing checklist:

- Application creation
- Application editing and deletion
- Database persistence after page refresh
- Search and status filtering
- Dashboard statistics
- Interview scheduling
- Required-field validation
- Error handling

### Automated Backend Tests

```bash
npm --prefix server test
```

### Frontend Production Build

```bash
npm --prefix client run build
```

### Dependency Security Checks

```bash
npm --prefix server audit
npm --prefix client audit
```

### Testing Results

The application was successfully started locally, and the dashboard displayed an application record with corresponding statistics after resolving a MongoDB authentication issue.

Additional test results should be recorded after completing the final verification.

## Code0 AI Development Experience

The Code0 VS Code extension was used during development to assist with project initialization, full-stack implementation, workspace troubleshooting, and development review.

AI-generated changes were reviewed and tested independently through terminal commands, browser verification, and database connection testing.

Detailed development activities are documented in [CODE0_USAGE.md](docs/CODE0_USAGE.md).

## Known Limitations

- The application is designed as a local, single-user application.
- Multi-user authentication and authorization are outside the current project scope.
- A hosted production deployment is not included.
- Email notifications and calendar integrations are outside the current scope.

## Future Enhancements

- User authentication and individual accounts
- Email reminders for upcoming interviews
- Calendar integration
- Application report export
- Cloud deployment

## Author

Omkar Sanjay Gavali

B.Tech Computer Science

Developed as part of an SDE technical assessment.