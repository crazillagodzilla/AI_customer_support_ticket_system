# AI Customer Support Ticket System

An AI-powered customer support ticket management system built with **Django REST Framework, PostgreSQL, React, JWT authentication, and Google Gemini**.

The system allows customers to create support tickets, agents to manage and respond to tickets, and administrators to monitor and manage the overall support workflow. Google Gemini is used to automatically classify tickets based on their category and priority.

---

## Features

### Authentication & Authorization

- User registration
- JWT-based authentication
- Access and refresh tokens
- Role-based access control
- Three user roles:
  - USER
  - AGENT
  - ADMIN

### Ticket Management

- Create tickets
- View tickets
- Update tickets
- Delete tickets
- Assign tickets to agents
- Role-based ticket visibility
- Ticket search
- Ticket filtering

### Ticket Workflow

Tickets follow the workflow:

```text
OPEN
  ↓
IN_PROGRESS
  ↓
WAITING_FOR_CUSTOMER
  ↓
RESOLVED
  ↓
CLOSED
```

### Requirements

Before running the project, install:

Python 3.x
PostgreSQL
Node.js and npm
Git

You also need a Google Gemini API key for the AI classification feature.

### Setup Instructions
1. Clone the Repository
git clone <GITHUB_REPOSITORY_URL>
cd <PROJECT_FOLDER>
Backend Setup
2. Navigate to the Backend
cd backend
3. Create a Virtual Environment
python -m venv venv
4. Activate the Virtual Environment

Windows:

venv\Scripts\activate

Linux / macOS:

source venv/bin/activate
5. Install Dependencies
pip install -r requirements.txt
6. Configure Environment Variables

Create a .env file inside the backend directory.

SECRET_KEY=your_django_secret_key
DEBUG=True

DB_NAME=your_database_name
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_HOST=localhost
DB_PORT=5432

GEMINI_API_KEY=your_gemini_api_key

Replace the values with your local PostgreSQL credentials and Gemini API key.



7. Create the PostgreSQL Database

Create a PostgreSQL database with the same name specified in your .env file.

For example:

CREATE DATABASE your_database_name;

Make sure PostgreSQL is running before starting the Django server.

8. Apply Database Migrations

From the backend directory:

python manage.py makemigrations
python manage.py migrate
9. Create a Django Superuser
python manage.py createsuperuser

Follow the prompts to create the administrator account.

10. Start the Backend Server
python manage.py runserver

The backend will normally be available at:

http://127.0.0.1:8000/

The Django admin dashboard is available at:

http://127.0.0.1:8000/admin/
Frontend Setup
11. Open a New Terminal

Keep the Django server running and open another terminal.

Navigate to the frontend directory:

cd frontend
12. Install Node Dependencies
npm install
13. Start the Frontend
npm run dev

The frontend will normally be available at:

http://localhost:5173/
Running the Project

You need two terminals running simultaneously.

Terminal 1 — Backend
cd backend
venv\Scripts\activate
python manage.py runserver
Terminal 2 — Frontend
cd frontend
npm run dev

Then open the frontend URL shown by Vite, usually:

http://localhost:5173/
Project Structure
project/
│
├── backend/
│   ├── manage.py
│   ├── .env
│   ├── requirements.txt
│   └── ...
│
├── frontend/
│   ├── package.json
│   ├── src/
│   └── ...
│
└── README.md
Important Notes
PostgreSQL must be installed and running.
The backend and frontend must both be running for the application to work correctly.
Keep API keys and database credentials inside .env.
Do not upload .env to GitHub.
If you modify the Django models, run:
python manage.py makemigrations
python manage.py migrate
