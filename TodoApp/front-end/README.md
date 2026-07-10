📝 Full-Stack Todo Application

A clean and beginner-friendly full-stack Todo application built with React on the frontend and a basic Node.js HTTP server on the backend (no Express framework used).
The project focuses on understanding how HTTP works under the hood and how a frontend communicates with a REST API.

🎯 Built to learn full-stack development without abstractions like Express.


🚀 Features

➕ Create new todos

✏️ Edit existing todos

❌ Delete todos

✅ Mark todos as completed

🔄 Refresh todos from the server

📊 View todo statistics (total, completed, pending)

🌐 RESTful API (GET, POST, PUT, DELETE)

⚡ Axios for HTTP communication

🔓 Manual CORS handling for browser requests


🛠️ Tech Stack
Frontend

React

Axios

JavaScript (ES6+)

CSS

Backend

Node.js

Native http module

REST API (manual routing)

In-memory data storage

❗ No Express, Fastify, or other backend frameworks are used.


📂 Project Structure
project-root/
│
├── frontend/
│   └── src/
│       ├── pages/
│       │   └── TodoApp.jsx
│       ├── App.jsx
│       └── main.jsx
│
├── backend/
│   ├── server.js
│   └── todos.js
│
└── README.md


🌐 API Endpoints
Method	Endpoint	Description
GET	/api/todos	Fetch all todos
POST	/api/todos	Create a new todo
PUT	/api/todos/:id	Update a todo
DELETE	/api/todos/:id	Delete a todo
⚙️ Backend Setup
1️⃣ Navigate to backend directory
cd backend

2️⃣ Start the HTTP server
node server.js

3️⃣ Server runs at
http://localhost:8080

🎨 Frontend Setup
1️⃣ Navigate to frontend directory
cd frontend

2️⃣ Install dependencies
npm install

3️⃣ Start the app
npm run dev


⚠️ Ensure the backend server is running before interacting with the UI.

🔁 Application Flow

React app loads and fetches todos using GET /api/todos

Creating a todo sends a POST /api/todos request

Editing or completing a todo sends a PUT /api/todos/:id request

Deleting a todo sends a DELETE /api/todos/:id

UI updates instantly based on server responses

🧠 State Management (Frontend)

todos → list of all todos

loading → API loading state

error → error handling

editingId → tracks the todo being edited

editingTask → controls edit input value

⚠️ Known Limitations

Data is stored in memory and resets on server restart

Manual routing and request parsing

No database or authentication

🚧 Future Improvements

Replace manual HTTP routing with Express.js

Add a database (MongoDB or MySQL)

Add user authentication

Implement pagination and filtering

Improve UI/UX

Deploy frontend and backend

👨‍💻 Author

David Kim
Built to understand full-stack development fundamentals using React and Node.js without backend frameworks.

⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub!