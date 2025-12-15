import * as React from "react";
import type {CardData} from "../types/RightFrame.modules.ts";
import {Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis} from "recharts";

type CardContentProps = {
    card: CardData,
}

export const CardContent: React.FC<CardContentProps> = ({card}) => {
    if (card.id === 4) {
        const data = card.hourlyData?.map(hour => ({
            time: hour.time,
            precipitation: hour.precipication,
        }));
        return (
            <div className="precipitation-card">
                <div className="precip-chart">
                    <ResponsiveContainer width="100%" height={180}>
                        <AreaChart data={data}>
                            <defs>
                                <linearGradient id="precipGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#9ca3af" stopOpacity={0.4}/>
                                    <stop offset="100%" stopColor="#9ca3af" stopOpacity={0}/>
                                </linearGradient>
                            </defs>

                            <CartesianGrid
                                strokeDasharray="4 4"
                                vertical={false}
                                stroke="rgba(255,255,255,0.1)"
                            />

                            <XAxis
                                dataKey="time"
                                tick={{fill: "#9ca3af", fontSize: 12}}
                                axisLine={false}
                                tickLine={false}
                            />

                            <YAxis
                                domain={[0, 100]}
                                tickFormatter={(v) => `${v}%`}
                                tick={{fill: "#9ca3af", fontSize: 12}}
                                axisLine={false}
                                tickLine={false}
                            />

                            <Tooltip
                                formatter={(value) => [`${value}%`, "Precipitation"]}
                                contentStyle={{
                                    backgroundColor: "#111827",
                                    border: "none",
                                    borderRadius: 8,
                                    color: "#fff",
                                }}
                            />

                            <Area
                                type="monotone"
                                dataKey="precipitation"
                                stroke="#d1d5db"
                                strokeWidth={3}
                                fill="url(#precipGradient)"
                                dot={false}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        );
    }
    if (card.id === 5) {
        return (
            <div className="sunrise-sunset">
                <div className="sunrise-sunset-body">
                    <i className="bi bi-sunrise"></i>
                    <div className="sun-time">
                        <div className="time-label">Sunrise</div>
                        <div className="time-value">{card.sunrise}</div>
                    </div>
                </div>
                <div className="sunrise-sunset-body">
                    <i className="bi bi-sunset"></i>
                    <div className="sun-time">
                        <div className="time-label">Sunset</div>
                        <div className="time-value">{card.sunset}</div>
                    </div>
                </div>
            </div>
        );
    }


    return (
        <div className="card-main-value">
            <div className="value">{card.value}</div>
            <div className="status">{card.status}</div>
        </div>
    );
};