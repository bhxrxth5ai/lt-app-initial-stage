import { DashboardHeader } from '@/components/DashboardHeader';
import { PredictiveRiskCard } from '@/components/PredictiveRiskCard';
import { QuickActions } from '@/components/QuickActions';
import { RecentAlerts } from '@/components/RecentAlerts';
import { StatusOverview } from '@/components/StatusOverview';
import { useNotifications } from '@/hooks/useNotifications';
import { usePowerLineData } from '@/hooks/usePowerLineData';
import React, { useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DashboardScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const { lines, alerts, refreshData } = usePowerLineData();
  const { lastNotification } = useNotifications();

  const onRefresh = async () => {
    setRefreshing(true);
    await refreshData();
    setRefreshing(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <DashboardHeader />
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}>
        <StatusOverview lines={lines} />
        <PredictiveRiskCard lines={lines} />
        <RecentAlerts alerts={alerts} />
        <QuickActions />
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