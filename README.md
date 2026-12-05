# Pathway — Student Career and Internship Management System

A full-stack career and internship portal built with React, Vite, Express, and MongoDB.

## Requirements

- Node.js 20.19+ (or 22.12+) and npm
- Internet access the first time the local development database starts (to
  download the MongoDB binary)

## Run locally

1. Configure the backend:

   ```powershell
   cd student-career-system\backend
   Copy-Item .env.example .env
   ```

   For local development, a persistent JWT secret is generated automatically
   under `backend\.data` when `JWT_SECRET` is not set. To use MongoDB Atlas,
   set `MONGODB_URI` to your Atlas connection URI. For production, configure
   both `MONGODB_URI` and a unique, strong `JWT_SECRET`. Keep `.env` private.

2. Install and start the API in one terminal:

   ```powershell
   cd student-career-system\backend
   npm install
   npm run dev
   ```

   Without `MONGODB_URI`, development starts a local MongoDB database and
   persists data in `backend\.data` (git-ignored). The first start downloads
   the MongoDB binary. The API listens on `http://localhost:5001`. Verify it at
   `http://localhost:5001/api/health`.

3. Install and start the frontend in another terminal:

   ```powershell
   cd student-career-system\frontend
   npm install
   npm run dev
   ```

   Open the Vite URL, normally `http://localhost:5173`.

The Vite development server proxies `/api` requests to the project backend at
`http://127.0.0.1:5001`, avoiding conflicts with other services using port
5000. To override that target, set `VITE_BACKEND_URL` in `frontend\.env`.
For deployments, set `VITE_API_URL` to the API base URL and configure
`CLIENT_ORIGIN` in `backend\.env` to the frontend origin.

## Accounts

Students and employers can create accounts from the registration page. Public
registration intentionally does not allow administrator accounts. To create
the first admin, add `ADMIN_EMAIL`, `ADMIN_PASSWORD` (at least 12 characters),
and optionally `ADMIN_NAME` to `backend\.env`, then run once:

```powershell
cd student-career-system\backend
npm run create-admin
```

The seed command refuses to overwrite an existing account. Remove the
`ADMIN_PASSWORD` from the local environment file after creating the account.

## Included workflows

- Student and employer registration/sign-in, persisted bearer-token sessions,
  and profile editing
- Search and browse open opportunities; employers create and close job posts
- Autocomplete suggestions for Ethiopian universities and common role keywords
- Student applications, optional PDF resume upload, and application tracking
- Employer applicant review and application status updates
- Admin overview and member directory

PDF resumes are limited to 5 MB and are served only through an authenticated
route to the student who applied, the job's employer, or an administrator.
Configure an HTTPS reverse proxy and persistent upload storage before deploying
outside a local development environment.

## API overview

All endpoints are under `/api`. Protected routes use
`Authorization: Bearer <token>`.

| Method | Endpoint | Access |
| --- | --- | --- |
| `GET` | `/health` | Public |
| `POST` | `/auth/register`, `/auth/login` | Public |
| `GET` | `/auth/me` | Signed-in user |
| `GET` | `/jobs`, `/jobs/:id` | Public |
| `POST` | `/jobs`, `GET /jobs/mine`, `PATCH /jobs/:id/status` | Employer/admin |
| `POST` | `/applications` | Student; multipart form |
| `GET` | `/applications/mine` | Student |
| `GET` | `/applications/job/:jobId`, `PATCH /applications/:id/status` | Employer/admin |
| `GET` | `/applications/:id/resume` | Applicant, job owner, or admin |
| `GET` | `/users/dashboard`, `PATCH /users/profile` | Signed-in user |
| `GET` | `/users` | Admin |
