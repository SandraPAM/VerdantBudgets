import type { Transaction, Budget } from '@/lib/types';

export const initialTransactions: Omit<Transaction, 'date'> & { date: string }[] = [
  { id: '1', date: '2024-07-01T00:00:00.000Z', description: 'Monthly Salary', amount: 5000, type: 'income', category: 'Salary' },
  { id: '2', date: '2024-07-01T00:00:00.000Z', description: 'Apartment Rent', amount: 1500, type: 'expense', category: 'Rent' },
  { id: '3', date: '2024-07-03T00:00:00.000Z', description: 'Weekly Groceries', amount: 120, type: 'expense', category: 'Groceries' },
  { id: '4', date: '2024-07-05T00:00:00.000Z', description: 'Electricity Bill', amount: 75, type: 'expense', category: 'Utilities' },
  { id: '5', date: '2024-07-10T00:00:00.000Z', description: 'Movie Night', amount: 40, type: 'expense', category: 'Entertainment' },
  { id: '6', date: '2024-07-12T00:00:00.000Z', description: 'Gas for Car', amount: 50, type: 'expense', category: 'Transportation' },
  { id: '7', date: '2024-07-15T00:00:00.000Z', description: 'Freelance Project', amount: 750, type: 'income', category: 'Salary' },
];

export const initialBudgets: Budget[] = [
  { category: 'Groceries', limit: 400 },
  { category: 'Rent', limit: 1500 },
  { category: 'Utilities', limit: 150 },
  { category: 'Transportation', limit: 200 },
  { category: 'Entertainment', limit: 150 },
  { category: 'Other', limit: 100 },
  { category: 'Salary', limit: 0 },
];
