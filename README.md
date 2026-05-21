# Expense Tracker API

A simple backend Expense Tracker API built using Node.js, Express, Prisma, and PostgreSQL.

This project allows users to:

* Register and login
* Create expenses
* Get all expenses
* Update expenses
* Delete expenses
* Secure routes using JWT authentication

---

# Tech Stack

* Node.js
* Express.js
* Prisma ORM
* PostgreSQL
* JWT Authentication
* bcryptjs

---

# Features

## Authentication

* User Registration
* User Login
* Password Hashing
* JWT Token Authentication

## Expense Management

* Create Expense
* Get All Expenses
* Update Expense
* Delete Expense

## Security

* Protected Routes
* User-specific expense access

---

# Project Structure

```txt
expense-tracker-api/
│
├── prisma/
│   └── schema.prisma
│
├── src/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── prisma.js
│   └── server.js
│
├── .env
├── package.json
└── README.md
```

---

# Installation

## 1. Clone Repository

```bash
git clone https://github.com/ayushanshu001/Expense-Tracker.git
```

## 2. Move Into Project

```bash
cd Expense-Tracker
```

## 3. Install Dependencies

```bash
npm install
```

---

# Environment Variables

Create a `.env` file in the root folder.

Example:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/expense_tracker"
JWT_SECRET="secretkey"
```

---

# Prisma Setup

## Run Migration

```bash
npx prisma migrate dev --name init
```

## Generate Prisma Client

```bash
npx prisma generate
```

---

# Run Project

```bash
npm run dev
```

Server runs on:

```txt
http://localhost:3000
```

---

# API Endpoints

## Auth Routes

### Register

```http
POST /register
```

Body:

```json
{
  "email": "test@gmail.com",
  "password": "123456"
}
```

---

### Login

```http
POST /login
```

Body:

```json
{
  "email": "test@gmail.com",
  "password": "123456"
}
```

---

## Expense Routes

### Create Expense

```http
POST /expenses
```

Headers:

```txt
Authorization: Bearer YOUR_TOKEN
```

Body:

```json
{
  "title": "Pizza",
  "amount": 250
}
```

---

### Get Expenses

```http
GET /expenses
```

Headers:

```txt
Authorization: Bearer YOUR_TOKEN
```

---

### Update Expense

```http
PUT /expenses/:id
```

---

### Delete Expense

```http
DELETE /expenses/:id
```

---

# Database Schema

```prisma
model User {
  id        String    @id @default(cuid())
  email     String    @unique
  password  String
  createdAt DateTime  @default(now())

  expenses  Expense[]
}

model Expense {
  id          String   @id @default(cuid())
  title       String
  amount      Float
  createdAt   DateTime @default(now())

  userId      String
  user        User @relation(fields: [userId], references: [id])
}
```

---

# Authentication Flow

1. User logs in
2. JWT token is generated
3. Client stores token
4. Token is sent in Authorization header
5. Middleware verifies token
6. Protected routes access `req.userId`

---

# Future Improvements

* Pagination
* Categories
* Expense analytics
* Swagger documentation
* Docker support
* Input validation with Zod
* Unit testing

---

# Author

Ayush Anshu

GitHub:
[https://github.com/ayushanshu001](https://github.com/ayushanshu001)
