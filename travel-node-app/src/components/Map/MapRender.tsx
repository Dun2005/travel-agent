import { useState, useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

const accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

interface TravelMapProps {
    destination?: { lng: number; lat: number; type?: string } | null;
}

function TravelMap({ destination }: TravelMapProps) {
    const mapContainerRef = useRef<HTMLDivElement>(null);
    const mapRef = useRef<mapboxgl.Map | null | undefined>(null);
    const [, setMapLoaded] = useState(false);
    const destMarkerRef = useRef<mapboxgl.Marker | null>(null);
    const curMarkerRef = useRef<mapboxgl.Marker | null>(null);

    useEffect(() => {
        mapboxgl.accessToken = accessToken;

        if (mapRef.current) return;

        mapRef.current = new mapboxgl.Map({
            container: mapContainerRef.current,
            style: "mapbox://styles/mapbox/streets-v12",
            center: [106.76471, 10.87586],
            zoom: 12,
        });

        mapRef.current.on("load", () => {
            setMapLoaded(true);
        });

        return () => {
            mapRef.current?.remove();
            mapRef.current = null;
        };
    }, []);

    useEffect(() => {
        if (!mapRef.current || !destination) return;

        mapRef.current.flyTo({
            center: [destination.lng, destination.lat],
            essential: true,
            zoom: 12,
        });

        if (destination.type == "user") {
            if (curMarkerRef.current) {
                curMarkerRef.current.remove();
            }

            const el = document.createElement("div");
            el.className = "google-map-dot";

            const newMarker = new mapboxgl.Marker(el)
                .setLngLat([destination.lng, destination.lat])
                .addTo(mapRef.current);
            curMarkerRef.current = newMarker;
        } else {
            if (destMarkerRef.current) {
                destMarkerRef.current.remove();
            }

            const newMarker = new mapboxgl.Marker({ color: "red" })
                .setLngLat([destination.lng, destination.lat])
                .addTo(mapRef.current);

            destMarkerRef.current = newMarker;
        }
    }, [destination]);

    return (
        <>
            <div
                ref={mapContainerRef}
                id="map-container"
                style={{ width: "100%", height: "100vh" }}
            />
        </>
    );
}

export default TravelMap;
