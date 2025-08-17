import { useState, useEffect } from 'react';
import { weatherApi, geocodingApi, ipGeolocationApi } from '../services/weatherApi';
import type { WeatherResponse, SearchResult, WeatherLocation } from '../types/weather';

// Cache for weather data to avoid multiple calls
const weatherCache = new Map<string, WeatherResponse>();
const weatherPromises = new Map<string, Promise<WeatherResponse>>();

// Cache for location data to avoid multiple calls
const locationCache = new Map<string, WeatherLocation>();
const locationPromises = new Map<string, Promise<WeatherLocation>>();

// Hook for weather data
export const useWeatherData = (latitude: number, longitude: number, enabled: boolean = true) => {
  const [data, setData] = useState<WeatherResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!enabled || isNaN(latitude) || isNaN(longitude)) {
      return;
    }

    const cacheKey = `${latitude.toFixed(4)},${longitude.toFixed(4)}`;

    const fetchWeather = async () => {
      // If we already have cached data, use it
      if (weatherCache.has(cacheKey)) {
        setData(weatherCache.get(cacheKey)!);
        setIsLoading(false);
        return;
      }

      // If there's already a pending request, wait for it
      if (weatherPromises.has(cacheKey)) {
        try {
          const result = await weatherPromises.get(cacheKey)!;
          setData(result);
          setIsLoading(false);
        } catch (err) {
          setError(err instanceof Error ? err : new Error('Failed to fetch weather data'));
          setIsLoading(false);
        }
        return;
      }

      setIsLoading(true);
      setError(null);
      
      // Create a new promise for the weather request
      const weatherPromise = weatherApi.getWeather(latitude, longitude);
      weatherPromises.set(cacheKey, weatherPromise);
      
      try {
        const weatherData = await weatherPromise;
        
        // Cache the result
        weatherCache.set(cacheKey, weatherData);
        weatherPromises.delete(cacheKey);
        
        setData(weatherData);
      } catch (err) {
        weatherPromises.delete(cacheKey);
        setError(err instanceof Error ? err : new Error('Failed to fetch weather data'));
      } finally {
        setIsLoading(false);
      }
    };

    fetchWeather();
  }, [latitude, longitude, enabled]);

  return { data, isLoading, error };
};



// Hook for location search
export const useLocationSearch = (query: string, enabled: boolean = true) => {
  const [data, setData] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!enabled || query.trim().length < 2) {
      setData([]);
      return;
    }

    const searchLocations = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const results = await geocodingApi.search(query);
        setData(results);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to search locations'));
        setData([]);
      } finally {
        setIsLoading(false);
      }
    };

    const timeoutId = setTimeout(searchLocations, 300); // Debounce
    return () => clearTimeout(timeoutId);
  }, [query, enabled]);

  return { data, isLoading, error };
};

// Hook for reverse geocoding
export const useLocationByCoords = (latitude: number, longitude: number, enabled: boolean = true) => {
  const [data, setData] = useState<WeatherLocation | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!enabled || isNaN(latitude) || isNaN(longitude)) {
      return;
    }

    const cacheKey = `${latitude.toFixed(4)},${longitude.toFixed(4)}`;

    const fetchLocation = async () => {
      // If we already have cached data, use it
      if (locationCache.has(cacheKey)) {
        setData(locationCache.get(cacheKey)!);
        setIsLoading(false);
        return;
      }

      // If there's already a pending request, wait for it
      if (locationPromises.has(cacheKey)) {
        try {
          const result = await locationPromises.get(cacheKey)!;
          setData(result);
          setIsLoading(false);
        } catch (err) {
          console.error('Reverse geocoding failed:', err);
          // Create a fallback location object if geocoding fails
          const fallbackLocation: WeatherLocation = {
            id: 0,
            name: 'Unknown Location',
            latitude,
            longitude,
            country: 'Unknown',
            timezone: 'UTC',
            timezone_abbreviation: 'UTC',
            elevation: 0,
          };
          setData(fallbackLocation);
          setError(err instanceof Error ? err : new Error('Failed to fetch location data'));
          setIsLoading(false);
        }
        return;
      }

      setIsLoading(true);
      setError(null);
      
      // Create a new promise for the location request
      const locationPromise = geocodingApi.reverse(latitude, longitude);
      locationPromises.set(cacheKey, locationPromise);
      
      try {
        const location = await locationPromise;
        
        // Cache the result
        locationCache.set(cacheKey, location);
        locationPromises.delete(cacheKey);
        
        setData(location);
      } catch (err) {
        locationPromises.delete(cacheKey);
        console.error('Reverse geocoding failed:', err);
        // Create a fallback location object if geocoding fails
        const fallbackLocation: WeatherLocation = {
          id: 0,
          name: 'Unknown Location',
          latitude,
          longitude,
          country: 'Unknown',
          timezone: 'UTC',
          timezone_abbreviation: 'UTC',
          elevation: 0,
        };
        setData(fallbackLocation);
        setError(err instanceof Error ? err : new Error('Failed to fetch location data'));
      } finally {
        setIsLoading(false);
      }
    };

    fetchLocation();
  }, [latitude, longitude, enabled]);

  return { data, isLoading, error };
};

// Cache for IP location to avoid multiple calls
let ipLocationCache: WeatherLocation | null = null;
let ipLocationPromise: Promise<WeatherLocation> | null = null;

// Custom hook for current location using only IP geolocation
export const useIPLocation = () => {
  const [location, setLocation] = useState<WeatherLocation | null>(ipLocationCache);
  const [isLoading, setIsLoading] = useState(!ipLocationCache);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const getCurrentLocation = async () => {
      // If we already have cached data, use it
      if (ipLocationCache) {
        if (isMounted) {
          setLocation(ipLocationCache);
          setIsLoading(false);
        }
        return;
      }

      // If there's already a pending request, wait for it
      if (ipLocationPromise) {
        try {
          const result = await ipLocationPromise;
          if (isMounted) {
            setLocation(result);
            setIsLoading(false);
          }
        } catch (error) {
          if (isMounted) {
            console.error('IP geolocation failed:', error);
            setError('Unable to determine your location. Please search for a city manually.');
            setIsLoading(false);
          }
        }
        return;
      }

      setIsLoading(true);
      setError(null);

      // Create a new promise for the IP location request
      ipLocationPromise = ipGeolocationApi.getLocationByIP();

      try {
        const ipLocation = await ipLocationPromise;
        
        // Cache the result
        ipLocationCache = ipLocation;
        ipLocationPromise = null;
        
        if (isMounted) {
          setLocation(ipLocation);
          setIsLoading(false);
        }
      } catch (error) {
        ipLocationPromise = null;
        if (isMounted) {
          console.error('IP geolocation failed:', error);
          setError('Unable to determine your location. Please search for a city manually.');
          setIsLoading(false);
        }
      }
    };

    getCurrentLocation();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    location,
    isLoading,
    error,
  };
}; 