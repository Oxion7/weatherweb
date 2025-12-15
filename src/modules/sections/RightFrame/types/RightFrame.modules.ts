export type HourlyData = {
    time: string;
    precipication: number;
}
export type CardData = {
    id: number;
    title: string;
    value?: string;
    status?: string;
    description?: string;
    sunrise?: string;
    sunset?: string;
    hourlyData?: HourlyData[];
};