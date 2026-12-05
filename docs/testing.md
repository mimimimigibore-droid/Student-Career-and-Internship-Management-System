# Testing and Verification

Run the frontend production build:

```powershell
cd student-career-system\frontend
npm run build
```

Run the API after setting up MongoDB and `backend/.env`:

```powershell
cd student-career-system\backend
npm run dev
```

Check API availability at `GET http://localhost:5000/api/health`. The repository
does not yet include automated unit or integration tests; test accounts, job
posting, applications, role permissions, and authorized resume downloads
manually against a development database before deployment.
