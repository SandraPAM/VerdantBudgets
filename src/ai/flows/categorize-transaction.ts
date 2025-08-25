'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting transaction categories
 * based on the transaction description.
 *
 * @exports suggestTransactionCategories - A function that takes a transaction description
 *                                and returns a list of suggested categories.
 * @exports SuggestTransactionCategoriesInput - The input type for the suggestTransactionCategories function.
 * @exports SuggestTransactionCategoriesOutput - The output type for the suggestTransactionCategories function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTransactionCategoriesInputSchema = z.object({
  transactionDescription: z
    .string()
    .describe('The description of the transaction.'),
});
export type SuggestTransactionCategoriesInput = z.infer<
  typeof SuggestTransactionCategoriesInputSchema
>;

const SuggestTransactionCategoriesOutputSchema = z.object({
  suggestedCategories: z
    .array(z.string())
    .describe('A list of suggested categories for the transaction.'),
});
export type SuggestTransactionCategoriesOutput = z.infer<
  typeof SuggestTransactionCategoriesOutputSchema
>;

export async function suggestTransactionCategories(
  input: SuggestTransactionCategoriesInput
): Promise<SuggestTransactionCategoriesOutput> {
  return suggestTransactionCategoriesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTransactionCategoriesPrompt',
  input: {schema: SuggestTransactionCategoriesInputSchema},
  output: {schema: SuggestTransactionCategoriesOutputSchema},
  prompt: `You are a personal finance assistant. Given the following transaction description, suggest a list of categories that this transaction could belong to. Only return the categories, one category per line.

Transaction Description: {{{transactionDescription}}}

Categories:`,
});

const suggestTransactionCategoriesFlow = ai.defineFlow(
  {
    name: 'suggestTransactionCategoriesFlow',
    inputSchema: SuggestTransactionCategoriesInputSchema,
    outputSchema: SuggestTransactionCategoriesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
