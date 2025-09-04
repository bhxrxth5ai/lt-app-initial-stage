import { Alert } from '@/types/powerLine';
import { useEffect, useState } from 'react';

export function useNotifications() {
  const [lastNotification, setLastNotification] = useState<Alert | null>(null);

  // Simulate push notifications
  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly trigger a notification
      if (Math.random() < 0.1) { // 10% chance every 10 seconds
        const mockAlert: Alert = {
          id: `N${Date.now()}`,
          lineId: 'LT002',
          lineName: 'Industrial Park Line',
          type: 'fault',
          message: 'New fault detected on Industrial Park Line',
          timestamp: new Date(),
          severity: 'high',
          acknowledged: false,
        };
        setLastNotification(mockAlert);
        
        // In a real app, use expo-notifications to show push notification
        console.log('Push notification:', mockAlert.message);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return {
    lastNotification,
  };
}