'use client';

import { useState, useEffect } from 'react';
import type { Transaction, Budget } from '@/lib/types';
import { initialTransactions, initialBudgets } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { PlusCircle, Settings } from 'lucide-react';
import { AddTransactionDialog } from './add-transaction-dialog';
import { SetBudgetDialog } from './set-budget-dialog';
import { TransactionsTable } from './transactions-table';
import { AISummary } from './ai-summary';
import { SummaryCard } from './summary-card';
import { Logo } from './logo';

// Helper to re-create date objects on the client to avoid hydration mismatch
const getInitialTransactions = () => initialTransactions.map(t => ({...t, date: new Date(t.date)}));

export default function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>(getInitialTransactions());
  const [budgets, setBudgets] = useState<Budget[]>(initialBudgets);
  const [isAddTransactionOpen, setAddTransactionOpen] = useState(false);
  const [isSetBudgetOpen, setSetBudgetOpen] = useState(false);

  // This ensures that the transactions state with Date objects is only set on the client,
  // preventing the server/client mismatch.
  useEffect(() => {
    setTransactions(getInitialTransactions());
  }, []);

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const netBalance = totalIncome - totalExpenses;

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    setTransactions((prev) => [
      ...prev,
      { ...transaction, id: crypto.randomUUID() },
    ]);
  };

  const updateBudgets = (newBudgets: Budget[]) => {
    setBudgets(newBudgets);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-10 border-b bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Logo />
          <div className="flex items-center gap-2 sm:gap-4">
            <Button onClick={() => setAddTransactionOpen(true)}>
              <PlusCircle className="mr-0 sm:mr-2 h-4 w-4" /> <span className='hidden sm:inline'>Add Transaction</span>
            </Button>
            <Button variant="outline" onClick={() => setSetBudgetOpen(true)}>
              <Settings className="mr-0 sm:mr-2 h-4 w-4" /> <span className='hidden sm:inline'>Set Budgets</span>
            </Button>
          </div>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-6">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="grid gap-6 md:grid-cols-3">
              <SummaryCard title="Total Income" amount={totalIncome} type="income" />
              <SummaryCard title="Total Expenses" amount={totalExpenses} type="expense" />
              <SummaryCard title="Net Balance" amount={netBalance} type={netBalance >= 0 ? 'income' : 'expense'} />
            </div>
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <TransactionsTable transactions={transactions} />
              </CardContent>
            </Card>
          </div>
          <div className="space-y-6">
            <AISummary transactions={transactions} budgets={budgets} income={totalIncome} />
            <Card>
              <CardHeader>
                <CardTitle>Budgets Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {budgets.filter(b => b.limit > 0).map(budget => {
                     const spent = transactions.filter(t => t.category === budget.category && t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
                     const progressValue = budget.limit > 0 ? (spent / budget.limit) * 100 : 0;
                     return (
                      <div key={budget.category}>
                        <div className="flex justify-between text-sm font-medium mb-1">
                          <span>{budget.category}</span>
                          <span className="text-muted-foreground">
                            {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(spent)} / {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(budget.limit)}
                          </span>
                        </div>
                        <Progress value={progressValue} />
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <AddTransactionDialog
        isOpen={isAddTransactionOpen}
        setIsOpen={setAddTransactionOpen}
        onAddTransaction={addTransaction}
      />
      <SetBudgetDialog
        isOpen={isSetBudgetOpen}
        setIsOpen={setSetBudgetOpen}
        budgets={budgets}
        onSetBudgets={updateBudgets}
      />
    </div>
  );
}
