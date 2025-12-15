import { getCustomWeatherIcon, getCustomWeatherIconPath } from "../../../../utils/getCustomWeatherIcon.ts";
import type {WeatherData} from "../../../../utils/weatherApi.ts";

export const getWeatherIconData = (weather: WeatherData, day:number) => {

    const condition = weather?.forecast?.forecastday[day].day.condition?.text || "";
    const iconName = getCustomWeatherIcon(condition);
    const iconPath = getCustomWeatherIconPath(iconName);

    return { iconPath, condition };
};