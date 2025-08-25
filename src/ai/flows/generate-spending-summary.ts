'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a summary of a user's spending habits and budget status.
 *
 * - generateSpendingSummary -  A function that takes income, expenses, and budget information to produce a spending summary.
 * - GenerateSpendingSummaryInput - The input type for the generateSpendingSummary function.
 * - GenerateSpendingSummaryOutput - The return type for the generateSpendingSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSpendingSummaryInputSchema = z.object({
  income: z.number().describe('The total income for the month.'),
  expenses: z.array(
    z.object({
      category: z.string().describe('The category of the expense.'),
      amount: z.number().describe('The amount spent in this category.'),
    })
  ).describe('A list of expenses, including the category and amount for each expense.'),
  budget: z.array(
    z.object({
      category: z.string().describe('The category of the budget.'),
      limit: z.number().describe('The budget limit for this category.'),
    })
  ).describe('A list of budget limits, including the category and limit for each category.'),
});
export type GenerateSpendingSummaryInput = z.infer<typeof GenerateSpendingSummaryInputSchema>;

const GenerateSpendingSummaryOutputSchema = z.object({
  summary: z.string().describe('A summary of the user\'s spending habits and how well they are sticking to their budget.'),
});
export type GenerateSpendingSummaryOutput = z.infer<typeof GenerateSpendingSummaryOutputSchema>;

export async function generateSpendingSummary(input: GenerateSpendingSummaryInput): Promise<GenerateSpendingSummaryOutput> {
  return generateSpendingSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSpendingSummaryPrompt',
  input: {schema: GenerateSpendingSummaryInputSchema},
  output: {schema: GenerateSpendingSummaryOutputSchema},
  prompt: `You are a personal finance advisor. Analyze the user's income, expenses, and budget to provide a summary of their financial status this month.

Income: {{{income}}}

Expenses:
{{#each expenses}}
  - Category: {{{category}}}, Amount: {{{amount}}}
{{/each}}

Budget:
{{#each budget}}
  - Category: {{{category}}}, Limit: {{{limit}}}
{{/each}}

Provide a concise summary of their spending habits and how well they are sticking to their budget. Include suggestions for improvement if necessary.
`,
});

const generateSpendingSummaryFlow = ai.defineFlow(
  {
    name: 'generateSpendingSummaryFlow',
    inputSchema: GenerateSpendingSummaryInputSchema,
    outputSchema: GenerateSpendingSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

