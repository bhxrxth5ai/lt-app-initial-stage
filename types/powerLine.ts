export interface LineData {
  id: string;
  name: string;
  status: 'active' | 'broken' | 'maintenance' | 'emergency_cut';
  latitude: number;
  longitude: number;
  voltage: number;
  current: number;
  lastUpdate: Date;
  riskLevel: 'low' | 'medium' | 'high';
  riskScore: number;
}

export interface FaultData {
  id: string;
  lineId: string;
  lineName: string;
  timestamp: Date;
  latitude: number;
  longitude: number;
  type: 'overload' | 'weather' | 'maintenance' | 'unknown';
  severity: 'low' | 'medium' | 'high';
  resolved: boolean;
  resolvedAt?: Date;
  description?: string;
}

export interface Alert {
  id: string;
  lineId: string;
  lineName: string;
  type: 'fault' | 'restoration' | 'emergency_cut' | 'manual_override';
  message: string;
  timestamp: Date;
  severity: 'low' | 'medium' | 'high';
  acknowledged: boolean;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'technician' | 'viewer';
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  precipitation: number;
  conditions: string;
}

export interface FaultAnalysis {
  lineId: string;
  possibleCauses: {
    cause: string;
    confidence: number;
    explanation: string;
  }[];
  weatherFactor: number;
  historicalPattern: string;
  recommendedAction: string;
}