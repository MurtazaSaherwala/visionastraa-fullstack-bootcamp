# Day 18 — Real-Time Systems with Socket.io & Live Map Tracking

---

## 🎥 Lecture Recordings

**Morning Session Recording:**  
🔗 https://www.youtube.com/watch?v=PYxaiHsFXNc

**Afternoon Session Recording:**  
🔗 https://www.youtube.com/watch?v=iVNNO7KtP-U

---

## 🧠 Work Summary

Day 18 focused on building **real-time, event-driven applications** using **WebSockets and Socket.io**, and integrating them with a React frontend and live map interface.

The session began with a conceptual shift from traditional **HTTP request-response architecture** to **persistent, bidirectional communication** using WebSockets. Students explored why polling is inefficient and how real-time systems rely on continuous connections rather than repeated requests.

On the backend, we:

- Installed and configured `socket.io`
- Attached it to an Express HTTP server
- Simulated vehicle movement using `setInterval`
- Emitted live `locationUpdate` events every 3 seconds
- Implemented room-based emission for targeting specific vehicle streams
- Handled connection and disconnection events

On the frontend (React), we:

- Installed and configured `socket.io-client`
- Connected to the backend via a persistent socket connection
- Listened for live events
- Updated React state based on socket events
- Moved a Leaflet map marker in real time
- Handled connection states (connected, disconnected, reconnect)
- Cleaned up event listeners using `useEffect`

The day concluded with a full architectural recap of how backend state, persistent connections, and frontend reactivity combine to create live systems.

---

## 📚 Reference Links

- Socket.io Documentation  
  https://socket.io/docs/v4/

- WebSockets MDN Guide  
  https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API

- React `useEffect` Documentation  
  https://react.dev/reference/react/useEffect

- React Leaflet Documentation  
  https://react-leaflet.js.org/

- Node.js `http` Module  
  https://nodejs.org/api/http.html

---

## 🎯 Learnings & Outcomes

By the end of Day 18, students were able to:

- Explain the difference between HTTP and WebSockets
- Define what a **persistent connection** is
- Understand and implement event-based communication using Socket.io
- Simulate server-side real-time state updates
- Emit and listen to custom events
- Update React state from socket events
- Move a map marker dynamically without refreshing the page
- Handle connection lifecycle events (connect, disconnect, reconnect)
- Use socket rooms to target specific groups of users

Students transitioned from building static request-driven applications to designing **live, event-driven systems** that react to continuous data streams.

---

## ⚠️ Blockers & Risks

Common challenges students may face:

- Creating multiple socket connections due to incorrect placement in React components
- Forgetting to clean up event listeners, causing duplicate updates
- Emitting inside connection handlers incorrectly (creating multiple intervals)
- Confusion between `socket.emit()` and `io.emit()`
- Incorrect marker position formatting for Leaflet (`[lat, lng]`)
- Not understanding how React state triggers UI re-render
- CORS issues when connecting frontend and backend

Real-time systems introduce lifecycle complexity — improper cleanup or architecture can lead to performance issues and hard-to-debug behavior.

---

## 🛠 Skills Used

- Event-driven architecture
- WebSocket fundamentals
- Socket.io (server & client)
- Express server configuration
- Persistent connection handling
- Real-time state simulation using `setInterval`
- React state management
- `useEffect` lifecycle management
- Connection state monitoring
- Room-based emission
- Live map rendering with React Leaflet
- Debugging real-time applications

---

# 📝 Assignments

---

## Assignment 1 — Normal: Multi-Vehicle Live Tracker

### Problem Statement:

Extend the existing real-time tracking system to support multiple vehicles on the map simultaneously. Each vehicle should move independently, and the frontend should render all active vehicles as markers. Ensure proper socket cleanup and state updates.

Focus:
- Handling arrays of vehicles
- Mapping over markers
- Efficient state updates

---

## Assignment 2 — Hard: User-Specific Vehicle Subscription System

### Problem Statement:

Implement a system where a user can dynamically choose which vehicle to track. When a vehicle is selected, the client should join the corresponding socket room and receive only that vehicle’s updates. Switching vehicles should update the subscription without refreshing the page.

Focus:
- Socket rooms
- Dynamic room joining
- Managing subscriptions cleanly
- Avoiding duplicate listeners
- Handling disconnect/reconnect scenarios

---

## 🔥 Core Takeaway

> Real-time is event-driven.

We are no longer building pages that respond to requests.  
We are building live systems that react to events.

---