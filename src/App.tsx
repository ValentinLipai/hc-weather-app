import React, { Suspense, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useWeatherContext } from './contexts/WeatherContext';
import { useIPLocation } from './hooks/useWeatherQueries';
import LoadingSpinner from './components/ui/LoadingSpinner/LoadingSpinner';
import ErrorBoundary from './components/ui/ErrorBoundary/ErrorBoundary';
import './App.scss';

// Lazy load pages for better performance
const HomePage = React.lazy(() => import('./pages/HomePage/HomePage'));
const WeatherDetailsPage = React.lazy(() => import('./pages/WeatherDetailsPage/WeatherDetailsPage'));
const NotFoundPage = React.lazy(() => import('./pages/NotFoundPage/NotFoundPage'));

const App: React.FC = () => {
  const { currentLocation, setCurrentLocation, setError } = useWeatherContext();
  const { location, error: locationError } = useIPLocation();

  // Update current location when it's obtained
  useEffect(() => {
    if (location && !currentLocation) {
      setCurrentLocation(location);
    }
  }, [location, currentLocation, setCurrentLocation]);

  // Handle location error
  useEffect(() => {
    if (locationError) {
      setError(locationError);
    }
  }, [locationError, setError]);

  return (
    <div className="app">
      <ErrorBoundary>
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/weather/:latitude/:longitude" element={<WeatherDetailsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </div>
  );
};

export default App;
