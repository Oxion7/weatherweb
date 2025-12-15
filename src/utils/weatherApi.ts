export interface WeatherData {
    location: {
        name: string;
        region: string;
        country: string;
        lat: number;
        lon: number;
        localtime: string;
    };
    current: {
        temp_c: number;
        temp_f: number;
        condition: {
            text: string;
            icon: string;
        };
        humidity: number;
        wind_kph: number;
        wind_dir: string;
        pressure_mb: number;
        feelslike_c: number;
        precip_mm: number;
        uv: number;
        air_quality?: {
            co: number;
            no2: number;
            o3: number;
            so2: number;
            pm2_5: number;
            pm10: number;
            "us-epa-index": number;
            "gb-defra-index": number;
        };
        last_updated: string;
    };
    forecast?: {
        forecastday: Array<{
            date: string;
            day: {
                maxtemp_c: number;
                mintemp_c: number;
                avgtemp_c: number;
                maxwind_kph: number;
                totalprecip_mm: number;
                avgvis_km: number;
                avghumidity: number;
                condition: {
                    text: string;
                    icon: string;
                };
                uv: number;
            };
            astro: {
                sunrise: string;
                sunset: string;
                is_sun_up: number;
            };
            hour: Array<{
                time: string;
                chance_of_rain: number;
                chance_of_snow: number
            }>
            condition: {
                text: string;
                icon: string;
            };
        }>;
    };
}

export const fetchWeatherData = async (
    latitude: number,
    longitude: number,
    apiKey: string
): Promise<WeatherData> => {
    const response = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${latitude},${longitude}&days=7&aqi=yes`
    );

    if (!response.ok) {
        throw new Error('Failed to fetch weather data');
    }

    return response.json();
};
