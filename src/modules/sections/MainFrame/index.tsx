import * as React from "react";
import {LeftFrame} from "../LeftFrame";
import {RightFrame} from "../RightFrame";
import { useWeather } from "../../../hooks/useWeather";
import { useLocation } from "../../../hooks/useLocation";
import { useCityEvents } from "../../../hooks/useCityEvents";
import "./style.scss"

export const MainFrame: React.FC = () => {
    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
    const { coordinates, setCoordinates, loading: locationLoading } = useLocation();
    const [city, setCity] = React.useState<string>("London");

    const {
        data: weather,
        isLoading,
        error,
    } = useWeather(API_KEY,coordinates.latitude, coordinates.longitude);

    const handleCityUpdate = React.useCallback(
        (lat: number, lon: number, cityName: string) => {
            setCoordinates({latitude: lat, longitude: lon});
            setCity(cityName);
        },
        [setCoordinates]
    );

    useCityEvents(API_KEY, handleCityUpdate);

    React.useEffect(() => {
        if (weather?.location?.name) {
            setCity(weather.location.name);
        }
    }, [weather]);

    if (error) {
        return (
            <div className="main-frame">
                <div className="error-message">
                    <p>{error.message}</p>
                    <button onClick={() => window.location.reload()}>Retry</button>
                </div>
            </div>
        );
    }

    const isLeftFrameLoading = isLoading || locationLoading || !weather;

    return (
        <div className="main-frame">
            <LeftFrame weather={weather} city={city} isLoading={isLeftFrameLoading} />
            <RightFrame weather={weather} isLoading={isLeftFrameLoading} />
        </div>
    )
}