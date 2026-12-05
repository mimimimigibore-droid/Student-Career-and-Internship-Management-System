# Database Design

## User

Stores name, unique email, hashed password, role (`student`, `employer`, or
`admin`), and role-specific profile data (university, major, graduation year,
skills, bio, company, and website).

## Job

Stores title, company, location, role type, description, requirements, optional
deadline, status, and the employer reference. Text search covers title, company,
location, and description.

## Application

References one job and one student; the pair is unique. Stores cover letter,
private resume filename, and status (`submitted`, `reviewing`, `interview`,
`rejected`, or `accepted`).
