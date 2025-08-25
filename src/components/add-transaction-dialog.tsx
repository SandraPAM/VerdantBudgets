'use client';

import { useState, useEffect } from 'react';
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
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { CalendarIcon, Loader2, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import type { Transaction, Category } from '@/lib/types';
import { categories } from '@/lib/types';
import { suggestTransactionCategories } from '@/ai/flows/categorize-transaction';
import { useToast } from "@/hooks/use-toast"


type AddTransactionDialogProps = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onAddTransaction: (transaction: Omit<Transaction, 'id'>) => void;
};

export function AddTransactionDialog({ isOpen, setIsOpen, onAddTransaction }: AddTransactionDialogProps) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [category, setCategory] = useState<Category | ''>('');
  const [suggestedCategories, setSuggestedCategories] = useState<string[]>([]);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (!isOpen) {
      // Reset form when dialog closes
      setDescription('');
      setAmount('');
      setDate(new Date());
      setType('expense');
      setCategory('');
      setSuggestedCategories([]);
    }
  }, [isOpen]);

  const handleSuggestCategories = async () => {
    if (!description) return;
    setIsSuggesting(true);
    setSuggestedCategories([]);
    try {
      const result = await suggestTransactionCategories({ transactionDescription: description });
      // Filter suggestions to only include valid categories
      const validSuggestions = result.suggestedCategories.filter(s => categories.includes(s as Category));
      setSuggestedCategories(validSuggestions);
    } catch (error) {
      console.error("Failed to suggest categories:", error);
      toast({
        title: "AI Error",
        description: "Could not fetch category suggestions.",
        variant: "destructive",
      })
    } finally {
      setIsSuggesting(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount || !date || !category) {
       toast({
        title: "Missing fields",
        description: "Please fill out all fields to add a transaction.",
        variant: "destructive",
      })
      return;
    }
    onAddTransaction({
      description,
      amount: parseFloat(amount),
      date,
      type,
      category,
    });
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Transaction</DialogTitle>
          <DialogDescription>
            Enter the details of your transaction below. Get AI suggestions for categories by typing a description.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                onBlur={handleSuggestCategories}
                placeholder="e.g., Coffee with friends"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <Input
                id="amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="e.g., 15.50"
              />
            </div>
            <div className="space-y-2">
              <Label>Type</Label>
              <RadioGroup
                defaultValue="expense"
                className="flex gap-4"
                onValueChange={(value: 'income' | 'expense') => setType(value)}
                value={type}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="income" id="r-income" />
                  <Label htmlFor="r-income">Income</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="expense" id="r-expense" />
                  <Label htmlFor="r-expense">Expense</Label>
                </div>
              </RadioGroup>
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
                <Select onValueChange={(value: Category) => setCategory(value)} value={category}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {(isSuggesting || suggestedCategories.length > 0) && (
                  <div className="mt-2 flex flex-wrap gap-2 items-center">
                    <Sparkles className="h-4 w-4 text-primary mr-1"/>
                    <span className="text-xs text-muted-foreground">Suggestions:</span>
                    {isSuggesting && <Loader2 className="h-4 w-4 animate-spin" />}
                    {suggestedCategories.map((suggestion) => (
                      <Button
                        key={suggestion}
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setCategory(suggestion as Category)}
                        className="text-xs h-auto py-1 px-2"
                      >
                        {suggestion}
                      </Button>
                    ))}
                  </div>
                )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    id="date"
                    variant="outline"
                    className={cn(
                      'w-full justify-start text-left font-normal',
                      !date && 'text-muted-foreground'
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, 'PPP') : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                </PopoverContent>
              </Popover>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Add Transaction</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
