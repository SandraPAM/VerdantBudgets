import type { Transaction, Budget } from '@/lib/types';

export const initialTransactions: Transaction[] = [
  { id: '1', date: new Date('2024-07-01'), description: 'Monthly Salary', amount: 5000, type: 'income', category: 'Salary' },
  { id: '2', date: new Date('2024-07-01'), description: 'Apartment Rent', amount: 1500, type: 'expense', category: 'Rent' },
  { id: '3', date: new Date('2024-07-03'), description: 'Weekly Groceries', amount: 120, type: 'expense', category: 'Groceries' },
  { id: '4', date: new Date('2024-07-05'), description: 'Electricity Bill', amount: 75, type: 'expense', category: 'Utilities' },
  { id: '5', date: new Date('2024-07-10'), description: 'Movie Night', amount: 40, type: 'expense', category: 'Entertainment' },
  { id: '6', date: new Date('2024-07-12'), description: 'Gas for Car', amount: 50, type: 'expense', category: 'Transportation' },
  { id: '7', date: new Date('2024-07-15'), description: 'Freelance Project', amount: 750, type: 'income', category: 'Salary' },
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
