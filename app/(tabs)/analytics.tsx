import { AnalyticsHeader } from '@/components/AnalyticsHeader';
import { FaultHeatmap } from '@/components/FaultHeatmap';
import { FaultHistory } from '@/components/FaultHistory';
import { PerformanceMetrics } from '@/components/PerformanceMetrics';
import { PredictiveAnalytics } from '@/components/PredictiveAnalytics';
import { usePowerLineData } from '@/hooks/usePowerLineData';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AnalyticsScreen() {
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d'>('30d');
  const { lines, faultHistory } = usePowerLineData();

  return (
    <SafeAreaView style={styles.container}>
      <AnalyticsHeader 
        timeframe={timeframe} 
        onTimeframeChange={setTimeframe} 
      />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <PerformanceMetrics 
          lines={lines} 
          faultHistory={faultHistory} 
          timeframe={timeframe} 
        />
        <PredictiveAnalytics 
          lines={lines} 
          faultHistory={faultHistory} 
        />
        <FaultHeatmap 
          lines={lines} 
          faultHistory={faultHistory} 
          timeframe={timeframe} 
        />
        <FaultHistory 
          faultHistory={faultHistory} 
          timeframe={timeframe} 
        />
        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollView: {
    flex: 1,
  },
  bottomPadding: {
    height: 20,
  },
});