'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  aiSignalGeneration,
  type AISignalGenerationOutput,
} from '@/ai/flows/ai-signal-generation-flow';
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
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import SignalCard from './signal-card';
import FeatureImportanceChart from './feature-importance-chart';
import { AnimatePresence, motion } from 'framer-motion';

const formSchema = z.object({
    stockSymbol: z.string().min(1, 'Stock symbol is required.').toUpperCase(),
    timeframe: z.enum(['1D', '1W', '1M', '3M', '1Y']),
    model: z.enum(['XGBoost', 'Gradient Boost', 'LSTM Neural Network', 'Random Forest']),
});

const modelOptions = ['XGBoost', 'Gradient Boost', 'LSTM Neural Network', 'Random Forest'];

export default function SignalEngineClient() {
    const [isLoading, setIsLoading] = useState(false);
    const [signalOutput, setSignalOutput] = useState<AISignalGenerationOutput | null>(null);
    const { toast } = useToast();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            stockSymbol: '',
            timeframe: '1D',
            model: 'Random Forest',
        },
    });

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setIsLoading(true);
        setSignalOutput(null);
        try {
            const result = await aiSignalGeneration(values);
            setSignalOutput(result);
        } catch (error) {
            console.error('Error generating signal:', error);
            toast({
                variant: 'destructive',
                title: 'Error Generating Signal',
                description: 'There was a problem generating the trading signal. Please try again.',
            });
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle>Signal Generation</CardTitle>
                        <CardDescription>Configure your signal parameters.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <FormField
                                    control={form.control}
                                    name="stockSymbol"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Stock Symbol</FormLabel>
                                            <FormControl>
                                                <Input placeholder="e.g., AAPL, TSLA" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="timeframe"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Timeframe</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select a timeframe" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    {['1D', '1W', '1M', '3M', '1Y'].map(tf => (
                                                        <SelectItem key={tf} value={tf}>{tf}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="model"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Prediction Model</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select a model" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    {modelOptions.map(model => (
                                                        <SelectItem key={model} value={model}>{model}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <Button type="submit" className="w-full" disabled={isLoading}>
                                    {isLoading ? (
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    ) : (
                                        <Sparkles className="mr-2 h-4 w-4" />
                                    )}
                                    Generate Signal
                                </Button>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-2">
                <AnimatePresence>
                {isLoading && (
                     <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex flex-col items-center justify-center h-full min-h-[400px]">
                        <Loader2 className="h-16 w-16 animate-spin text-primary" />
                        <p className="mt-4 text-muted-foreground">Generating AI Signal...</p>
                    </motion.div>
                )}
                {signalOutput && (
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-8">
                        <SignalCard stockSymbol={form.getValues('stockSymbol')} signalOutput={signalOutput} />
                        <Card>
                            <CardHeader>
                                <CardTitle>Feature Importance</CardTitle>
                                <CardDescription>Contribution of technical indicators to the signal.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <FeatureImportanceChart featureImportance={signalOutput.featureImportance} />
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
                 {!isLoading && !signalOutput && (
                    <div className="flex flex-col items-center justify-center h-full min-h-[400px] border-2 border-dashed rounded-lg">
                        <Sparkles className="h-16 w-16 text-muted-foreground/50" />
                        <p className="mt-4 text-muted-foreground">Your AI-generated signal will appear here.</p>
                    </div>
                )}
                </AnimatePresence>
            </div>
        </div>
    );
}
