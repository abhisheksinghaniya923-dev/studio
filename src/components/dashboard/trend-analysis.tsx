'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Wand2, Loader2 } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { getTradingAnalysis } from '@/app/actions';
import { ScrollArea } from '../ui/scroll-area';

const FormSchema = z.object({
  tradingData: z
    .string()
    .min(50, {
      message: 'Trading data must be at least 50 characters.',
    })
    .max(5000, {
      message: 'Trading data must not be longer than 5000 characters.',
    }),
});

export default function TrendAnalysis() {
  const [analysisResult, setAnalysisResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      tradingData: '',
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsLoading(true);
    setAnalysisResult('');
    try {
      const result = await getTradingAnalysis(data);
      if (result?.patterns) {
        setAnalysisResult(result.patterns);
        toast({
          title: 'Analysis Complete',
          description: 'Trading patterns have been identified.',
        });
      } else {
        throw new Error('No patterns found in the analysis result.');
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'Could not analyze trading data. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Wand2 className="h-6 w-6 text-primary" />
          AI Trend Analysis
        </CardTitle>
        <CardDescription>
          Paste your trading data (e.g., CSV or JSON format) to identify patterns.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4 h-full flex flex-col"
          >
            <FormField
              control={form.control}
              name="tradingData"
              render={({ field }) => (
                <FormItem className="flex-grow flex flex-col">
                  <FormLabel>Trading Data</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., date,pair,type,price,amount,pnl..."
                      className="resize-none flex-grow"
                      {...field}
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Wand2 className="mr-2 h-4 w-4" />
              )}
              Analyze Patterns
            </Button>
          </form>
        </Form>
        {analysisResult && (
          <div className="mt-4 flex-shrink-0">
            <h3 className="font-semibold mb-2">Analysis Results:</h3>
            <ScrollArea className="h-64 rounded-md border p-4 bg-muted/50">
              <pre className="whitespace-pre-wrap text-sm">{analysisResult}</pre>
            </ScrollArea>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
