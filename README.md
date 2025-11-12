# HomelyHub - Full-Stack MERN Rental Marketplace

HomelyHub is a feature-rich, full-stack web application built from the ground up as my internship project. It's a property rental marketplace, inspired by platforms like Airbnb, built entirely on the MERN stack with a secure RESTful API and a dynamic React frontend.

The application allows users to sign up, log in, browse and filter properties, upload their own accommodations (with images), and book stays.

## Key Features

* **Full User Authentication:** Secure signup, login, and logout using **JSON Web Tokens (JWT)** stored in `httpOnly` cookies.
* **Secure Password Reset:** A complete, token-based email flow for resetting forgotten passwords.
* **Direct File Uploads:** Users can upload property images and profile pictures directly from their computer, which are processed by **`multer`** and hosted on the **ImageKit.io** cloud.
* **Property Management:** Logged-in users can create, read, and edit their own property listings.
* **Advanced Search & Filtering:** A backend `APIFeatures` class allows for server-side filtering by location, dates, and guests. The frontend also has a modal for client-side filtering by price, amenities, and more.
* **Booking & Payment (Simulated):** A complete workflow that allows users to select dates, view a price summary, confirm a booking, and go through a simulated payment process.
* **Dynamic Mapping:** The property details page integrates **React-Leaflet** to display a dynamic map centered on the property's exact coordinates.
* **Centralized State Management:** Uses **Redux Toolkit** to manage all global application state, including user authentication, property listings, and bookings.

## Tech Stack

### Frontend
* **React** (with Vite)
* **Redux Toolkit** (for global state management)
* **React Router** (for client-side routing)
* **Axios** (for API requests)
* **React-Leaflet** (for interactive maps)
* **Bootstrap & Custom CSS**

### Backend
* **Node.js**
* **Express.js** (for the RESTful API)
* **MongoDB** (with Mongoose for database modeling)
* **JSON Web Tokens (JWT)** (for authentication)
* **`cookie-parser`** (for secure cookie handling)
* **`bcrypt`** (for password hashing)
* **`multer`** (for handling `multipart/form-data` file uploads)
* **ImageKit.io** (for cloud-based image storage)
* **Nodemailer & Mailgen** (for sending emails)
