'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing trading patterns.
 *
 * - analyzeTradingPatterns -  Analyzes trading data to identify patterns.
 * - TradingPatternAnalysisInput - The input type for the analyzeTradingPatterns function.
 * - TradingPatternAnalysisOutput - The return type for the analyzeTradingPatterns function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TradingPatternAnalysisInputSchema = z.object({
  tradingData: z
    .string()
    .describe(
      'A string containing the user historical trading data in a format suitable for analysis, such as a CSV or JSON string.'
    ),
});
export type TradingPatternAnalysisInput = z.infer<typeof TradingPatternAnalysisInputSchema>;

const TradingPatternAnalysisOutputSchema = z.object({
  patterns: z
    .string()
    .describe(
      'A string containing the identified trading patterns and insights derived from the trading data.'
    ),
});
export type TradingPatternAnalysisOutput = z.infer<typeof TradingPatternAnalysisOutputSchema>;

export async function analyzeTradingPatterns(
  input: TradingPatternAnalysisInput
): Promise<TradingPatternAnalysisOutput> {
  return analyzeTradingPatternsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'tradingPatternAnalysisPrompt',
  input: {schema: TradingPatternAnalysisInputSchema},
  output: {schema: TradingPatternAnalysisOutputSchema},
  prompt: `You are an expert financial analyst specializing in cryptocurrency trading.

  Analyze the provided trading data to identify patterns, trends, and insights that can help the user understand their trading habits and improve their decision-making.
  Provide a clear and concise summary of the identified patterns.

  Trading Data: {{{tradingData}}}
  `,
});

const analyzeTradingPatternsFlow = ai.defineFlow(
  {
    name: 'analyzeTradingPatternsFlow',
    inputSchema: TradingPatternAnalysisInputSchema,
    outputSchema: TradingPatternAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
