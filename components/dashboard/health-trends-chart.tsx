'use client';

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
    if (!data || data.length === 0) {
        return (
            <Card className="h-96 flex items-center justify-center text-neutral-400">
                <p>No data available for trends.</p>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Health Trends</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                            data={data}
                            margin={{
                                top: 5,
                                right: 10,
                                left: -20,
                                bottom: 5,
                            }}
                        >
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E5E5" />
                            <XAxis
                                dataKey="date"
                                tick={{ fontSize: 12, fill: '#737373' }}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                domain={[0, 5]}
                                ticks={[1, 2, 3, 4, 5]}
                                tick={{ fontSize: 12, fill: '#737373' }}
                                tickLine={false}
                                axisLine={false}
                            />
                            <Tooltip
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                labelStyle={{ fontWeight: 600, color: '#171717', marginBottom: '4px' }}
                            />
                            <Legend wrapperStyle={{ paddingTop: '10px' }} />

                            <Line
                                type="monotone"
                                dataKey="sleep_quality"
                                name="Sleep"
                                stroke="#3B82F6" // Blue
                                strokeWidth={2}
                                dot={{ r: 4, fill: '#3B82F6' }}
                                activeDot={{ r: 6 }}
                                connectNulls
                            />
                            <Line
                                type="monotone"
                                dataKey="energy_level"
                                name="Energy"
                                stroke="#F59E0B" // Amber
                                strokeWidth={2}
                                dot={{ r: 4, fill: '#F59E0B' }}
                                activeDot={{ r: 6 }}
                                connectNulls
                            />
                            <Line
                                type="monotone"
                                dataKey="overall_pain"
                                name="Pain"
                                stroke="#EF4444" // Red
                                strokeWidth={2}
                                dot={{ r: 4, fill: '#EF4444' }}
                                activeDot={{ r: 6 }}
                                connectNulls
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
