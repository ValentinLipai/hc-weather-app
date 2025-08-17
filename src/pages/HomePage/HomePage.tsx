import React, { useEffect, useMemo } from 'react';

import { useWeatherContext } from '../../contexts/WeatherContext';
import { useWeatherData } from '../../hooks/useWeatherQueries';
import { WEATHER_CATEGORIES } from '../../types/weather';
import { filterDailyForecast } from '../../utils/weatherUtils';
import CurrentWeather from '../../components/weather/CurrentWeather/CurrentWeather';
import ForecastWidget from '../../components/weather/ForecastWidget/ForecastWidget';
import LoadingSpinner from '../../components/ui/LoadingSpinner/LoadingSpinner';
import { LocationSearchBar } from '../../modules';
import './HomePage.scss';

const HomePage: React.FC = () => {

  const { currentLocation, clearError } = useWeatherContext();
  
  // Weather data query
  const {
    data: weatherData,
    isLoading: weatherLoading,
    error: weatherError,
  } = useWeatherData(
    currentLocation?.latitude || 0,
    currentLocation?.longitude || 0,
    !!currentLocation
  );
  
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
  
  // Clear error when location changes
  useEffect(() => {
    if (currentLocation) {
      clearError();
    }
  }, [currentLocation, clearError]);
  


  // Create a filtered daily forecast object for the next 5 days (including today)
  const filteredDailyForecast = useMemo(() => {
    if (!weatherData?.daily) return null;
    
    return filterDailyForecast(weatherData.daily, 0, 5); // Include today, get 5 days total
  }, [weatherData?.daily]);
  
  if (weatherError) {
    return (
      <div className="home-page home-page--error">
        <div className="container">
          <div className="error-message">
            <h2>Unable to load weather data</h2>
            <p>{weatherError.message}</p>
            <button onClick={() => window.location.reload()}>
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="home-page">
      <div className="container">
        <div className="home-page__header">
          <div className="home-page__header-content">
            <h2>Welcome to Weather App</h2>
            <p>Search for a city to get started, or allow location access to see your local weather.</p>
            <div className="no-location__search">
              <LocationSearchBar fullWidth />
            </div>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="home-page__content">
          {currentLocation && (
            <div className="">
              <CurrentWeather
                location={currentLocation}
                weather={weatherData?.current || null}
                isLoading={weatherLoading}
              />
            </div>
          )}
          
          {/* 5-Day Forecast */}
          {filteredDailyForecast && (
            <div className="home-page__forecast">
              <ForecastWidget
                forecast={filteredDailyForecast}
              />
            </div>
          )}
          
          {/* Loading State */}
          {weatherLoading && !weatherData && (
            <div className="home-page__loading">
              <LoadingSpinner size="lg" color="white" />
              <p>Loading weather data...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage; 