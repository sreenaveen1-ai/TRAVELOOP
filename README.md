# TRAVELOOP

# Traveloop 🌍✈️

Traveloop is a travel planning web application built to make trip planning simple, organized, and enjoyable. Users can create trips, manage itineraries, track budgets, maintain packing checklists, and save travel notes — all in one place.

The idea behind Traveloop is to help travelers plan smarter and stay organized throughout their journey.

---

# Features

- User Login & Signup
- Create and Manage Trips
- Multi-City Travel Planning
- Day-wise Itinerary Builder
- Budget Estimation
- Packing Checklist
- Personal Travel Notes
- Responsive User Interface
- REST API Backend
- MySQL Database Integration

---

# Technologies Used

## Frontend
- HTML
- CSS
- JavaScript

## Backend
- Node.js
- Express.js

## Database
- MySQL

## Authentication
- JWT Authentication
- bcryptjs Password Encryption

---

# Project Structure

```bash
traveloop/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── tripController.js
│   │   ├── itineraryController.js
│   │   ├── checklistController.js
│   │   └── notesController.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── tripRoutes.js
│   │   ├── itineraryRoutes.js
│   │   ├── checklistRoutes.js
│   │   └── notesRoutes.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── database.sql
├── index.html
└── README.md
