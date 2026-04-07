# Financial Management System - Backend REST Service

A production-ready REST API for a financial data management system built as a backend
internship assignment. The system supports storage and management of financial records,
role-based access control, and dashboard-level analytics APIs designed to serve a
frontend dashboard.

This project is deployed on Render and connected to MongoDB Atlas.

## Tech Stack

- Node.js
- Express.js
- MongoDB (Atlas) & Mongoose
- JWT Authentication
- Cookie-based Authentication
- Swagger UI (API Documentation)
- Render (Deployment)

## User Roles

The system supports three roles with different levels of access:

| Role | Permissions |
|------|-------------|
| `admin` | Full access — manage users, roles, status, records and analytics |
| `analyst` | Create, read, update and delete records, view analytics |
| `viewer` | View summary and category-wise analytics only |

## Features

### Authentication
- User Registration and Login
- HTTP-only cookie-based JWT authentication
- Refresh token rotation
- Update password
- User status check on token refresh

### Financial Records
- Create, read, update and delete financial records
- Record fields: amount, type (income/expense), category, notes, date
- Owner-based access control
- Pagination, sorting and filtering
- Filter by type, category or own records (`?mine=true`)
- MongoDB aggregation pipeline with `$facet` for optimized data retrieval

### Dashboard Analytics
- Overall financial summary
- Category-wise breakdown
- Recent activity feed
- Monthly trends

### User Management (Admin only)
- View all users
- Update user role
- Update user status (active/inactive)

### Other
- Role-based authorization middleware
- Centralized error handling
- Swagger UI documentation

## Live API

Base URL: `https://financial-management-system-o7e8.onrender.com/api/v1`

API Docs: `https://financial-management-system-o7e8.onrender.com/api/v1/docs`

## API Endpoints

### Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/auth/register` | Public | Register a new user |
| POST | `/auth/login` | Public | Login a user |
| POST | `/auth/logout` | Protected | Logout current user |
| POST | `/auth/refresh-accesstoken` | Protected | Refresh access token |
| PATCH | `/auth/update-password` | Protected | Update password |

### Records
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/records` | analyst, admin | Get all records |
| POST | `/records` | analyst, admin | Create a record |
| GET | `/records/:record_id` | analyst, admin | Get a single record |
| PATCH | `/records/:record_id` | analyst, admin | Update a record |
| DELETE | `/records/:record_id` | analyst, admin | Delete a record |

### Analytics
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/dashboard/summary` | viewer, analyst, admin | Overall financial summary |
| GET | `/dashboard/category` | viewer, analyst, admin | Category-wise summary |
| GET | `/dashboard/recentActivity` | analyst, admin | Recent activity feed |
| GET | `/dashboard/monthlyTrends` | analyst, admin | Monthly trends |

### Users (Admin only)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/users` | admin | Get all users |
| PATCH | `/users/:user_id/role` | admin | Update user role |
| PATCH | `/users/:user_id/status` | admin | Update user status |

## Installation & Setup

1. Clone the repository
```bash
git clone https://github.com/sah-lishi/financial-management-system.git
```

2. Install dependencies
```bash
npm install
```

3. Create a `.env` file in the root directory and add the following variables:
```
PORT=8000
MONGODB_URL=your_mongodb_connection_string
NODE_ENV=development
ACCESS_TOKEN_SECRET=your_secret
ACCESS_TOKEN_EXPIRY=1h
REFRESH_TOKEN_SECRET=your_secret
REFRESH_TOKEN_EXPIRY=10d
BASE_URL=your_base_url
```
4. Run the development server
```bash
npm run dev
```

## Project Structure
```
src/
├── config/
├── controllers/
├── db/
├── docs/
├── middlewares/
├── models/
├── routes/
└── utils/
```