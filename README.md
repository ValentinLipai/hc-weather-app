# Weather App

A modern weather application built with React, TypeScript, and Vite that provides current weather information and 5-day forecasts for any location.

## Features

- **Current Weather**: Display current temperature, weather conditions, and weather icons
- **5-Day Forecast**: Horizontal widget showing daily weather predictions
- **City Search**: Search for any city with autocomplete dropdown
- **Weather Details Page**: Detailed weather information including wind speed, humidity, pressure, and cloud cover
- **Automatic Location Detection**: Uses IP geolocation to show local weather
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Technologies Used

- **React 19** with TypeScript
- **React Router** for navigation
- **SCSS** for styling
- **Open-Meteo API** for weather data
- **Nominatim API** for geocoding
- **IP Geolocation** for automatic location detection

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd hc-weather-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## API Usage

The application uses the following APIs:

- **Open-Meteo Weather API**: Free weather data service (no API key required)
- **Nominatim Geocoding API**: Free geocoding service for city search
- **IP Geolocation**: Automatic location detection via IP address

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Basic UI components (Button, Card, Input, etc.)
│   └── weather/        # Weather-specific components
├── contexts/           # React contexts for state management
├── hooks/              # Custom React hooks
├── pages/              # Page components
├── services/           # API services
├── types/              # TypeScript type definitions
└── utils/              # Utility functions
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).
