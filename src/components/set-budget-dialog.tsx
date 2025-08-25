'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { Budget } from '@/lib/types';
import { categories } from '@/lib/types';

type SetBudgetDialogProps = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  budgets: Budget[];
  onSetBudgets: (budgets: Budget[]) => void;
};

export function SetBudgetDialog({ isOpen, setIsOpen, budgets, onSetBudgets }: SetBudgetDialogProps) {
  const [localBudgets, setLocalBudgets] = useState<Record<string, number>>(
    budgets.reduce((acc, b) => ({ ...acc, [b.category]: b.limit }), {})
  );

  const handleBudgetChange = (category: string, value: string) => {
    const amount = parseFloat(value) || 0;
    setLocalBudgets(prev => ({ ...prev, [category]: amount }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newBudgets: Budget[] = Object.entries(localBudgets).map(([category, limit]) => ({
      category: category as any,
      limit,
    }));
    onSetBudgets(newBudgets);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Set Monthly Budgets</DialogTitle>
          <DialogDescription>
            Set your spending limits for each category. These will be used to track your progress.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <ScrollArea className="h-72 pr-6">
            <div className="grid gap-4 py-4">
              {categories.filter(c => c !== 'Salary').map(category => (
                <div key={category} className="grid grid-cols-3 items-center gap-4">
                  <Label htmlFor={`budget-${category}`} className="col-span-1">{category}</Label>
                  <Input
                    id={`budget-${category}`}
                    type="number"
                    value={localBudgets[category] || ''}
                    onChange={(e) => handleBudgetChange(category, e.target.value)}
                    className="col-span-2"
                    placeholder="e.g. 500"
                  />
                </div>
              ))}
            </div>
          </ScrollArea>
          <DialogFooter className="mt-4">
            <Button type="submit">Save Budgets</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
