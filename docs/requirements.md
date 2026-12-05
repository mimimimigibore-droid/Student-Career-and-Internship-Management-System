# Requirements

## Roles

- Students can create and edit their profiles, discover available opportunities,
  submit applications with an optional PDF resume, and track application status.
- Employers can create and manage their own listings, review applicants, access
  resumes for their listings, and update application status.
- Administrators can view system totals and the member directory. Admin accounts
  are provisioned explicitly by the backend seed command, not public registration.

## Constraints

- Passwords are hashed before persistence; API access uses expiring signed tokens.
- Resumes must be PDF files up to 5 MB and are accessible only to authorized
  users.
- Job and profile fields are validated by the API models.
