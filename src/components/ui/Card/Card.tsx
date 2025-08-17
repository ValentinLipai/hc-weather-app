import React from 'react';
import './Card.scss';

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  clickable?: boolean;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  clickable = false,
  onClick,
  ...props
}) => {
  const baseClass = 'card';
  const variantClass = 'card--default'; // Default variant
  const paddingClass = 'card--padding-md'; // Default padding
  const clickableClass = clickable ? 'card--clickable' : '';

  const cardClasses = [
    baseClass,
    variantClass,
    paddingClass,
    clickableClass,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const handleClick = () => {
    if (clickable && onClick) {
      onClick();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (clickable && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      handleClick();
    }
  };

  return (
    <div
      className={cardClasses}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={clickable ? 0 : undefined}
      role={clickable ? 'button' : undefined}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card; 