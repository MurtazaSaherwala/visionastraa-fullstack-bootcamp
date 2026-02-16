# Day 10 — Building a Structured, Data-Driven Frontend Product (ChargeFinder)

---

## 📺 Recorded Sessions

**Morning Session Recording:**  
👉 https://www.youtube.com/watch?v=7JAd_COE8yQ

**Afternoon Session Recording:**  
👉 https://www.youtube.com/watch?v=7wkpqOFA3wo

---

## 🧠 Work Summary

Day 10 focused on building a structured, state-driven frontend application using React. Students developed **ChargeFinder**, a clean and responsive EV charging station listing application.

The session emphasized professional frontend architecture, not just feature implementation. Students:

- Planned folder structure before writing logic
- Designed reusable components
- Built static UI layout before adding state
- Replaced hardcoded content with structured mock data
- Rendered UI dynamically using `map()`
- Implemented filtering using `useState` and `filter()`
- Simulated real API fetching with `useEffect`
- Added loading states and empty states
- Improved UI using a structured styling system
- Implemented UX enhancements like disabled controls and subtle transitions

The primary focus was building a clean architecture where:

- UI derives from data
- State drives rendering
- Components have single responsibility
- Logic is predictable and scalable

Students built a fully functional, responsive, filterable frontend product using modern React principles.

---

## 📚 Reference Links

- React Official Documentation — https://react.dev
- useState Hook — https://react.dev/reference/react/useState
- useEffect Hook — https://react.dev/reference/react/useEffect
- Array.prototype.map() — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
- Array.prototype.filter() — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
- CSS Grid Guide — https://css-tricks.com/snippets/css/complete-guide-grid/
- Flexbox Guide — https://css-tricks.com/snippets/css/a-guide-to-flexbox/

---

## 🎯 Learnings & Outcomes

By the end of Day 10, students were able to:

- Architect a small-scale React application with proper folder structure
- Separate concerns between pages and reusable components
- Store and manage state at the correct level
- Render dynamic UI using `map()`
- Implement filtering as conditional rendering
- Simulate real-world data fetching using `useEffect`
- Handle loading and empty UI states professionally
- Apply consistent styling using design tokens and structured CSS
- Build a responsive layout using CSS Grid
- Think in terms of state-driven UI instead of manual DOM manipulation

Students transitioned from writing isolated components to building a structured frontend product with scalable patterns.

---

## ⚠️ Blockers & Risks

Common challenges students may face:

- Confusing UI filter state with data state (boolean vs string mismatch)
- Storing derived state unnecessarily (e.g., filtered data in `useState`)
- Forgetting dependency arrays in `useEffect`
- Rendering before data is loaded
- Using unstable keys in `map()`
- Mixing business logic inside presentational components
- Inconsistent spacing and styling leading to messy UI
- Not handling empty or loading states properly

Understanding data flow and component responsibility is critical to avoiding architectural confusion.

---

## 🛠 Skills Used

- React functional components
- useState
- useEffect
- Conditional rendering
- Array map() and filter()
- Derived state computation
- Component composition
- Folder structure planning
- CSS Grid
- Responsive design
- Design tokens
- UX state handling (loading, empty, disabled)
- Clean code practices
- State-driven UI architecture

---

## 📝 Assignments

### Assignment 1 (Normal) — Add Search + Station Count

**Problem Statement:**  
Enhance the ChargeFinder app by adding a search input that filters stations by name or location. Display the total number of stations currently visible after filtering.

Focus Areas:
- Controlled input using `useState`
- Combining search and availability filter
- Derived filtered results
- Conditional rendering of result count

---

### Assignment 2 (Hard) — Add Favorites System

**Problem Statement:**  
Allow users to mark stations as “Favorite.” Add a new filter option to show only favorite stations. Favorites should persist while the app is running.

Focus Areas:
- Managing additional state (favorites list)
- Updating state immutably
- Passing event handlers to child components
- Combining multiple filters (availability + favorites)
- Clean architecture without breaking existing logic

---

## 🚀 Final Note

Day 10 was not about adding more features.

It was about learning how to structure, think, and build like a frontend developer.

You didn’t just write React components.

You built a structured, state-driven, data-powered frontend product.
