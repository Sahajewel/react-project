import { useEffect, useMemo, useReducer, type ReactNode } from "react";

import type {
  Transaction,
  ExpenseState,
  ExpenseAction,
} from "../types/expense";
import { ExpenseContext } from "./Expense";

const initialState: ExpenseState = {
  transactions: [],
};

function expenseReducer(
  state: ExpenseState,
  action: ExpenseAction,
): ExpenseState {
  switch (action.type) {
    case "ADD_TRANSACTION":
      return {
        ...state,
        transactions: [...state.transactions, action.payload],
      };

    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter(
          (item) => item.id !== action.payload,
        ),
      };

    case "EDIT_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.map((item) =>
          item.id === action.payload.id ? action.payload : item,
        ),
      };

    default:
      return state;
  }
}

export type ExpenseContextType = {
  transactions: Transaction[];
  addTransaction: (transaction: Transaction) => void;
  deleteTransaction: (id: string) => void;
  editTransaction: (transaction: Transaction) => void;
  totalIncome: number;
  totalExpense: number;
  balance: number;
};

export function ExpenseProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(expenseReducer, initialState);

  // Save transactions in LocalStorage
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(state.transactions));
  }, [state.transactions]);

  const addTransaction = (transaction: Transaction) => {
    dispatch({ type: "ADD_TRANSACTION", payload: transaction });
  };

  const deleteTransaction = (id: string) => {
    dispatch({ type: "DELETE_TRANSACTION", payload: id });
  };

  const editTransaction = (transaction: Transaction) => {
    dispatch({ type: "EDIT_TRANSACTION", payload: transaction });
  };

  const totalIncome = useMemo(
    () =>
      state.transactions
        .filter((item) => item.type === "income")
        .reduce((total, item) => total + item.amount, 0),
    [state.transactions],
  );

  const totalExpense = useMemo(
    () =>
      state.transactions
        .filter((item) => item.type === "expense")
        .reduce((total, item) => total + item.amount, 0),
    [state.transactions],
  );

  const balance = totalIncome - totalExpense;

  return (
    <ExpenseContext.Provider
      value={{
        transactions: state.transactions,
        addTransaction,
        deleteTransaction,
        editTransaction,
        totalIncome,
        totalExpense,
        balance,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}
