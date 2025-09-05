import { type SearchResult } from "../types/weather";

const STORAGE_KEY = 'hc-weather-app-search-history';

export const searchHistory = () => {
    const getHistory = (): SearchResult[] => {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY) || '');
        } catch (error) {
            return [];
        }
    }

    const updateHistory = (history: SearchResult[]) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    }

    return {
        getHistory,
        updateHistory,
    }
};