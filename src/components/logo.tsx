import { Landmark } from "lucide-react";

export function Logo() {
  return (
    <div className="flex items-center gap-2" aria-label="Verdant Budgets">
      <Landmark className="h-8 w-8 text-primary" />
      <h1 className="text-2xl font-bold text-primary tracking-tight">Verdant Budgets</h1>
    </div>
  );
}
