import { TriangleAlert as AlertTriangle, MapPin, RefreshCw, Settings } from 'lucide-react-native';
import React from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';

export function QuickActions() {
  const handleRefresh = () => {
    Alert.alert('System Refresh', 'Syncing with all power line sensors...');
  };

  const handleEmergencyMode = () => {
    Alert.alert(
      'Emergency Mode', 
      'This will enable emergency protocols. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Enable', style: 'destructive' }
      ]
    );
  };

  const handleViewAllLines = () => {
    Alert.alert('Navigation', 'Switching to map view...');
  };

  const handleSettings = () => {
    Alert.alert('Settings', 'Opening system configuration...');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quick Actions</Text>
      
      <View style={styles.actionsGrid}>
        <TouchableOpacity style={styles.actionButton} onPress={handleRefresh}>
          <RefreshCw size={24} color="#1E40AF" />
          <Text style={styles.actionText}>Sync All</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={handleEmergencyMode}>
          <AlertTriangle size={24} color="#DC2626" />
          <Text style={styles.actionText}>Emergency</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={handleViewAllLines}>
          <MapPin size={24} color="#059669" />
          <Text style={styles.actionText}>View Map</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={handleSettings}>
          <Settings size={24} color="#64748B" />
          <Text style={styles.actionText}>Settings</Text>
        </TouchableOpacity>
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
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    minWidth: '45%',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  actionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0F172A',
    marginTop: 8,
    textAlign: 'center',
  },
});