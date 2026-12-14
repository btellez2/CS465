# Travlr Getaways - Module Seven

## Project Overview

This application uses the MEAN stack to provide a

customer-facing travel website and an administrative

single-page application.

## Security Features

- Administrator login using Passport.js

- JWT authentication

- Password hashing using PBKDF2

- Protected administrative API endpoints

- Angular authentication guards

- Secure trip creation, editing, and deletion

- Logout and token removal

## Installation

Install the server dependencies:

```bash

npm install

```

Ensure MongoDB is running locally.

Generate a private JWT secret for a new installation:

```bash

printf 'JWT_SECRET=%s\n' "$(openssl rand -hex 32)" > .env

```

## Administrator Setup

Create an administrator account using:

```bash

export ADMIN_EMAIL=admin@example.com

read -s "ADMIN_PASSWORD?Enter administrator password: "

export ADMIN_PASSWORD

node create-admin.js

unset ADMIN_PASSWORD ADMIN_EMAIL

```

Choose a password containing at least eight characters.

## Start the Backend

```bash

npm start

```

The Express server runs on localhost:3000.

## Start the Angular Application

Open a separate terminal:

```bash

cd app_admin

npm install

npx ng serve

```

The Angular application runs on localhost:4200.

## Testing

The application was tested using Postman and the

Angular administrative interface. Administrator login,

trip creation, retrieval, updating, deletion, and

unauthorized request protection were verified.

## Known Limitations

The npm audit reports four remaining critical

dependency vulnerabilities. This application is

intended for academic development and testing.
