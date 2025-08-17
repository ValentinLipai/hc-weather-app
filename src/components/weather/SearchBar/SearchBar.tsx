import React, { useState, useRef, useEffect } from 'react';
import { type SearchResult } from '../../../types/weather';
import Input from '../../ui/Input';
import LoadingSpinner from '../../ui/LoadingSpinner';
import './SearchBar.scss';

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  results: SearchResult[];
  isLoading?: boolean;
  showResults?: boolean;
  onSelect: (latitude: number, longitude: number) => void;
  placeholder?: string;
  fullWidth?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  onFocus,
  onBlur,
  results,
  isLoading = false,
  showResults = false,
  onSelect,
  placeholder = 'Search for a city...',
  fullWidth = false,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Reset highlighted index when results change
  useEffect(() => {
    setHighlightedIndex(-1);
  }, [results]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!showResults || results.length === 0) return;

      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();
          setHighlightedIndex(prev => 
            prev < results.length - 1 ? prev + 1 : 0
          );
          break;
        case 'ArrowUp':
          event.preventDefault();
          setHighlightedIndex(prev => 
            prev > 0 ? prev - 1 : results.length - 1
          );
          break;
        case 'Enter':
          event.preventDefault();
          if (highlightedIndex >= 0 && highlightedIndex < results.length) {
            const result = results[highlightedIndex];
            onSelect(result.latitude, result.longitude);
          }
          break;
        case 'Escape':
          event.preventDefault();
          inputRef.current?.blur();
          break;
      }
    };

    if (isFocused) {
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFocused, showResults, results, highlightedIndex, onSelect]);

  // Scroll highlighted item into view
  useEffect(() => {
    if (highlightedIndex >= 0 && resultsRef.current) {
      const highlightedElement = resultsRef.current.children[highlightedIndex] as HTMLElement;
      if (highlightedElement) {
        highlightedElement.scrollIntoView({
          block: 'nearest',
          behavior: 'smooth',
        });
      }
    }
  }, [highlightedIndex]);

  const handleInputFocus = () => {
    setIsFocused(true);
    onFocus?.();
  };

  const handleInputBlur = () => {
    setIsFocused(false);
    onBlur?.();
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  const handleResultClick = (result: SearchResult) => {
    onSelect(result.latitude, result.longitude);
  };

  const formatLocationName = (result: SearchResult): string => {
    const parts = [result.name];
    
    if (result.admin1 && result.admin1 !== result.name) {
      parts.push(result.admin1);
    }
    
    if (result.country) {
      parts.push(result.country);
    }
    
    return parts.join(', ');
  };

  return (
    <div className={`search-bar ${fullWidth ? 'search-bar--full-width' : ''}`}>
      <div className="search-bar__input-wrapper">
        <Input
          ref={inputRef}
          value={value}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          onBlur={handleInputBlur}
          placeholder={placeholder}
          fullWidth={fullWidth}
        />
      </div>

      {/* Search Results Dropdown */}
      {showResults && (results.length > 0 || isLoading) && (
        <div className="search-bar__results" ref={resultsRef}>
          {isLoading ? (
            <div className="search-bar__loading">
              <LoadingSpinner size="sm" color="primary" />
              <span>Searching...</span>
            </div>
          ) : (
            <ul className="search-bar__results-list">
              {results.map((result, index) => (
                <li
                  key={`${result.id}-${result.latitude}-${result.longitude}`}
                  className={`search-bar__result-item ${
                    index === highlightedIndex ? 'search-bar__result-item--highlighted' : ''
                  }`}
                  onClick={() => handleResultClick(result)}
                  onMouseEnter={() => setHighlightedIndex(index)}
                >
                  <div className="search-bar__result-content">
                    <div className="search-bar__result-name">
                      {formatLocationName(result)}
                    </div>
                    {result.population && (
                      <div className="search-bar__result-population">
                        Population: {result.population.toLocaleString()}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar; 