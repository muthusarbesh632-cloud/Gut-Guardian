# Gut Guardian backend starter

Includes Express, MySQL/Sequelize models, JWT registration/login, authenticated health profile CRUD, meal/symptom/stool logs, dashboard, basic food-log counts, reminder schedule CRUD, and a chatbot fallback placeholder.

## Setup (PowerShell)
1. Extract this folder as `Gut-Guardian/backend` (merge/replace the existing starter files if you already created them).
2. In the backend folder run `npm install`.
3. In MySQL create the database: `CREATE DATABASE gut_guardian CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
4. Copy `.env.example` to `.env`, then set DB credentials and a random JWT_SECRET of 32+ characters. Keep `.env` private.
5. Run `npm run dev`, then open `http://localhost:3000/api/health`.

## Routes
- `POST /api/auth/register`, `POST /api/auth/login`
- `GET/PUT/DELETE /api/health-profile`
- `POST/GET/DELETE /api/logs/meals`
- `POST/GET/DELETE /api/logs/symptoms`
- `POST/GET/DELETE /api/logs/stool`
- `GET /api/dashboard`, `GET /api/dashboard/patterns`
- `GET/POST /api/reminders`, `PATCH/DELETE /api/reminders/:id`
- `POST /api/chat`, `GET /api/chat/history`

Send `Authorization: Bearer <token>` to authenticated routes. The reminder API stores schedules only; actual notifications require frontend/platform integration. Chat is a placeholder, not a connected AI model. Pattern counts do not prove food causation. This is not a diagnostic app. For production, use migrations, comprehensive validation/tests, reviewed CORS, HTTPS, backups, and security review.
