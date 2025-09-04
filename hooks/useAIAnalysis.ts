import { FaultAnalysis, LineData, WeatherData } from '@/types/powerLine';

export function useAIAnalysis() {
  const analyzeFault = async (line: LineData): Promise<FaultAnalysis> => {
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock weather data (in real app, fetch from OpenWeather API)
    const weatherData: WeatherData = {
      temperature: 32,
      humidity: 75,
      windSpeed: 15,
      precipitation: 0.2,
      conditions: 'partly cloudy',
    };

    // Simple rule-based AI analysis
    const possibleCauses = [];

    // Analyze based on voltage and current
    if (line.voltage === 0 && line.current === 0) {
      possibleCauses.push({
        cause: 'Circuit Overload',
        confidence: 65,
        explanation: 'Complete power loss suggests automatic protection activation due to overload conditions.',
      });
      
      possibleCauses.push({
        cause: 'Equipment Failure',
        confidence: 25,
        explanation: 'Transformer or switching equipment failure could cause complete circuit shutdown.',
      });
    }

    // Weather-based analysis
    if (weatherData.windSpeed > 10 || weatherData.precipitation > 0) {
      possibleCauses.push({
        cause: 'Weather Related',
        confidence: weatherData.windSpeed > 15 ? 40 : 20,
        explanation: 'High winds or precipitation can cause tree contact or insulator flashover.',
      });
    }

    // Historical pattern analysis
    const timeOfDay = new Date().getHours();
    if (timeOfDay >= 18 && timeOfDay <= 22) {
      possibleCauses.push({
        cause: 'Peak Load Stress',
        confidence: 30,
        explanation: 'Fault occurred during peak evening hours when electrical demand is highest.',
      });
    }

    // Add maintenance cause if no clear primary cause
    if (possibleCauses.length === 0 || possibleCauses[0].confidence < 50) {
      possibleCauses.push({
        cause: 'Maintenance Required',
        confidence: 45,
        explanation: 'Regular wear and tear may require component replacement or adjustment.',
      });
    }

    // Normalize confidences to sum to 100%
    const totalConfidence = possibleCauses.reduce((sum, cause) => sum + cause.confidence, 0);
    possibleCauses.forEach(cause => {
      cause.confidence = Math.round((cause.confidence / totalConfidence) * 100);
    });

    // Sort by confidence
    possibleCauses.sort((a, b) => b.confidence - a.confidence);

    return {
      lineId: line.id,
      possibleCauses: possibleCauses.slice(0, 3),
      weatherFactor: Math.round(weatherData.windSpeed + weatherData.precipitation * 10),
      historicalPattern: timeOfDay >= 18 && timeOfDay <= 22 ? 'Peak evening hours' : 'Normal operation period',
      recommendedAction: possibleCauses[0].cause.includes('Overload') 
        ? 'Check load distribution and consider load balancing'
        : possibleCauses[0].cause.includes('Weather')
        ? 'Inspect lines for physical damage and clear vegetation'
        : 'Perform comprehensive equipment inspection and testing',
    };
  };

  return {
    analyzeFault,
  };
}