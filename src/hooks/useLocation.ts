import {useCallback, useState} from "react";
import {useQuery} from "@tanstack/react-query";

type Coordinates = {
    latitude: number;
    longitude: number;
};
type LocationData = {
    coordinates: Coordinates;
    error: string | null;
    loading: boolean;
    setCoordinates: (coords: Coordinates) => void;
};

const DEFAULT_COORDINATES = { latitude: 51.507222, longitude: -0.1275 }; // London

const getLocation = (): Promise<Coordinates> => {
    return new Promise((resolve) => {
        if (!("geolocation" in navigator)) {
            resolve(DEFAULT_COORDINATES);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                resolve({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                });
            },
            () => {
                resolve(DEFAULT_COORDINATES);
            }
        );
    });
};

export const useLocation = (): LocationData => {
    const [userCoordinates, setUserCoordinates] = useState<Coordinates>(DEFAULT_COORDINATES);

    const { data, isLoading, error } = useQuery({
        queryKey: ['location'],
        queryFn: getLocation,
        staleTime: Infinity,
        retry: false,
    });

    const coordinates = data || DEFAULT_COORDINATES;

    const setCoordinates = useCallback((coords: Coordinates) => {
        setUserCoordinates(coords);
    }, []);

    return {
        coordinates: userCoordinates.latitude !== DEFAULT_COORDINATES.latitude ?
            userCoordinates : coordinates,
        error: error ? error.message : null,
        loading: isLoading,
        setCoordinates,
    };
};