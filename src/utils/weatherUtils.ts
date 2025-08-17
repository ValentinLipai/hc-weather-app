import type { DailyWeather } from '../types/weather';

/**
 * Creates a filtered daily forecast object for a specific range of days
 */
export const filterDailyForecast = (
  daily: DailyWeather,
  startIndex: number = 0,
  endIndex?: number
): DailyWeather => {
  const actualEndIndex = endIndex || daily.time.length;
  
  return {
    time: daily.time.slice(startIndex, actualEndIndex),
    weather_code: daily.weather_code.slice(startIndex, actualEndIndex),
    temperature_2m_max: daily.temperature_2m_max.slice(startIndex, actualEndIndex),
    temperature_2m_min: daily.temperature_2m_min.slice(startIndex, actualEndIndex),
    apparent_temperature_max: daily.apparent_temperature_max.slice(startIndex, actualEndIndex),
    apparent_temperature_min: daily.apparent_temperature_min.slice(startIndex, actualEndIndex),
    sunrise: daily.sunrise.slice(startIndex, actualEndIndex),
    sunset: daily.sunset.slice(startIndex, actualEndIndex),
    daylight_duration: daily.daylight_duration.slice(startIndex, actualEndIndex),
    sunshine_duration: daily.sunshine_duration.slice(startIndex, actualEndIndex),
    uv_index_max: daily.uv_index_max.slice(startIndex, actualEndIndex),
    uv_index_clear_sky_max: daily.uv_index_clear_sky_max.slice(startIndex, actualEndIndex),
    precipitation_sum: daily.precipitation_sum.slice(startIndex, actualEndIndex),
    rain_sum: daily.rain_sum.slice(startIndex, actualEndIndex),
    showers_sum: daily.showers_sum.slice(startIndex, actualEndIndex),
    snowfall_sum: daily.snowfall_sum.slice(startIndex, actualEndIndex),
    precipitation_hours: daily.precipitation_hours.slice(startIndex, actualEndIndex),
    precipitation_probability_max: daily.precipitation_probability_max.slice(startIndex, actualEndIndex),
    wind_speed_10m_max: daily.wind_speed_10m_max.slice(startIndex, actualEndIndex),
    wind_gusts_10m_max: daily.wind_gusts_10m_max.slice(startIndex, actualEndIndex),
    wind_direction_10m_dominant: daily.wind_direction_10m_dominant.slice(startIndex, actualEndIndex),
    shortwave_radiation_sum: daily.shortwave_radiation_sum.slice(startIndex, actualEndIndex),
    et0_fao_evapotranspiration: daily.et0_fao_evapotranspiration.slice(startIndex, actualEndIndex),
  };
};





 