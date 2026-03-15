'use server';
/**
 * @fileOverview An AI agent for generating stock trading signals.
 *
 * - aiSignalGeneration - A function that handles the AI signal generation process.
 * - AISignalGenerationInput - The input type for the aiSignalGeneration function.
 * - AISignalGenerationOutput - The return type for the aiSignalGeneration function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AISignalGenerationInputSchema = z.object({
  stockSymbol: z.string().describe('The stock ticker symbol (e.g., AAPL, TSLA).'),
  timeframe: z.enum(['1D', '1W', '1M', '3M', '1Y']).describe('The timeframe for the signal generation.'),
  model: z.enum(['XGBoost', 'Gradient Boost', 'LSTM Neural Network', 'Random Forest']).describe('The machine learning model to use for the prediction.'),
});
export type AISignalGenerationInput = z.infer<typeof AISignalGenerationInputSchema>;

const AISignalGenerationOutputSchema = z.object({
  signal: z.enum(['BUY', 'SELL', 'HOLD']).describe('The trading signal for the stock.'),
  confidenceScore: z.number().min(0).max(100).describe('The confidence level of the generated signal, from 0 to 100.'),
  featureImportance: z.object({
    RSI: z.number().min(0).max(100).describe('Relative Strength Index importance score (0-100).'),
    MACD: z.number().min(0).max(100).describe('Moving Average Convergence Divergence importance score (0-100).'),
    Volume: z.number().min(0).max(100).describe('Trading Volume importance score (0-100).'),
    MovingAverage: z.number().min(0).max(100).describe('Moving Average importance score (0-100).'),
    BollingerBands: z.number().min(0).max(100).describe('Bollinger Bands importance score (0-100).'),
    ATR: z.number().min(0).max(100).describe('Average True Range importance score (0-100).'),
  }).describe('Scores indicating the importance of various technical indicators in generating the signal.'),
  modelParameters: z.object({
    accuracy: z.number().min(0).max(100).optional().describe('The accuracy of the model.'),
    trees: z.number().int().positive().optional().describe('The number of trees in the model (for tree-based models).'),
    maxDepth: z.number().int().positive().optional().describe('The maximum depth of the trees (for tree-based models).'),
  }).optional().describe('Parameters of the machine learning model used.'),
});
export type AISignalGenerationOutput = z.infer<typeof AISignalGenerationOutputSchema>;

export async function aiSignalGeneration(input: AISignalGenerationInput): Promise<AISignalGenerationOutput> {
  return aiSignalGenerationFlow(input);
}

const aiSignalGenerationPrompt = ai.definePrompt({
  name: 'aiSignalGenerationPrompt',
  input: {schema: AISignalGenerationInputSchema},
  output: {schema: AISignalGenerationOutputSchema},
  prompt: `You are an expert financial analyst simulating a stock trading signal generator.
Your task is to act as if you are a '{{{model}}}' model and provide a trading signal (BUY, SELL, or HOLD) for a given stock and timeframe.
You also need to provide a confidence score and the importance of various technical indicators.
If the model is a tree-based model like 'Random Forest', 'XGBoost', or 'Gradient Boost', also provide hypothetical model parameters like accuracy, number of trees, and max depth. For other models like 'LSTM Neural Network', you can omit the modelParameters field.

Analyze the hypothetical market data from the perspective of a {{{model}}} model and generate a signal based on its typical trading strategies.
Assign a confidence score from 0 to 100 for the generated signal.
Also, assign an importance score from 0 to 100 for each of the following indicators, representing their hypothetical contribution to the signal:
- Relative Strength Index (RSI)
- Moving Average Convergence Divergence (MACD)
- Trading Volume (Volume)
- Moving Average (MovingAverage)
- Bollinger Bands (BollingerBands)
- Average True Range (ATR)

Stock Symbol: {{{stockSymbol}}}
Timeframe: {{{timeframe}}}
Model: {{{model}}}

Based on this information, provide a JSON output following the specified schema.`,
});

const aiSignalGenerationFlow = ai.defineFlow(
  {
    name: 'aiSignalGenerationFlow',
    inputSchema: AISignalGenerationInputSchema,
    outputSchema: AISignalGenerationOutputSchema,
  },
  async input => {
    const {output} = await aiSignalGenerationPrompt(input);
    return output!;
  }
);
