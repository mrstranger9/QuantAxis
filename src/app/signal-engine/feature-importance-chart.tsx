'use client';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import type { AISignalGenerationOutput } from "@/ai/flows/ai-signal-generation-flow";

interface FeatureImportanceChartProps {
    featureImportance: AISignalGenerationOutput['featureImportance'];
}

export default function FeatureImportanceChart({ featureImportance }: FeatureImportanceChartProps) {
    const data = Object.entries(featureImportance)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => a.value - b.value);

    return (
        <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} layout="vertical" margin={{ left: 20 }}>
                    <XAxis type="number" hide />
                    <YAxis 
                        dataKey="name" 
                        type="category" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
                        width={100}
                    />
                     <Tooltip
                        cursor={{ fill: 'hsl(var(--accent))' }}
                        content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                            return (
                            <div className="rounded-lg border bg-background p-2 shadow-sm">
                                <div className="grid grid-cols-2 gap-2">
                                <div className="flex flex-col">
                                    <span className="text-[0.70rem] uppercase text-muted-foreground">
                                    Indicator
                                    </span>
                                    <span className="font-bold text-foreground">
                                    {payload[0].payload.name}
                                    </span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[0.70rem] uppercase text-muted-foreground">
                                    Importance
                                    </span>
                                    <span className="font-bold">
                                    {payload[0].value}%
                                    </span>
                                </div>
                                </div>
                            </div>
                            )
                        }

                        return null
                        }}
                    />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} fill="hsl(var(--primary))" background={{ fill: 'hsl(var(--accent))', radius: 4 }} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
