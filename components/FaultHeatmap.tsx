import { FaultData, LineData } from '@/types/powerLine';
import React from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';

const { width } = Dimensions.get('window');

interface FaultHeatmapProps {
  lines: LineData[];
  faultHistory: FaultData[];
  timeframe: '7d' | '30d' | '90d';
}

export function FaultHeatmap({ lines, faultHistory, timeframe }: FaultHeatmapProps) {
  const getHeatmapData = () => {
    const faultCounts = faultHistory.reduce((acc, fault) => {
      acc[fault.lineId] = (acc[fault.lineId] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return lines.map(line => ({
      ...line,
      faultCount: faultCounts[line.id] || 0,
    })).sort((a, b) => b.faultCount - a.faultCount);
  };

  const heatmapData = getHeatmapData();
  const maxFaults = Math.max(...heatmapData.map(d => d.faultCount), 1);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Fault Frequency Heatmap</Text>
      
      <View style={styles.legend}>
        <Text style={styles.legendText}>Fault Frequency:</Text>
        <View style={styles.legendBar}>
          <View style={[styles.legendColor, { backgroundColor: '#E2E8F0' }]} />
          <Text style={styles.legendLabel}>Low</Text>
          <View style={[styles.legendColor, { backgroundColor: '#FCA5A5' }]} />
          <Text style={styles.legendLabel}>High</Text>
        </View>
      </View>

      <View style={styles.heatmapGrid}>
        {heatmapData.slice(0, 8).map((line) => {
          const intensity = line.faultCount / maxFaults;
          const backgroundColor = intensity > 0.7 ? '#DC2626' :
                                intensity > 0.4 ? '#EA580C' :
                                intensity > 0.2 ? '#F59E0B' :
                                intensity > 0 ? '#FCA5A5' : '#E2E8F0';

          return (
            <View key={line.id} style={styles.heatmapItem}>
              <View style={[styles.heatmapCell, { backgroundColor }]}>
                <Text style={[styles.heatmapText, { 
                  color: intensity > 0.4 ? '#FFFFFF' : '#0F172A' 
                }]}>
                  {line.faultCount}
                </Text>
              </View>
              <Text style={styles.heatmapLabel} numberOfLines={1}>
                {line.name}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    marginTop: 0,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 16,
  },
  legend: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  legendText: {
    fontSize: 12,
    color: '#64748B',
  },
  legendBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendColor: {
    width: 16,
    height: 8,
    borderRadius: 2,
  },
  legendLabel: {
    fontSize: 11,
    color: '#64748B',
  },
  heatmapGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  heatmapItem: {
    width: (width - 96) / 4,
    alignItems: 'center',
  },
  heatmapCell: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  heatmapText: {
    fontSize: 16,
    fontWeight: '700',
  },
  heatmapLabel: {
    fontSize: 10,
    color: '#64748B',
    textAlign: 'center',
  },
});