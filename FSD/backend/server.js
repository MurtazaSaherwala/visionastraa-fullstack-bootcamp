import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

const vehicles = {
  "vehicle-101": { lat: 12.9716, lng: 77.5946 },
  "vehicle-202": { lat: 12.9725, lng: 77.5930 }
};

function moveVehicles() {
  for (let id in vehicles) {
    vehicles[id].lat += (Math.random() - 0.5) * 0.001;
    vehicles[id].lng += (Math.random() - 0.5) * 0.001;
  }
}



io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.on("joinVehicle", (vehicleId) => {
    socket.join(vehicleId);

    if (vehicles[vehicleId]) {
      socket.emit("locationUpdate", vehicles[vehicleId]);
    }
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

setInterval(() => {
  moveVehicles();

  for (let id in vehicles) {
    io.to(id).emit("locationUpdate", vehicles[id]);
  }
}, 3000);

server.listen(3000, () => {
  console.log("Socket server running on port 3000");
});