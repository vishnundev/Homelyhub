# HomelyHub - Frontend

This is the React frontend for HomelyHub, a full-stack MERN property rental marketplace. It's a responsive Single Page Application (SPA) built with Vite that provides a dynamic and intuitive user interface for browsing properties, managing bookings, and handling user profiles.

## Features

* **Component-Based UI:** Built entirely with reusable React components.
* **Global State Management:** Uses **Redux Toolkit** to manage all global application state, including user authentication, property listings, and bookings.
* **Client-Side Routing:** Uses **React Router** to handle all page navigation (`/login`, `/property/:id`, etc.).
* **Modern UI:** Includes a custom-styled, two-column Login/Signup UI, a modern search bar, and a clean, card-based layout for profiles and listings.
* **Direct File Uploads:** A complete file upload component that supports drag-and-drop, image previews, and removal, sending files to the backend using `FormData`.
* **Dynamic Mapping:** Integrates **React-Leaflet** to display a dynamic map centered on the property's exact coordinates fetched from the backend.
* **Advanced Filtering:** A comprehensive filter modal for filtering properties by price, amenities, and room type.
* **User Feedback:** Uses **React Hot Toast** for clean, non-intrusive notifications for success or error messages.

## Tech Stack

* **Framework/Library:** React
* **Build Tool:** Vite
* **State Management:** Redux Toolkit
* **Routing:** React Router v6
* **HTTP Client:** Axios
* **Mapping:** React-Leaflet & Leaflet
* **Styling:** Bootstrap 5 & Custom CSS

## Setup and Installation

To run this project locally, follow these steps:

1.  **Clone the repository** (if you haven't already).
2.  **Navigate to the frontend directory:**
    ```sh
    cd Frontend
    ```
3.  **Install dependencies:**
    ```sh
    npm install
    ```
4.  **Create an environment file:**
    Create a new file named `.env` in the `Frontend` root directory.
    ```sh
    touch .env
    ```
5.  **Add the API URL to `.env`:**
    This tells the frontend how to communicate with your local backend server.
    ```
    VITE_API_BASE_URL=http://localhost:8000/api/v1
    ```
6.  **Run the development server:**
    ```sh
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.