import * as React from "react";
import { SearchBar } from "../../UI/SearchBar";
import { getDayOfWeek } from "../../../utils/dayOfWeek.ts";
import type { WeatherData } from "../../../utils/weatherApi.ts";
import { getWeatherIconData } from "./utils/weatherIconUtils.ts";
import {getBootstrapWeatherIcon} from "../../../utils/getBootstrapWeatherIcon.ts";

type LeftFrameProps = {
    weather: WeatherData | undefined;
    city: string;
    isLoading: boolean;
};



export const LeftFrame= React.memo<LeftFrameProps>(({ weather, city, isLoading = false }) => {
    if (isLoading || !weather) {
        return (
            <div className="left-frame">
                <SearchBar />
                <div className="loading">
                    <div className="spinner"></div>
                    <p>Loading weather data...</p>
                </div>
            </div>
        );
    }

    const currentDay = getDayOfWeek(new Date().getDay());
    const { iconPath, condition } = getWeatherIconData(weather, 0);
    const weatherIconClass = getBootstrapWeatherIcon(condition);
    const { maxTemp, minTemp } = getTemperatureData(weather);
    const humidity = weather?.current.humidity || 0;
    const wind = weather?.current.wind_kph || 0;


    return (
        <div className="left-frame">
            <SearchBar />

            <div className="main-info-container">
                <div className="main-info-weather">
                    <img src={iconPath} alt={condition} />
                    <div className="main-info-temperature">{Math.round(weather?.current.temp_c || 0)}°C</div>
                </div>

                <div className="main-info-bottom">
                    <div className="main-info-location">{city}</div>
                    <div className="main-info-day">{currentDay}</div>
                </div>
            </div>

            <div className="minor-info-container">
                <div className="minor-info">
                    <i className={weatherIconClass} />
                    <div className="minor-info-condition">{condition}</div>
                </div>
                <div className="minor-info">
                    <i className="bi bi-thermometer-snow" />
                    <div className="minor-info-condition">Min Temperature - {minTemp ?? "N/A"}°C</div>
                </div>
                <div className="minor-info">
                    <i className="bi bi-thermometer-sun" />
                    <div className="minor-info-condition">Max Temperature - {maxTemp ?? "N/A"}°C</div>
                </div>
            </div>

            <div className="additional-info-container">
                <div className="additional-info">
                    <i className="bi bi-water"></i>
                    <div className="additional-info-condition">
                        <div className="additional-info-condition-data">{humidity}%</div>
                        <div className="additional-info-condition-text">Humidity</div>
                    </div>
                </div>
                <div className="additional-info">
                    <i className="bi bi-wind"></i>
                    <div className="additional-info-condition">
                        <div className="additional-info-condition-data">{wind}km/h</div>
                        <div className="additional-info-condition-text">Wind Speed</div>
                    </div>
                </div>
            </div>
        </div>
    );
});

const getTemperatureData = (weather: WeatherData | null) => {
    const todayForecast = weather?.forecast?.forecastday?.[0]?.day || null;
    return {
        maxTemp: todayForecast ? Math.round(todayForecast.maxtemp_c) : null,
        minTemp: todayForecast ? Math.round(todayForecast.mintemp_c) : null,
    };
};