# JWT-Based Authentication System (Node.js)

This project implements a basic JWT-based authentication system using Node.js.
It demonstrates how a gateway (similar to CloudFunc Gateway) secures access to a protected route using JSON Web Tokens (JWT).

All data is stored in an in-memory array and the project is tested only using browser URLs.

---

## Features

- User registration with password hashing using bcrypt
- User login with JWT token generation
- JWT token expiry set to 10 minutes
- Protected route secured using JWT verification
- In-memory user storage (no database)
- JWT secret stored securely using environment variables

---

## Tech Stack

- Node.js
- Express
- bcrypt
- jsonwebtoken
- dotenv

---

## Project Structure

jwt-auth
├── server.js
├── .env
└── README.md


---

## Setup Instructions

### 1. Install Dependencies

From inside the `jwt-auth` directory:

```bash
npm install
2. Create .env File
Create a file named .env and add the following:

JWT_SECRET=my_super_secret_key
The JWT secret must not be hardcoded in the source code.

3. Start the Server
node server.js
You should see:

Server running on http://localhost:3000
How to Test (Browser Only)
1. Register a User
Open the following URL in your browser:

http://localhost:3000/register?email=test@gmail.com&password=123
Expected response:

User registered successfully
2. Login
Open:

http://localhost:3000/login?email=test@gmail.com&password=123
You will receive a JWT token as plain text.
Copy this token completely.

3. Invoke Protected Route
Paste the copied token into the following URL:

http://localhost:3000/invoke?token=PASTE_TOKEN_HERE
Expected response:

Function invoked successfully
4. Invalid Token Test (Optional)
http://localhost:3000/invoke?token=abc123
Expected response:

Access denied
Important Notes
User data is stored in memory and will be lost when the server restarts.

JWT tokens expire after 10 minutes.

After restarting the server, users must register and login again.

Summary
This project demonstrates secure authentication using JWT in Node.js.
It includes password hashing, token-based authentication, and protected route access.

This implementation fulfills all the requirements of the JWT-based authentication assignment.