# Day 16 — Full Authentication System with JWT (React + Express + Context)

---

## 📺 Recorded Lectures

**Morning Session Recording:**  
> https://www.youtube.com/watch?v=r__fKePoYbw

**Afternoon Session Recording:**  
> https://www.youtube.com/watch?v=gBMuVEEFFwY

---

# 🧠 Work Summary

Day 16 focused on building a **complete authentication system** using a modern full-stack architecture:

- **Frontend:** React  
- **Backend:** Express (Node.js)  
- **Database:** MongoDB  
- **Authentication:** JWT (JSON Web Token)  
- **State Management:** React Context API  

The session began with a full-stack architecture overview, explaining how:

Browser → React → HTTP → Express → MongoDB
MongoDB → Express → JSON → React → UI


Students implemented:

- Login flow using `fetch` / `axios`
- CORS configuration for cross-origin communication
- JWT generation on backend
- Storing JWT in `localStorage`
- Sending token in `Authorization` header
- Backend middleware for protected routes
- React Context for global authentication state
- Login persistence after refresh using `useEffect`
- Complete logout logic with state reset

The day concluded with a full end-to-end authentication system test covering:

Register → Login → Receive Token → Store Token →
Access Protected Route → Refresh → Logout


By the end of the day, students built a **production-style authentication flow**, not just a login form.

---

# 🔗 Reference Links

- React Documentation — https://react.dev
- React Context API — https://react.dev/reference/react/createContext
- Express.js Documentation — https://expressjs.com
- JSON Web Tokens (JWT) — https://jwt.io
- jsonwebtoken npm package — https://www.npmjs.com/package/jsonwebtoken
- CORS Middleware — https://www.npmjs.com/package/cors
- MDN: HTTP Headers — https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers
- MDN: localStorage — https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage

---

# 🎯 Learnings & Outcomes

By the end of Day 16, students were able to:

- Understand full-stack authentication architecture.
- Implement login with JWT-based authentication.
- Configure CORS for cross-origin communication.
- Store and persist authentication tokens in the browser.
- Send tokens in the `Authorization: Bearer` header.
- Protect backend routes using middleware.
- Manage global authentication state using React Context.
- Persist login after page refresh using initialization logic.
- Implement secure and complete logout functionality.

Students moved from “form submission” thinking to **system-level authentication design**.

They now understand how modern SaaS dashboards, admin panels, and web apps implement stateless authentication.

---

# ⚠️ Blockers & Risks

Common challenges students may face:

- Forgetting to enable `express.json()` in backend.
- Misconfiguring CORS leading to blocked requests.
- Incorrect `Authorization` header formatting (`Bearer <token>`).
- Not handling `response.ok` properly in `fetch`.
- Forgetting to initialize auth state after refresh.
- Not clearing both `localStorage` and context state on logout.
- Token mismatch due to incorrect JWT secret.
- Infinite loops in `useEffect` due to incorrect dependency arrays.
- Assuming frontend protection alone is secure (backend verification is mandatory).

Authentication systems fail when even one layer is misconfigured.

---

# 🛠 Skills Used

- React (Functional Components)
- React Hooks (`useState`, `useEffect`, `useContext`)
- React Context API
- Express.js Routing
- Express Middleware
- JWT Authentication (`jsonwebtoken`)
- CORS Configuration
- HTTP Methods & Status Codes
- Authorization Headers
- localStorage API
- Conditional Rendering
- Authentication Flow Design
- Debugging with Browser DevTools (Network tab)

---

# 🧪 Assignments

## 🟢 Assignment 1 — Normal

### Problem Statement:

Build a working authentication system that includes:

- Login route (backend)
- JWT generation
- Token storage in `localStorage`
- Protected `/dashboard` route
- Logout functionality
- Persistence after refresh

The system must correctly:

- Send `Authorization: Bearer <token>`
- Protect backend route using middleware
- Conditionally render dashboard or login

---

## 🔴 Assignment 2 — Hard

### Problem Statement:

Extend the authentication system with **role-based access control**.

Requirements:

- Add `role` field to JWT payload (e.g., `admin`, `user`)
- Create two protected routes:
  - `/admin`
  - `/profile`
- Only `admin` can access `/admin`
- Both `admin` and `user` can access `/profile`
- Redirect unauthorized users appropriately
- Maintain login persistence after refresh

This assignment tests:

- Middleware logic
- JWT payload usage
- Conditional UI rendering
- System-level auth understanding

---

# 🏁 Final Recap
React → Login → JWT → Context → Protected API


Students successfully built:

✔ Login  
✔ JWT Authentication  
✔ Global Auth State  
✔ Protected Backend Routes  
✔ Persistent Login  
✔ Complete Logout Flow  

This marks the completion of a **full authentication lifecycle implementation**.

---