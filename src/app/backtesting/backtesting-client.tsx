'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, History, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { AnimatePresence, motion } from 'framer-motion';

import type { Trade } from '@/components/backtesting/trade-history-table';
import BacktestResultsDashboard from '@/components/backtesting/backtest-results-dashboard';
import TradeHistoryTable from '@/components/backtesting/trade-history-table';
import StrategyComparison from '@/components/backtesting/strategy-comparison';
import StrategyVisualizationChart, { type CandlestickDataPoint, type SignalMarker } from '@/components/backtesting/strategy-visualization-chart';


const backtestingSchema = z.object({
  strategy: z.string().min(1, 'Please select a strategy.'),
  symbol: z.string().min(1, 'Stock symbol is required.').toUpperCase(),
  initialCapital: z.coerce.number().min(1, 'Initial capital must be greater than 0.'),
  dateRange: z.object({
    from: z.date({required_error: "Start date is required."}),
    to: z.date({required_error: "End date is required."}),
  }),
});

export type BacktestResults = {
    totalReturn: number;
    winRate: number;
    sharpeRatio: number;
    maxDrawdown: number;
    totalTrades: number;
    profitFactor: number;
    initialCapital: number;
    finalPortfolioValue: number;
    equityCurve: { date: string, portfolio: number, benchmark: number }[];
    trades: Trade[];
    sortinoRatio: number;
    calmarRatio: number;
    avgTradeReturn: number;
    maxConsecutiveLosses: number;
    candlestickData: CandlestickDataPoint[];
    signals: SignalMarker[];
};

const loadingMessages = [
    'Initializing backtest engine...',
    'Fetching historical market data...',
    'Applying trading strategy rules...',
    'Simulating trades and transactions...',
    'Calculating performance metrics...',
    'Generating charts and visualizations...',
];

export default function BacktestingClient() {
    const [isLoading, setIsLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState(loadingMessages[0]);
    const [backtestResults, setBacktestResults] = useState<BacktestResults | null>(null);
    const { toast } = useToast();
    const [hasMounted, setHasMounted] = useState(false);

    const form = useForm<z.infer<typeof backtestingSchema>>({
        resolver: zodResolver(backtestingSchema),
        defaultValues: {
            strategy: 'RSI Momentum Swing',
            symbol: 'AAPL',
            initialCapital: 10000,
            dateRange: {
                from: undefined,
                to: undefined,
            },
        },
    });

    useEffect(() => {
        setHasMounted(true);
        form.setValue('dateRange', {
            from: new Date(new Date().setFullYear(new Date().getFullYear() - 1)),
            to: new Date(),
        });
    }, [form]);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isLoading) {
            let messageIndex = 0;
            setLoadingMessage(loadingMessages[messageIndex]);
            interval = setInterval(() => {
                messageIndex = (messageIndex + 1) % loadingMessages.length;
                setLoadingMessage(loadingMessages[messageIndex]);
            }, 1500);
        }
        return () => clearInterval(interval);
    }, [isLoading]);

    function generateMockData(values: z.infer<typeof backtestingSchema>): BacktestResults {
        const { initialCapital, dateRange } = values;

        const trades: Trade[] = [];
        const equityCurve: { date: string; portfolio: number, benchmark: number }[] = [];
        const drawdownCurve: { date: string; drawdown: number }[] = [];
        
        const candlestickData: CandlestickDataPoint[] = [];
        const signalsForChart: SignalMarker[] = [];

        let cash = initialCapital;
        let shares = 0;
        let portfolioValue = initialCapital;
        let peakPortfolioValue = initialCapital;
        let avgBuyPrice = 0;
        
        let lastClose = Math.random() * 200 + 100;
        const days = Math.max((dateRange.to.getTime() - dateRange.from.getTime()) / (1000 * 3600 * 24), 1);

        let wins = 0;
        let totalProfitLoss = 0;
        let consecutiveLosses = 0;
        let maxConsecutiveLosses = 0;
        let grossProfit = 0;
        let grossLoss = 0;

        let benchmarkValue = initialCapital;

        for (let i = 0; i <= days; i++) {
            const date = new Date(dateRange.from);
            date.setDate(date.getDate() + i);
            const dateString = date.toISOString().split('T')[0];

            // Generate OHLCV data
            const open = parseFloat((lastClose + (Math.random() - 0.5) * 2).toFixed(2));
            let close = parseFloat((open + (Math.random() - 0.5) * 5).toFixed(2));
            if (close < 1) close = 1;
            const high = Math.max(open, close) + Math.random() * 2;
            const low = Math.min(open, close) - Math.random() * 2;
            lastClose = close;

            candlestickData.push({ x: date, y: [open, high, low, close] });
            
            benchmarkValue *= (1 + (Math.random() - 0.45) * 0.007);

            portfolioValue = cash + shares * close;
            if (portfolioValue > peakPortfolioValue) {
                peakPortfolioValue = portfolioValue;
            }

            const drawdown = (peakPortfolioValue - portfolioValue) / peakPortfolioValue;
            drawdownCurve.push({ date: dateString, drawdown: drawdown > 0 ? drawdown : 0 });
            
            const rsi = Math.random() * 100;
            
            if (Math.random() < 0.05) {
                if (rsi < 30 && cash > close) { // Buy condition
                    const quantity = Math.floor((cash * 0.5) / close); // Use 50% of cash
                    if (quantity > 0) {
                        const newAvgBuyPrice = (avgBuyPrice * shares + close * quantity) / (shares + quantity);
                        shares += quantity;
                        avgBuyPrice = newAvgBuyPrice;
                        cash -= quantity * close;
                        portfolioValue = cash + shares * close;
                        trades.push({ date: dateString, action: 'BUY', price: close, quantity, profitLoss: 0, portfolioValue });
                        signalsForChart.push({
                            x: date.getTime(),
                            y: low * 0.98,
                            label: { text: `Buy @ ${close.toFixed(2)}`, borderColor: 'hsl(var(--chart-1))', style: { color: '#fff', background: 'hsl(var(--chart-1))' } },
                            icon: { type: 'triangle', size: 8, fillColor: 'hsl(var(--chart-1))', strokeColor: '#fff' }
                        });
                    }
                } else if (rsi > 70 && shares > 0) { // Sell condition
                    const quantity = shares; // Sell all shares
                    const profitLoss = (close - avgBuyPrice) * quantity;

                    if (profitLoss > 0) {
                        wins++;
                        grossProfit += profitLoss;
                        consecutiveLosses = 0;
                    } else {
                        grossLoss += Math.abs(profitLoss);
                        consecutiveLosses++;
                        if (consecutiveLosses > maxConsecutiveLosses) {
                            maxConsecutiveLosses = consecutiveLosses;
                        }
                    }
                    totalProfitLoss += profitLoss;
                    cash += quantity * close;
                    shares = 0;
                    portfolioValue = cash; // Update portfolio value immediately
                    trades.push({ date: dateString, action: 'SELL', price: close, quantity, profitLoss, portfolioValue });
                    signalsForChart.push({
                        x: date.getTime(),
                        y: high * 1.02,
                        label: { text: `Sell @ ${close.toFixed(2)}`, borderColor: 'hsl(var(--chart-2))', style: { color: '#fff', background: 'hsl(var(--chart-2))' } },
                        icon: { type: 'triangle-down', size: 8, fillColor: 'hsl(var(--chart-2))', strokeColor: '#fff' }
                    });
                }
            }
            
            equityCurve.push({ date: dateString, portfolio: parseFloat(portfolioValue.toFixed(2)), benchmark: parseFloat(benchmarkValue.toFixed(2)) });
        }
        
        const finalPortfolioValue = portfolioValue;
        const totalReturn = ((finalPortfolioValue - initialCapital) / initialCapital) * 100;
        const totalSellTrades = trades.filter(t => t.action === 'SELL').length;
        const winRate = totalSellTrades > 0 ? (wins / totalSellTrades) * 100 : 0;
        const maxDrawdown = Math.max(...drawdownCurve.map(d => d.drawdown));
        
        const sharpeRatio = (totalReturn / 100) / (maxDrawdown * 1.5 + 0.1) * 1.2;
        const sortinoRatio = sharpeRatio * 1.35;
        const calmarRatio = maxDrawdown > 0 ? (totalReturn / 12) / maxDrawdown : 0;
        const avgTradeReturn = totalSellTrades > 0 ? totalProfitLoss / totalSellTrades : 0;
        const profitFactor = grossLoss > 0 ? grossProfit / grossLoss : grossProfit > 0 ? 100 : 0;

        return {
            totalReturn,
            winRate,
            sharpeRatio: isNaN(sharpeRatio) ? 0 : sharpeRatio,
            maxDrawdown: -maxDrawdown,
            totalTrades: trades.length,
            profitFactor: isNaN(profitFactor) ? 0 : profitFactor,
            initialCapital,
            finalPortfolioValue,
            equityCurve,
            trades,
            sortinoRatio: isNaN(sortinoRatio) ? 0 : sortinoRatio,
            calmarRatio: isNaN(calmarRatio) ? 0 : calmarRatio,
            avgTradeReturn,
            maxConsecutiveLosses,
            candlestickData,
            signals: signalsForChart
        };
    }

    function onSubmit(values: z.infer<typeof backtestingSchema>) {
        setIsLoading(true);
        setBacktestResults(null);
        console.log(values);

        setTimeout(() => {
            const results = generateMockData(values);
            setBacktestResults(results);
            setIsLoading(false);
            toast({
                title: 'Backtest Complete',
                description: `Backtest for ${values.symbol} using ${values.strategy} is finished.`,
            });
        }, 5000);
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-3xl font-bold">Backtesting Engine</h1>
                    <p className="text-muted-foreground mt-2">Test your trading strategies against historical market data.</p>
                </div>
                {backtestResults && (
                    <Button variant="outline" onClick={() => setBacktestResults(null)}>
                        Run New Backtest
                    </Button>
                )}
            </div>
            
            <AnimatePresence mode="wait">
                {isLoading ? (
                    <motion.div
                        key="loader"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center justify-center min-h-[500px] space-y-4"
                    >
                        <Loader2 className="h-16 w-16 animate-spin text-primary" />
                        <p className="text-xl font-semibold">Running Backtest...</p>
                        <AnimatePresence mode="wait">
                            <motion.p
                                key={loadingMessage}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="text-muted-foreground"
                            >
                                {loadingMessage}
                            </motion.p>
                        </AnimatePresence>
                    </motion.div>
                ) : backtestResults ? (
                    <motion.div
                        key="results"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-8"
                    >
                        <Card>
                            <CardHeader>
                                <CardTitle>Backtest Results: {form.getValues('strategy')} on {form.getValues('symbol')}</CardTitle>
                                <CardDescription>
                                    Backtesting ({form.getValues('dateRange.from') && format(form.getValues('dateRange.from'), "LLL dd, y")} - {form.getValues('dateRange.to') && format(form.getValues('dateRange.to'), "LLL dd, y")})
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <BacktestResultsDashboard results={backtestResults} />
                            </CardContent>
                        </Card>
                        
                        <StrategyVisualizationChart 
                            symbol={form.getValues('symbol')}
                            candlestickData={backtestResults.candlestickData}
                            signals={backtestResults.signals}
                        />

                        <TradeHistoryTable trades={backtestResults.trades} />
                        
                        <StrategyComparison />

                    </motion.div>
                ) : (
                     <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <Card>
                            <CardHeader>
                                <CardTitle>Run a New Backtest</CardTitle>
                                <CardDescription>Configure the parameters for your backtest.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Form {...form}>
                                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                            <FormField
                                                control={form.control}
                                                name="strategy"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Strategy</FormLabel>
                                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                            <FormControl>
                                                                <SelectTrigger>
                                                                    <SelectValue placeholder="Select a strategy" />
                                                                </SelectTrigger>
                                                            </FormControl>
                                                            <SelectContent>
                                                                <SelectItem value="RSI Momentum Swing">RSI Momentum Swing</SelectItem>
                                                                <SelectItem value="MACD Crossover">MACD Crossover</SelectItem>
                                                                <SelectItem value="SMA Golden Cross">SMA Golden Cross</SelectItem>
                                                                 <SelectItem value="AI Prediction Model">AI Prediction Model</SelectItem>
                                                            </SelectContent>
                                                        </Select>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="symbol"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Stock Symbol</FormLabel>
                                                        <FormControl>
                                                            <Input placeholder="e.g., AAPL" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="initialCapital"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Initial Capital ($)</FormLabel>
                                                        <FormControl>
                                                            <Input type="number" placeholder="e.g., 10000" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="dateRange"
                                                render={({ field }) => (
                                                    <FormItem className="flex flex-col md:col-span-2 lg:col-span-3">
                                                        <FormLabel>Date range</FormLabel>
                                                        <Popover>
                                                            <PopoverTrigger asChild>
                                                                <Button
                                                                    id="date"
                                                                    variant={"outline"}
                                                                    className={cn(
                                                                        "w-full justify-start text-left font-normal",
                                                                        !field.value?.from && "text-muted-foreground"
                                                                    )}
                                                                >
                                                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                                                    {hasMounted && field.value?.from && field.value?.to ? (
                                                                        <>
                                                                            {format(field.value.from, "LLL dd, y")} -{" "}
                                                                            {format(field.value.to, "LLL dd, y")}
                                                                        </>
                                                                    ) : (
                                                                        <span>Pick a date range</span>
                                                                    )}
                                                                </Button>
                                                            </PopoverTrigger>
                                                            <PopoverContent className="w-auto p-0" align="start">
                                                                <Calendar
                                                                    initialFocus
                                                                    mode="range"
                                                                    defaultMonth={field.value?.from}
                                                                    selected={field.value.from && field.value.to ? {from: field.value.from, to: field.value.to} : undefined}
                                                                    onSelect={(range) => field.onChange(range)}
                                                                    numberOfMonths={2}
                                                                />
                                                            </PopoverContent>
                                                        </Popover>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                        <Button type="submit" className="w-full" disabled={isLoading || !hasMounted}>
                                            <History className="mr-2 h-4 w-4" />
                                            Run Backtest
                                        </Button>
                                    </form>
                                </Form>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
