import "./App.css";
import { useState, useEffect } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

function App() {
  const [expenses, setExpenses] = useState(() => {
    const stored = localStorage.getItem("expenses");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpenseHandler = (expense) => {
    setExpenses((prev) => [expense, ...prev]);
  };

  const deleteExpenseHandler = (id) => {
    setExpenses((prev) => prev.filter((exp) => exp.id !== id));
  };

  const totalAmount = expenses.reduce(
    (sum, exp) => sum + exp.amount,
    0
  );

  return (
    <div className="container">
      <h1>Smart Expense Tracker</h1>

      <ExpenseForm onAddExpense={addExpenseHandler} />

      <h3 className="total">Total: ₹{totalAmount}</h3>


      <ExpenseList
        items={expenses}
        onDelete={deleteExpenseHandler}
      />
    </div>
  );
}

export default App;
