import React, { forwardRef } from 'react';
import './Input.scss';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  fullWidth?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      fullWidth = false,
      className = '',
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

    const baseClass = 'input';
    const widthClass = fullWidth ? 'input--full-width' : '';
    const sizeClass = 'input--md'; // Default size
    const variantClass = 'input--default'; // Default variant

    const inputClasses = [
      baseClass,
      sizeClass,
      variantClass,
      widthClass,
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className={inputClasses}>
        <div className="input__wrapper">
          <input
            ref={ref}
            id={inputId}
            className="input__field"
            {...props}
          />
        </div>
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input; 