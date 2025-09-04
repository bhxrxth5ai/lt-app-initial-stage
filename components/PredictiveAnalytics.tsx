import { usePredictiveModeling } from '@/hooks/usePredictiveModeling';
import { FaultData, LineData } from '@/types/powerLine';
import { TriangleAlert as AlertTriangle, Brain, TrendingUp } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface PredictiveAnalyticsProps {
  lines: LineData[];
  faultHistory: FaultData[];
}

export function PredictiveAnalytics({ lines, faultHistory }: PredictiveAnalyticsProps) {
  const { predictions, confidence, riskFactors } = usePredictiveModeling(lines, faultHistory);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Brain size={20} color="#7C3AED" />
        <Text style={styles.title}>AI Predictive Analysis</Text>
      </View>

      <View style={styles.predictionsGrid}>
        <View style={styles.predictionCard}>
          <TrendingUp size={16} color="#DC2626" />
          <Text style={styles.predictionLabel}>Next 24h</Text>
          <Text style={styles.predictionValue}>{predictions.next24h}% risk</Text>
        </View>

        <View style={styles.predictionCard}>
          <AlertTriangle size={16} color="#EA580C" />
          <Text style={styles.predictionLabel}>This Week</Text>
          <Text style={styles.predictionValue}>{predictions.thisWeek}% risk</Text>
        </View>

        <View style={styles.predictionCard}>
          <Brain size={16} color="#7C3AED" />
          <Text style={styles.predictionLabel}>Model Accuracy</Text>
          <Text style={styles.predictionValue}>{confidence}%</Text>
        </View>
      </View>

      <View style={styles.factorsSection}>
        <Text style={styles.factorsTitle}>Key Risk Factors</Text>
        {riskFactors.map((factor, index) => (
          <View key={index} style={styles.factorItem}>
            <View style={styles.factorInfo}>
              <Text style={styles.factorName}>{factor.name}</Text>
              <Text style={styles.factorImpact}>{factor.impact}% impact</Text>
            </View>
            <View style={[styles.factorBar, { width: `${factor.impact}%` }]} />
          </View>
        ))}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginLeft: 8,
  },
  predictionsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  predictionCard: {
    flex: 1,
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  predictionLabel: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 6,
    marginBottom: 4,
  },
  predictionValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
  },
  factorsSection: {
    marginTop: 4,
  },
  factorsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
    marginBottom: 12,
  },
  factorItem: {
    marginBottom: 12,
  },
  factorInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  factorName: {
    fontSize: 13,
    color: '#475569',
  },
  factorImpact: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
  },
  factorBar: {
    height: 4,
    backgroundColor: '#7C3AED',
    borderRadius: 2,
  },
});