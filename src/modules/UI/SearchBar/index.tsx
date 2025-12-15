import * as React from "react";
import {useEffect, useRef, useState} from "react";

type Suggestion = {
    id: number;
    name: string;
    country: string;
}

export const SearchBar: React.FC = () => {
    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const searchRef = useRef<HTMLDivElement>(null);

    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

    useEffect(() => {
        if (!query.trim()) {
            setSuggestions([]);
            setError(null);
            return;
        }

        const timer = setTimeout(async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await fetch(
                    `https://api.weatherapi.com/v1/search.json?key=${API_KEY}&q=${query}`
                );

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();

                if (data.error) {
                    setError(data.error.message);
                    setSuggestions([]);
                } else {
                    setSuggestions(data.slice(0, 5));
                }
            } catch (error) {
                console.error('Error fetching suggestions:', error);
                setError("Failed to fetch city suggestions");
                setSuggestions([]);
            }
            setLoading(false);
        }, 300);

        return () => clearTimeout(timer);
    }, [API_KEY, query]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setSuggestions([]);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (city: Suggestion) => {
        setQuery(`${city.name}, ${city.country}`);
        setSuggestions([]);

        const event = new CustomEvent('citySelected', {
            detail: {
                name: city.name,
                country: city.country
            }
        });
        window.dispatchEvent(event);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Escape') {
            setSuggestions([]);
        }
        if (e.key === 'Enter' && query.trim()) {
            setSuggestions([]);
            const event = new CustomEvent('citySearched', {
                detail: { query: query.trim() }
            });
            window.dispatchEvent(event);
        }
    };

    return (
        <div className="search-container" ref={searchRef}>
            <div className="search-box">
                <i className="bi bi-search"></i>
                <input
                    type="text"
                    placeholder="Search city..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="search-input"
                    aria-label="Search city"
                    aria-expanded={suggestions.length > 0}
                />
                {loading && <div className="loader">⌛</div>}
                {query && !loading && (
                    <button
                        className="clear-btn"
                        onClick={() => setQuery('')}
                        aria-label="Clear search"
                    >
                        ×
                    </button>
                )}
            </div>

            {error && (
                <div className="dropdown-error">
                    {error}
                </div>
            )}

            {suggestions.length > 0 && (
                <div className="dropdown" ref={dropdownRef} role="listbox">
                    {suggestions.map((city) => (
                        <div
                            key={city.id}
                            className="dropdown-item"
                            onClick={() => handleSelect(city)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSelect(city);
                            }}
                            role="option"
                            tabIndex={0}
                        >
                            <span className="city-name">{city.name}</span>
                            <span className="city-country">{city.country}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};