import React from 'react';
import { WeatherCode, WeatherCategory, WEATHER_CATEGORIES } from '../../../types/weather';
import './WeatherIcon.scss';

export interface WeatherIconProps {
  code: WeatherCode;
  size?: 'md' | 'xl';
  className?: string;
}

const WeatherIcon: React.FC<WeatherIconProps> = ({
  code,
  size = 'md',
  className = '',
}) => {
  const category = WEATHER_CATEGORIES[code];
  
  const baseClass = 'weather-icon';
  const sizeClass = `weather-icon--${size}`;
  const categoryClass = `weather-icon--${category}`;

  const iconClasses = [
    baseClass,
    sizeClass,
    categoryClass,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const getIconPath = (category: WeatherCategory): string => {
    switch (category) {
      case WeatherCategory.CLEAR:
        return 'M12 2v2m0 16v2M4.93 4.93l1.41 1.41m0 11.32l-1.41 1.41M20 12h2M2 12h2m15.07-7.07l-1.41 1.41m0 11.32l1.41 1.41M12 6a6 6 0 110 12 6 6 0 010-12z';
      
      case WeatherCategory.CLOUDY:
        return 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z';
      
      case WeatherCategory.RAINY:
        return 'M8 3a4 4 0 00-4 4v6a5 5 0 005 5h6a4 4 0 004-4v-1a4 4 0 00-4-4h-2a4 4 0 00-4-4H8z M8 19v2 M12 19v2 M16 19v2';
      
      case WeatherCategory.SNOWY:
        return 'M8 3a4 4 0 00-4 4v6a5 5 0 005 5h6a4 4 0 004-4v-1a4 4 0 00-4-4h-2a4 4 0 00-4-4H8z M8 19l2 2 M12 19l-2 2 M16 19l2 2';
      
      case WeatherCategory.STORMY:
        return 'M13 2L3 14h9l-1 8 10-12h-9l1-8z';
      
      case WeatherCategory.FOGGY:
        return 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z M3 12h18 M3 16h18';
      
      default:
        return 'M12 2v2m0 16v2M4.93 4.93l1.41 1.41m0 11.32l-1.41 1.41M20 12h2M2 12h2m15.07-7.07l-1.41 1.41m0 11.32l1.41 1.41M12 6a6 6 0 110 12 6 6 0 010-12z';
    }
  };

  return (
    <div className={iconClasses}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d={getIconPath(category)} />
      </svg>
    </div>
  );
};

export default WeatherIcon; 