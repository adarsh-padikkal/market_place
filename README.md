# Modern OLX-Clone Marketplace

A premium, highly-responsive classifieds web application built with **React**, **Vite**, and **Material UI (MUI)**. This project replicates core features of the OLX application, featuring a dark-mode, glassmorphism aesthetic and a clean user experience.

## Features

- **Modern Premium Design**: Utilizes custom Material UI theming to create a seamless dark-mode aesthetic with vibrant accent colors.
- **Mock Authentication**: Quick access to test the application flows using a seamless login page.
- **Product Dashboard**: A responsive grid to showcase listed items with robust category and keyword-based filtering.
- **Post an Ad**: A dedicated, fully-validated form allowing users to publish their own listings (persisted in local storage).
- **Responsive Navigation**: Built-in support for desktop, tablet, and mobile views.

## Technology Stack

- **Frontend Framework**: React 18
- **Tooling**: Vite
- **UI Library**: Material UI (MUI) @5
- **Routing**: React Router DOM v6
- **Icons**: Material Icons
- **State Management**: React Context API & `localStorage`

## Setup Instructions

1. **Prerequisites**
   Ensure you have Node.js (v16+) installed.

2. **Installation**
   Open your terminal in the project directory and install the required dependencies:
   ```bash
   npm install
   ```

3. **Running the Development Server**
   Start the local development server by running:
   ```bash
   npm run dev
   ```

4. **Access the App**
   Open your browser and navigate to the local server address provided in the terminal (typically `http://localhost:5173`).

## Usage Note

This application is currently designed as a frontend-only showcase. Data persistence is handled via the browser's `localStorage`, meaning that any products you add or users you log in as will remain intact during your browsing session but are not linked to an external database.
