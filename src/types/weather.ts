// Weather condition codes from Open-Meteo API
export const WeatherCode = {
  CLEAR_SKY: 0,
  MAINLY_CLEAR: 1,
  PARTLY_CLOUDY: 2,
  OVERCAST: 3,
  FOG: 45,
  DEPOSITING_RIME_FOG: 48,
  DRIZZLE_LIGHT: 51,
  DRIZZLE_MODERATE: 53,
  DRIZZLE_DENSE: 55,
  DRIZZLE_LIGHT_FREEZING: 56,
  DRIZZLE_DENSE_FREEZING: 57,
  RAIN_SLIGHT: 61,
  RAIN_MODERATE: 63,
  RAIN_HEAVY: 65,
  RAIN_LIGHT_FREEZING: 66,
  RAIN_HEAVY_FREEZING: 67,
  SNOW_FALL_SLIGHT: 71,
  SNOW_FALL_MODERATE: 73,
  SNOW_FALL_HEAVY: 75,
  SNOW_GRAINS: 77,
  RAIN_SHOWERS_SLIGHT: 80,
  RAIN_SHOWERS_MODERATE: 81,
  RAIN_SHOWERS_VIOLENT: 82,
  SNOW_SHOWERS_SLIGHT: 85,
  SNOW_SHOWERS_HEAVY: 86,
  THUNDERSTORM: 95,
  THUNDERSTORM_SLIGHT_HAIL: 96,
  THUNDERSTORM_HEAVY_HAIL: 99,
} as const;

export type WeatherCode = typeof WeatherCode[keyof typeof WeatherCode];

// Weather condition descriptions
export const WEATHER_DESCRIPTIONS: Record<WeatherCode, string> = {
  [WeatherCode.CLEAR_SKY]: 'Clear sky',
  [WeatherCode.MAINLY_CLEAR]: 'Mainly clear',
  [WeatherCode.PARTLY_CLOUDY]: 'Partly cloudy',
  [WeatherCode.OVERCAST]: 'Overcast',
  [WeatherCode.FOG]: 'Fog',
  [WeatherCode.DEPOSITING_RIME_FOG]: 'Depositing rime fog',
  [WeatherCode.DRIZZLE_LIGHT]: 'Light drizzle',
  [WeatherCode.DRIZZLE_MODERATE]: 'Moderate drizzle',
  [WeatherCode.DRIZZLE_DENSE]: 'Dense drizzle',
  [WeatherCode.DRIZZLE_LIGHT_FREEZING]: 'Light freezing drizzle',
  [WeatherCode.DRIZZLE_DENSE_FREEZING]: 'Dense freezing drizzle',
  [WeatherCode.RAIN_SLIGHT]: 'Slight rain',
  [WeatherCode.RAIN_MODERATE]: 'Moderate rain',
  [WeatherCode.RAIN_HEAVY]: 'Heavy rain',
  [WeatherCode.RAIN_LIGHT_FREEZING]: 'Light freezing rain',
  [WeatherCode.RAIN_HEAVY_FREEZING]: 'Heavy freezing rain',
  [WeatherCode.SNOW_FALL_SLIGHT]: 'Slight snow fall',
  [WeatherCode.SNOW_FALL_MODERATE]: 'Moderate snow fall',
  [WeatherCode.SNOW_FALL_HEAVY]: 'Heavy snow fall',
  [WeatherCode.SNOW_GRAINS]: 'Snow grains',
  [WeatherCode.RAIN_SHOWERS_SLIGHT]: 'Slight rain showers',
  [WeatherCode.RAIN_SHOWERS_MODERATE]: 'Moderate rain showers',
  [WeatherCode.RAIN_SHOWERS_VIOLENT]: 'Violent rain showers',
  [WeatherCode.SNOW_SHOWERS_SLIGHT]: 'Slight snow showers',
  [WeatherCode.SNOW_SHOWERS_HEAVY]: 'Heavy snow showers',
  [WeatherCode.THUNDERSTORM]: 'Thunderstorm',
  [WeatherCode.THUNDERSTORM_SLIGHT_HAIL]: 'Thunderstorm with slight hail',
  [WeatherCode.THUNDERSTORM_HEAVY_HAIL]: 'Thunderstorm with heavy hail',
};

// Weather condition categories for styling
export const WeatherCategory = {
  CLEAR: 'clear',
  CLOUDY: 'cloudy',
  RAINY: 'rainy',
  SNOWY: 'snowy',
  STORMY: 'stormy',
  FOGGY: 'foggy',
} as const;

export type WeatherCategory = typeof WeatherCategory[keyof typeof WeatherCategory];

export const WEATHER_CATEGORIES: Record<WeatherCode, WeatherCategory> = {
  [WeatherCode.CLEAR_SKY]: WeatherCategory.CLEAR,
  [WeatherCode.MAINLY_CLEAR]: WeatherCategory.CLEAR,
  [WeatherCode.PARTLY_CLOUDY]: WeatherCategory.CLOUDY,
  [WeatherCode.OVERCAST]: WeatherCategory.CLOUDY,
  [WeatherCode.FOG]: WeatherCategory.FOGGY,
  [WeatherCode.DEPOSITING_RIME_FOG]: WeatherCategory.FOGGY,
  [WeatherCode.DRIZZLE_LIGHT]: WeatherCategory.RAINY,
  [WeatherCode.DRIZZLE_MODERATE]: WeatherCategory.RAINY,
  [WeatherCode.DRIZZLE_DENSE]: WeatherCategory.RAINY,
  [WeatherCode.DRIZZLE_LIGHT_FREEZING]: WeatherCategory.RAINY,
  [WeatherCode.DRIZZLE_DENSE_FREEZING]: WeatherCategory.RAINY,
  [WeatherCode.RAIN_SLIGHT]: WeatherCategory.RAINY,
  [WeatherCode.RAIN_MODERATE]: WeatherCategory.RAINY,
  [WeatherCode.RAIN_HEAVY]: WeatherCategory.RAINY,
  [WeatherCode.RAIN_LIGHT_FREEZING]: WeatherCategory.RAINY,
  [WeatherCode.RAIN_HEAVY_FREEZING]: WeatherCategory.RAINY,
  [WeatherCode.SNOW_FALL_SLIGHT]: WeatherCategory.SNOWY,
  [WeatherCode.SNOW_FALL_MODERATE]: WeatherCategory.SNOWY,
  [WeatherCode.SNOW_FALL_HEAVY]: WeatherCategory.SNOWY,
  [WeatherCode.SNOW_GRAINS]: WeatherCategory.SNOWY,
  [WeatherCode.RAIN_SHOWERS_SLIGHT]: WeatherCategory.RAINY,
  [WeatherCode.RAIN_SHOWERS_MODERATE]: WeatherCategory.RAINY,
  [WeatherCode.RAIN_SHOWERS_VIOLENT]: WeatherCategory.RAINY,
  [WeatherCode.SNOW_SHOWERS_SLIGHT]: WeatherCategory.SNOWY,
  [WeatherCode.SNOW_SHOWERS_HEAVY]: WeatherCategory.SNOWY,
  [WeatherCode.THUNDERSTORM]: WeatherCategory.STORMY,
  [WeatherCode.THUNDERSTORM_SLIGHT_HAIL]: WeatherCategory.STORMY,
  [WeatherCode.THUNDERSTORM_HEAVY_HAIL]: WeatherCategory.STORMY,
};

// Location types
export interface WeatherLocation {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string; // State/Province
  admin2?: string; // County/District
  admin3?: string; // City
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  population?: number;
}

// Current weather data
export interface CurrentWeather {
  time: string;
  interval: number;
  temperature_2m: number;
  relative_humidity_2m: number;
  apparent_temperature: number;
  is_day: number;
  precipitation: number;
  rain: number;
  showers: number;
  snowfall: number;
  weather_code: WeatherCode;
  cloud_cover: number;
  pressure_msl: number;
  surface_pressure: number;
  wind_speed_10m: number;
  wind_direction_10m: number;
  wind_gusts_10m: number;
}

// Daily weather forecast data structure (arrays of values)
export interface DailyWeather {
  time: string[];
  weather_code: WeatherCode[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  apparent_temperature_max: number[];
  apparent_temperature_min: number[];
  sunrise: string[];
  sunset: string[];
  daylight_duration: number[];
  sunshine_duration: number[];
  uv_index_max: number[];
  uv_index_clear_sky_max: number[];
  precipitation_sum: number[];
  rain_sum: number[];
  showers_sum: number[];
  snowfall_sum: number[];
  precipitation_hours: number[];
  precipitation_probability_max: number[];
  wind_speed_10m_max: number[];
  wind_gusts_10m_max: number[];
  wind_direction_10m_dominant: number[];
  shortwave_radiation_sum: number[];
  et0_fao_evapotranspiration: number[];
}

// Hourly weather forecast data structure (arrays of values)
export interface HourlyWeather {
  time: string[];
  temperature_2m: number[];
  relative_humidity_2m: number[];
  apparent_temperature: number[];
  precipitation_probability: number[];
  precipitation: number[];
  rain: number[];
  showers: number[];
  snowfall: number[];
  weather_code: WeatherCode[];
  cloud_cover: number[];
  pressure_msl: number[];
  surface_pressure: number[];
  wind_speed_10m: number[];
  wind_direction_10m: number[];
  wind_gusts_10m: number[];
  visibility: number[];
  uv_index: number[];
  is_day: number[];
}

// Weather API response
export interface WeatherResponse {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  current_units: {
    time: string;
    interval: string;
    temperature_2m: string;
    relative_humidity_2m: string;
    apparent_temperature: string;
    is_day: string;
    precipitation: string;
    rain: string;
    showers: string;
    snowfall: string;
    weather_code: string;
    cloud_cover: string;
    pressure_msl: string;
    surface_pressure: string;
    wind_speed_10m: string;
    wind_direction_10m: string;
    wind_gusts_10m: string;
  };
  current: CurrentWeather;
  daily_units: {
    time: string;
    weather_code: string;
    temperature_2m_max: string;
    temperature_2m_min: string;
    apparent_temperature_max: string;
    apparent_temperature_min: string;
    sunrise: string;
    sunset: string;
    daylight_duration: string;
    sunshine_duration: string;
    uv_index_max: string;
    uv_index_clear_sky_max: string;
    precipitation_sum: string;
    rain_sum: string;
    showers_sum: string;
    snowfall_sum: string;
    precipitation_hours: string;
    precipitation_probability_max: string;
    wind_speed_10m_max: string;
    wind_gusts_10m_max: string;
    wind_direction_10m_dominant: string;
    shortwave_radiation_sum: string;
    et0_fao_evapotranspiration: string;
  };
  daily: DailyWeather;
  hourly_units: {
    time: string;
    temperature_2m: string;
    relative_humidity_2m: string;
    apparent_temperature: string;
    precipitation_probability: string;
    precipitation: string;
    rain: string;
    showers: string;
    snowfall: string;
    weather_code: string;
    cloud_cover: string;
    pressure_msl: string;
    surface_pressure: string;
    wind_speed_10m: string;
    wind_direction_10m: string;
    wind_gusts_10m: string;
    visibility: string;
    uv_index: string;
    is_day: string;
  };
  hourly: HourlyWeather;
}

// Geocoding API response
export interface GeocodingResponse {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  elevation: number;
  feature_code: string;
  country_code: string;
  admin1_id: number;
  admin2_id: number;
  admin3_id: number;
  admin4_id: number;
  timezone: string;
  population: number;
  postcodes: string[];
  country_id: number;
  country: string;
  admin1: string;
  admin2: string;
  admin3: string;
  admin4: string;
}

// Search result
export interface SearchResult {
  id: number;
  name: string;
  country: string;
  admin1?: string;
  admin2?: string;
  admin3?: string;
  latitude: number;
  longitude: number;
  timezone: string;
  population?: number;
} 