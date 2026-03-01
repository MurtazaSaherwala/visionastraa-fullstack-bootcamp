import { useEffect, useState } from "react";
import { socket } from "./socket";
import LiveMap from "./components/LiveMap";

function App() {
  const [location, setLocation] = useState({
    lat: 12.9716,
    lng: 77.5946
  });

  const [status, setStatus] = useState("Disconnected");

  useEffect(() => {
    socket.on("connect", () => {
      setStatus("Connected");

      // Join specific vehicle room
      socket.emit("joinVehicle", "vehicle-101");
    });

    socket.on("disconnect", () => {
      setStatus("Disconnected");
    });

    socket.on("locationUpdate", (data) => {
      setLocation(data);
    });

    socket.on("reconnect_attempt", () => {
      console.log("Reconnecting...");
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("locationUpdate");
      socket.off("reconnect_attempt");
    };
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Live Vehicle Tracking</h1>

      <div
        style={{
          padding: "10px",
          marginBottom: "10px",
          backgroundColor: status === "Connected" ? "green" : "red",
          color: "white",
          width: "150px",
          textAlign: "center"
        }}
      >
        {status}
      </div>

      <LiveMap position={[location.lat, location.lng]} />
    </div>
  );
}

export default App;