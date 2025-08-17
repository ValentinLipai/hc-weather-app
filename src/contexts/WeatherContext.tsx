import React, { createContext, useContext, useState, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { WeatherLocation, CurrentWeather, DailyWeather } from '../types/weather';

// Weather state interface
interface WeatherState {
  currentLocation: WeatherLocation | null;
  currentWeather: CurrentWeather | null;
  dailyForecast: DailyWeather | null;
  isLoading: boolean;
  error: string | null;
}

// Context interface
interface WeatherContextType extends WeatherState {
  setCurrentLocation: (location: WeatherLocation) => void;
  setCurrentWeather: (weather: CurrentWeather) => void;
  setDailyForecast: (forecast: DailyWeather | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

// Context
const WeatherContext = createContext<WeatherContextType | undefined>(undefined);

// Provider component
interface WeatherProviderProps {
  children: ReactNode;
}

export const WeatherProvider: React.FC<WeatherProviderProps> = ({ children }) => {
  const [currentLocation, setCurrentLocationState] = useState<WeatherLocation | null>(null);
  const [currentWeather, setCurrentWeatherState] = useState<CurrentWeather | null>(null);
  const [dailyForecast, setDailyForecastState] = useState<DailyWeather | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setErrorState] = useState<string | null>(null);

  // Actions
  const setCurrentLocation = useCallback((location: WeatherLocation) => {
    setCurrentLocationState(location);
    setErrorState(null);
  }, []);

  const setCurrentWeather = useCallback((weather: CurrentWeather) => {
    setCurrentWeatherState(weather);
    setErrorState(null);
  }, []);

  const setDailyForecast = useCallback((forecast: DailyWeather | null) => {
    setDailyForecastState(forecast);
    setErrorState(null);
  }, []);

  const setLoading = useCallback((loading: boolean) => {
    setIsLoading(loading);
  }, []);

  const setError = useCallback((error: string | null) => {
    setErrorState(error);
    setIsLoading(false);
  }, []);

  const clearError = useCallback(() => {
    setErrorState(null);
  }, []);

  const value: WeatherContextType = {
    currentLocation,
    currentWeather,
    dailyForecast,
    isLoading,
    error,
    setCurrentLocation,
    setCurrentWeather,
    setDailyForecast,
    setLoading,
    setError,
    clearError,
  };

  return (
    <WeatherContext.Provider value={value}>
      {children}
    </WeatherContext.Provider>
  );
};

// Hook to use the context
export const useWeatherContext = (): WeatherContextType => {
  const context = useContext(WeatherContext);
  if (context === undefined) {
    throw new Error('useWeatherContext must be used within a WeatherProvider');
  }
  return context;
};

 