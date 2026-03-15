'use client';

import { useTheme } from 'next-themes';
import dynamic from 'next/dynamic';
import { ApexOptions } from 'apexcharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

export type CandlestickDataPoint = {
    x: Date;
    y: [number, number, number, number]; // OHLC
};

export type SignalMarker = {
    x: number; // timestamp
    y: number;
    label: {
        text: string;
        borderColor: string;
        style: {
            color: string;
            background: string;
        };
    };
    icon: {
        type: 'triangle' | 'triangle-down';
        size: number;
        fillColor: string;
        strokeColor: string;
    };
};

interface StrategyVisualizationChartProps {
    symbol: string;
    candlestickData: CandlestickDataPoint[];
    signals: SignalMarker[];
}

export default function StrategyVisualizationChart({ symbol, candlestickData, signals }: StrategyVisualizationChartProps) {
    const { theme } = useTheme();
    const chartTheme = theme === 'dark' ? 'dark' : 'light';

    // This is the data for the brush/scroller chart
    const areaData = candlestickData.map(d => ({
        x: d.x,
        y: d.y[3] // Use closing price for the area chart
    }));
    
    const lastDate = candlestickData.length > 0 ? candlestickData[candlestickData.length - 1].x : new Date();
    const threeMonthsAgo = new Date(lastDate);
    threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);


    const commonOptions: ApexOptions = {
        chart: {
            background: 'transparent',
        },
        theme: {
            mode: chartTheme,
        },
        xaxis: {
            type: 'datetime',
            labels: {
                style: {
                    colors: 'hsl(var(--muted-foreground))'
                }
            },
             axisBorder: {
                show: false,
            },
            axisTicks: {
                color: 'hsl(var(--border))'
            }
        },
        grid: {
            borderColor: 'hsl(var(--border))',
            strokeDashArray: 3,
        },
        tooltip: {
            theme: chartTheme,
            x: {
                format: 'dd MMM yyyy'
            }
        },
    };

    const candleStickChartOptions: ApexOptions = {
        ...commonOptions,
        chart: {
            ...commonOptions.chart,
            id: 'candles-main',
            group: 'strategy-viz',
            height: 400,
            type: 'candlestick',
             toolbar: {
                autoSelected: 'zoom',
                tools: {
                    download: true,
                    selection: false,
                    zoom: true,
                    zoomin: true,
                    zoomout: true,
                    pan: true,
                },
            },
        },
        title: {
            text: `${symbol} Price`,
            align: 'left',
            style: {
                fontSize: '16px',
                color: 'hsl(var(--foreground))'
            }
        },
        xaxis: {
            ...commonOptions.xaxis,
            labels: {
                enabled: false,
            },
            axisTicks: {
                show: false
            },
        },
        yaxis: {
            labels: {
                style: {
                    colors: 'hsl(var(--muted-foreground))'
                },
                formatter: (value) => `$${value.toFixed(2)}`
            },
             axisBorder: {
                show: false,
            },
            tooltip: {
                enabled: true
            },
        },
        plotOptions: {
            candlestick: {
                colors: {
                    upward: 'hsl(var(--chart-1))',
                    downward: 'hsl(var(--chart-2))'
                }
            }
        },
        annotations: {
            points: signals.map(signal => ({
                x: signal.x,
                y: signal.y,
                marker: {
                    size: 8,
                    fillColor: signal.icon.fillColor,
                    strokeColor: signal.icon.strokeColor,
                    shape: signal.icon.type,
                    strokeWidth: 2,
                },
                label: signal.label,
            }))
        }
    };
    
    const scrollerChartOptions: ApexOptions = {
        ...commonOptions,
        chart: {
            id: 'candles-navigator',
            group: 'strategy-viz',
            height: 120,
            type: 'area',
            brush: {
                target: 'candles-main',
                enabled: true,
            },
            selection: {
                enabled: true,
                xaxis: {
                    min: threeMonthsAgo.getTime(),
                    max: lastDate.getTime(),
                },
                fill: {
                    color: 'hsl(var(--primary))',
                    opacity: 0.4,
                },
            },
            toolbar: {
                show: false
            },
        },
        colors: ['hsl(var(--primary))'],
        fill: {
            type: 'gradient',
            gradient: {
                opacityFrom: 0.91,
                opacityTo: 0.1,
            },
        },
        xaxis: {
            ...commonOptions.xaxis,
            tooltip: {
                enabled: true,
            },
        },
        yaxis: {
            tickAmount: 2,
            labels: {
                style: {
                    colors: 'hsl(var(--muted-foreground))'
                },
                formatter: (value) => `$${value.toFixed(0)}`
            },
             axisBorder: {
                show: false,
            },
        },
    };

    const seriesCandles = [{ name: 'Price', data: candlestickData }];
    const seriesScroller = [{ name: 'Price', data: areaData }];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Strategy Visualization - {symbol}</CardTitle>
                <CardDescription>Candlestick chart with timeline scroller.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-0 p-2 pt-0">
                <Chart
                    options={candleStickChartOptions}
                    series={seriesCandles}
                    type="candlestick"
                    height={400}
                />
                 <Chart
                    options={scrollerChartOptions}
                    series={seriesScroller}
                    type="area"
                    height={120}
                />
            </CardContent>
        </Card>
    );
}
