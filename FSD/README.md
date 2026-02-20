# Day 15 — Production-Ready Authentication with JWT & Route Protection

---

## 🎥 Recorded Sessions

**Morning Session Recording:**  
👉 https://www.youtube.com/watch?v=0e-lMtMHokU

**Afternoon Session Recording:**  
👉 https://www.youtube.com/watch?v=PvfNLxt1aMM

---

## 📌 Work Summary

Day 15 focused on building a **production-level authentication foundation** for a full-stack application.

We transitioned from open APIs to secure, protected APIs and implemented a complete authentication system using:

- User schema design with validation
- Password hashing using bcrypt
- Login verification with bcrypt.compare()
- JWT-based stateless authentication
- Route-level middleware protection

Students implemented:

1. A secure **User model** with required fields and validation.
2. A **register route** that hashes passwords before storing them.
3. A **login route** that verifies hashed passwords and generates JWT tokens.
4. A reusable **authentication middleware** that verifies tokens.
5. A protected route (`/api/admin/fleet`) requiring a valid JWT.

The full authentication flow was tested end-to-end:

- Register → Password hashed
- Login → Token issued
- Protected route → Token verified via middleware

This session emphasized real-world backend architecture and security responsibilities.

---

## 🔐 Reference Links

- bcrypt Documentation: https://www.npmjs.com/package/bcryptjs  
- jsonwebtoken Documentation: https://www.npmjs.com/package/jsonwebtoken  
- Express Middleware Guide: https://expressjs.com/en/guide/using-middleware.html  
- JWT Introduction (Conceptual): https://jwt.io/introduction  

---

## 🎯 Learnings & Outcomes

By the end of Day 15, students were able to:

- Design a secure User schema with validation and unique constraints.
- Hash passwords properly using bcrypt with salt rounds.
- Verify login credentials securely without comparing plaintext.
- Generate JWT tokens using `jwt.sign()` with expiration.
- Use environment variables to store secret keys securely.
- Create authentication middleware using `jwt.verify()`.
- Protect specific routes using route-level middleware.
- Understand stateless authentication architecture.
- Build a complete, production-level authentication flow.

Students moved from “building APIs” to **building secure backend systems**.

---

## ⚠️ Blockers & Risks

Students may face the following challenges:

- Forgetting to use `await` with bcrypt.hash() or bcrypt.compare().
- Accidentally returning password in API responses.
- Hardcoding JWT secret instead of using environment variables.
- Forgetting to set token expiration.
- Incorrect Authorization header format (`Bearer <token>`).
- Missing `next()` in middleware.
- Not handling invalid or expired tokens properly.
- Confusing authentication (identity verification) with authorization (permission control).

Security misconfigurations at this stage can lead to serious vulnerabilities in production systems.

---

## 🛠 Skills Used

- MongoDB schema design with Mongoose
- Data validation and unique constraints
- Password hashing with bcrypt
- Asynchronous programming with async/await
- JWT token generation and verification
- Environment variable management (.env)
- Express middleware architecture
- Route-level protection
- HTTP status code handling (401, 400, 201)
- API testing using Postman
- Security-first backend thinking

---

## 🧪 Assignments

### 🟢 Assignment 1 — Normal: Secure Profile Route

**Problem Statement:**  
Create a protected route `/api/profile` that returns the logged-in user’s basic information. The route must:

- Use authentication middleware.
- Extract user ID from the verified JWT.
- Fetch user from the database.
- Return user details without password.

Goal: Reinforce middleware usage and secure user data retrieval.

---

### 🔴 Assignment 2 — Hard: Role-Based Admin Protection

**Problem Statement:**  
Enhance the `/api/admin/fleet` route so that:

- Only users with role `"admin"` can access it.
- If a logged-in user with role `"user"` tries to access, return 403 Forbidden.
- Middleware should first verify token, then check role.

Goal: Implement basic authorization logic on top of authentication.

---

## 🏁 Final Note

Day 15 established the **security foundation of a production backend**:

- Passwords are never stored directly.
- Tokens prove identity.
- Middleware enforces protection.
- Protected routes require proof.

This is the beginning of professional backend engineering.