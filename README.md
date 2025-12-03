# Future Library - Assignment 3

## Student Info
**Name:** Mahbod Darami

## Project Structure
- **backend/**: Node.js/Express server with MongoDB.
- **frontend/**: Angular application.

## Prerequisites
- Node.js installed.
- MongoDB installed and running locally on port 27017.

## Setup & Run

1.  **Install Dependencies** (Root, Backend, and Frontend):
    Open a terminal in the root folder and run:
    ```bash
    npm install
    cd backend && npm install
    cd ../frontend && npm install
    cd ..
    ```

2.  **Seed Database** (Optional but recommended for first run):
    ```bash
    node backend/scripts/seed.js
    ```

3.  **Start the Application**:
    From the root folder, run:
    ```bash
    npm start
    ```
    This command uses `concurrently` to start both the backend (port 5001) and frontend (port 4200).

4.  **Access**:
    Open your browser and go to: `http://localhost:4200`

## Features
- **User Dashboard**: View borrowed books, return books (with 10-minute session timeout).
- **Book List**: Browse and borrow books.
- **Authentication**: Login and Register with JWT.
- **UI/UX**: Modern dark theme, animations, glassmorphism, and responsive design.

## Screenshots

### Landing Page
![Landing Page](screenshots/landing.png)

### Student Voices & Footer
![Student Voices](screenshots/voices.png)

### Login Page
![Login](screenshots/login.png)

### Book Collection
![Books](screenshots/books.png)

### User Dashboard
![Dashboard](screenshots/dashboard.png)
