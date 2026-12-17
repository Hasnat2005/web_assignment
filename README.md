# Simple Product Management System

React, Node.js, Express.js and MongoDB (Mongoose).

## Run
1. Copy `backend/.env.example` to `backend/.env` and add your MongoDB connection string.
2. `cd backend`, then `npm install` and `npm start`
3. In a second terminal: `cd frontend`, then `npm install` and `npm run dev`
4. Open http://localhost:5173

## API
| Method | Route | Purpose |
|---|---|---|
| GET | /api/products | Get all products |
| POST | /api/products | Add a product (name, price, category) |

## How React talks to the backend
React uses `fetch` to send an HTTP request to an API route. Express receives it and uses Mongoose to read or save data in MongoDB. The server replies with JSON. React stores that data in state, so the screen updates without reloading. During development, Vite forwards `/api` requests to the Express server on port 5000.

## Screenshots
See the `screenshots` folder.
