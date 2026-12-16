CAMPUSFIND - MERN STARTER
=========================

Stack:
- MongoDB (local MongoDB Community Server OR MongoDB Atlas)
- Express + Node.js
- React + JavaScript (Vite)

REQUIREMENTS:
- Node.js LTS (npm included)
- MongoDB Community Server running locally OR a MongoDB Atlas connection string
- VS Code

1) BACKEND SETUP
   Open the 'backend' folder in VS Code.
   Copy backend/.env.example to backend/.env.
   For local MongoDB, keep:
     MONGODB_URI=mongodb://127.0.0.1:27017/campusfind
   Open a terminal in backend:
     npm install
     npm run dev
   Backend runs at http://localhost:5000
   Test in browser: http://localhost:5000/api/health

2) FRONTEND SETUP
   Open another terminal in frontend:
     npm install
     npm run dev
   Open the Vite URL shown in terminal (usually http://localhost:5173).

3) TEST
   On the frontend, submit a LOST or FOUND report.
   It should appear in Recent reports.
   Data is saved in MongoDB.

IF USING MONGODB ATLAS:
   Replace MONGODB_URI in backend/.env with your Atlas connection string.
   Do not share your .env file or database password.

STARTER SCOPE:
- Create and list lost/found reports
- Filter by LOST / FOUND
- Basic item validation
- React-to-Express API connection
- MongoDB persistence

NEXT FEATURES TO BUILD:
- Student registration/login (bcrypt + JWT)
- Student dashboard and ownership claims
- Admin roles and claim review
- Image upload
- Rule-based match suggestions

This is a starter, not the completed final project. Add authentication and authorization before using it with real student data.
