import { useEffect, useState } from "react";
import TravelMap from "./components/Map/MapRender";
import { SearchBar } from "./components/Search/SearchBar";
import "./App.css";

function App() {
    const [curPos, setCurPos] = useState<{ lng: Number; lat: Number } | null>(
        null
    );

    const [flyDest, setFlyDest] = useState<{
        lng: Number;
        lat: Number;
        type?: string;
    } | null>(null);

    const handleSelectLocation = (lng: number, lat: number) => {
        setFlyDest({ lng, lat, type: "search" });
    };

    const saveCurPos = (position: any) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        setCurPos({ lng: longitude, lat: latitude });
    };

    const showError = () => {
        console.log("error");
    };

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(saveCurPos, showError);
        } else {
            console.log(showError);
        }
    }, []);
    return (
        <>
            <SearchBar onSelection={handleSelectLocation} />
            <TravelMap destination={flyDest} />;
            <button
                className="my-location-btn"
                aria-label="Đi đến vị trí hiện tại"
                onClick={() => {
                    if (!curPos) return;
                    setFlyDest({ ...curPos, type: "user" });
                }}
            >
                {/* Icon SVG mũi tên định vị */}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#007AFF" /* Màu xanh dương kiểu iOS Maps */
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                        marginTop: "2px",
                        marginLeft: "-2px",
                    }} /* Căn chỉnh icon vào giữa nút cho chuẩn */
                >
                    <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
                </svg>
            </button>
        </>
    );
}

export default App;
