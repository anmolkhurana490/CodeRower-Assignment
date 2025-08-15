# CodeRower Assignment

This project is a full-stack web application for managing configuration data. It consists of a Node.js/Express backend (with TypeScript) and a React frontend (with TypeScript and Vite).

## Screenshots
<img width="1918" height="1078" alt="image" src="https://github.com/user-attachments/assets/b188cef5-bf2f-4516-b672-f182d32d3d80" />

---

## Table of Contents
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Backend Overview](#backend-overview)
- [Frontend Overview](#frontend-overview)
- [API Endpoints](#api-endpoints)
- [Code Documentation](#code-documentation)
- [Screenshots](#screenshots)
- [License](#license)

---

## Features
- Fetch configuration data by ID
- Update configuration remarks
- Modern, responsive UI with gradient design
- RESTful API with CORS support
- TypeScript for both backend and frontend
- Comprehensive code comments and documentation
- Error handling and user feedback

## Project Structure

```
CodeRower_Assignment/
├── backend/           # Node.js/Express/TypeScript backend
│   ├── main.ts        # Entry point with server setup
│   ├── package.json   # Dependencies and scripts
│   ├── tsconfig.json  # TypeScript configuration
│   ├── .env          # Environment variables
│   ├── config/
│   │   └── db.ts     # Database connection setup
│   ├── controllers/
│   │   └── configControllers.ts  # Request handlers
│   ├── models/
│   │   └── Configuration.ts      # MongoDB schema
│   └── routes/
│       └── configRoutes.ts       # API route definitions
└── frontend/          # React/Vite/TypeScript frontend
    ├── src/
    │   ├── main.tsx   # React app entry point
    │   ├── App.tsx    # Main app component with routing
    │   ├── FetchConfig.tsx    # Fetch configuration page
    │   ├── UpdateRemark.tsx   # Update remark page
    │   ├── index.css  # Global styles
    │   └── ...
    ├── public/
    ├── package.json
    └── ...
```

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm
- MongoDB (local or cloud instance)

### Backend Setup
1. Navigate to backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file with your MongoDB connection string: (sample .env given)
   ```
   MONGO_URI=mongodb://localhost:27017/coderower_config
   ```
4. Start the backend server (development):
   ```bash
   npm run dev
   ```
   Or build and run:
   ```bash
   npm run build
   npm start
   ```

### Frontend Setup
1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend dev server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Backend Overview

### File Descriptions
- **main.ts**: Entry point that sets up Express server, middleware, routes, and database connection
- **config/db.ts**: Handles MongoDB connection using Mongoose with environment variables
- **controllers/configControllers.ts**: Contains business logic for fetching and updating configurations
- **models/Configuration.ts**: Defines MongoDB schema for configuration documents
- **routes/configRoutes.ts**: Maps HTTP endpoints to controller functions

### Key Technologies
- Express.js for web server
- Mongoose for MongoDB interaction
- TypeScript for type safety
- CORS for cross-origin requests
- Body parsing middleware

## Frontend Overview

### File Descriptions
- **main.tsx**: React application entry point that renders the App component
- **App.tsx**: Main component with React Router setup and navigation
- **FetchConfig.tsx**: Page component for retrieving configuration data by ID
- **UpdateRemark.tsx**: Page component for updating configuration remarks
- **index.css**: Global styles with modern gradient design and responsive layout

### Key Technologies
- React 18 with hooks
- React Router for navigation
- Axios for HTTP requests
- TypeScript for type safety
- Vite for build tooling
- Modern CSS with flexbox and grid

---

## API Endpoints

### Fetch Configuration
- **GET** `/api/configurations/:id`
  - **Description**: Returns configuration data for the given ID
  - **Parameters**: `id` (string) - Configuration identifier
  - **Response**: Configuration object with data, remark, and metadata
  - **Error Codes**: 400 (missing ID), 404 (not found), 500 (server error)

### Update Remark
- **PUT** `/api/configurations/:id`
  - **Description**: Updates the remark field for the given configuration ID
  - **Parameters**: `id` (string) - Configuration identifier
  - **Request Body**: `{ "newRemark": "..." }`
  - **Response**: Success message
  - **Error Codes**: 400 (missing data), 404 (not found), 500 (server error)

---

## Code Documentation

All code files include comprehensive comments explaining:

### Backend Comments
- **Function purposes and parameters**: Each function includes JSDoc comments
- **Route explanations**: Clear descriptions of what each endpoint does
- **Database operations**: Explanations of Mongoose queries and operations
- **Error handling**: Comments on error scenarios and responses

### Frontend Comments
- **Component purposes**: Description of what each React component does
- **State management**: Explanation of useState hooks and their purposes
- **Event handlers**: Comments on user interaction handling
- **API integration**: Details on HTTP requests and response handling

### Comment Standards
- JSDoc format for functions and components
- Inline comments for complex logic
- Section headers for major code blocks
- Type annotations with explanations

---

## License

This project is for educational/demo purposes.
