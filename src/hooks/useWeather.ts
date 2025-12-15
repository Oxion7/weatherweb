import { fetchWeatherData} from "../utils/weatherApi.ts";
import {useQuery} from "@tanstack/react-query";
const STALE_TIME = 15 * 60 * 1000;

export const useWeather = (apiKey: string, lat: number, lon: number) => {
    return useQuery({
        queryKey: ['weather', lat, lon],
        queryFn: () => fetchWeatherData(lat, lon, apiKey),
        enabled: !!apiKey && lat !== undefined && lon !== undefined,
        staleTime: STALE_TIME,
        retry: 2,
        refetchOnWindowFocus: false,
    });
};
