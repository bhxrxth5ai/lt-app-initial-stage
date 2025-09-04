import { usePredictiveAnalysis } from '@/hooks/usePredictiveAnalysis';
import { LineData } from '@/types/powerLine';
import { CloudRain, Thermometer, TrendingUp } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface PredictiveRiskCardProps {
  lines: LineData[];
}

export function PredictiveRiskCard({ lines }: PredictiveRiskCardProps) {
  const { riskTrend, weatherImpact, recommendations } = usePredictiveAnalysis(lines);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI Risk Assessment</Text>
      
      <View style={styles.riskGrid}>
        <View style={styles.riskItem}>
          <TrendingUp size={20} color="#7C3AED" />
          <Text style={styles.riskLabel}>Trend</Text>
          <Text style={[styles.riskValue, { color: riskTrend.color }]}>
            {riskTrend.direction} {riskTrend.percentage}%
          </Text>
        </View>

        <View style={styles.riskItem}>
          <CloudRain size={20} color="#3B82F6" />
          <Text style={styles.riskLabel}>Weather Impact</Text>
          <Text style={styles.riskValue}>{weatherImpact.level}</Text>
        </View>

        <View style={styles.riskItem}>
          <Thermometer size={20} color="#EA580C" />
          <Text style={styles.riskLabel}>Load Risk</Text>
          <Text style={styles.riskValue}>{recommendations.loadRisk}</Text>
        </View>
      </View>

      <View style={styles.recommendation}>
        <Text style={styles.recommendationTitle}>AI Recommendation:</Text>
        <Text style={styles.recommendationText}>{recommendations.action}</Text>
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
  riskGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  riskItem: {
    alignItems: 'center',
    flex: 1,
  },
  riskLabel: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
    textAlign: 'center',
  },
  riskValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
    marginTop: 2,
    textAlign: 'center',
  },
  recommendation: {
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#7C3AED',
  },
  recommendationTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
    marginBottom: 4,
  },
  recommendationText: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 18,
  },
});