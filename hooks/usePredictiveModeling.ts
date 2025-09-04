import { FaultData, LineData } from '@/types/powerLine';
import { useEffect, useState } from 'react';

export function usePredictiveModeling(lines: LineData[], faultHistory: FaultData[]) {
  const [predictions, setPredictions] = useState({
    next24h: 15,
    thisWeek: 35,
  });
  
  const [confidence, setConfidence] = useState(78);
  
  const [riskFactors, setRiskFactors] = useState([
    { name: 'Weather Conditions', impact: 45 },
    { name: 'Load Distribution', impact: 35 },
    { name: 'Equipment Age', impact: 30 },
    { name: 'Historical Patterns', impact: 25 },
  ]);

  useEffect(() => {
    // Simple predictive model based on current line conditions
    const highRiskLines = lines.filter(line => line.riskLevel === 'high').length;
    const brokenLines = lines.filter(line => line.status === 'broken').length;
    const totalLines = lines.length;

    // Calculate risk percentage
    const currentRiskScore = ((highRiskLines + brokenLines * 2) / totalLines) * 100;
    
    // Recent fault frequency
    const recentFaults = faultHistory.filter(fault => {
      const dayAgo = new Date();
      dayAgo.setDate(dayAgo.getDate() - 7);
      return fault.timestamp >= dayAgo;
    }).length;

    // Weather factor (simplified)
    const weatherFactor = Math.random() * 20 + 10; // 10-30% weather risk

    // Load factor based on time of day
    const hour = new Date().getHours();
    const loadFactor = hour >= 18 && hour <= 22 ? 20 : 10; // Higher risk during peak hours

    const next24hRisk = Math.min(90, Math.round(currentRiskScore * 0.4 + weatherFactor * 0.3 + loadFactor * 0.3));
    const weekRisk = Math.min(85, Math.round(next24hRisk * 1.5 + recentFaults * 5));

    setPredictions({
      next24h: next24hRisk,
      thisWeek: weekRisk,
    });

    // Model confidence based on data quality
    const dataQuality = Math.min(100, lines.length * 10 + faultHistory.length * 2);
    setConfidence(Math.round(70 + (dataQuality / 100) * 20));

    // Update risk factors
    setRiskFactors([
      { name: 'Weather Conditions', impact: Math.round(weatherFactor * 1.5) },
      { name: 'Load Distribution', impact: loadFactor * 2 },
      { name: 'Equipment Age', impact: Math.round(30 + Math.random() * 20) },
      { name: 'Historical Patterns', impact: Math.round(recentFaults * 8 + 15) },
    ].sort((a, b) => b.impact - a.impact));

  }, [lines, faultHistory]);

  return {
    predictions,
    confidence,
    riskFactors,
  };
}