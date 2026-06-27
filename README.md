# TaskFlow - Full Stack Task Management App

TaskFlow is a robust, full-stack web application designed to help users efficiently create, track, and manage daily tasks. Built with a decoupled architecture, it features a RESTful API backend and a responsive, vanilla JavaScript frontend.

## 🚀 Tech Stack
* **Frontend:** HTML5, CSS3, Vanilla JavaScript (Fetch API)
* **Backend:** Node.js, Express.js
* **Database:** MongoDB, Mongoose
* **Architecture:** MVC (Model-View-Controller)

## ✨ Features
* **CRUD Operations:** Create, Read, Update, and Delete tasks seamlessly.
* **Status Tracking:** Update tasks between 'Pending', 'In Progress', and 'Completed' states with dynamic UI color coding.
* **Data Validation:** Strict Mongoose schemas ensure clean user input and prevent database errors.
* **Custom Error Handling:** Centralized middleware for clean, readable API error responses.

## 🛠️ Installation & Setup

### Prerequisites
* [Node.js](https://nodejs.org/) installed
* A local or cloud MongoDB database instance

### 1. Clone the repository
\`\`\`bash
git clone https://github.com/yourusername/TaskFlow.git
cd TaskFlow
\`\`\`

### 2. Setup the Backend
\`\`\`bash
cd backend
npm install
\`\`\`
Create a `.env` file in the `backend` directory and add:
\`\`\`env
PORT=5000
MONGO_URI=your_mongodb_connection_string
\`\`\`
Run the server:
\`\`\`bash
npm run dev
\`\`\`

### 3. Setup the Frontend
Open a new terminal window. You can serve the frontend using any static server. If you have VS Code, you can use the **Live Server** extension on `frontend/index.html`.

Alternatively, use Python or npx:
\`\`\`bash
cd frontend
npx serve .
\`\`\`
Visit the provided localhost link in your browser to use the application.