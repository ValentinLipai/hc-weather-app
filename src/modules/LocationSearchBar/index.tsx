import { useCallback, useState, useMemo } from "react";
import { useLocationSearch } from "../../hooks/useWeatherQueries";
import { useNavigate } from "react-router-dom";
import SearchBar, { type SearchBarProps } from "../../components/weather/SearchBar/SearchBar";
import { useSearchHistory } from "../../hooks/useSearchHistory";
import type { SearchResult } from "../../types/weather";


interface LocationSearchBarProps extends Pick<SearchBarProps, 'placeholder' | 'fullWidth'> {}

const LocationSearchBar = ({ placeholder = 'Search for a city...', fullWidth = false }: LocationSearchBarProps) => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [showSearchResults, setShowSearchResults] = useState(false);
    const { history, addToHistory } = useSearchHistory();
    
    // Search query
    const {
        data: searchResults,
        isLoading: searchLoading,
    } = useLocationSearch(searchQuery, showSearchResults);
  
    const handleSearchChange = (query: string) => {
      setSearchQuery(query);
      setShowSearchResults(query.length >= 2);
    };
    
    const handleSearchSelect = useCallback((result: SearchResult) => {
      setSearchQuery('');
      setShowSearchResults(false);
      addToHistory(result);
      navigate(`/weather/${result.latitude}/${result.longitude}`);
    }, [addToHistory, navigate]);
    
    const handleSearchFocus = () => {
      if (searchQuery.length >= 2 || history.length) {
        setShowSearchResults(true);
      }
    };
    
    const handleSearchBlur = () => {
      // Delay hiding results to allow for clicks
      setTimeout(() => setShowSearchResults(false), 200);
    };

    const resultsToDisplay = useMemo(() => {
      if (searchResults.length) {
        return searchResults;
      }
      if (history.length) {
        return history;
      }
      return [];
    }, [searchResults, history]);

    return (
        <SearchBar
            value={searchQuery}
            onChange={handleSearchChange}
            onFocus={handleSearchFocus}
            onBlur={handleSearchBlur}
            results={resultsToDisplay}
            isLoading={searchLoading}
            showResults={showSearchResults}
            onSelect={handleSearchSelect}
            placeholder={placeholder}
            fullWidth={fullWidth}
        />
    ); 
};

export default LocationSearchBar;