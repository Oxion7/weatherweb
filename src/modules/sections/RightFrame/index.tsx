import * as React from "react";

import type {WeatherData} from "../../../utils/weatherApi.ts";
import {buildCardsData} from "./utils/cardDataBuilder.ts";
import {CardContent} from "./CardComponent";
import {getDayOfWeek} from "../../../utils/dayOfWeek.ts";
import {getWeatherIconData} from "../LeftFrame/utils/weatherIconUtils.ts";

type RightFrameProps = {
    weather:WeatherData | undefined;
    isLoading: boolean;
}

export const RightFrame = React.memo<RightFrameProps>(({weather, isLoading}) => {
    if (isLoading || !weather) {
        return (
            <div className="right-frame">
                <div className="loading">
                    <div className="spinner"></div>
                    <p>Loading weather data...</p>
                </div>
            </div>
        );
    }

    const cardsDataOverview = buildCardsData(weather);
    return (
        <div className="right-frame">
            <div className="forecast-container">
                <header className="forecast-header">Week</header>

                <div className="forecast-body">
                    {weather.forecast?.forecastday?.map((day, index)=> {

                        const { iconPath, condition } = getWeatherIconData(weather,index);
                        const temperature = Math.round(day.day.avgtemp_c);
                        return(

                        <div className="card" key={index}>
                            <div className="card-header">{getDayOfWeek(new Date().getDay() + index)}</div>
                            <div className="card-body">
                                <img src={iconPath} alt={condition} />
                                <div className="card-temperature">{temperature}°C</div>
                            </div>
                        </div>
                    );
                    })}
                </div>
            </div>
            <div className="overview-container">
                <header className="overview-header">Today's Overview</header>

                <div className="cards-grid">
                    {cardsDataOverview.map((card) => (
                        <div key={card.id} className={`card ${card.id === 4 ? 'wide' : ''}`}>
                            <div className="card-header">
                                {card.title}
                            </div>

                            <div className="card-body">
                                <CardContent card={card} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
});