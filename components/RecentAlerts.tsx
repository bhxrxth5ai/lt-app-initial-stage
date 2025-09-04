import { Alert } from '@/types/powerLine';
import { TriangleAlert as AlertTriangle, CircleCheck as CheckCircle, Settings, Zap } from 'lucide-react-native';
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';

interface RecentAlertsProps {
  alerts: Alert[];
}

export function RecentAlerts({ alerts }: RecentAlertsProps) {
  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'fault': return <AlertTriangle size={16} color="#DC2626" />;
      case 'restoration': return <CheckCircle size={16} color="#059669" />;
      case 'emergency_cut': return <Zap size={16} color="#7C2D12" />;
      case 'manual_override': return <Settings size={16} color="#EA580C" />;
      default: return <AlertTriangle size={16} color="#64748B" />;
    }
  };

  const getSeverityColor = (severity: Alert['severity']) => {
    switch (severity) {
      case 'high': return '#DC2626';
      case 'medium': return '#EA580C';
      case 'low': return '#059669';
      default: return '#64748B';
    }
  };

  const renderAlert = ({ item }: { item: Alert }) => (
    <TouchableOpacity style={styles.alertItem}>
      <View style={styles.alertHeader}>
        {getAlertIcon(item.type)}
        <Text style={styles.alertTitle} numberOfLines={1}>
          {item.lineName}
        </Text>
        <View style={[styles.severityBadge, { backgroundColor: getSeverityColor(item.severity) }]}>
          <Text style={styles.severityText}>{item.severity.toUpperCase()}</Text>
        </View>
      </View>
      <Text style={styles.alertMessage} numberOfLines={2}>
        {item.message}
      </Text>
      <Text style={styles.alertTime}>
        {item.timestamp.toLocaleTimeString()} • {item.timestamp.toLocaleDateString()}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recent Alerts</Text>
      <FlatList
        data={alerts.slice(0, 5)}
        renderItem={renderAlert}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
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
  alertItem: {
    paddingVertical: 12,
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  alertTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
    marginLeft: 8,
    flex: 1,
  },
  severityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginLeft: 8,
  },
  severityText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  alertMessage: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 18,
    marginBottom: 4,
  },
  alertTime: {
    fontSize: 11,
    color: '#64748B',
  },
  separator: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 8,
  },
});