# AI Customer Support Ticket System

An AI-assisted customer support platform for creating, classifying, assigning, and resolving tickets. The application uses Django REST Framework for the API and React for the web interface. Google Gemini classifies new tickets by category and priority.

## Technology Stack

- **Backend:** Django, Django REST Framework, PostgreSQL
- **Frontend:** React, Vite, React Router, Axios
- **Authentication:** JWT access and refresh tokens
- **AI classification:** Google Gemini

## Features

### Authentication and roles

- User registration and JWT login
- Access and refresh tokens
- Role-based permissions for `USER`, `AGENT`, and `ADMIN`
- Django admin interface for administrators

### Ticket management

- Create, view, update, and delete tickets
- Automatic category and priority classification
- Assign tickets to agents
- Search and filter by status, priority, and category
- Role-based ticket visibility
- Messages attached to tickets
- Admin dashboard, open queue, and agent workload views

### Ticket lifecycle

```text
OPEN -> IN_PROGRESS -> WAITING_FOR_CUSTOMER -> RESOLVED -> CLOSED
```

Valid transitions are enforced by the API. Tickets can also move from `IN_PROGRESS` directly to `RESOLVED`, and from `WAITING_FOR_CUSTOMER` back to `IN_PROGRESS`.

## Prerequisites

Install the following before starting:

- Python 3.x
- PostgreSQL
- Node.js and npm
- Git
- A Google Gemini API key

## Installation

### 1. Clone the repository

```bash
git clone <GITHUB_REPOSITORY_URL>
cd <PROJECT_FOLDER>
```

### 2. Set up the backend

Create and activate a virtual environment from the project root:

```bash
cd backend
python -m venv venv
```

Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Linux or macOS:

```bash
source venv/bin/activate
```

The repository does not currently include a `requirements.txt` file. Install the backend dependencies with:

```bash
pip install django djangorestframework djangorestframework-simplejwt psycopg2-binary django-cors-headers python-dotenv google-generativeai
```

### 3. Configure environment variables

Create `backend/.env`:

```dotenv
SECRET_KEY=your_django_secret_key
DB_NAME=your_database_name
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_HOST=localhost
DB_PORT=5432
GEMINI_API_KEY=your_gemini_api_key
```

Replace the placeholder values with your local PostgreSQL credentials and Gemini API key. Keep `.env` private and do not commit it.

### 4. Create the PostgreSQL database

With PostgreSQL running, create a database matching `DB_NAME`:

```sql
CREATE DATABASE your_database_name;
```

### 5. Run migrations and create an administrator

From the `backend` directory:

```bash
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
```

### 6. Set up the frontend

Open a second terminal and run:

```bash
cd frontend
npm install
```

## Running the application

Keep both processes running in separate terminals.

**Terminal 1: backend**

```bash
cd backend
# Activate venv first if it is not already active
python manage.py runserver
```

**Terminal 2: frontend**

```bash
cd frontend
npm run dev
```

Open the URL printed by Vite, normally [http://localhost:5173](http://localhost:5173). The API is available at [http://127.0.0.1:8000/api/](http://127.0.0.1:8000/api/) and the Django admin is at [http://127.0.0.1:8000/admin/](http://127.0.0.1:8000/admin/).

## API overview

All API routes are under `/api/` and require JWT authentication unless noted otherwise.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/register/` | Register a user |
| `POST` | `/api/login/` | Obtain access and refresh tokens |
| `POST` | `/api/token/refresh/` | Refresh an access token |
| `GET`, `POST` | `/api/tickets/` | List or create tickets |
| `GET`, `PUT`, `PATCH`, `DELETE` | `/api/tickets/<id>/` | Manage one ticket |
| `POST` | `/api/tickets/<id>/assign/` | Assign a ticket to an agent; admin only |
| `POST` | `/api/tickets/<id>/change_status/` | Change a ticket status |
| `GET` | `/api/tickets/open_queue/` | View unassigned open tickets; admin only |
| `GET` | `/api/tickets/dashboard/` | View ticket counts; admin only |
| `GET` | `/api/tickets/workload/` | View agent workloads; admin only |
| `GET`, `POST` | `/api/messages/` | List or create ticket messages |
| `GET`, `POST`, `PUT`, `DELETE` | `/api/skills/` | Manage agent skills; admin only |

Ticket list requests support these query parameters: `status`, `priority`, `category`, and `search`.

## Project structure

```text
customer-ticket-system/
├── backend/
│   ├── manage.py
│   ├── config/                 # Django project configuration
│   └── tickets/                # Models, API views, serializers, and services
├── frontend/
│   ├── package.json
│   └── src/                    # React components, pages, API client, and styles
└── README.md
```

## Development notes

- PostgreSQL must be running before the Django server starts.
- The backend and frontend must both be running to use the full application.
- Run `python manage.py makemigrations` and `python manage.py migrate` after changing Django models.
- Run `npm run lint` to check frontend code and `npm run build` to create a production frontend build.
