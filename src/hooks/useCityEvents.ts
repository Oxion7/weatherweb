import { useEffect, useCallback } from "react";
import {useQueryClient} from "@tanstack/react-query";

export const useCityEvents = (apiKey: string, onCityUpdate: (lat: number, lon: number, cityName: string) => void) => {
    const queryClient = useQueryClient();

    const handleCitySelected = useCallback(async (event: CustomEvent) => {
        const { name, country } = event.detail;
        try {
            const response = await fetch(
                `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(name)}`
            );
            const locationData = await response.json();

            if (locationData.location) {
                onCityUpdate(
                    locationData.location.lat,
                    locationData.location.lon,
                    `${name}, ${country}`
                );

                await queryClient.invalidateQueries({queryKey: ['weather']});
            }
        } catch (error) {
            console.error('Error setting city:', error);
        }
    }, [apiKey, onCityUpdate, queryClient]);

    const handleCitySearched = useCallback(async (event: CustomEvent) => {
        const { query } = event.detail;
        try {
            const response = await fetch(
                `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(query)}`
            );
            const locationData = await response.json();

            if (locationData.location) {
                onCityUpdate(
                    locationData.location.lat,
                    locationData.location.lon,
                    locationData.location.name
                );
            }
        } catch (error) {
            console.error('Error searching city:', error);
        }
    }, [apiKey, onCityUpdate]);

    useEffect(() => {
        const citySelectedHandler = (e: Event) => handleCitySelected(e as CustomEvent);
        const citySearchedHandler = (e: Event) => handleCitySearched(e as CustomEvent);

        window.addEventListener('citySelected', citySelectedHandler);
        window.addEventListener('citySearched', citySearchedHandler);

        return () => {
            window.removeEventListener('citySelected', citySelectedHandler);
            window.removeEventListener('citySearched', citySearchedHandler);
        };
    }, [handleCitySelected, handleCitySearched]);
};