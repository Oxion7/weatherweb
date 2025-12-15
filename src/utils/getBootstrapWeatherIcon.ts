export const getBootstrapWeatherIcon = (conditionText: string): string => {
    const condition = conditionText.toLowerCase();

    const conditionMap: Array<[string[], string]> = [
        [['sunny', 'clear'], 'bi bi-sun'],
        [['partly cloudy'], 'bi bi-cloud-sun'],
        [['cloudy', 'overcast'], 'bi bi-cloud'],
        [['rain', 'drizzle'], condition.includes('patchy') || condition.includes('light')
            ? 'bi bi-cloud-drizzle'
            : 'bi bi-cloud-rain'],
        [['thunder', 'storm'], 'bi bi-cloud-lightning-rain'],
        [['snow', 'sleet', 'blizzard'], 'bi bi-snow'],
        [['fog', 'mist', 'haze'], 'bi bi-cloud-fog'],
        [['wind'], 'bi bi-wind'],
        [['ice', 'freezing','snow','sleet'], 'bi bi-thermometer-snow']
    ];

    for (const [keywords, icon] of conditionMap) {
        if (keywords.some(keyword => condition.includes(keyword))) {
            return icon;
        }
    }

    return 'bi bi-cloud';
};