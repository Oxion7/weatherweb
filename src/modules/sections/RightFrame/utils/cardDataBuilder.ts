import type {WeatherData} from "../../../../utils/weatherApi.ts";
import type {CardData} from "../types/RightFrame.modules.ts";
import {getAirQualityInfo, getPressureInfo, getUVInfo} from "./weatherCardUtils.ts";

export const buildCardsData = (weather: WeatherData): CardData[] => {
    const { current, forecast } = weather;
    const forecastDay = forecast?.forecastday?.[0];
    const astro = forecastDay?.astro;
    const hours = forecastDay?.hour || [];

    const getHourlyPrecipitationData = () => {
        const currentDate = new Date();
        const currentHour = currentDate.getHours();
        return hours.slice(currentHour - 3, currentHour + 4).map(hour => ({
            time: hour.time?.split(" ")[1] || "",
            precipication: Math.max(hour.chance_of_rain, hour.chance_of_snow) || 0,
        }));
    };

    return [
        {
            id: 1,
            title: "Air Quality Index",
            ...getAirQualityInfo(current?.air_quality?.["us-epa-index"])
        },
        {
            id: 2,
            title: "UV Index",
            ...getUVInfo(current?.uv)
        },
        {
            id: 3,
            title: "Pressure (hpa)",
            ...getPressureInfo(current?.pressure_mb)
        },
        {
            id: 4,
            title: "Precipitation",
            value: `${current?.precip_mm || 0} mm`,
            hourlyData: getHourlyPrecipitationData()
        },
        {
            id: 5,
            title: "Sunrise & Sunset",
            sunrise: astro?.sunrise || "N/A",
            sunset: astro?.sunset || "N/A"
        },
    ];
};