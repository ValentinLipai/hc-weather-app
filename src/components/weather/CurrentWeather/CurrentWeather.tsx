import React from 'react';
import type { WeatherLocation, CurrentWeather as CurrentWeatherType } from '../../../types/weather';
import { WEATHER_DESCRIPTIONS } from '../../../types/weather';
import Card from '../../ui/Card';
import WeatherIcon from '../WeatherIcon';
import LoadingSpinner from '../../ui/LoadingSpinner';
import './CurrentWeather.scss';

export interface CurrentWeatherProps {
  location: WeatherLocation;
  weather: CurrentWeatherType | null;
  isLoading?: boolean;
}

const CurrentWeather: React.FC<CurrentWeatherProps> = ({
  location,
  weather,
  isLoading = false,
}) => {
  const formatLocationName = (location: WeatherLocation): string => {
    const parts = [location.name];
    
    if (location.admin1 && location.admin1 !== location.name) {
      parts.push(location.admin1);
    }
    
    if (location.country) {
      parts.push(location.country);
    }
    
    return parts.join(', ');
  };

  const formatTemperature = (temp: number): string => {
    return `${Math.round(temp)}°C`;
  };

  const formatWindSpeed = (speed: number): string => {
    return `${Math.round(speed)} km/h`;
  };

  const formatHumidity = (humidity: number): string => {
    return `${Math.round(humidity)}%`;
  };

  if (isLoading) {
    return (
      <Card className="current-weather current-weather--loading">
        <div className="current-weather__loading">
          <LoadingSpinner size="lg" color="primary" />
          <p>Loading weather data...</p>
        </div>
      </Card>
    );
  }

  if (!weather) {
    return (
      <Card className="current-weather current-weather--error">
        <div className="current-weather__error">
          <h3>Weather data unavailable</h3>
          <p>Unable to load current weather information.</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="current-weather">
      {/* Location Header */}
      <div className="current-weather__header">
        <h2 className="current-weather__location">
          {formatLocationName(location)}
        </h2>
        <div className="current-weather__time">
          {new Date(weather.time).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </div>
      </div>

      {/* Main Weather Info */}
      <div className="current-weather__main">
        <div className="current-weather__icon">
          <WeatherIcon code={weather.weather_code} size="xl" />
        </div>
        
        <div className="current-weather__info">
          <div className="current-weather__temperature">
            {formatTemperature(weather.temperature_2m)}
          </div>
          
          <div className="current-weather__description">
            {WEATHER_DESCRIPTIONS[weather.weather_code]}
          </div>
          
          <div className="current-weather__feels-like">
            Feels like {formatTemperature(weather.apparent_temperature)}
          </div>
        </div>
      </div>

      {/* Weather Details */}
      <div className="current-weather__details">
        <div className="current-weather__detail">
          <div className="current-weather__detail-label">Wind</div>
          <div className="current-weather__detail-value">
            {formatWindSpeed(weather.wind_speed_10m)}
          </div>
        </div>
        
        <div className="current-weather__detail">
          <div className="current-weather__detail-label">Humidity</div>
          <div className="current-weather__detail-value">
            {formatHumidity(weather.relative_humidity_2m)}
          </div>
        </div>
        
        {weather.precipitation > 0 && (
          <div className="current-weather__detail">
            <div className="current-weather__detail-label">Precipitation</div>
            <div className="current-weather__detail-value">
              {weather.precipitation.toFixed(1)} mm
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};

export default CurrentWeather; 