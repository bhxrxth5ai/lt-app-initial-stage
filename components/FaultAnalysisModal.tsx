import { useAIAnalysis } from '@/hooks/useAIAnalysis';
import { FaultAnalysis, LineData } from '@/types/powerLine';
import { Brain, CloudRain, TrendingUp, X } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Dimensions, Modal, StyleSheet, Text, View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';

const { width } = Dimensions.get('window');

interface FaultAnalysisModalProps {
  line: LineData | null;
  visible: boolean;
  onClose: () => void;
}

export function FaultAnalysisModal({ line, visible, onClose }: FaultAnalysisModalProps) {
  const [analysis, setAnalysis] = useState<FaultAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const { analyzeFault } = useAIAnalysis();

  useEffect(() => {
    if (visible && line && line.status === 'broken') {
      performAnalysis();
    }
  }, [visible, line]);

  const performAnalysis = async () => {
    if (!line) return;
    
    setLoading(true);
    try {
      const result = await analyzeFault(line);
      setAnalysis(result);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!line) return null;

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Brain size={24} color="#7C3AED" />
              <Text style={styles.title}>AI Fault Analysis</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <X size={24} color="#64748B" />
            </TouchableOpacity>
          </View>

          <Text style={styles.lineInfo}>{line.name}</Text>

          {loading ? (
            <View style={styles.loadingContainer}>
              <Text style={styles.loadingText}>Analyzing fault patterns...</Text>
            </View>
          ) : analysis ? (
            <View style={styles.analysisContainer}>
              <Text style={styles.sectionTitle}>Probable Causes</Text>
              {analysis.possibleCauses.map((cause, index) => (
                <View key={index} style={styles.causeItem}>
                  <View style={styles.causeHeader}>
                    <Text style={styles.causeName}>{cause.cause}</Text>
                    <Text style={styles.confidence}>{cause.confidence}%</Text>
                  </View>
                  <View style={[styles.confidenceBar, { width: `${cause.confidence}%` }]} />
                  <Text style={styles.causeExplanation}>{cause.explanation}</Text>
                </View>
              ))}

              <View style={styles.factorsContainer}>
                <Text style={styles.sectionTitle}>Contributing Factors</Text>
                
                <View style={styles.factorRow}>
                  <CloudRain size={16} color="#3B82F6" />
                  <Text style={styles.factorLabel}>Weather Impact:</Text>
                  <Text style={styles.factorValue}>{analysis.weatherFactor}%</Text>
                </View>

                <View style={styles.factorRow}>
                  <TrendingUp size={16} color="#EA580C" />
                  <Text style={styles.factorLabel}>Historical Pattern:</Text>
                  <Text style={styles.factorValue}>{analysis.historicalPattern}</Text>
                </View>
              </View>

              <View style={styles.recommendationContainer}>
                <Text style={styles.sectionTitle}>Recommended Action</Text>
                <Text style={styles.recommendationText}>{analysis.recommendedAction}</Text>
              </View>
            </View>
          ) : (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>Unable to analyze fault</Text>
            </View>
          )}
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
    maxHeight: '80%',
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginLeft: 8,
  },
  closeButton: {
    padding: 4,
  },
  lineInfo: {
    fontSize: 16,
    color: '#475569',
    textAlign: 'center',
    marginVertical: 16,
  },
  loadingContainer: {
    padding: 40,
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#64748B',
  },
  analysisContainer: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0F172A',
    marginBottom: 12,
  },
  causeItem: {
    marginBottom: 16,
    padding: 12,
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
  },
  causeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  causeName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
  },
  confidence: {
    fontSize: 14,
    fontWeight: '700',
    color: '#7C3AED',
  },
  confidenceBar: {
    height: 4,
    backgroundColor: '#7C3AED',
    borderRadius: 2,
    marginBottom: 8,
  },
  causeExplanation: {
    fontSize: 12,
    color: '#475569',
    lineHeight: 16,
  },
  factorsContainer: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
  },
  factorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  factorLabel: {
    fontSize: 14,
    color: '#475569',
    marginLeft: 8,
    flex: 1,
  },
  factorValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F172A',
  },
  recommendationContainer: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#EFF6FF',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
  },
  recommendationText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
  errorContainer: {
    padding: 40,
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#DC2626',
  },
});