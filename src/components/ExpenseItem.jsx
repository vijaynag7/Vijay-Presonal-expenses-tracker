import React from 'react'

export default function ExpenseItem({ expense, onDelete }) {
  return (
    <li className="item">
      <div className="main">
        <div className="desc">{expense.description}</div>
        <div className="meta">{expense.category} • {expense.date}</div>
      </div>
      <div className="right">
        <div className="amount">₹{Number(expense.amount).toFixed(2)}</div>
        <button className="del" onClick={()=>onDelete(expense.id)}>Delete</button>
      </div>
    </li>
  )
}
