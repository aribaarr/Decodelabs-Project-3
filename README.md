# DecodeLabs Project 3 - Database Integration

## Project Overview
A User Management System built with Node.js, Express, and SQLite.
This project demonstrates database integration, schema design, and full CRUD operations through a REST API.

## Tech Stack
- Node.js
- Express.js
- SQLite

## Database Schema
Table: users
- id - INTEGER, PRIMARY KEY, AUTOINCREMENT
- name - TEXT, NOT NULL
- email - TEXT, UNIQUE, NOT NULL
- age - INTEGER, CHECK(age >= 18)

## CRUD Operations
- POST /users - Create a new user
- GET /users - Read all users
- GET /users/:id - Read a single user
- PUT /users/:id - Update a user
- DELETE /users/:id - Delete a user

## Security
- Parameterized queries (?) are used in all SQL statements to prevent SQL Injection.
- Database constraints (UNIQUE, NOT NULL, CHECK) ensure data integrity.

## How to Run
npm install
npm start

Server runs on http://localhost:3000
