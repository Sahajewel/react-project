import type { ExpenseAction, ExpenseState } from "../types/expense";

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

export default function ExpenseContext() {
  return <div>ExpenseContext</div>;
}
