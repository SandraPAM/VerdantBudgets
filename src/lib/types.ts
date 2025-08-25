export type Transaction = {
  id: string;
  date: Date;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: Category;
};

export type Category = 
  | 'Groceries'
  | 'Rent'
  | 'Utilities'
  | 'Salary'
  | 'Transportation'
  | 'Entertainment'
  | 'Other';

export const categories: Category[] = [
  'Groceries',
  'Rent',
  'Utilities',
  'Salary',
  'Transportation',
  'Entertainment',
  'Other',
];

export type Budget = {
  category: Category;
  limit: number;
};
