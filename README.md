# Queueless Canteen Management System

Full-stack web app for college canteen queueless ordering.

## Tech Stack
- **Frontend:** React, Tailwind CSS, React Router, Recharts
- **Backend:** Node.js, Express, MongoDB, Socket.io, JWT, Razorpay
- **Database:** MongoDB

## Quick Start

1. **Clone/Setup:**
   ```
   cd Queueless-Canteen-Ordering-System
   ```

2. **Environment Variables** (`.env` in server/):
   ```
   MONGODB_URI=mongodb://localhost:27017/queueless_canteen  # or Atlas
   JWT_SECRET=your_super_secret_key
   RAZORPAY_KEY_ID=rzp_test_xxx
   RAZORPAY_KEY_SECRET=your_secret
   PORT=5000
   ```

3. **Backend:**
   ```
   cd server
   npm install
   npm start
   ```

4. **Frontend:**
   ```
   cd ../client
   npm install
   npm run dev
   ```

5. **Test Accounts:**
   - Student: register with college email
   - Staff/Admin: Create via Mongo or hardcoded

## Features
- Student: Register/login, menu, cart, payment, token/track, history
- Staff: Order queue, status updates (Socket.io real-time)
- Admin: Menu CRUD, analytics dashboard

## API Docs
See `server/routes/` for endpoints.

Live Demo: http://localhost:5173
Backend: http://localhost:5000

