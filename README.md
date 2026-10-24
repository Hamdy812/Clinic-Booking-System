# Clinic Booking System 🏥

REST API where patients book doctors by time slot and clinics manage schedules and appointments.

## Features
- [User registration & login with JWT]
- Browse doctors and available time slots
- Book / cancel appointments
- Schedule management for clinics and doctors

## Tech Stack
Node.js · Express · [MongoDB / Mongoose]

## Project Structure
```
├── controllers/   # business logic
├── db/            # database connection
├── middlewares/   # auth & validation
├── models/        # data models
├── routes/        # API routes
├── utils/         # helpers
└── app.js         # entry point
```

## Getting Started
```bash
git clone https://github.com/Hamdy812/Clinic-Booking-System.git
cd Clinic-Booking-System
npm install
```
Create a `.env` file:
```
PORT=3000
DATABASE_URL=your_database_url
SECRET_KEY=your_secret
```
```bash
node app.js
```

## API Overview
| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/login` | [Login] |
| GET | `/doctors` | [List doctors] |
| POST | `/appointments` | [Book appointment] |
