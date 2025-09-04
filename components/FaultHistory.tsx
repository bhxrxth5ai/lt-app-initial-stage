import { FaultData } from '@/types/powerLine';
import { TriangleAlert as AlertTriangle, CircleCheck as CheckCircle, Clock, MapPin } from 'lucide-react-native';
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';

interface FaultHistoryProps {
  faultHistory: FaultData[];
  timeframe: '7d' | '30d' | '90d';
}

export function FaultHistory({ faultHistory, timeframe }: FaultHistoryProps) {
  const getSeverityColor = (severity: FaultData['severity']) => {
    switch (severity) {
      case 'high': return '#DC2626';
      case 'medium': return '#EA580C';
      case 'low': return '#059669';
      default: return '#64748B';
    }
  };

  const renderFault = ({ item }: { item: FaultData }) => (
    <TouchableOpacity style={styles.faultItem}>
      <View style={styles.faultHeader}>
        <View style={styles.faultInfo}>
          <View style={styles.faultTitleRow}>
            {item.resolved ? (
              <CheckCircle size={16} color="#059669" />
            ) : (
              <AlertTriangle size={16} color="#DC2626" />
            )}
            <Text style={styles.faultTitle}>{item.lineName}</Text>
            <View style={[styles.severityBadge, { backgroundColor: getSeverityColor(item.severity) }]}>
              <Text style={styles.severityText}>{item.severity.toUpperCase()}</Text>
            </View>
          </View>
          
          <View style={styles.faultDetails}>
            <Clock size={12} color="#64748B" />
            <Text style={styles.faultTime}>
              {item.timestamp.toLocaleDateString()} at {item.timestamp.toLocaleTimeString()}
            </Text>
          </View>

          <View style={styles.faultDetails}>
            <MapPin size={12} color="#64748B" />
            <Text style={styles.faultLocation}>
              {item.latitude.toFixed(4)}, {item.longitude.toFixed(4)}
            </Text>
          </View>

          {item.description && (
            <Text style={styles.faultDescription}>{item.description}</Text>
          )}

          {item.resolved && item.resolvedAt && (
            <Text style={styles.resolvedText}>
              Resolved: {item.resolvedAt.toLocaleDateString()} at {item.resolvedAt.toLocaleTimeString()}
            </Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Fault History</Text>
      
      <FlatList
        data={faultHistory.slice(0, 10)}
        renderItem={renderFault}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No faults recorded in the selected timeframe</Text>
        }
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
  faultItem: {
    paddingVertical: 12,
  },
  faultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  faultInfo: {
    flex: 1,
  },
  faultTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  faultTitle: {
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
  faultDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  faultTime: {
    fontSize: 12,
    color: '#64748B',
    marginLeft: 6,
  },
  faultLocation: {
    fontSize: 12,
    color: '#64748B',
    marginLeft: 6,
  },
  faultDescription: {
    fontSize: 13,
    color: '#475569',
    marginTop: 6,
    lineHeight: 18,
  },
  resolvedText: {
    fontSize: 12,
    color: '#059669',
    fontWeight: '600',
    marginTop: 6,
  },
  separator: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    paddingVertical: 20,
  },
});