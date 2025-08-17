import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import './NotFoundPage.scss';

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <div className="not-found-page">
      <div className="container">
        <div className="not-found-page__content">
          <div className="not-found-page__icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
                fill="currentColor"
              />
            </svg>
          </div>
          
          <h1 className="not-found-page__title">404</h1>
          <h2 className="not-found-page__subtitle">Page Not Found</h2>
          <p className="not-found-page__description">
            The page you're looking for doesn't exist or has been moved.
          </p>
          
          <Button onClick={handleGoHome} variant="primary" className="not-found-page__button">
            Go to Home
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage; 