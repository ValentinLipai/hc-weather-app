import React, { useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useWeatherData, useLocationByCoords } from '../../hooks/useWeatherQueries';
import { WEATHER_CATEGORIES, WEATHER_DESCRIPTIONS } from '../../types/weather';
import { filterDailyForecast } from '../../utils/weatherUtils';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import WeatherIcon from '../../components/weather/WeatherIcon';
import ForecastWidget from '../../components/weather/ForecastWidget/ForecastWidget';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import './WeatherDetailsPage.scss';

const WeatherDetailsPage: React.FC = () => {
  const { latitude, longitude } = useParams<{ latitude: string; longitude: string }>();
  const navigate = useNavigate();
  
  const lat = parseFloat(latitude || '0');
  const lng = parseFloat(longitude || '0');
  
  // Weather data query
  const {
    data: weatherData,
    isLoading: weatherLoading,
    error: weatherError,
  } = useWeatherData(lat, lng, !isNaN(lat) && !isNaN(lng));
  
  // Location data query
  const {
    data: locationData,
  } = useLocationByCoords(lat, lng, !isNaN(lat) && !isNaN(lng));
  
  // Weather category for background
  const weatherCategory = useMemo(() => {
    if (weatherData?.current?.weather_code !== undefined) {
      return WEATHER_CATEGORIES[weatherData.current.weather_code];
    }
    return null;
  }, [weatherData?.current?.weather_code]);
  
  // Update app background based on weather
  useEffect(() => {
    const appElement = document.querySelector('.app');
    if (appElement && weatherCategory) {
      appElement.setAttribute('data-weather', weatherCategory);
    }
  }, [weatherCategory]);
  
  const handleBackClick = () => {
    navigate('/');
  };
  
  const formatLocationName = (location: any): string => {
    const parts = [location.admin3];
    
    if (location.admin1 && location.admin1 !== location.city) {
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
  
  const formatPressure = (pressure: number): string => {
    return `${Math.round(pressure)} hPa`;
  };

  // Create a filtered daily forecast object for the next 5 days (including today)
  const filteredDailyForecast = useMemo(() => {
    if (!weatherData?.daily) return null;
    
    return filterDailyForecast(weatherData.daily, 0, 5); // Include today, get 5 days total
  }, [weatherData?.daily]);
  
  if (isNaN(lat) || isNaN(lng)) {
    return (
      <div className="weather-details-page weather-details-page--error">
        <div className="container">
          <div className="error-message">
            <h2>Invalid location</h2>
            <p>The provided coordinates are invalid.</p>
            <Button onClick={handleBackClick} variant="primary">
              Go Back
            </Button>
          </div>
        </div>
      </div>
    );
  }
  
  if (weatherError) {
    return (
      <div className="weather-details-page weather-details-page--error">
        <div className="container">
          <div className="error-message">
            <h2>Unable to load weather data</h2>
            <p>{weatherError.message}</p>
            <Button onClick={handleBackClick} variant="primary">
              Go Back
            </Button>
          </div>
        </div>
      </div>
    );
  }
  
  if (weatherLoading) {
    return (
      <div className="weather-details-page weather-details-page--loading">
        <div className="container">
          <div className="loading-message">
            <LoadingSpinner size="lg" color="white" />
            <p>Loading weather data...</p>
          </div>
        </div>
      </div>
    );
  }
  
  if (!weatherData) {
    return (
      <div className="weather-details-page weather-details-page--error">
        <div className="container">
          <div className="error-message">
            <h2>Weather data unavailable</h2>
            <p>Unable to load weather information for this location.</p>
            <Button onClick={handleBackClick} variant="primary">
              Go Back
            </Button>
          </div>
        </div>
      </div>
    );
  }
  
  const { current } = weatherData;
  
  return (
    <div className="weather-details-page">
      <div className="container">
        {/* Header */}
        <div className="weather-details-page__header">
          <Button
            onClick={handleBackClick}
            variant="ghost"
            icon={
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M19 12H5M12 19l-7-7 7-7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            }
            className="weather-details-page__back-button"
          >
            Back
          </Button>
        </div>
        
        {/* Main Content */}
        <div className="weather-details-page__content">
          {/* Location and Current Weather */}
          <Card className="weather-details-page__current-card">
            <div className="weather-details-page__location">
              <h1 className="weather-details-page__location-name">
                {locationData ? formatLocationName(locationData) : `Location (${lat.toFixed(2)}, ${lng.toFixed(2)})`}
              </h1>
              <div className="weather-details-page__location-time">
                {new Date(current.time).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </div>
            </div>
            
            <div className="weather-details-page__weather-main">
              <div className="weather-details-page__weather-icon">
                <WeatherIcon code={current.weather_code} size="xl" />
              </div>
              
              <div className="weather-details-page__weather-info">
                <div className="weather-details-page__temperature">
                  {formatTemperature(current.temperature_2m)}
                </div>
                
                <div className="weather-details-page__description">
                  {WEATHER_DESCRIPTIONS[current.weather_code]}
                </div>
                
                <div className="weather-details-page__feels-like">
                  Feels like {formatTemperature(current.apparent_temperature)}
                </div>
              </div>
            </div>
            
            {/* Weather Details - Compact */}
            <div className="weather-details-page__weather-details-compact">
              <div className="weather-details-page__detail-item-compact">
                <div className="weather-details-page__detail-label-compact">Wind Speed</div>
                <div className="weather-details-page__detail-value-compact">
                  {formatWindSpeed(current.wind_speed_10m)}
                </div>
              </div>
              
              <div className="weather-details-page__detail-item-compact">
                <div className="weather-details-page__detail-label-compact">Humidity</div>
                <div className="weather-details-page__detail-value-compact">
                  {formatHumidity(current.relative_humidity_2m)}
                </div>
              </div>
              
              <div className="weather-details-page__detail-item-compact">
                <div className="weather-details-page__detail-label-compact">Pressure</div>
                <div className="weather-details-page__detail-value-compact">
                  {formatPressure(current.pressure_msl)}
                </div>
              </div>
              
              <div className="weather-details-page__detail-item-compact">
                <div className="weather-details-page__detail-label-compact">Cloud Cover</div>
                <div className="weather-details-page__detail-value-compact">
                  {Math.round(current.cloud_cover)}%
                </div>
              </div>
            </div>
          </Card>
          
          {/* 5-Day Forecast */}
          {filteredDailyForecast && (
            <div className="weather-details-page__forecast">
              <ForecastWidget
                forecast={filteredDailyForecast}
              />
            </div>
          )}
          
          {/* Precipitation Details - Only shown when there's precipitation */}
          {(current.precipitation > 0 || current.rain > 0) && (
            <div className="weather-details-page__details">
              <Card className="weather-details-page__detail-card">
                <h3 className="weather-details-page__detail-title">Precipitation Details</h3>
                
                <div className="weather-details-page__detail-grid">
                  {current.precipitation > 0 && (
                    <div className="weather-details-page__detail-item">
                      <div className="weather-details-page__detail-label">Precipitation</div>
                      <div className="weather-details-page__detail-value">
                        {current.precipitation.toFixed(1)} mm
                      </div>
                    </div>
                  )}
                  
                  {current.rain > 0 && (
                    <div className="weather-details-page__detail-item">
                      <div className="weather-details-page__detail-label">Rain</div>
                      <div className="weather-details-page__detail-value">
                        {current.rain.toFixed(1)} mm
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WeatherDetailsPage; 