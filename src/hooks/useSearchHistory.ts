import { useEffect, useState, useCallback } from "react";
import { searchHistory } from "../services/searchHistory";
import type { SearchResult } from "../types/weather";

export const useSearchHistory = (limit: number = 3) => {
    const [history, setHistory] = useState<SearchResult[]>([]);
    const { getHistory, updateHistory } = searchHistory();

    const addToHistory = useCallback((location: SearchResult) => {
        const updatedHistory = [location, ...history.slice(0, limit - 1)];
        updateHistory(updatedHistory);

        setHistory(updatedHistory)
    }, [limit, history]);

    useEffect(() => {
        const history = getHistory();
        setHistory(history);
    }, []);

    return {
        history,
        addToHistory,
    }
}