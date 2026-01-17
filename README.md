User Authentication and Authorization with Bearer Token

 Description

This is a Node.js backend application built with Express.js, MongoDB (Mongoose), and JSON Web Tokens (JWT) that performs secure user authentication and authorization.
It features register, login, JWT protected routes, and EJS based UI for simple user interaction.

The app is deployed on Render and can be accessed live at:

 Live Demo postmen:
# User Authentication API Documentation (Complete)

---

## 1 Register User API Post

- https://user-authentication-and-authorization-4jn6.onrender.com/auth/register  

- Description: Register a new user. Password will be hashed automatically.  
- Request Headers:  
  Content-Type: application/json

- Request Body Example:  
{
    "username": "Harsh-Foujdar",
    "email": "Harshbtpji738@gmail.com",
    "password": "14121530"
}

- Response Example (Success):  
{
    "message": "User registered successfully",
    "user": {
        "id": "696b0d3e5f31d6292a888c93",
        "username": "Harsh-Foujdar",
        "email": "Harshbtpjii738@gmail.com"
    }
}

- Response Example (Error):  
{
    "error": "User already exists with this email"
}

- Notes:  
  - Email must be unique.  
  - Password is stored securely (hashed).  
  - Returns user ID and creation time.  

---

## 2 Login User API Post

- https://user-authentication-and-authorization-4jn6.onrender.com/auth/login  


- Description: Login user and get an authentication token.  
- Request Headers:  
  Content-Type: application/json

- Request Body Example:  
{
    "email": "Harshbtpji738@gmail.com",
    "password": "14121530"
}

- Response Example (Success):  
{
    "message": "Login Successful",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}

- Response Example (Error):  
{
    "error": "Invalid email or password"
}

- Notes:  
  - Use this token for protected routes:  
    Authorization: Bearer <token>  
  - Token expires as per server configuration.  

---

## 3 User Profile API

- Endpoint: GET /   https://user-authentication-and-authorization-4jn6.onrender.com/auth/profile  

- Description: Get authenticated user’s profile. Requires Bearer token.  
- Request Headers:  
  Authorization: Bearer <token>

- Response Example (Success):  
{
    "id": "12345",
    "username": "Harsh-Foujdar",
    "email": "Harshbtpji738@gmail.com",
    "createdAt": "2026-01-17T05:00:00.000Z",
    "updatedAt": "2026-01-17T05:10:00.000Z"
}

- Response Example (Error):  
{
    "error": "Unauthorized. Token is missing or invalid."
}

- Notes:  
  - Only authenticated users can access this endpoint.  
  - Password is never returned.  

---

 Extra Tips:  
1. Use proper HTTP status codes:  
   - 201 Created → Register success  
   - 200 OK → Login / Profile success  
   - 400 Bad Request → Invalid fields  
   - 401 Unauthorized → Invalid token or login fail  

2. Field validation:  
   - Password minimum 8 characters  
   - Valid email format  

3. Optional: Use Postman examples for easy testing.

 Features

MVC-structured backend using Express.js

User registration with hashed passwords

User login with JWT token generation

Protected routes using middleware to verify JWT

Browser UI using EJS templates for Register, Login & Profile

Cookie-based token storage for session persistence

Logout functionality

MongoDB Atlas integration

Fully deployed and working app

 Tech Stack
Category	Technologies
Backend	Node.js
Framework	Express.js
Database	MongoDB (Mongoose)
Auth	JWT (JSON Web Tokens
