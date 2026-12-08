# School Management System Backend

## Deploying to Vercel

The project includes a Vercel function entry point and builds the TypeScript
application with `npm run build`. Import the repository into Vercel and add the
following environment variables in the project settings:

- `DB_HOST`
- `DB_PORT`
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME`
- `JWT_SECRET`

Set the database variables to the values for your PostgreSQL database. The
database must accept connections from the deployed function. Do not commit
production credentials to the repository.
