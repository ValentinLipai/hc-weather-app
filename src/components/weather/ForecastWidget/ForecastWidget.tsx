import React from 'react';
import type { DailyWeather } from '../../../types/weather';
import { WEATHER_DESCRIPTIONS } from '../../../types/weather';
import Card from '../../ui/Card';
import WeatherIcon from '../WeatherIcon';
import './ForecastWidget.scss';

export interface ForecastWidgetProps {
  forecast: DailyWeather;
}

const ForecastWidget: React.FC<ForecastWidgetProps> = ({
  forecast,
}) => {
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString([], {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatTemperature = (temp: number): string => {
    return `${Math.round(temp)}°`;
  };

  const formatDayName = (dateString: string): string => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString([], { weekday: 'short' });
    }
  };

  if (!forecast || !forecast.time || forecast.time.length === 0) {
    return (
      <Card className="forecast-widget forecast-widget--empty">
        <div className="forecast-widget__empty">
          <h3>No forecast data available</h3>
          <p>Unable to load 5-day forecast.</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="forecast-widget">
      <div className="forecast-widget__header">
        <h3 className="forecast-widget__title">5-Day Forecast</h3>
      </div>
      
      <div className="forecast-widget__content">
        {forecast.time.map((time, index) => (
          <div
            key={time}
            className="forecast-widget__day"
          >
            <div className="forecast-widget__day-header">
              <div className="forecast-widget__day-name">
                {formatDayName(time)}
              </div>
              <div className="forecast-widget__day-date">
                {formatDate(time)}
              </div>
            </div>
            
            <div className="forecast-widget__day-weather">
              <div className="forecast-widget__day-icon">
                <WeatherIcon code={forecast.weather_code[index]} size="md" />
              </div>
              
              <div className="forecast-widget__day-info">
                <div className="forecast-widget__day-description">
                  {WEATHER_DESCRIPTIONS[forecast.weather_code[index]]}
                </div>
                
                <div className="forecast-widget__day-temperatures">
                  <span className="forecast-widget__day-high">
                    {formatTemperature(forecast.temperature_2m_max[index])}
                  </span>
                  <span className="forecast-widget__day-low">
                    {formatTemperature(forecast.temperature_2m_min[index])}
                  </span>
                </div>
              </div>
            </div>
            
            {forecast.precipitation_probability_max[index] > 0 && (
              <div className="forecast-widget__day-precipitation">
                <span className="forecast-widget__day-precipitation-label">Rain</span>
                <span className="forecast-widget__day-precipitation-value">
                  {Math.round(forecast.precipitation_probability_max[index])}%
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
};

export default ForecastWidget; 