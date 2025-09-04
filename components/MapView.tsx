import { LineData } from '@/types/powerLine';
import React from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { PowerLineMarker } from './PowerLineMarker';
import { RiskOverlay } from './RiskOverlay';

const { width, height } = Dimensions.get('window');

interface MapViewProps {
  lines: LineData[];
  userLocation?: { latitude: number; longitude: number } | null;
  onLinePress: (line: LineData) => void;
  mapType: 'standard' | 'satellite';
  showRiskOverlay: boolean;
}

export function MapView({ 
  lines, 
  userLocation, 
  onLinePress, 
  mapType, 
  showRiskOverlay 
}: MapViewProps) {
  // Simulated map view with absolute positioned markers
  // In a real app, use react-native-maps or similar
  
  return (
    <View style={[styles.container, mapType === 'satellite' ? styles.satellite : styles.standard]}>
      {showRiskOverlay && <RiskOverlay lines={lines} />}
      
      {lines.map((line, index) => (
        <TouchableOpacity
          key={line.id}
          style={[
            styles.marker,
            {
              left: (index % 3) * (width / 3) + 50,
              top: Math.floor(index / 3) * 150 + 100,
            }
          ]}
          onPress={() => onLinePress(line)}>
          <PowerLineMarker line={line} />
        </TouchableOpacity>
      ))}

      {userLocation && (
        <View style={[styles.userMarker, { left: width / 2, top: height / 2 }]}>
          <View style={styles.userDot} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  standard: {
    backgroundColor: '#E2E8F0',
  },
  satellite: {
    backgroundColor: '#1E293B',
  },
  marker: {
    position: 'absolute',
    zIndex: 10,
  },
  userMarker: {
    position: 'absolute',
    zIndex: 5,
  },
  userDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#3B82F6',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
});