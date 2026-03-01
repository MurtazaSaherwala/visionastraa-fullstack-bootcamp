import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";
import L from "leaflet";
import ChangeView from "./ChangeView";
import "leaflet/dist/leaflet.css";

const userIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [40, 40],
  iconAnchor: [20, 40],
});

const stationIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/2972/2972185.png",
  iconSize: [35, 35],
  iconAnchor: [17, 35],
});

function MapView({ location, stations }) {
  const userPosition = [location.latitude, location.longitude];

  return (
    <div style={{ height: "500px", width: "100%" }}>
      <MapContainer
        center={userPosition}
        zoom={14}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <ChangeView center={userPosition} />

        {/* User Marker */}
        <Marker position={userPosition} icon={userIcon}>
          <Popup>
            <strong>You are here</strong>
            <br />
            Lat: {location.latitude.toFixed(4)}
            <br />
            Lng: {location.longitude.toFixed(4)}
          </Popup>
        </Marker>

        {/* Charging Stations */}
        {stations.map((station) => (
          <Marker
            key={station.id}
            position={[station.latitude, station.longitude]}
            icon={stationIcon}
          >
            <Popup>
              <h4>{station.name}</h4>
              <p>Available Slots: {station.availableSlots}</p>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default MapView;