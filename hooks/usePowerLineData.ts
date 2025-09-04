import { Alert, FaultData, LineData } from '@/types/powerLine';
import { useEffect, useState } from 'react';

// Mock data for demonstration
const mockLines: LineData[] = [
  {
    id: 'LT001',
    name: 'Main Street Line',
    status: 'active',
    latitude: 28.6139,
    longitude: 77.2090,
    voltage: 230,
    current: 15.2,
    lastUpdate: new Date(),
    riskLevel: 'low',
    riskScore: 0.2,
  },
  {
    id: 'LT002',
    name: 'Industrial Park Line',
    status: 'broken',
    latitude: 28.6189,
    longitude: 77.2190,
    voltage: 0,
    current: 0,
    lastUpdate: new Date(Date.now() - 300000),
    riskLevel: 'high',
    riskScore: 0.8,
  },
  {
    id: 'LT003',
    name: 'Residential Block A',
    status: 'active',
    latitude: 28.6089,
    longitude: 77.1990,
    voltage: 225,
    current: 12.8,
    lastUpdate: new Date(),
    riskLevel: 'medium',
    riskScore: 0.4,
  },
  {
    id: 'LT004',
    name: 'Commercial District',
    status: 'maintenance',
    latitude: 28.6239,
    longitude: 77.2290,
    voltage: 0,
    current: 0,
    lastUpdate: new Date(Date.now() - 1800000),
    riskLevel: 'low',
    riskScore: 0.1,
  },
  {
    id: 'LT005',
    name: 'Hospital Circuit',
    status: 'active',
    latitude: 28.6039,
    longitude: 77.2390,
    voltage: 235,
    current: 18.5,
    lastUpdate: new Date(),
    riskLevel: 'low',
    riskScore: 0.15,
  },
  {
    id: 'LT006',
    name: 'School Zone Line',
    status: 'active',
    latitude: 28.6289,
    longitude: 77.2490,
    voltage: 228,
    current: 13.7,
    lastUpdate: new Date(),
    riskLevel: 'medium',
    riskScore: 0.35,
  },
];

const mockFaults: FaultData[] = [
  {
    id: 'F001',
    lineId: 'LT002',
    lineName: 'Industrial Park Line',
    timestamp: new Date(Date.now() - 300000),
    latitude: 28.6189,
    longitude: 77.2190,
    type: 'overload',
    severity: 'high',
    resolved: false,
    description: 'Circuit overload detected. Automatic protection activated.',
  },
  {
    id: 'F002',
    lineId: 'LT003',
    lineName: 'Residential Block A',
    timestamp: new Date(Date.now() - 86400000),
    latitude: 28.6089,
    longitude: 77.1990,
    type: 'weather',
    severity: 'medium',
    resolved: true,
    resolvedAt: new Date(Date.now() - 82800000),
    description: 'Tree branch contact during storm.',
  },
];

const mockAlerts: Alert[] = [
  {
    id: 'A001',
    lineId: 'LT002',
    lineName: 'Industrial Park Line',
    type: 'fault',
    message: 'Circuit overload detected - Line automatically cut for safety',
    timestamp: new Date(Date.now() - 300000),
    severity: 'high',
    acknowledged: false,
  },
  {
    id: 'A002',
    lineId: 'LT004',
    lineName: 'Commercial District',
    type: 'manual_override',
    message: 'Line manually set to maintenance mode for routine inspection',
    timestamp: new Date(Date.now() - 1800000),
    severity: 'low',
    acknowledged: true,
  },
  {
    id: 'A003',
    lineId: 'LT003',
    lineName: 'Residential Block A',
    type: 'restoration',
    message: 'Line restored to normal operation after tree branch removal',
    timestamp: new Date(Date.now() - 82800000),
    severity: 'medium',
    acknowledged: true,
  },
];

export function usePowerLineData() {
  const [lines, setLines] = useState<LineData[]>(mockLines);
  const [faultHistory, setFaultHistory] = useState<FaultData[]>(mockFaults);
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);

  const refreshData = async () => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In a real app, fetch from MQTT broker or API
    // Update some random data to simulate real-time changes
    setLines(prevLines => 
      prevLines.map(line => ({
        ...line,
        current: line.status === 'active' ? 
          parseFloat((Math.random() * 5 + 10).toFixed(1)) : 0,
        lastUpdate: new Date(),
      }))
    );
  };

  const updateLineStatus = async (lineId: string, status: LineData['status']) => {
    setLines(prevLines =>
      prevLines.map(line =>
        line.id === lineId
          ? { 
              ...line, 
              status, 
              lastUpdate: new Date(),
              voltage: status === 'active' ? 230 : 0,
              current: status === 'active' ? Math.random() * 5 + 10 : 0,
            }
          : line
      )
    );

    // Add alert for manual control
    const line = lines.find(l => l.id === lineId);
    if (line) {
      const newAlert: Alert = {
        id: `A${Date.now()}`,
        lineId,
        lineName: line.name,
        type: 'manual_override',
        message: `Line manually ${status === 'active' ? 'restored' : 'cut'} by admin`,
        timestamp: new Date(),
        severity: 'medium',
        acknowledged: false,
      };
      setAlerts(prev => [newAlert, ...prev]);
    }
  };

  const emergencyCutLine = async (lineId: string) => {
    setLines(prevLines =>
      prevLines.map(line =>
        line.id === lineId
          ? { 
              ...line, 
              status: 'emergency_cut',
              voltage: 0,
              current: 0,
              lastUpdate: new Date(),
            }
          : line
      )
    );

    // Add emergency alert
    const line = lines.find(l => l.id === lineId);
    if (line) {
      const newAlert: Alert = {
        id: `A${Date.now()}`,
        lineId,
        lineName: line.name,
        type: 'emergency_cut',
        message: `Emergency line cut activated for ${line.name}`,
        timestamp: new Date(),
        severity: 'high',
        acknowledged: false,
      };
      setAlerts(prev => [newAlert, ...prev]);
    }
  };

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly update some line parameters
      setLines(prevLines =>
        prevLines.map(line => {
          if (line.status === 'active' && Math.random() < 0.3) {
            return {
              ...line,
              current: parseFloat((Math.random() * 5 + 10).toFixed(1)),
              voltage: parseFloat((Math.random() * 10 + 225).toFixed(1)),
              lastUpdate: new Date(),
            };
          }
          return line;
        })
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return {
    lines,
    faultHistory,
    alerts,
    refreshData,
    updateLineStatus,
    emergencyCutLine,
  };
}