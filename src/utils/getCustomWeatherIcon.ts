export const getCustomWeatherIcon = (conditionText: string, isDay: boolean = true): string => {
    const condition = conditionText.toLowerCase().trim();

    const conditionMapping: Record<string, string> = {
        'clear': isDay ? 'clear_day.svg' : 'clear_night.svg',

        'partly cloudy': 'cloudy.svg',
        'overcast': 'cloudy.svg',

        'light rain': isDay ? 'light_rain_day.svg' : 'light_rain_night.svg',
        'drizzle': isDay ? 'light_rain_day.svg' : 'light_rain_night.svg',
        'light drizzle': isDay ? 'light_rain_day.svg' : 'light_rain_night.svg',
        'rain': 'heavy_rain.svg',
        'moderate rain': 'heavy_rain.svg',
        'heavy rain': 'heavy_rain.svg',
        'torrential rain': 'heavy_rain.svg',

        'heavy snow': 'heavy_rain.svg',

        'windy': isDay ? 'windy_day.svg' : 'windy_night.svg',
        'windy cloud': 'windy_cloudy.svg',

        'thunder': 'thunderstorm.svg',
        'storm': 'thunderstorm.svg',
        'thunderstorm': 'thunderstorm.svg',

        'mist': 'cloudy.svg',
        'fog': 'cloudy.svg',
        'freezing fog': 'cloudy.svg',

        'light freezing rain': 'heavy_rain.svg',
        'freezing rain': 'heavy_rain.svg',
    };

    for (const [key, icon] of Object.entries(conditionMapping)) {
        if (condition === key) {
            return icon;
        }
    }

    const partialMatchOrder = [
        { test: (c: string) => c.includes('snow'), icon: 'heavy_rain.svg' },

        { test: (c: string) => c.includes('freezing'), icon: 'heavy_rain.svg' },

        { test: (c: string) => c.includes('windy') && c.includes('cloud'), icon: 'windy_cloudy.svg' },

        { test: (c: string) => c.includes('windy'), icon: isDay ? 'windy_day.svg' : 'windy_night.svg' },

        { test: (c: string) => c.includes('light') && (c.includes('rain') || c.includes('drizzle')),
            icon: isDay ? 'light_rain_day.svg' : 'light_rain_night.svg' },

        { test: (c: string) => c.includes('rain'), icon: 'heavy_rain.svg' },

        { test: (c: string) => c.includes('thunder') || c.includes('storm'), icon: 'thunderstorm.svg' },

        { test: (c: string) => c.includes('cloud'), icon: 'cloudy.svg' },

        { test: (c: string) => c.includes('fog') || c.includes('mist'), icon: 'cloudy.svg' },

        { test: (c: string) => c.includes('clear') || c.includes('sunny'),
            icon: isDay ? 'clear_day.svg' : 'clear_night.svg' },
    ];

    for (const { test, icon } of partialMatchOrder) {
        if (test(condition)) {
            return icon;
        }
    }

    return 'cloudy.svg';
};

export const getCustomWeatherIconPath = (iconName: string): string => {
    return `src/assets/weatherImages/${iconName}`;
};