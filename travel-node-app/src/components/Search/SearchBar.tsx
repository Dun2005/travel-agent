import { useState, useEffect, useRef } from "react";
import "./SearchBar.css";
import "mapbox-gl/dist/mapbox-gl.css";

interface MapboxFeature {
    id: string; // VD: "place.17652"
    text: string; // Tên ngắn (VD: "Hanoi")
    place_name: string; // Tên đầy đủ (VD: "Hanoi, Vietnam")
    center: [number, number]; // Tọa độ [105.854444, 21.02945]
}

interface SearchBarProps {
    onSelection: (lng: number, lat: number) => void;
}

const token = import.meta.env.VITE_MAPBOX_TOKEN;

export const SearchBar = ({ onSelection }: SearchBarProps) => {
    const [query, setQuery] = useState("");
    const [suggestions, setSuggestions] = useState<MapboxFeature[]>([]);

    const fetchSuggestions = async (query) => {
        const params = `access_token=${token}&country=vn&limit=5&autocomplete=true`;

        const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
            query
        )}.json?${params}`;

        try {
            const res = await fetch(url);
            const data = await res.json();

            if (data.features) {
                setSuggestions(data.features);
            }
        } catch (error) {
            console.log(error);
        }
    };

    const handleClear = () => {
        setQuery(""); // Xóa chữ trong ô input
        setSuggestions([]); // Xóa danh sách gợi ý đang hiện
    };

    useEffect(() => {
        if (!query) return;

        const timerID = setTimeout(() => {
            fetchSuggestions(query);
        }, 500);

        return () => {
            clearTimeout(timerID);
        };
    }, [query]);

    return (
        <div className="search-wrapper">
            {/* Thanh Input */}
            <div className="search-input-container">
                <span className="search-icon">🔍</span>
                <input
                    className="search-input"
                    placeholder="Tìm kiếm..."
                    onChange={(e) => {
                        setQuery(e.target.value);
                    }}
                    value={query}
                />
                {query.length > 0 && (
                    <button
                        className="clear-btn"
                        onClick={handleClear}
                        title="Xóa tìm kiếm"
                    >
                        ✕
                    </button>
                )}
            </div>

            {suggestions.length > 0 && (
                <ul className="suggestions-list">
                    {suggestions.map((place) => (
                        <li
                            key={place.id}
                            className="suggestion-item"
                            onClick={() => {
                                onSelection(place.center[0], place.center[1]);
                            }}
                        >
                            <span className="place-name">{place.text}</span>
                            <span className="place-address">
                                {place.place_name}
                            </span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};
