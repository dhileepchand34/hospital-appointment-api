# Hospital Appointment API
TypeScript CRUD module using Prisma 7.10 and PostgreSQL.

## Setup
Use Node.js 22.12+ and a dedicated local PostgreSQL development database.
1. Run npm install.
2. Create the database: createdb hospital_api
3. Run psql -d hospital_api -f sql/schema.sql
4. Copy .env.example to .env and set your local credentials.
5. Run npx prisma db pull to inspect the existing tables. The committed schema already contains the cleaned model and field mappings; restore it if introspection changes the names.
6. Run npx prisma generate and npm run typecheck.
7. Run npx prisma db seed (warning: deletes existing rows in these three tables; development database only).
8. Run npx tsx src/test.ts and capture the actual terminal output for the PR.

No migration is required because the SQL tables already exist. The patient relation cascades on deletion; the doctor relation restricts deletion while appointments exist. Future appointment dates are relative to execution time.
