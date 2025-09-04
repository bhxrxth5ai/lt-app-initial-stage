import { LineData } from '@/types/powerLine';
import { useEffect, useState } from 'react';

export function usePredictiveAnalysis(lines: LineData[]) {
  const [riskTrend, setRiskTrend] = useState({
    direction: 'Increasing',
    percentage: 15,
    color: '#EA580C',
  });
  
  const [weatherImpact, setWeatherImpact] = useState({
    level: 'Medium',
    temperature: 28,
    humidity: 65,
  });

  const [recommendations, setRecommendations] = useState({
    loadRisk: 'Medium',
    action: 'Monitor high-risk lines closely. Consider preventive maintenance for LT002.',
  });

  useEffect(() => {
    // Calculate risk trends based on line data
    const highRiskLines = lines.filter(line => line.riskLevel === 'high').length;
    const totalLines = lines.length;
    const riskPercentage = Math.round((highRiskLines / totalLines) * 100);

    setRiskTrend({
      direction: riskPercentage > 20 ? 'Increasing' : 'Stable',
      percentage: riskPercentage,
      color: riskPercentage > 20 ? '#DC2626' : '#059669',
    });

    // Mock weather impact calculation
    setWeatherImpact({
      level: riskPercentage > 30 ? 'High' : riskPercentage > 15 ? 'Medium' : 'Low',
      temperature: Math.round(Math.random() * 15 + 20),
      humidity: Math.round(Math.random() * 30 + 50),
    });

    // Generate recommendations
    const brokenLines = lines.filter(line => line.status === 'broken');
    if (brokenLines.length > 0) {
      setRecommendations({
        loadRisk: 'High',
        action: `Priority: Repair ${brokenLines[0].name}. ${highRiskLines} lines need attention.`,
      });
    } else if (highRiskLines > 0) {
      setRecommendations({
        loadRisk: 'Medium',
        action: 'Schedule preventive maintenance for high-risk lines within 48 hours.',
      });
    } else {
      setRecommendations({
        loadRisk: 'Low',
        action: 'System operating normally. Continue routine monitoring.',
      });
    }
  }, [lines]);

  return {
    riskTrend,
    weatherImpact,
    recommendations,
  };
}