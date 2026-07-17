# Full Stack Hands-On Lab — 2 Hour Session Plan
### Student Record Management System (HTML/CSS/JS + Node/Express + MySQL)

## Pre-lab checklist (send to students the day before)
- Laptop with admin/install rights
- Stable internet for downloads (or carry offline installers on a pen drive)
- GitHub account created
- Git installed: https://git-scm.com/downloads

---

## Segment 1: Environment Setup (0:00 – 0:30)

1. **Install Node.js (LTS)** — https://nodejs.org
   Verify: `node -v` and `npm -v`
2. **Install MySQL Server + MySQL Workbench** (or use XAMPP if that's already standard on lab machines)
   Verify: `mysql --version`
3. **Install VS Code** — https://code.visualstudio.com
   Recommended extensions: "Live Server", "MySQL" (or use Workbench for DB, no extension needed)
4. **Verify Git**: `git --version`
5. **Clone today's repo**:
   ```
   git clone <YOUR_REPO_URL>
   cd fullstack-lab
   ```

*Instructor tip: pre-download the Node.js and MySQL installers onto a shared drive/pen drive in case college Wi-Fi is slow — installs eat the most time in a lab like this.*

---

## Segment 2: Database Setup (0:30 – 0:45)

1. Open MySQL Workbench (or terminal) and run:
   ```
   mysql -u root -p < database/schema.sql
   ```
2. Confirm the table exists:
   ```sql
   USE student_db;
   SELECT * FROM students;
   ```
   Students should see the 2 sample rows.

---

## Segment 3: Backend Walkthrough + Run (0:45 – 1:15)

1. `cd backend && npm install`
2. `cp .env.example .env` → edit `DB_PASSWORD` to match their local MySQL root password
3. Walk through the code together:
   - `db.js` — connection pool
   - `routes/students.js` — the 5 CRUD routes (GET all, GET one, POST, PUT, DELETE)
   - `server.js` — how routes get mounted at `/api/students`
4. Run it: `npm run dev`
5. Test in browser or Postman/Thunder Client: `http://localhost:5000/api/students`

---

## Segment 4: Frontend Walkthrough + Run (1:15 – 1:40)

1. Open `frontend/index.html` with Live Server (or double-click to open in browser)
2. Walk through `script.js`:
   - `fetch(API_URL)` to load data
   - form submit → POST/PUT depending on whether editing
   - Edit/Delete button handlers
3. Add a student through the UI, edit it, delete it — confirm it round-trips through MySQL.

---

## Segment 5: Hands-On Exercise (1:40 – 2:00)

Give students ONE small extension task to do independently, e.g.:
- Add a new field `phone` to the table, route, and form (touches all 3 layers — good for testing understanding)
- OR add a search box that filters students by course
- OR add basic validation (e.g., reject duplicate emails)

Circulate and help debug. Wrap up with a quick show-of-hands on who completed it.

---

## For Tomorrow: Getting the Repo to Students

On your machine, before class:
```bash
cd fullstack-lab
git init
git add .
git commit -m "Initial boilerplate for full-stack lab"
git branch -M main
git remote add origin <YOUR_GITHUB_REPO_URL>
git push -u origin main
```

Share the repo URL (or a `git clone` command) with students at the start of Segment 1.
Make sure the repo is **public**, or that students are added as collaborators, so they can clone without authentication issues.
