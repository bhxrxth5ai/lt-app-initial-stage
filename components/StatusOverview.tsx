import { LineData } from '@/types/powerLine';
import { Activity, TriangleAlert as AlertTriangle, Wrench } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface StatusOverviewProps {
  lines: LineData[];
}

export function StatusOverview({ lines }: StatusOverviewProps) {
  const activeCount = lines.filter(line => line.status === 'active').length;
  const brokenCount = lines.filter(line => line.status === 'broken').length;
  const maintenanceCount = lines.filter(line => line.status === 'maintenance').length;
  const highRiskCount = lines.filter(line => line.riskLevel === 'high').length;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>System Overview</Text>
      
      <View style={styles.statsGrid}>
        <View style={[styles.statCard, styles.activeCard]}>
          <Activity size={24} color="#059669" />
          <Text style={styles.statNumber}>{activeCount}</Text>
          <Text style={styles.statLabel}>Active Lines</Text>
        </View>

        <View style={[styles.statCard, styles.errorCard]}>
          <AlertTriangle size={24} color="#DC2626" />
          <Text style={styles.statNumber}>{brokenCount}</Text>
          <Text style={styles.statLabel}>Faults</Text>
        </View>

        <View style={[styles.statCard, styles.warningCard]}>
          <Wrench size={24} color="#EA580C" />
          <Text style={styles.statNumber}>{maintenanceCount}</Text>
          <Text style={styles.statLabel}>Maintenance</Text>
        </View>

        <View style={[styles.statCard, styles.riskCard]}>
          <AlertTriangle size={24} color="#7C3AED" />
          <Text style={styles.statNumber}>{highRiskCount}</Text>
          <Text style={styles.statLabel}>High Risk</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    margin: 16,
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
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  activeCard: {
    backgroundColor: '#F0FDF4',
  },
  errorCard: {
    backgroundColor: '#FEF2F2',
  },
  warningCard: {
    backgroundColor: '#FFF7ED',
  },
  riskCard: {
    backgroundColor: '#FAF5FF',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 4,
  },
});