import { LineData } from '@/types/powerLine';
import React from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';

const { width, height } = Dimensions.get('window');

interface RiskOverlayProps {
  lines: LineData[];
}

export function RiskOverlay({ lines }: RiskOverlayProps) {
  return (
    <View style={styles.container}>
      {lines.map((line, index) => {
        if (line.riskLevel === 'low') return null;
        
        const opacity = line.riskLevel === 'high' ? 0.4 : 0.2;
        const color = line.riskLevel === 'high' ? '#DC2626' : '#EA580C';
        
        return (
          <View
            key={line.id}
            style={[
              styles.riskZone,
              {
                left: (index % 3) * (width / 3) + 10,
                top: Math.floor(index / 3) * 150 + 60,
                backgroundColor: color,
                opacity,
              }
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  },
  riskZone: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    zIndex: 1,
  },
});