import { useEffect, useState } from "react";
import MapView from "./components/MapView";
import Spinner from "./components/Spinner";
import { useGeolocation } from "./hooks/useGeolocation";
import { fetchStations } from "./services/stationService";

function App() {
  const { location, error, loading } = useGeolocation();
  const [stations, setStations] = useState([]);
  const [stationLoading, setStationLoading] = useState(false);
  const [stationError, setStationError] = useState(null);

  useEffect(() => {
    if (!location) return;

    async function loadStations() {
      try {
        setStationLoading(true);
        const data = await fetchStations(
          location.latitude,
          location.longitude
        );
        setStations(data);
      } catch (err) {
        setStationError("Failed to load charging stations.");
      } finally {
        setStationLoading(false);
      }
    }

    loadStations();
  }, [location]);

  if (loading) return <Spinner />;

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>
        EV Charging Station Locator
      </h1>

      {error && (
        <p style={{ textAlign: "center", color: "red" }}>
          {error}
        </p>
      )}

      {stationError && (
        <p style={{ textAlign: "center", color: "red" }}>
          {stationError}
        </p>
      )}

      {stationLoading && <Spinner />}

      {location && (
        <MapView location={location} stations={stations} />
      )}
    </div>
  );
}

export default App;