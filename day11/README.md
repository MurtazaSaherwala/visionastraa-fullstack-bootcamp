# Day 11 — Introduction to Backend Development with Node.js & Express

---

## 🎥 Lecture Recordings

**Morning Session Recording:**  
👉 https://www.youtube.com/watch?v=gI83q2Dmw2M

**Afternoon Session Recording:**  
👉 https://www.youtube.com/watch?v=rWNhyMfhMoM

---

# 🧠 Work Summary

Day 11 marked the transition from frontend-only development to true full-stack architecture. Students were introduced to backend fundamentals using **Node.js** and **Express**, and built their first working API.

The day began by resetting the mental model around **frontend vs backend responsibilities**, clearly distinguishing what runs in the browser and what runs on the server. Students learned why frontend applications require backend systems, and how APIs enable communication between the two.

We then introduced **Node.js** as a JavaScript runtime that allows JavaScript to run outside the browser. Students initialized their own backend project, explored `package.json`, installed dependencies using npm, and understood why backend projects require structure.

Core Node concepts such as:
- Modules
- `require` / `import`
- Script execution
- Built-in modules (e.g., `fs`)

were covered to build foundational understanding.

Students then worked with the **File System (fs) module** to simulate backend logging by:
- Creating a `logs.txt` file
- Appending timestamped entries
- Reading file contents

This demonstrated that backend systems handle real data storage and server-side logic.

The second half of the day introduced **Express**, a backend framework that simplifies server creation. Students built their first Express server, defined routes, and created API endpoints that return JSON responses.

They implemented:

- `GET /status`
- `GET /api/vehicles`
- `GET /api/vehicles/:id`

Students tested these endpoints independently using **Postman**, reinforcing the professional workflow of validating backend functionality before frontend integration.

The day concluded with a full backend architecture overview, connecting:

- Node runtime
- Express server
- Routes
- JSON responses
- API testing
- Future React integration

By the end of the session, students had built and tested their first working backend API.

---

# 📚 Reference Links

- Node.js Documentation  
  https://nodejs.org/en/docs

- Express.js Documentation  
  https://expressjs.com/

- npm Documentation  
  https://docs.npmjs.com/

- MDN — HTTP Methods  
  https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods

- Postman Learning Center  
  https://learning.postman.com/

---

# 🎯 Learnings & Outcomes

By the end of Day 11, students were able to:

- Explain the difference between frontend and backend systems.
- Describe how APIs enable communication between client and server.
- Run JavaScript outside the browser using Node.js.
- Initialize and structure a backend project using npm.
- Create an Express server and define routes.
- Send structured JSON responses from backend APIs.
- Test API endpoints independently using Postman.
- Understand the architectural relationship between frontend, backend, and database layers.

Students successfully built their first backend server and understood how it fits into full-stack development.

---

# ⚠️ Blockers & Risks

Common challenges students may encounter:

- Confusing Node with Express (runtime vs framework).
- Forgetting to send a response (`res.send()` / `res.json()`), causing requests to hang.
- Port conflicts when the server is already running.
- Mixing frontend logic with backend responsibilities.
- Not returning after sending a 404 response.
- Forgetting to restart the server after code changes.
- Incorrect route paths when testing in Postman.

Understanding the request–response cycle and maintaining clear separation of concerns is critical moving forward.

---

# 🛠 Skills Used

- JavaScript (server-side execution)
- Node.js runtime usage
- npm project initialization
- Dependency management
- Module system (`require`, `module.exports`)
- File system operations (`fs`)
- Express server creation
- Route handling
- REST basics
- JSON response formatting
- HTTP status codes
- API testing with Postman
- Backend architectural thinking

---

# 🧩 Assignments

## 🟢 Assignment 1 — Normal

**Problem Statement:**  
Create an Express backend with the following:

- `GET /status` → Returns JSON with server status and current timestamp.
- `GET /api/products` → Returns an array of at least 3 product objects.
- Test all endpoints using Postman.

The goal is to reinforce server setup, route creation, and JSON responses.

---

## 🔴 Assignment 2 — Hard

**Problem Statement:**  
Build a mini vehicle management API with:

- `GET /api/vehicles` → Return all vehicles.
- `GET /api/vehicles/:id` → Return a specific vehicle.
- Proper 404 handling if vehicle does not exist.
- Structured JSON response format (`success`, `data`, etc.).

Test all endpoints using Postman and ensure correct status codes are returned.

The goal is to simulate real backend logic and REST-style API behavior.

---

# 🚀 Closing Note

Today you moved beyond frontend development and built your first backend system.

Full stack = Frontend + Backend + Database.

This foundation will now allow you to connect React to a real API and build complete applications.
