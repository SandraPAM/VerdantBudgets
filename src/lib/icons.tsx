import type { ReactElement } from 'react';
import { ShoppingCart, Home, Lightbulb, Briefcase, Car, Ticket, MoreHorizontal } from 'lucide-react';
import type { Category } from '@/lib/types';

export const categoryIcons: Record<Category, ReactElement> = {
  Groceries: <ShoppingCart className="h-4 w-4" />,
  Rent: <Home className="h-4 w-4" />,
  Utilities: <Lightbulb className="h-4 w-4" />,
  Salary: <Briefcase className="h-4 w-4" />,
  Transportation: <Car className="h-4 w-4" />,
  Entertainment: <Ticket className="h-4 w-4" />,
  Other: <MoreHorizontal className="h-4 w-4" />,
};
