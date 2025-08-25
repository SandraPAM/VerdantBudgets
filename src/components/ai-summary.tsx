'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Wand2, Loader2, Sparkles } from 'lucide-react';
import type { Transaction, Budget } from '@/lib/types';
import { generateSpendingSummary } from '@/ai/flows/generate-spending-summary';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

type AISummaryProps = {
  transactions: Transaction[];
  budgets: Budget[];
  income: number;
};

export function AISummary({ transactions, budgets, income }: AISummaryProps) {
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    setError(null);
    setSummary(null);

    const expenses = transactions
      .filter((t) => t.type === 'expense')
      .map((t) => ({ category: t.category, amount: t.amount }));

    try {
      const result = await generateSpendingSummary({
        income,
        expenses,
        budget: budgets,
      });
      setSummary(result.summary);
    } catch (e) {
      setError('Failed to generate summary. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="bg-gradient-to-br from-primary/10 via-card to-accent/10">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            AI Spending Summary
        </CardTitle>
        <Button size="sm" onClick={handleGenerateSummary} disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Wand2 className="mr-2 h-4 w-4" />
          )}
          Generate
        </Button>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}
        {error && (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
        {summary && <p className="text-sm text-foreground/80 whitespace-pre-wrap">{summary}</p>}
        {!summary && !isLoading && !error && (
          <p className="text-sm text-muted-foreground">
            Click "Generate" to get an AI-powered summary of your spending habits.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
