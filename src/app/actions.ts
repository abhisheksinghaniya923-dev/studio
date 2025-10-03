'use server';

import {
  analyzeTradingPatterns,
  type TradingPatternAnalysisInput,
} from '@/ai/flows/trading-pattern-analysis';

export async function getTradingAnalysis(input: TradingPatternAnalysisInput) {
  try {
    const output = await analyzeTradingPatterns(input);
    return output;
  } catch (error) {
    console.error('Error in getTradingAnalysis server action:', error);
    // You can either re-throw the error or return a structured error response
    // For this case, we let the client-side handle the thrown error.
    throw new Error('Failed to analyze trading patterns.');
  }
}
