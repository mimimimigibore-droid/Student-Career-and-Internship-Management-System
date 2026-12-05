# System Design

The system has a React/Vite single-page frontend and a JSON API built with
Express. MongoDB persists accounts, jobs, and applications through Mongoose.
The frontend sends bearer tokens to protected API routes. The API enforces
account-role authorization and owns all data validation.

The API is configured by `backend/.env`; the frontend API origin can be
overridden with `VITE_API_URL`. Resume PDFs are stored under
`backend/src/uploads/cvs` for local development and delivered through an
authenticated download endpoint.

## Production notes

- Serve both components over HTTPS and set a restrictive CORS origin.
- Use a managed MongoDB service and a dedicated long random JWT secret.
- Use durable private object storage for resumes and configure backups/retention.
- Configure upload malware scanning and operational logging before accepting
  untrusted production uploads.
