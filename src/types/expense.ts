export type TransactionType = "income" | "expense";
export type Category =
  | "Salary"
  | "Food"
  | "Transport"
  | "Shopping"
  | "Bills"
  | "Other";
export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: Category;
  date: string;
}
export interface ExpenseState {
  transactions: Transaction[];
}
export type ExpenseAction =
  | { type: "ADD_TRANSACTION"; payload: Transaction }
  | { type: "DELETE_TRANSACTION"; payload: string }
  | { type: "EDIT_TRANSACTION"; payload: Transaction };

export type ExpenseContextType = {
  transactions: Transaction[];
  addTransaction: (transaction: Transaction) => void;
};
