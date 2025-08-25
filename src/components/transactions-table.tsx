import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { Transaction } from "@/lib/types";
import { categoryIcons } from "@/lib/icons";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

type TransactionsTableProps = {
  transactions: Transaction[];
};

export function TransactionsTable({ transactions }: TransactionsTableProps) {
  const sortedTransactions = [...transactions].sort((a, b) => b.date.getTime() - a.date.getTime());

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Date</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Category</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sortedTransactions.length > 0 ? (
          sortedTransactions.map((transaction) => (
            <TableRow key={transaction.id}>
              <TableCell className="hidden md:table-cell">{format(transaction.date, 'MMM d, yyyy')}</TableCell>
              <TableCell className="md:hidden">{format(transaction.date, 'MM/dd/yy')}</TableCell>
              <TableCell className="font-medium">{transaction.description}</TableCell>
              <TableCell>
                <Badge variant="outline" className="flex w-fit items-center gap-2 py-1">
                  {categoryIcons[transaction.category]}
                  <span className="hidden sm:inline">{transaction.category}</span>
                </Badge>
              </TableCell>
              <TableCell
                className={cn(
                  "text-right font-semibold",
                  transaction.type === 'income' ? 'text-primary' : 'text-foreground'
                )}
              >
                {transaction.type === 'income' ? '+' : '-'}
                {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(transaction.amount)}
              </TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={4} className="h-24 text-center">
              No transactions yet.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
