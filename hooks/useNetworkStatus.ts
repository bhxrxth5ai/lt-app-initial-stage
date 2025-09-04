import { useEffect, useState } from 'react';

export function useNetworkStatus() {
  const [isConnected, setIsConnected] = useState(true);
  const [lastSync, setLastSync] = useState<Date>(new Date());

  useEffect(() => {
    // Simulate network status changes
    const interval = setInterval(() => {
      if (Math.random() < 0.05) { // 5% chance of network change
        setIsConnected(prev => !prev);
      }
      if (isConnected) {
        setLastSync(new Date());
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [isConnected]);

  return {
    isConnected,
    lastSync,
  };
}