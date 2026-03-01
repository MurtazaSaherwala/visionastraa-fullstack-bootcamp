import { useState, useEffect } from "react";

const FALLBACK_COORDS = {
  latitude: 12.9716,
  longitude: 77.5946,
};

export function useGeolocation() {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported.");
      setLocation(FALLBACK_COORDS);
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setLoading(false);
      },
      (err) => {
        if (err.code === 1) {
          setError("Location permission denied. Using default location.");
        } else if (err.code === 2) {
          setError("Location unavailable. Using default location.");
        } else if (err.code === 3) {
          setError("Location request timed out. Using default location.");
        } else {
          setError("Unknown location error.");
        }

        setLocation(FALLBACK_COORDS);
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      }
    );
  }, []);

  return { location, error, loading };
}