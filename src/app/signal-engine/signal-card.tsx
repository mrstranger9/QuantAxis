'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { AISignalGenerationOutput } from "@/ai/flows/ai-signal-generation-flow";
import { Separator } from "@/components/ui/separator";

interface SignalCardProps {
    stockSymbol: string;
    signalOutput: AISignalGenerationOutput;
}

export default function SignalCard({ stockSymbol, signalOutput }: SignalCardProps) {
    const { signal, confidenceScore, modelParameters } = signalOutput;

    const signalInfo = {
        BUY: {
            color: 'text-green-400',
            bgColor: 'bg-green-500/10',
            progressColor: 'bg-green-500',
            description: 'Indicates a potential upward price movement.'
        },
        SELL: {
            color: 'text-red-400',
            bgColor: 'bg-red-500/10',
            progressColor: 'bg-red-500',
            description: 'Indicates a potential downward price movement.'
        },
        HOLD: {
            color: 'text-yellow-400',
            bgColor: 'bg-yellow-500/10',
            progressColor: 'bg-yellow-500',
            description: 'Indicates neutral or sideways market movement.'
        },
    }[signal];


    return (
        <Card className={cn("border-2 flex flex-col", {
            "border-green-500/50": signal === "BUY",
            "border-red-500/50": signal === "SELL",
            "border-yellow-500/50": signal === "HOLD",
        })}>
            <CardHeader>
                <CardDescription>AI Signal for {stockSymbol}</CardDescription>
                <CardTitle className="text-6xl font-bold" style={{ color: `hsl(var(--${signal === 'BUY' ? 'chart-1' : signal === 'SELL' ? 'chart-2' : 'chart-3'}))` }}>
                    {signal}
                </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
                <div className="space-y-2">
                    <div className="flex justify-between items-baseline">
                        <p className="text-sm font-medium">Confidence Score</p>
                        <p className="text-2xl font-semibold">{confidenceScore.toFixed(1)}%</p>
                    </div>
                    <Progress value={confidenceScore} className="h-2 [&>*]:bg-primary" />
                    <p className="text-xs text-muted-foreground pt-2">{signalInfo.description}</p>
                </div>
            </CardContent>
            {modelParameters && (modelParameters.accuracy || modelParameters.trees || modelParameters.maxDepth) && (
                <>
                <Separator />
                <CardFooter className="grid grid-cols-3 gap-4 pt-4 text-center">
                    {modelParameters.accuracy && <div>
                        <p className="text-sm text-muted-foreground">Accuracy</p>
                        <p className="text-lg font-semibold">{modelParameters.accuracy.toFixed(1)}%</p>
                    </div>}
                    {modelParameters.trees && <div>
                        <p className="text-sm text-muted-foreground">Trees</p>
                        <p className="text-lg font-semibold">{modelParameters.trees}</p>
                    </div>}
                    {modelParameters.maxDepth && <div>
                        <p className="text-sm text-muted-foreground">Max Depth</p>
                        <p className="text-lg font-semibold">{modelParameters.maxDepth}</p>
                    </div>}
                </CardFooter>
                </>
            )}
        </Card>
    );
}
