import { FaultAnalysisModal } from '@/components/FaultAnalysisModal';
import { LineDetailsModal } from '@/components/LineDetailsModal';
import { MapControls } from '@/components/MapControls';
import { MapView } from '@/components/MapView';
import { useGeolocation } from '@/hooks/useGeolocation';
import { usePowerLineData } from '@/hooks/usePowerLineData';
import { LineData } from '@/types/powerLine';
import React, { useState } from 'react';
import { Alert, Linking, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MapScreen() {
  const [selectedLine, setSelectedLine] = useState<LineData | null>(null);
  const [showFaultAnalysis, setShowFaultAnalysis] = useState(false);
  const [mapType, setMapType] = useState<'standard' | 'satellite'>('standard');
  const [showRiskOverlay, setShowRiskOverlay] = useState(false);
  
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { lines, updateLineStatus } = usePowerLineData();

  const { location } = useGeolocation();

  const handleLinePress = (line: LineData) => {
    setSelectedLine(line);
  };

  const handleNavigateToLine = (line: LineData) => {
    const url = `https://maps.google.com/maps?q=${line.latitude},${line.longitude}`;
    Linking.openURL(url).catch(() => {
      Alert.alert('Error', 'Could not open Google Maps');
    });
  };

  const handleAnalyzeFault = (line: LineData) => {
    setSelectedLine(line);
    setShowFaultAnalysis(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <MapView
        lines={lines}
        userLocation={location}
        onLinePress={handleLinePress}
        mapType={mapType}
        showRiskOverlay={showRiskOverlay}
      />
      
      <MapControls
        mapType={mapType}
        onMapTypeChange={setMapType}
        showRiskOverlay={showRiskOverlay}
        onRiskOverlayToggle={setShowRiskOverlay}
      />

      <LineDetailsModal
        line={selectedLine}
        visible={!!selectedLine && !showFaultAnalysis}
        onClose={() => setSelectedLine(null)}
        onNavigate={handleNavigateToLine}
        onAnalyzeFault={handleAnalyzeFault}
      />

      <FaultAnalysisModal
        line={selectedLine}
        visible={showFaultAnalysis}
        onClose={() => {
          setShowFaultAnalysis(false);
          setSelectedLine(null);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
});
