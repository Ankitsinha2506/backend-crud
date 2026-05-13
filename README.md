# Node.js + MongoDB CRUD API

## 📌 Project Overview

This project is a beginner-friendly and industry-standard CRUD REST API built using:

- Node.js
- Express.js
- MongoDB
- Mongoose

The purpose of this project is to understand:

- Backend development
- REST API creation
- MongoDB database integration
- Industrial folder structure
- Separation of concerns
- Clean coding architecture

This project follows real-world backend architecture used in companies.

---

# 📚 What is CRUD?

CRUD stands for:

| Operation | Description |
|-----------|-------------|
| Create | Insert new data |
| Read | Fetch data |
| Update | Modify existing data |
| Delete | Remove data |

Example:

If we build a User Management System:

- Create → Add new user
- Read → Get user details
- Update → Edit user details
- Delete → Remove user

---

# 🏗️ What is REST API?

REST API is a communication system between:

Frontend ↔ Backend

Frontend sends requests.
Backend processes requests and sends responses.

Example:

```http
GET /api/users
```

This means:
"Fetch all users from database"

---

# ⚙️ Technologies Used

| Technology | Purpose |
|------------|---------|
| Node.js | Backend runtime |
| Express.js | API framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB ODM |
| dotenv | Environment variables |
| nodemon | Auto restart server |

---

# 🧠 Theoretical Concepts

---

## 1. What is Node.js?

Node.js is a JavaScript runtime environment.

It allows JavaScript to run outside the browser.

Why we use Node.js:
- Fast
- Non-blocking
- Event-driven
- Good for APIs
- Scalable

---

## 2. What is Express.js?

Express.js is a Node.js framework.

Why we use Express:
- Simplifies backend development
- Easy route handling
- Middleware support
- API creation becomes faster

Without Express:
- Node.js backend becomes complex

---

## 3. What is MongoDB?

MongoDB is a NoSQL database.

It stores data in JSON-like format.

Example:

```json
{
  "name": "Ankit",
  "age": 24
}
```

Why MongoDB:
- Flexible
- Fast
- Scalable
- Good for modern applications

---

## 4. What is Mongoose?

Mongoose is an ODM (Object Data Modeling) library.

Why we use Mongoose:
- Schema validation
- Easy database queries
- Cleaner code
- Better structure

Without Mongoose:
- MongoDB queries become difficult

---

# 📁 Project Folder Structure

```bash
crud-app/
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── userController.js
│   │
│   ├── models/
│   │   └── userModel.js
│   │
│   ├── routes/
│   │   └── userRoutes.js
│   │
│   ├── services/
│   │   └── userService.js
│   │
│   ├── middlewares/
│   │   └── errorMiddleware.js
│   │
│   ├── utils/
│   │   └── responseHandler.js
│   │
│   └── app.js
│
├── .env
├── package.json
└── server.js
```

---

# 🧩 Understanding Architecture

In small projects:
- everything is written in one file

In large projects:
- code becomes messy
- difficult to manage
- difficult for teams

So companies separate responsibilities.

This architecture is called:

## Separation of Concerns

Meaning:
Each file has only one responsibility.

---

# 📂 Folder-Wise Explanation

---

# 1. config/

Contains configuration files.

Example:
- database connection
- cloud setup
- redis setup

In our project:

```bash
config/db.js
```

Purpose:
Connect MongoDB database.

---

# 2. models/

Contains database models/schema.

Schema defines:
- field names
- data types
- validations

Example:

```js
name → String
email → String
age → Number
```

---

# 3. controllers/

Handles:
- request
- response

Controller acts like:
"Manager"

It receives requests from frontend.

---

# 4. services/

Contains business logic.

Why service layer important?

Without service layer:
- controller becomes very large

With service layer:
- cleaner code
- reusable logic
- scalable architecture

---

# 5. routes/

Defines API endpoints.

Example:

```http
GET /users
POST /users
PUT /users/:id
DELETE /users/:id
```

---

# 6. middlewares/

Middleware runs between:
request → response

Used for:
- authentication
- validation
- logging
- error handling

---

# 7. utils/

Contains reusable helper functions.

Example:
- response formatter
- token generator
- email sender

---

# 🔥 File-Wise Detailed Explanation

---

# 📄 db.js

Path:

```bash
src/config/db.js
```

Code:

```js
const mongoose = require("mongoose");
```

Explanation:
Imports mongoose package.

Purpose:
Used to connect MongoDB.

---

```js
const connectDB = async () => {
```

Explanation:
Creates async function.

Why async?
Database connection takes time.

---

```js
await mongoose.connect(process.env.MONGO_URI);
```

Explanation:

Breakdown:

| Part | Meaning |
|------|---------|
| await | Wait for database connection |
| mongoose.connect | Connect MongoDB |
| process.env.MONGO_URI | Read URL from .env |

---

```js
process.exit(1);
```

Explanation:
Stops server if database connection fails.

Why?
Application should not run without database.

---

# 📄 userModel.js

Path:

```bash
src/models/userModel.js
```

---

```js
const userSchema = new mongoose.Schema({
```

Explanation:
Creates schema.

Schema defines:
- fields
- data types
- validations

---

```js
name: {
  type: String,
  required: true
}
```

Explanation:

| Property | Meaning |
|----------|----------|
| type | Data type |
| required | Mandatory field |

---

```js
unique: true
```

Explanation:
Prevents duplicate email.

---

```js
timestamps: true
```

Explanation:
Automatically creates:
- createdAt
- updatedAt

---

# 📄 userService.js

Purpose:
Contains business logic.

---

```js
User.create(data);
```

Explanation:
Creates new user.

---

```js
User.find();
```

Explanation:
Gets all users.

---

```js
User.findById(id);
```

Explanation:
Gets user using MongoDB ID.

---

```js
User.findByIdAndUpdate(id, data, {
  new: true
});
```

Explanation:
Updates user.

Why `new: true`?
Returns updated data.

Without it:
Old data returns.

---

# 📄 userController.js

Purpose:
Handles request and response.

---

```js
req.body
```

Explanation:
Contains frontend data.

Example:

```json
{
  "name": "Ankit"
}
```

---

```js
req.params.id
```

Explanation:
Gets URL parameter.

Example:

```http
/users/123
```

ID becomes:

```js
123
```

---

```js
res.status(200).json()
```

Explanation:
Sends JSON response.

---

# 📄 userRoutes.js

Purpose:
Defines API routes.

---

```js
router.post("/", createUser);
```

Explanation:
Creates user.

---

```js
router.get("/", getUsers);
```

Explanation:
Gets all users.

---

```js
router.put("/:id", updateUser);
```

Explanation:
Updates user.

---

```js
router.delete("/:id", deleteUser);
```

Explanation:
Deletes user.

---

# 📄 app.js

Purpose:
Main Express configuration file.

---

```js
app.use(express.json());
```

Explanation:
Converts JSON request into JavaScript object.

Without this:
`req.body` becomes undefined.

---

```js
app.use("/api/users", userRoutes);
```

Explanation:
Registers user routes.

All routes start with:

```http
/api/users
```

---

# 📄 server.js

Purpose:
Starts backend server.

---

```js
require("dotenv").config();
```

Explanation:
Loads environment variables.

---

```js
connectDB();
```

Explanation:
Connects database before server starts.

---

```js
app.listen(PORT);
```

Explanation:
Starts Express server.

---

# 🔄 Complete Request Flow

```text
Frontend Request
       ↓
Routes
       ↓
Controller
       ↓
Service
       ↓
Model
       ↓
MongoDB
       ↓
Response Back
```

---

# 🌐 API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|----------|
| POST | /api/users | Create user |
| GET | /api/users | Get all users |
| GET | /api/users/:id | Get single user |
| PUT | /api/users/:id | Update user |
| DELETE | /api/users/:id | Delete user |

---

# 📦 Sample Request Body

```json
{
  "name": "Ankit",
  "email": "ankit@gmail.com",
  "age": 24
}
```

---

# 🚀 How to Run Project

## Step 1

Install dependencies:

```bash
npm install
```

---

## Step 2

Run MongoDB.

---

## Step 3

Start server:

```bash
npm run dev
```

---

# 📌 HTTP Status Codes

| Code | Meaning |
|------|----------|
| 200 | Success |
| 201 | Created |
| 400 | Bad request |
| 404 | Not found |
| 500 | Server error |

---

# 🏢 Why Companies Use This Structure

Because:
- clean architecture
- easy maintenance
- reusable code
- scalable
- easy debugging
- team collaboration

---

# 🔮 Future Improvements

After CRUD:

- JWT Authentication
- Authorization
- Validation
- File Upload
- Pagination
- Search Filters
- Redis
- Docker
- Swagger Documentation
- Unit Testing
- Microservices

---

# ✅ Conclusion

This project teaches:
- backend fundamentals
- REST API creation
- MongoDB integration
- industrial architecture
- clean coding practices

This is a real-world backend structure commonly used in professional Node.js applications.
