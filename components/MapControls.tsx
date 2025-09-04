import { Eye, EyeOff, Map, Satellite } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';

interface MapControlsProps {
  mapType: 'standard' | 'satellite';
  onMapTypeChange: (type: 'standard' | 'satellite') => void;
  showRiskOverlay: boolean;
  onRiskOverlayToggle: (show: boolean) => void;
}

export function MapControls({ 
  mapType, 
  onMapTypeChange, 
  showRiskOverlay, 
  onRiskOverlayToggle 
}: MapControlsProps) {
  return (
    <View style={styles.container}>
      <View style={styles.controlGroup}>
        <TouchableOpacity 
          style={[styles.controlButton, mapType === 'standard' && styles.activeButton]}
          onPress={() => onMapTypeChange('standard')}>
          <Map size={20} color={mapType === 'standard' ? '#FFFFFF' : '#64748B'} />
          <Text style={[styles.buttonText, mapType === 'standard' && styles.activeButtonText]}>
            Map
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.controlButton, mapType === 'satellite' && styles.activeButton]}
          onPress={() => onMapTypeChange('satellite')}>
          <Satellite size={20} color={mapType === 'satellite' ? '#FFFFFF' : '#64748B'} />
          <Text style={[styles.buttonText, mapType === 'satellite' && styles.activeButtonText]}>
            Satellite
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity 
        style={[styles.overlayButton, showRiskOverlay && styles.activeButton]}
        onPress={() => onRiskOverlayToggle(!showRiskOverlay)}>
        {showRiskOverlay ? (
          <EyeOff size={20} color="#FFFFFF" />
        ) : (
          <Eye size={20} color="#64748B" />
        )}
        <Text style={[styles.buttonText, showRiskOverlay && styles.activeButtonText]}>
          Risk Overlay
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 60,
    right: 16,
    gap: 8,
  },
  controlGroup: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  controlButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    gap: 6,
  },
  overlayButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  activeButton: {
    backgroundColor: '#1E40AF',
  },
  buttonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
  },
  activeButtonText: {
    color: '#FFFFFF',
  },
});