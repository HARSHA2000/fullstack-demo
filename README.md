# Student Record Management System — Full Stack Lab Boilerplate

A simple full-stack CRUD app used for the BCA full-stack lab session.

**Stack:** HTML/CSS/JavaScript (frontend) + Node.js/Express (backend) + MySQL (database)

## Project Structure

```
fullstack-lab/
├── backend/
│   ├── routes/students.js   # API routes (GET, POST, PUT, DELETE)
│   ├── db.js                 # MySQL connection pool
│   ├── server.js             # Express app entry point
│   ├── .env.example          # Copy to .env and fill in DB credentials
│   └── package.json
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js             # Calls the backend API with fetch()
├── database/
│   └── schema.sql            # Creates the database + students table
└── LAB_GUIDE.md              # Step-by-step 2-hour session guide
```

## Quick Start

1. Install [Node.js](https://nodejs.org) and [MySQL](https://dev.mysql.com/downloads/) if not already installed.
2. Create the database:
   ```
   mysql -u root -p < database/schema.sql
   ```
3. Set up the backend:
   ```
   cd backend
   npm install
   cp .env.example .env    # then edit .env with your MySQL password
   npm run dev
   ```
   Backend runs on `http://localhost:5000`
4. Open `frontend/index.html` directly in a browser (or serve it with the VS Code "Live Server" extension).

## API Endpoints

| Method | Endpoint              | Description         |
|--------|------------------------|---------------------|
| GET    | /api/students           | List all students   |
| GET    | /api/students/:id       | Get one student     |
| POST   | /api/students           | Create a student     |
| PUT    | /api/students/:id       | Update a student     |
| DELETE | /api/students/:id       | Delete a student     |

See `LAB_GUIDE.md` for the full session plan.
