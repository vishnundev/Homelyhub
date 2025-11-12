# HomelyHub - Backend API

This is the backend RESTful API for HomelyHub, a full-stack MERN property rental marketplace. It handles all business logic, user authentication, property management, file uploads, and booking logic for the application.

## Features

* **Secure Authentication:** Full user signup and login system using **JSON Web Tokens (JWT)**. Passwords are securely hashed using **`bcrypt`**.
* **Cookie-Based Sessions:** JWTs are stored in secure, `httpOnly` cookies, which protects against XSS attacks.
* **Protected Routes:** A custom `protect` middleware is used to secure all sensitive endpoints, ensuring only logged-in users can access them.
* **Direct File Uploads:** Handles `multipart/form-data` uploads from the frontend using **`multer`**. Files are then uploaded to the **ImageKit.io** cloud service for storage and delivery.
* **Full CRUD Functionality:** Complete API for creating, reading, updating, and deleting property listings, with checks to ensure only the property owner can make changes.
* **Booking & Payment Workflow:** Logic for creating booking orders and verifying a (simulated) payment to confirm bookings.
* **Advanced Querying:** A custom `APIFeatures` class enables server-side pagination, search by location, and filtering by dates and guests.
* **Password Reset Flow:** A secure, token-based password reset feature that sends a unique link to the user's email (using **Nodemailer**).
* **Geospatial Data:** Stores and retrieves property locations as `Point` data for use with mapping services.

## Tech Stack

* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB (with Mongoose)
* **Authentication:** `jsonwebtoken` (JWT), `bcrypt`
* **File Handling:** `multer`
* **Image Storage:** ImageKit.io
* **Email Service:** Nodemailer & Mailgen
* **Environment:** `dotenv`
* **CORS:** `cors`

## Setup and Installation

To run this project locally, follow these steps:

1.  **Clone the repository** (if you haven't already).
2.  **Navigate to the backend directory:**
    ```sh
    cd student-backend
    ```
3.  **Install dependencies:**
    ```sh
    npm install
    ```
4.  **Create an environment file:**
    Create a new file named `.env` in the `student-backend` root directory.
    ```sh
    touch .env
    ```
5.  **Add environment variables to `.env`:**
    You must fill in these values from your own accounts (MongoDB, ImageKit, Mailtrap).
    ```
    # --- MongoDB ---
    MONGO_URI=mongodb+srv://<your_username>:<your_password>@<your_cluster_url>
    
    # --- Server ---
    PORT=8000
    
    # --- JWT ---
    JWT_SECRET=<your_very_strong_secret_key>
    JWT_EXPIRES_IN=90d
    JWT_COOKIE_EXPIRES_IN=90
    
    # --- Frontend URL ---
    ORIGIN_ACCESS_URL=http://localhost:5173
    FRONTEND_URL=http://localhost:5173
    
    # --- ImageKit Credentials ---
    IMAGEKIT_PUBLICKEY=<your_imagekit_public_key>
    IMAGEKIT_PRIVATEKEY=<your_imagekit_private_key>
    IMAGEKIT_URLENDPOINT=<your_imagekit_url_endpoint>
    
    # --- Mailtrap Credentials (for email testing) ---
    MAILTRAP_SMTP_HOST=sandbox.smtp.mailtrap.io
    MAILTRAP_SMTP_PORT=2525
    MAILTRAP_SMTP_USER=<your_mailtrap_user>
    MAILTRAP_SMTP_PASS=<your_mailtrap_pass>
    ```
6.  **Run the development server:**
    ```sh
    npm run dev
    ```
    The API will be available at `http://localhost:8000`.

## API Endpoints

A brief overview of the main API routes:

### User & Auth
* `POST /api/v1/rent/user/signup`
* `POST /api/v1/rent/user/login`
* `GET /api/v1/rent/user/logout`
* `GET /api/v1/rent/user/me` (Protected)
* `PATCH /api/v1/rent/user/updateMe` (Protected, File Upload)
* `POST /api/v1/rent/user/forgotPassword`

### Properties
* `GET /api/v1/rent/listing` (Public, for browsing)
* `GET /api/v1/rent/listing/:id` (Public)
* `POST /api/v1/rent/user/newAccommodation` (Protected, File Upload)
* `GET /api/v1/rent/user/myAccommodation` (Protected)
* `PATCH /api/v1/rent/user/accommodation/:id` (Protected, Owner)

### Bookings
* `GET /api/v1/rent/user/booking` (Protected)
* `GET /api/v1/rent/user/booking/:id` (Protected)
* `POST /api/v1/rent/user/booking/create-order` (Protected)
* `POST /api/v1/rent/user/booking/verify-payment` (Protected)