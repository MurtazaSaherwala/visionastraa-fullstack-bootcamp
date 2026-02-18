# Day 12 — RESTful API Architecture, CRUD & Middleware

---

## 🎥 Lecture Recordings

**Morning Session Recording:**  
👉 https://www.youtube.com/watch?v=hO_cnlVbxyM

**Afternoon Session Recording:**  
👉 https://www.youtube.com/watch?v=X-0WyQrLy4I

---

## 🧠 Work Summary

Day 12 focused on building a **properly structured RESTful backend API** using Express.js while thinking like professional backend engineers.

We moved beyond writing simple routes and instead focused on:

- Understanding **REST architecture**
- Designing a structured resource: `/api/drivers`
- Implementing full **CRUD operations**
- Using correct **HTTP methods and status codes**
- Handling missing and invalid data safely
- Building and applying **middleware**
- Creating a professional **logger middleware**
- Refactoring into a scalable folder structure

Students implemented:

- `GET /api/drivers`
- `GET /api/drivers/:id`
- `POST /api/drivers`
- `PUT /api/drivers/:id`
- `DELETE /api/drivers/:id`

They also:

- Used `express.json()` to parse request bodies
- Implemented validation logic
- Used correct status codes (200, 201, 400, 404, 500)
- Built custom middleware (API key check + logger)
- Logged request method, URL, timestamp, and status
- Refactored code into:
- `routes/`
- `drivers.js`
- `server.js`


The session emphasized **backend structure, predictability, and scalability**.

---

## 🌐 Reference Links

- Express.js Documentation  
  https://expressjs.com/

- Node.js ES Modules Guide  
  https://nodejs.org/api/esm.html

- HTTP Status Codes Reference  
  https://developer.mozilla.org/en-US/docs/Web/HTTP/Status

- REST API Design Best Practices  
  https://restfulapi.net/

---

## 🎯 Learnings & Outcomes

By the end of Day 12, students were able to design and implement a complete RESTful API using Express. They understood the relationship between HTTP methods and resource actions, implemented structured CRUD operations, applied proper validation and status handling, created reusable middleware, and refactored their backend into a scalable architecture. Most importantly, students transitioned from writing basic routes to thinking in terms of **resource-based API design and backend system structure**.

---

## ⚠️ Blockers & Risks

Common challenges students may face:

- Confusing **default vs named exports** in ES Modules
- Mixing CommonJS (`module.exports`) with ES Modules (`export`)
- Forgetting `express.json()` and receiving `undefined` request bodies
- Using incorrect status codes (e.g., always returning 200)
- Misunderstanding PUT vs POST behavior
- Not validating route parameters (`parseInt` + `isNaN`)
- Forgetting to call `next()` in middleware
- Improper route structuring when using `express.Router()`

Architectural mistakes (like not separating routes) can lead to unscalable code as projects grow.

---

## 🛠 Skills Used

- REST API design principles
- HTTP methods (GET, POST, PUT, DELETE)
- HTTP status code handling
- Express.js routing
- Route parameters
- Request body parsing
- Data validation
- Middleware creation
- Logger implementation
- File logging with `fs`
- Modular backend architecture
- ES Modules (`import/export`)
- Defensive backend programming

---

# 📝 Assignments

## 🟢 Assignment 1 — Normal

### Problem Statement:
Create a new REST resource called `/api/vehicles` with the following fields:

- id
- model
- plateNumber
- capacity

Implement full CRUD operations using proper status codes and validation. Apply middleware logging to this resource.

---

## 🔴 Assignment 2 — Hard

### Problem Statement:
Enhance the `/api/drivers` resource with:

- Unique license validation enforcement
- API key protection middleware applied only to POST and DELETE
- Logging of response time and status code to a file
- Proper modular routing structure

Ensure correct status codes and handle all edge cases (invalid ID, missing fields, duplicate license, etc.).

---

> Structure makes backend scalable.  
> REST makes APIs predictable.  
> Middleware makes backend powerful.

