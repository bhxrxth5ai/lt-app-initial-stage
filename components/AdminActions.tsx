import { LineData } from '@/types/powerLine';
import { Bell, Database, Download, Shield } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';

interface AdminActionsProps {
  lines: LineData[];
  onLineControl: (lineId: string, action: 'cut' | 'reset') => void;
}

export function AdminActions({ lines, onLineControl }: AdminActionsProps) {
  const handleBulkReset = () => {
    // Implement bulk reset logic
  };

  const handleExportData = () => {
    // Implement data export logic
  };

  const handleNotificationSettings = () => {
    // Implement notification settings
  };

  const handleSystemDiagnostics = () => {
    // Implement system diagnostics
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin Actions</Text>
      
      <View style={styles.actionsGrid}>
        <TouchableOpacity style={styles.actionButton} onPress={handleBulkReset}>
          <Database size={20} color="#059669" />
          <Text style={styles.actionText}>Bulk Reset</Text>
          <Text style={styles.actionSubtext}>Reset all maintenance lines</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={handleExportData}>
          <Download size={20} color="#1E40AF" />
          <Text style={styles.actionText}>Export Data</Text>
          <Text style={styles.actionSubtext}>Download fault reports</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={handleNotificationSettings}>
          <Bell size={20} color="#EA580C" />
          <Text style={styles.actionText}>Notifications</Text>
          <Text style={styles.actionSubtext}>Manage alert settings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={handleSystemDiagnostics}>
          <Shield size={20} color="#7C3AED" />
          <Text style={styles.actionText}>System Check</Text>
          <Text style={styles.actionSubtext}>Run diagnostics</Text>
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
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
    marginTop: 8,
    textAlign: 'center',
  },
  actionSubtext: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 4,
    textAlign: 'center',
  },
});