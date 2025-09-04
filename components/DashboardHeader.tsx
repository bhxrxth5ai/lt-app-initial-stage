import { useNetworkStatus } from '@/hooks/useNetworkStatus';
import { Bell, Wifi, WifiOff } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';

export function DashboardHeader() {
  const { isConnected, lastSync } = useNetworkStatus();

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>Power Line Monitor</Text>
        <View style={styles.statusRow}>
          {isConnected ? (
            <Wifi size={16} color="#059669" />
          ) : (
            <WifiOff size={16} color="#DC2626" />
          )}
          <Text style={[styles.statusText, { color: isConnected ? '#059669' : '#DC2626' }]}>
            {isConnected ? 'Connected' : 'Offline'}
          </Text>
          {lastSync && (
            <Text style={styles.syncText}>
              • Last sync: {lastSync.toLocaleTimeString()}
            </Text>
          )}
        </View>
      </View>
      
      <TouchableOpacity style={styles.notificationButton}>
        <Bell size={24} color="#64748B" />
        <View style={styles.notificationBadge}>
          <Text style={styles.badgeText}>3</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  syncText: {
    fontSize: 12,
    color: '#64748B',
    marginLeft: 8,
  },
  notificationButton: {
    position: 'relative',
    padding: 8,
  },
  notificationBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: '#DC2626',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
});