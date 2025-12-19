# MERN Blog Backend

This is the backend server for a Fullstack blog application built using the MERN stack. It features a complete authentication system, post management (CRUD), and image upload functionality.

##  Technologies
* **Runtime:** Node.js
* **Framework:** Express
* **Database:** MongoDB & Mongoose
* **Auth:** JSON Web Token (JWT) & bcrypt
* **Validation:** express-validator
* **File Uploads:** Multer

##  Features
* **User Authentication:** Registration and login with password hashing via bcrypt.
* **JWT Authorization:** Secure private routes using custom middleware.
* **Post Management (CRUD):** Create, read, update, and delete blog posts.
* **View Counter:** Automatically increments views when a specific post is retrieved.
* **Tag System:** Retrieve popular tags extracted from existing posts.

##  Project Structure
* `controllers/` — Request handling logic (User, Post).
* `models/` — Mongoose data schemas (User, Post).
* `utils/` — Custom middleware for auth checks and validation error handling.
* `validations.js` — Data validation rules for auth and post creation.
* `index.js` — Main entry point, server configuration, and route definitions.

##  Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Configuration (.env)
Create a .env file in the root directory and add the following variables:
```bash
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key_here
```

### 3. Run the Server
Create a .env file in the root directory and add the following variables:
```bash
# Development mode (with nodemon)
npm run start:dev

# Production mode
npm run start
```

##  API Endpoints
### Authentication
* `POST /auth/register` — Register a new user.
* `POST /auth/login` — User login.
* `GET /auth/me` — Get current user data (requires token).
### Posts
* `GET /posts` — Retrieve all posts.
* `GET /posts/:id` — Retrieve a single post.
* `POST /posts` — Create a new post (authorized users only).
* `PATCH /posts/:id` — Update an existing post.
* `DELETE /posts/:id` — Delete a post.
* `GET /tags` — Get the tags.
