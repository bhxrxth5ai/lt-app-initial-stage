import { FaultData, LineData } from '@/types/powerLine';
import { Activity, Clock, TrendingUp, Zap } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface PerformanceMetricsProps {
  lines: LineData[];
  faultHistory: FaultData[];
  timeframe: '7d' | '30d' | '90d';
}

export function PerformanceMetrics({ lines, faultHistory, timeframe }: PerformanceMetricsProps) {
  const calculateMetrics = () => {
    const totalLines = lines.length;
    const activeLinesCount = lines.filter(line => line.status === 'active').length;
    const uptime = ((activeLinesCount / totalLines) * 100).toFixed(1);
    
    const faultsInPeriod = faultHistory.filter(fault => {
      const daysAgo = timeframe === '7d' ? 7 : timeframe === '30d' ? 30 : 90;
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - daysAgo);
      return fault.timestamp >= cutoffDate;
    });

    const avgResolutionTime = faultsInPeriod
      .filter(fault => fault.resolved && fault.resolvedAt)
      .reduce((acc, fault) => {
        const resolutionTime = (fault.resolvedAt!.getTime() - fault.timestamp.getTime()) / (1000 * 60); // minutes
        return acc + resolutionTime;
      }, 0) / Math.max(faultsInPeriod.filter(f => f.resolved).length, 1);

    return {
      uptime: uptime + '%',
      totalFaults: faultsInPeriod.length,
      resolvedFaults: faultsInPeriod.filter(f => f.resolved).length,
      avgResolutionTime: Math.round(avgResolutionTime) + ' min',
    };
  };

  const metrics = calculateMetrics();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>System Performance</Text>
      
      <View style={styles.metricsGrid}>
        <View style={styles.metricCard}>
          <Activity size={24} color="#059669" />
          <Text style={styles.metricValue}>{metrics.uptime}</Text>
          <Text style={styles.metricLabel}>System Uptime</Text>
        </View>

        <View style={styles.metricCard}>
          <TrendingUp size={24} color="#DC2626" />
          <Text style={styles.metricValue}>{metrics.totalFaults}</Text>
          <Text style={styles.metricLabel}>Total Faults</Text>
        </View>

        <View style={styles.metricCard}>
          <Zap size={24} color="#059669" />
          <Text style={styles.metricValue}>{metrics.resolvedFaults}</Text>
          <Text style={styles.metricLabel}>Resolved</Text>
        </View>

        <View style={styles.metricCard}>
          <Clock size={24} color="#EA580C" />
          <Text style={styles.metricValue}>{metrics.avgResolutionTime}</Text>
          <Text style={styles.metricLabel}>Avg Resolution</Text>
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
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  metricCard: {
    flex: 1,
    minWidth: '45%',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  metricValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 8,
    marginBottom: 4,
  },
  metricLabel: {
    fontSize: 11,
    color: '#64748B',
    textAlign: 'center',
  },
});