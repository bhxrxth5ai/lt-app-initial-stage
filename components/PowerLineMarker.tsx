import { LineData } from '@/types/powerLine';
import { TriangleAlert as AlertTriangle, Wrench, X, Zap } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface PowerLineMarkerProps {
  line: LineData;
}

export function PowerLineMarker({ line }: PowerLineMarkerProps) {
  const getStatusColor = () => {
    switch (line.status) {
      case 'active': return '#059669';
      case 'broken': return '#DC2626';
      case 'maintenance': return '#EA580C';
      case 'emergency_cut': return '#7C2D12';
      default: return '#64748B';
    }
  };

  const getStatusIcon = () => {
    switch (line.status) {
      case 'active': return <Zap size={16} color="#FFFFFF" />;
      case 'broken': return <AlertTriangle size={16} color="#FFFFFF" />;
      case 'maintenance': return <Wrench size={16} color="#FFFFFF" />;
      case 'emergency_cut': return <X size={16} color="#FFFFFF" />;
      default: return <Zap size={16} color="#FFFFFF" />;
    }
  };

  const getRiskIndicator = () => {
    if (line.riskLevel === 'high') {
      return <View style={styles.highRiskIndicator} />;
    }
    if (line.riskLevel === 'medium') {
      return <View style={styles.mediumRiskIndicator} />;
    }
    return null;
  };

  return (
    <View style={styles.container}>
      {getRiskIndicator()}
      <View style={[styles.marker, { backgroundColor: getStatusColor() }]}>
        {getStatusIcon()}
      </View>
      <View style={[styles.label, { borderColor: getStatusColor() }]}>
        <Text style={styles.labelText}>{line.name}</Text>
        <Text style={styles.voltageText}>{line.voltage}V</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    position: 'relative',
  },
  marker: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  label: {
    marginTop: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  labelText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#0F172A',
    textAlign: 'center',
  },
  voltageText: {
    fontSize: 8,
    color: '#64748B',
    textAlign: 'center',
  },
  highRiskIndicator: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#DC2626',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    zIndex: 10,
  },
  mediumRiskIndicator: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#EA580C',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    zIndex: 10,
  },
});