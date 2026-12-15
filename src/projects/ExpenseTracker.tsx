import { useState } from "react";
import { useExpenses } from "../hooks/useExpense";
import type { Category, Transaction, TransactionType } from "../types/expense";
import { motion, AnimatePresence } from "motion/react";

const categories: Category[] = [
  "Bills",
  "Food",
  "Salary",
  "Shopping",
  "Transport",
  "Other",
];

export default function ExpenseTracker() {
  const {
    transactions,
    addTransaction,
    deleteTransaction,
    totalExpense,
    totalIncome,
    balance,
  } = useExpenses();
  const [title, setTitle] = useState("");
  const [amount, setAmounr] = useState("");
  const [type, setType] = useState<TransactionType>("expense");
  const [category, setCategory] = useState<Category>("Food");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title.trim() || !amount || Number(amount) <= 0) return;

    const newTransaction: Transaction = {
      id: crypto.randomUUID(),
      title: title.trim(),
      amount: Number(amount),
      type,
      category,
      date: new Date().toISOString(),
    };
    addTransaction(newTransaction);
    setTitle("");
    setAmounr("");
  };
  return (
    <main className="bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center text-3xl font-bold text-slate-100"
        >
          My Expense Tracker
        </motion.h1>
        {/* summary cards */}
        <div className="mb-8 grid gap-4 md: grid-cols-3">
          {[
            {
              label: "Total Income",
              value: totalIncome,
              color: "text-green-600",
            },
            {
              label: "Total Expense",
              value: totalExpense,
              color: "text-red-500",
            },
            { label: "Balance", value: balance, color: "text-blue-600" },
          ].map((card, index) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index - 0.1 }}
              className="rounded-xl bg-white p-6 shadow"
            >
              <p className="text-sm text-slate-500">{card.label}</p>
              <p className={`mt-3 text-2xl font-bold ${card.color}`}>
                ￥{card.value.toLocaleString("ja-jp")}
              </p>
            </motion.div>
          ))}
        </div>
        {/* add transaction form */}

        <form
          onSubmit={handleSubmit}
          className="mb-8 rounded-xl bg-white shadow p-4"
        >
          <h2 className="mb-5 text-xl font-bold">Add Transaction</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Transaction title"
              className="rounded-lg border p-3"
            />
            <input
              type="number"
              min="1"
              value={amount}
              onChange={(e) => setAmounr(e.target.value)}
              placeholder="Amount (￥)"
              className="rounded-lg border p-3"
            />
            <select
              value={type}
              onChange={(e) => setType(e.target.value as TransactionType)}
              className="rounded-lg border p-3"
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              className="rounded-lg border p-3"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <motion.button
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="mt-5 w-full rounded-lg bg-blue-500 py-3 font-semibold text-white"
            >
              Add Transaction
            </motion.button>
          </div>
        </form>
        {/* Add transaction  */}
        <section className="rounded-xl bg-white p-6 shadow">
          <h2 className="mb-5 text-xl font-bold">Transaction History</h2>

          <AnimatePresence mode="popLayout">
            {transactions.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                className="mb-3 flex items-center justify-between gap-3 rounded-lg bg-slate-50 p-4"
              >
                <div>
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-sm text-slate-500">
                    {item.category}{" "}
                    {new Date(item.date).toLocaleDateString("ja-jp")}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={
                      item.type === "income"
                        ? "font-bold text-green-600"
                        : "font-bold text-red-500"
                    }
                  >
                    {item.type === "income" ? "+" : "-"}
                    {item.amount.toLocaleString("ja-jp")}
                  </span>
                  <button
                    onClick={() => deleteTransaction(item.id)}
                    className="text-sm text-red-500"
                  >
                    Delete
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {transactions.length === 0 && (
            <p className="py-8 text-center text-slate-400">
              No Transaction Yet
            </p>
          )}
          <p>This is jewel</p>
        </section>
      </div>
    </main>
  );
}
