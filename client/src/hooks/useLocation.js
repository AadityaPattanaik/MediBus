import { useEffect, useState } from "react";

function useLocation() {
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported.");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude);
        setLongitude(position.coords.longitude);
        setLoading(false);
      },
      () => {
        setError("Location permission denied.");
        setLoading(false);
      }
    );
  }, []);

  return {
    latitude,
    longitude,
    loading,
    error,
  };
}

export default useLocation;