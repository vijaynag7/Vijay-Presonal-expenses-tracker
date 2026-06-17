import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import { loadExpenses, saveExpenses } from './utils/storage'

export default function App() {
  const [expenses, setExpenses] = useState(() => loadExpenses() || [])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    saveExpenses(expenses)
  }, [expenses])

  function handleAdd(expense) {
    setExpenses(prev => [expense, ...prev])
  }

  function handleDelete(id) {
    setExpenses(prev => prev.filter(e => e.id !== id))
  }

  const filtered = filter === 'all' ? expenses : expenses.filter(e => e.category === filter)

  const total = filtered.reduce((s, e) => s + Number(e.amount), 0)

  return (
    <div className="container">
      <div className="app-card">
        <Header />
        <div className="top-row">
          <ExpenseForm onAdd={handleAdd} setFilter={setFilter} />
          <div className="summary">
            <div className="label">Total</div>
            <div className="value">₹{total.toFixed(2)}</div>
          </div>
        </div>
        <ExpenseList expenses={filtered} onDelete={handleDelete} />
      </div>
    </div>
  )
}
