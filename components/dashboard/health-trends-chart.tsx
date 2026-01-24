'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface HealthTrendsChartProps {
    data: {
        date: string;
        sleep_quality: number | null;
        energy_level: number | null;
        overall_pain: number | null;
    }[];
}

export default function HealthTrendsChart({ data }: HealthTrendsChartProps) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!data || data.length === 0) {
        return (
            <Card className="h-96 flex items-center justify-center text-neutral-400">
                <p>No data available for trends.</p>
            </Card>
        );
    }

    return (
        <Card className="glass dark:glass-dark border-neutral-500/10 overflow-hidden">
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-bold uppercase tracking-widest text-neutral-500" data-testid="trends-chart-title">Longitudinal Trends</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[280px] w-full">
                    {!mounted ? (
                        <div className="w-full h-full bg-neutral-100/50 animate-pulse rounded-xl" />
                    ) : (
                        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                            <LineChart
                                data={data}
                                margin={{
                                    top: 5,
                                    right: 10,
                                    left: -25,
                                    bottom: 5,
                                }}
                            >
                                <CartesianGrid strokeDasharray="3 3" vertical={false} strokeOpacity={0.1} />
                                <XAxis
                                    dataKey="date"
                                    tick={{ fontSize: 10, fill: '#888', fontWeight: 600 }}
                                    tickLine={false}
                                    axisLine={false}
                                    dy={10}
                                />
                                <YAxis
                                    domain={[0, 5]}
                                    ticks={[1, 2, 3, 4, 5]}
                                    tick={{ fontSize: 10, fill: '#888', fontWeight: 600 }}
                                    tickLine={false}
                                    axisLine={false}
                                    dx={-5}
                                />
                                <Tooltip
                                    contentStyle={{
                                        borderRadius: '16px',
                                        border: 'none',
                                        boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                                        background: 'rgba(255, 255, 255, 0.9)',
                                        backdropFilter: 'blur(8px)',
                                        padding: '12px'
                                    }}
                                    itemStyle={{ fontSize: '12px', fontWeight: 600, padding: '2px 0' }}
                                />
                                <Legend
                                    iconType="circle"
                                    wrapperStyle={{ paddingTop: '25px', fontSize: '10px', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}
                                />

                                <Line
                                    type="monotone"
                                    dataKey="sleep_quality"
                                    name="Sleep"
                                    stroke="#10b981" // Emerald
                                    strokeWidth={4}
                                    dot={false}
                                    activeDot={{ r: 6, strokeWidth: 0 }}
                                    connectNulls
                                />
                                <Line
                                    type="monotone"
                                    dataKey="energy_level"
                                    name="Energy"
                                    stroke="#6366f1" // Indigo
                                    strokeWidth={4}
                                    dot={false}
                                    activeDot={{ r: 6, strokeWidth: 0 }}
                                    connectNulls
                                />
                                <Line
                                    type="monotone"
                                    dataKey="overall_pain"
                                    name="Pain"
                                    stroke="#ef4444" // Red
                                    strokeWidth={4}
                                    dot={false}
                                    activeDot={{ r: 6, strokeWidth: 0 }}
                                    connectNulls
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
