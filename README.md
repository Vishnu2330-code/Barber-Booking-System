# Barber Booking System

A full-stack Barber Booking application built with Node.js, Express, MongoDB, and React (Vite).

## Project Structure

- `backend/`: Express.js API, MongoDB connection (Mongoose), JWT authentication, and booking endpoints.
- `frontend/`: React + Vite client application for browsing barbers, selecting services, and scheduling appointments.

## Prerequisites

- Node.js (v18+)
- MongoDB running locally or a MongoDB Atlas URI

## Getting Started

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env   # Configure your MongoDB URI, JWT secret, and email credentials
npm run dev            # Runs on http://localhost:5000
```

To seed initial data:
```bash
npm run seed
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev            # Runs on http://localhost:5173
```
