import { AdminActions } from '@/components/AdminActions';
import { ControlPanel } from '@/components/ControlPanel';
import { LoginForm } from '@/components/LoginForm';
import { useAuth } from '@/hooks/useAuth';
import { usePowerLineData } from '@/hooks/usePowerLineData';
import React from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ControlScreen() {
  const { user, login, logout } = useAuth();
  const { lines, updateLineStatus, emergencyCutLine } = usePowerLineData();

  const handleLineControl = async (lineId: string, action: 'cut' | 'reset') => {
    Alert.alert(
      'Confirm Action',
      `Are you sure you want to ${action} line ${lineId}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm',
          style: 'destructive',
          onPress: async () => {
            try {
              await updateLineStatus(lineId, action === 'cut' ? 'maintenance' : 'active');
              Alert.alert('Success', `Line ${action} completed successfully`);
            } catch (error) {
              Alert.alert('Error', `Failed to ${action} line`);
            }
          },
        },
      ]
    );
  };

  const handleEmergencyCut = async (lineId: string) => {
    Alert.alert(
      'Emergency Cut',
      'This will immediately cut power to the selected line. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Emergency Cut',
          style: 'destructive',
          onPress: async () => {
            await emergencyCutLine(lineId);
            Alert.alert('Emergency Cut Activated', 'Line has been disconnected');
          },
        },
      ]
    );
  };

  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <LoginForm onLogin={login} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <ControlPanel 
          user={user}
          lines={lines}
          onLineControl={handleLineControl}
          onEmergencyCut={handleEmergencyCut}
          onLogout={logout}
        />
        <AdminActions 
          lines={lines}
          onLineControl={handleLineControl}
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