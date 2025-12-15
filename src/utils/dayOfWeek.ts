const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
export function getDayOfWeek(day: number) {
    return days[day % 7];
}

