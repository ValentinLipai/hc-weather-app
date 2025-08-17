import type { WeatherResponse, GeocodingResponse, SearchResult, WeatherLocation } from '../types/weather';

const WEATHER_API_BASE = 'https://api.open-meteo.com/v1';
const GEOCODING_API_BASE = 'https://geocoding-api.open-meteo.com/v1';

// Helper function to make API requests
const apiRequest = async <T>(url: string): Promise<T> => {
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }
  
  return response.json();
};

// Weather API functions
export const weatherApi = {
  // Get current weather and forecast
  getWeather: async (
    latitude: number,
    longitude: number,
    timezone: string = 'auto'
  ): Promise<WeatherResponse> => {
    const params = new URLSearchParams({
      latitude: latitude.toString(),
      longitude: longitude.toString(),
      timezone,
      current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m',
      daily: 'weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,daylight_duration,sunshine_duration,uv_index_max,uv_index_clear_sky_max,precipitation_sum,rain_sum,showers_sum,snowfall_sum,precipitation_hours,precipitation_probability_max,wind_speed_10m_max,wind_gusts_10m_max,wind_direction_10m_dominant,shortwave_radiation_sum,et0_fao_evapotranspiration',
      hourly: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation_probability,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m,visibility,uv_index,is_day',
      forecast_days: '5',
      timeformat: 'iso8601',
    });

    return apiRequest<WeatherResponse>(`${WEATHER_API_BASE}/forecast?${params}`);
  },

  // Get current weather only (for faster loading)
  getCurrentWeather: async (
    latitude: number,
    longitude: number,
    timezone: string = 'auto'
  ): Promise<WeatherResponse> => {
    const params = new URLSearchParams({
      latitude: latitude.toString(),
      longitude: longitude.toString(),
      timezone,
      current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m',
      forecast_days: '1',
      timeformat: 'iso8601',
    });

    return apiRequest<WeatherResponse>(`${WEATHER_API_BASE}/forecast?${params}`);
  },
};

// Geocoding API functions
export const geocodingApi = {
  // Search for locations by name
  search: async (query: string, limit: number = 10): Promise<SearchResult[]> => {
    if (!query.trim()) {
      return [];
    }

    const params = new URLSearchParams({
      name: query.trim(),
      count: limit.toString(),
      format: 'json',
      language: 'en',
    });

    const response = await apiRequest<{ results?: GeocodingResponse[] }>(
      `${GEOCODING_API_BASE}/search?${params}`
    );

    if (!response.results) {
      return [];
    }

    return response.results.map((result): SearchResult => ({
      id: result.id,
      name: result.name,
      country: result.country,
      admin1: result.admin1,
      admin2: result.admin2,
      admin3: result.admin3,
      latitude: result.latitude,
      longitude: result.longitude,
      timezone: result.timezone,
      population: result.population,
    }));
  },

  // Reverse geocoding - get location by coordinates
  // Using Nominatim (OpenStreetMap) as it's free and reliable
  // Open-Meteo Geocoding API doesn't support reverse geocoding
  reverse: async (latitude: number, longitude: number): Promise<WeatherLocation> => {
    // Use Nominatim (OpenStreetMap) for reverse geocoding
    const nominatimParams = new URLSearchParams({
      lat: latitude.toString(),
      lon: longitude.toString(),
      format: 'json',
      addressdetails: '1',
      'accept-language': 'en',
    });

    const nominatimResponse = await apiRequest<any>(
      `https://nominatim.openstreetmap.org/reverse?${nominatimParams}`
    );

    return {
      id: 0,
      name: nominatimResponse.name || nominatimResponse.display_name?.split(',')[0] || 'Unknown',
      latitude: parseFloat(nominatimResponse.lat),
      longitude: parseFloat(nominatimResponse.lon),
      country: nominatimResponse.address?.country || 'Unknown',
      admin1: nominatimResponse.address?.state || nominatimResponse.address?.province,
      admin2: nominatimResponse.address?.county || nominatimResponse.address?.district,
      admin3: nominatimResponse.address?.city || nominatimResponse.address?.town,
      timezone: 'UTC', // Nominatim doesn't provide timezone
      timezone_abbreviation: 'UTC',
      elevation: 0,
      population: undefined,
    };
  },
};

// IP-based geolocation API
export const ipGeolocationApi = {
  // Get location by IP address
  getLocationByIP: async (): Promise<WeatherLocation> => {
    const response = await fetch('https://ipinfo.io/json');
    
    if (!response.ok) {
      throw new Error(`IP geolocation failed: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Parse location from ipinfo.io format (lat,lon)
    const [latitude, longitude] = data.loc ? data.loc.split(',').map(Number) : [0, 0];
    
    return {
      id: 0,
      name: data.city || 'Unknown City',
      latitude: latitude,
      longitude: longitude,
      country: data.country || 'Unknown',
      admin1: data.region,
      admin2: undefined,
      admin3: undefined,
      timezone: data.timezone || 'UTC',
      timezone_abbreviation: data.timezone?.split('/').pop() || 'UTC',
      elevation: 0,
      population: undefined,
    };
  },
};

 