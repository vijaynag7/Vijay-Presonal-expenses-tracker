import React from 'react'
import ExpenseItem from './ExpenseItem'

export default function ExpenseList({ expenses, onDelete }) {
  if (!expenses.length) return <div className="empty">No expenses yet.</div>
  return (
    <ul className="list">
      {expenses.map(e => (
        <ExpenseItem key={e.id} expense={e} onDelete={onDelete} />
      ))}
    </ul>
  )
}
