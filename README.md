# Barber Booking System

A full-stack Barber Booking application built with Node.js, Express, MongoDB, and React (Vite).

## Project Structure

- `backend/`: Express.js API, MongoDB connection (Mongoose), JWT authentication, Nodemailer email service, and admin endpoints.
- `frontend/`: React + Vite client application for customers to browse barbers, select services, and schedule appointments (runs on http://localhost:5173).
- `admin/`: Dedicated standalone React + Vite Admin Portal application with separate routing, dashboard, Nodemailer compose modals, and management controls (runs on http://localhost:5174).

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

To seed initial data (including default admin credentials: `admin@barberbook.com` / `adminpassword123`):
```bash
npm run seed
```

### 2. Customer Frontend Setup

```bash
cd frontend
npm install
npm run dev            # Runs on http://localhost:5173
```

### 3. Dedicated Admin Portal Setup

```bash
cd admin
npm install            # Or uses shared node_modules
npm run dev            # Runs on http://localhost:5174
```

Alternatively, from the project root:
```bash
npm run backend        # Starts backend on :5000
npm run frontend       # Starts customer site on :5173
npm run admin          # Starts admin portal on :5174
```
