import { LineData, User as UserType } from '@/types/powerLine';
import { TriangleAlert as AlertTriangle, LogOut, Square, User, Zap } from 'lucide-react-native';
import React from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';

interface ControlPanelProps {
  user: UserType;
  lines: LineData[];
  onLineControl: (lineId: string, action: 'cut' | 'reset') => void;
  onEmergencyCut: (lineId: string) => void;
  onLogout: () => void;
}

export function ControlPanel({ 
  user, 
  lines, 
  onLineControl, 
  onEmergencyCut, 
  onLogout 
}: ControlPanelProps) {
  const criticalLines = lines.filter(line => 
    line.status === 'broken' || line.riskLevel === 'high'
  );

  return (
    <View style={styles.container}>
      <View style={styles.userInfo}>
        <View style={styles.userDetails}>
          <User size={20} color="#64748B" />
          <View style={styles.userText}>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userRole}>{user.role.toUpperCase()}</Text>
          </View>
        </View>
        <TouchableOpacity onPress={onLogout} style={styles.logoutButton}>
          <LogOut size={20} color="#DC2626" />
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Critical Lines Requiring Attention</Text>
      
      {criticalLines.map((line) => (
        <View key={line.id} style={styles.lineControl}>
          <View style={styles.lineInfo}>
            <Text style={styles.lineName}>{line.name}</Text>
            <View style={styles.lineStatus}>
              <Text style={[styles.statusText, { 
                color: line.status === 'broken' ? '#DC2626' : '#EA580C' 
              }]}>
                {line.status.replace('_', ' ').toUpperCase()}
              </Text>
              {line.riskLevel === 'high' && (
                <View style={styles.riskIndicator}>
                  <AlertTriangle size={12} color="#DC2626" />
                  <Text style={styles.riskText}>HIGH RISK</Text>
                </View>
              )}
            </View>
          </View>

          <View style={styles.controlButtons}>
            <TouchableOpacity 
              style={[styles.controlButton, styles.cutButton]}
              onPress={() => onLineControl(line.id, 'cut')}>
              <Square size={16} color="#FFFFFF" />
              <Text style={styles.controlButtonText}>Cut</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.controlButton, styles.resetButton]}
              onPress={() => onLineControl(line.id, 'reset')}>
              <Zap size={16} color="#FFFFFF" />
              <Text style={styles.controlButtonText}>Reset</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      <TouchableOpacity 
        style={styles.emergencyButton}
        onPress={() => {
          Alert.alert(
            'Emergency Shutdown',
            'Select a line to perform emergency cut',
            lines.map(line => ({
              text: line.name,
              onPress: () => onEmergencyCut(line.id),
            })).concat([{ text: 'Cancel', style: 'cancel' }])
          );
        }}>
        <AlertTriangle size={20} color="#FFFFFF" />
        <Text style={styles.emergencyButtonText}>Emergency Line Cut</Text>
      </TouchableOpacity>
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
  userInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  userDetails: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userText: {
    marginLeft: 12,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0F172A',
  },
  userRole: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  logoutButton: {
    padding: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0F172A',
    marginBottom: 16,
  },
  lineControl: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  lineInfo: {
    flex: 1,
  },
  lineName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
    marginBottom: 4,
  },
  lineStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  riskIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FEF2F2',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
  riskText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#DC2626',
  },
  controlButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  controlButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    gap: 4,
  },
  cutButton: {
    backgroundColor: '#DC2626',
  },
  resetButton: {
    backgroundColor: '#059669',
  },
  controlButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  emergencyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#7C2D12',
    paddingVertical: 16,
    borderRadius: 8,
    marginTop: 24,
    gap: 8,
  },
  emergencyButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});