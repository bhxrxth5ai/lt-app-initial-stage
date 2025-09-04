import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';

interface AnalyticsHeaderProps {
  timeframe: '7d' | '30d' | '90d';
  onTimeframeChange: (timeframe: '7d' | '30d' | '90d') => void;
}

export function AnalyticsHeader({ timeframe, onTimeframeChange }: AnalyticsHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Analytics Dashboard</Text>
      
      <View style={styles.timeframeSelector}>
        {(['7d', '30d', '90d'] as const).map((period) => (
          <TouchableOpacity
            key={period}
            style={[
              styles.timeframeButton,
              timeframe === period && styles.activeTimeframeButton
            ]}
            onPress={() => onTimeframeChange(period)}>
            <Text style={[
              styles.timeframeText,
              timeframe === period && styles.activeTimeframeText
            ]}>
              {period === '7d' ? '7 Days' : period === '30d' ? '30 Days' : '90 Days'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 16,
  },
  timeframeSelector: {
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 4,
  },
  timeframeButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 6,
  },
  activeTimeframeButton: {
    backgroundColor: '#1E40AF',
  },
  timeframeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  activeTimeframeText: {
    color: '#FFFFFF',
  },
});