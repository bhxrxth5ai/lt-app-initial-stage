import { useEffect, useState } from 'react';

interface Location {
  latitude: number;
  longitude: number;
}

export function useGeolocation() {
  const [location, setLocation] = useState<Location | null>(null);

  useEffect(() => {
    // Mock user location (Delhi area)
    setLocation({
      latitude: 28.6139,
      longitude: 77.2090,
    });
  }, []);

  return {
    location,
  };
}