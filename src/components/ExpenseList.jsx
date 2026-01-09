function ExpenseList({ items, onDelete }) {
  return (
    <ul>
      {items.map((exp) => (
        <li key={exp.id}>
          {exp.title} - ₹{exp.amount} ({exp.category})
          <button onClick={() => onDelete(exp.id)}>❌</button>
        </li>
      ))}
    </ul>
  );
}

export default ExpenseList;

