# Day 13 — MongoDB Integration, Mongoose & Persistent Backend Architecture

---

## 🎥 Lecture Recordings

**Morning Session Recording:**  
👉 https://www.youtube.com/watch?v=jb-v75jtwNs

**Afternoon Session Recording:**  
👉 https://www.youtube.com/watch?v=f6SVamwyvEU
---

## 🧠 Work Summary

Day 13 marked the transition from an in-memory backend (arrays) to a **real, database-backed system using MongoDB Atlas and Mongoose**.

The focus of the day was on understanding why databases are necessary in production systems and how to properly integrate MongoDB into a Node.js + Express backend.

Key activities included:

- Understanding persistence and why arrays are not suitable for production
- Introduction to MongoDB and NoSQL thinking
- Setting up a MongoDB Atlas cloud cluster
- Managing environment variables securely using `.env`
- Installing and configuring Mongoose
- Designing and implementing a `Vehicle` schema
- Applying schema-level validation (required fields, min/max, unique constraints)
- Refactoring GET, POST, PUT, DELETE routes to use database operations
- Performing a full system test to verify persistence
- Recapping complete backend architecture flow

By the end of the day, the backend was no longer a demo — it became a **persistent, validated, production-style API**.

---

## 🏗️ Architecture Recap

Client (Postman / Frontend)
↓
Express Routes
↓
Mongoose Models
↓
MongoDB Atlas (Cloud)
↓
Persistent Storage


Core principle reinforced:

> CRUD logic stays the same — storage changes.

---

## 📚 Reference Links

- MongoDB Atlas: https://www.mongodb.com/atlas
- MongoDB Documentation: https://www.mongodb.com/docs/
- Mongoose Documentation: https://mongoosejs.com/docs/
- Express.js Documentation: https://expressjs.com/
- dotenv Documentation: https://www.npmjs.com/package/dotenv

---

## 🎯 Learnings & Outcomes

By the end of Day 13, students were able to:

- Explain why persistence is required in backend systems
- Differentiate between SQL and NoSQL databases
- Understand document-based storage and BSON
- Set up and configure a MongoDB Atlas cloud database
- Use environment variables securely instead of hardcoding secrets
- Connect Express to MongoDB using Mongoose
- Design a structured schema with validations
- Implement full CRUD operations using asynchronous database calls
- Handle duplicate records and validation errors properly
- Confirm persistence by restarting the server and verifying data remains

Students now understand how a real SaaS-style backend stores, validates, and retrieves data.

---

## ⚠️ Blockers & Risks

Common issues students may face:

- 403 errors due to MongoDB Atlas IP not being whitelisted
- Cluster paused in free tier
- Incorrect `.env` configuration or missing `MONGO_URI`
- Forgetting to use `async/await`
- Not using `{ new: true }` in update operations
- Forgetting `runValidators: true` during updates
- Misunderstanding that `unique: true` is not a validation but a database index
- Not handling duplicate key error (11000)
- Returning incorrect HTTP status codes
- Forgetting to restart server after schema changes

---

## 🛠 Skills Used

- Node.js
- Express.js
- MongoDB Atlas (Cloud Database)
- Mongoose ODM
- Schema Design
- Schema-Level Validation
- Asynchronous Programming (async/await)
- RESTful API Design
- HTTP Status Code Discipline
- Environment Variable Management
- Error Handling & Debugging
- Backend Architecture Thinking
- Data Integrity & Validation Strategy

---

## 📝 Assignments

### 🟢 Assignment 1 — Normal

**Problem Statement:**  
Extend the Vehicle API by adding a dedicated route to update only the battery percentage of a vehicle and automatically push that update into `battery_history`. Ensure schema validations are enforced and proper HTTP status codes are returned.

Focus:  
- Update logic  
- Embedded document updates  
- Validation during update  
- Clean response handling  

---

### 🔴 Assignment 2 — Hard

**Problem Statement:**  
Refactor the current backend into a structured architecture by separating routes, controllers, and models. Ensure that all CRUD operations are handled through controllers and that error handling is consistent across the system.

Focus:  
- Project structure discipline  
- Separation of concerns  
- Maintainable backend architecture  
- Clean code organization  

---

## 🚀 Final Note

Day 13 marks a major milestone:

> Your backend is now persistent, validated, and structured.

This is no longer a temporary demo —  
this is the foundation of real-world backend engineering.
