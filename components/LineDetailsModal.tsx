import { LineData } from '@/types/powerLine';
import { Clock, MapPin, Navigation, TrendingUp, X, Zap } from 'lucide-react-native';
import React from 'react';
import { Dimensions, Modal, StyleSheet, Text, View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';

const { width } = Dimensions.get('window');

interface LineDetailsModalProps {
  line: LineData | null;
  visible: boolean;
  onClose: () => void;
  onNavigate: (line: LineData) => void;
  onAnalyzeFault: (line: LineData) => void;
}

export function LineDetailsModal({ 
  line, 
  visible, 
  onClose, 
  onNavigate, 
  onAnalyzeFault 
}: LineDetailsModalProps) {
  if (!line) return null;

  const getStatusColor = () => {
    switch (line.status) {
      case 'active': return '#059669';
      case 'broken': return '#DC2626';
      case 'maintenance': return '#EA580C';
      case 'emergency_cut': return '#7C2D12';
      default: return '#64748B';
    }
  };

  const getStatusText = () => {
    switch (line.status) {
      case 'active': return 'Active';
      case 'broken': return 'Fault Detected';
      case 'maintenance': return 'Under Maintenance';
      case 'emergency_cut': return 'Emergency Cut';
      default: return 'Unknown';
    }
  };

  const getRiskColor = () => {
    switch (line.riskLevel) {
      case 'high': return '#DC2626';
      case 'medium': return '#EA580C';
      case 'low': return '#059669';
      default: return '#64748B';
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>{line.name}</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <X size={24} color="#64748B" />
            </TouchableOpacity>
          </View>

          <View style={styles.content}>
            <View style={styles.statusSection}>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor() }]}>
                <Text style={styles.statusText}>{getStatusText()}</Text>
              </View>
              <View style={[styles.riskBadge, { borderColor: getRiskColor() }]}>
                <Text style={[styles.riskText, { color: getRiskColor() }]}>
                  {line.riskLevel.toUpperCase()} RISK
                </Text>
              </View>
            </View>

            <View style={styles.metricsGrid}>
              <View style={styles.metric}>
                <Zap size={20} color="#64748B" />
                <Text style={styles.metricLabel}>Voltage</Text>
                <Text style={styles.metricValue}>{line.voltage}V</Text>
              </View>
              
              <View style={styles.metric}>
                <TrendingUp size={20} color="#64748B" />
                <Text style={styles.metricLabel}>Current</Text>
                <Text style={styles.metricValue}>{line.current}A</Text>
              </View>

              <View style={styles.metric}>
                <Clock size={20} color="#64748B" />
                <Text style={styles.metricLabel}>Last Update</Text>
                <Text style={styles.metricValue}>
                  {line.lastUpdate.toLocaleTimeString()}
                </Text>
              </View>

              <View style={styles.metric}>
                <MapPin size={20} color="#64748B" />
                <Text style={styles.metricLabel}>Location</Text>
                <Text style={styles.metricValue}>
                  {line.latitude.toFixed(4)}, {line.longitude.toFixed(4)}
                </Text>
              </View>
            </View>

            <View style={styles.actionsContainer}>
              <TouchableOpacity 
                style={styles.primaryButton}
                onPress={() => onNavigate(line)}>
                <Navigation size={20} color="#FFFFFF" />
                <Text style={styles.primaryButtonText}>Get Directions</Text>
              </TouchableOpacity>

              {line.status === 'broken' && (
                <TouchableOpacity 
                  style={styles.secondaryButton}
                  onPress={() => onAnalyzeFault(line)}>
                  <TrendingUp size={20} color="#7C3AED" />
                  <Text style={styles.secondaryButtonText}>Analyze Fault</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: width - 40,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F8FAFC',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  closeButton: {
    padding: 4,
  },
  content: {
    padding: 20,
  },
  statusSection: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 12,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  riskBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1.5,
    backgroundColor: '#FFFFFF',
  },
  riskText: {
    fontSize: 12,
    fontWeight: '600',
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 24,
  },
  metric: {
    flex: 1,
    minWidth: '45%',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
  },
  metricLabel: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 6,
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
  },
  actionsContainer: {
    gap: 12,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1E40AF',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    gap: 8,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#7C3AED',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    gap: 8,
  },
  secondaryButtonText: {
    color: '#7C3AED',
    fontSize: 16,
    fontWeight: '600',
  },
});