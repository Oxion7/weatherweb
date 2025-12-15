export const getAirQualityInfo = (epaIndex?: number) => {
    if (!epaIndex) return { status: "N/A" };

    const statuses = ["Good", "Moderate", "Unhealthy for Sensitive", "Unhealthy", "Very Unhealthy", "Hazardous"];

    return {
        value: epaIndex.toString(),
        status: statuses[epaIndex - 1] || "N/A",
    };
};

export const getUVInfo = (uv?: number) => {
    const uvValue = uv || 0;
    let status = "Low";

    if (uvValue > 10) status = "Extreme";
    else if (uvValue > 7) status = "Very High";
    else if (uvValue > 5) status = "High";
    else if (uvValue > 2) status = "Moderate";

    return {
        value: uvValue.toString(),
        status
    };
};

export const getPressureInfo = (pressureMb?: number) => {
    const pressure = pressureMb || 0;
    let status = "Normal";

    if (pressure < 1000) status = "Low";
    else if (pressure > 1020) status = "High";

    return {
        value: pressure.toString(),
        status,
    };
};