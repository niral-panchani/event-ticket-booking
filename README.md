# Event Ticket Booking System

A full-stack MERN application that allows users to explore events, book tickets, manage their bookings, and cancel reservations. It also provides an admin dashboard for managing events, monitoring bookings, and viewing platform statistics.

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Installation and Setup](#installation-and-setup)
- [Environment Variables](#environment-variables)
- [API Endpoints](#api-endpoints)
- [Testing](#testing)
- [Screenshots](#screenshots)
- [My AI Usage](#my-ai-usage)
- [Future Improvements](#future-improvements)

## Project Overview

The Event Ticket Booking System is designed to simplify event discovery and ticket reservations through a web-based platform.

Users can register, log in, browse available events, view event details, book tickets, and manage their booking history. Administrators can create, update, and delete events, monitor bookings, and view dashboard statistics.

The application follows a structured backend architecture using routes, controllers, services, and models to maintain separation of concerns and improve maintainability.

## Features

### User Features
- User registration and login.
- JWT-based authentication.
- Browse available events.
- Search events by relevant details.
- Filter events by category.
- View individual event details.
- Book multiple tickets.
- Automatic ticket availability management.
- View personal booking history.
- Cancel eligible bookings.
- Automatic restoration of ticket availability after cancellation.

### Admin Features
- Admin authentication and role-based access.
- Create new events.
- Update existing events.
- Delete events.
- View all customer bookings.
- View dashboard statistics, including users, events, bookings, and confirmed tickets booked.

### Security and Validation
- Password hashing using bcrypt.
- JWT authentication middleware.
- Role-based route protection.
- Request input validation.
- Centralized error handling.
- Booking ownership verification.
- Ticket availability checks to prevent overbooking.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| API Communication | Axios, REST API |
| Testing | Jest, Supertest |
| Development Tools | Git, GitHub, VS Code |

## Project Structure

```text
event-ticket-booking/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   └── layout/
│   │   ├── context/
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   ├── auth/
│   │   │   ├── events/
│   │   │   └── user/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── tests/
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
├── prompts/
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js and npm
- MongoDB or a MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/niral-panchani/event-ticket-booking.git
cd event-ticket-booking
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory and configure the required environment variables.

Start the backend:

```bash
npm run dev
```

The backend runs on `http://localhost:5000` by default.

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

The frontend runs at `http://localhost:5173` by default.

### 4. Access the Application

Open the frontend URL in your browser:

```text
http://localhost:5173
```

## Environment Variables

Create a `.env` file inside the `server` directory.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
JWT_SECRET=your_secure_jwt_secret
```

**Important:** Never commit your actual `.env` file or expose database credentials and JWT secrets publicly.


## API Endpoints

All backend endpoints are prefixed with `/api`.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Log in |
| GET | `/auth/me` | Get authenticated user profile |

### Events

| Method | Endpoint | Description |
|---|---|---|
| GET | `/events` | Get all published events |
| GET | `/events/:id` | Get event details |
| POST | `/events` | Create an event (Admin) |
| PUT | `/events/:id` | Update an event (Admin) |
| DELETE | `/events/:id` | Delete an event (Admin) |

### Bookings

| Method | Endpoint | Description |
|---|---|---|
| POST | `/bookings` | Book tickets |
| GET | `/bookings/my` | Get personal bookings |
| GET | `/bookings` | Get all bookings (Admin) |
| PATCH | `/bookings/:id/cancel` | Cancel a booking |

### Admin

| Method | Endpoint | Description |
|---|---|---|
| GET | `/admin/stats` | Get dashboard statistics |

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check backend availability |

Protected endpoints require a valid JWT token in the Authorization header.

```text
Authorization: Bearer <your_token>
```

## Testing

The backend uses Jest and Supertest for automated API testing.

Run the test suite from the `server` directory:

```bash
npm test
```

The tests cover areas including:

- Server health check.
- User registration and authentication.
- JWT authentication and authorization.
- Event creation, updating, deletion, and retrieval.
- Event search and filtering.
- Ticket booking and availability validation.
- Booking history and cancellation.
- Admin booking management.
- Admin dashboard statistics.
- API input validation and error handling.

**Test environment:** A separate test database is configured to keep test data separate from the application's regular database.

Test results should be documented using the final verified Jest output. Database connectivity can occasionally affect test execution, so only report a fully passing run when all suites have completed successfully.

## Screenshots

- `docs/screenshots/` directory.

### 1. User Authentication

**Registration Page**

![Registration](docs/screenshots/register_with_validation.png)

**Login Page**

![Login](docs/screenshots/login_with_validation.png)

### 2. Home Page and Event Discovery

**Home Page – Guest User**

![Guest Home](docs/screenshots/homescreen_for_unregisterd.png)

**Home Page – Logged-in User**

![Logged-in Home](docs/screenshots/homePage_for_loggedIn_user.png)

**Event Filtering**

![Event Filtering](docs/screenshots/Event_filtering.png)

### 3. Event Details and Booking

**Event Details**

![Event Details](docs/screenshots/event_details.png)

**Login Required for Booking**

![Login Required](docs/screenshots/required_login_for_book_tickets.png)

### 4. User Booking Management

**My Booking History**

![Booking History](docs/screenshots/My_booking_history.png)

**Cancelled Tickets**

![Cancelled Tickets](docs/screenshots/cancelledTickets_shows_in_my_bookings.png)

### 5. Admin Dashboard

**Admin Home Screen**

![Admin Home](docs/screenshots/Admin_homeScreen.png)

**Admin Dashboard Statistics**

![Admin Dashboard](docs/screenshots/Admin_dashboard.png)

### 6. Admin Event Management

**Event Management**

![Event Management](docs/screenshots/Admin_event_management.png)

**Create Event**

![Create Event](docs/screenshots/Admin_create_event.png)

**Edit Event**

![Edit Event](docs/screenshots/Admin_edit_event.png)

### 7. Admin Booking Management

**Manage Bookings**

![Manage Bookings](docs/screenshots/Admin_manage_bookings.png)


## My AI Usage

I used ChatGPT and Google ai as an AI-assisted development tool during this project.

### How I Used AI

- To understand the project requirements and plan the application architecture.
- To learn and implement backend routes, controllers, services, and database models.
- To develop frontend components and integrate them with backend APIs.
- To understand JWT authentication and role-based authorization.
- To identify and debug implementation and testing errors.
- To improve input validation, error handling, and application structure.
- To prepare project documentation and understand implementation decisions.

### My Contribution and Learning

I used AI-generated suggestions as a development aid, rather than treating them as a replacement for understanding the project.

I worked through the implementation step by step, executed the application locally, tested API endpoints, reviewed test failures, and verified the main user and administrator workflows.

During development, I gained practical experience with the MERN stack, REST API integration, MongoDB, authentication, authorization, automated testing, Git, and GitHub.

I also learned the importance of validating AI-generated code, understanding the logic behind implementation decisions, and testing features before considering them complete.

The `prompts/` directory contains the original AI conversation histories associated with this assessment.

## Future Improvements

- Integration of a secure online payment gateway.
- Email notifications for booking confirmation and cancellation.
- QR-code-based digital tickets.
- Event reviews and ratings.
- Advanced event filtering and sorting.
- Improved analytics and reporting for administrators.

## Repository

GitHub: https://github.com/niral-panchani/event-ticket-booking

---

**Developed as a full-stack MERN application.**