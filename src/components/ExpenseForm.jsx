import { useState } from "react";

function ExpenseForm({ onAddExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    if (!title || !amount || !category) {
      alert("Fill all fields");
      return;
    }

    const expense = {
      id: Date.now(),
      title,
      amount: Number(amount),
      category,
    };

    onAddExpense(expense);

    setTitle("");
    setAmount("");
    setCategory("");
  };

  return (
    <form onSubmit={submitHandler}>
      <input
        type="text"
        placeholder="Expense title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">Select Category</option>
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Other</option>
      </select>

      <button>Add Expense</button>
    </form>
  );
}

export default ExpenseForm;
