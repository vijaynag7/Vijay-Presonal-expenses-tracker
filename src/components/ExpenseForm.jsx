import React, { useState } from 'react'

const defaultCategories = ['Food', 'Transport', 'Rent', 'Shopping', 'Other']

export default function ExpenseForm({ onAdd, setFilter }) {
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState('')
  const [category, setCategory] = useState(defaultCategories[0])

  function submit(e) {
    e.preventDefault()
    if (!description || !amount) return
    const expense = {
      id: Date.now().toString(),
      description,
      amount: parseFloat(amount),
      date: date || new Date().toISOString().slice(0, 10),
      category
    }
    onAdd(expense)
    setDescription('')
    setAmount('')
  }

  return (
    <form className="form" onSubmit={submit}>
      <input value={description} onChange={e=>setDescription(e.target.value)} placeholder="Description" />
      <input value={amount} onChange={e=>setAmount(e.target.value)} placeholder="Amount" type="number" step="0.01" />
      <input value={date} onChange={e=>setDate(e.target.value)} type="date" />
      <select value={category} onChange={e=>setCategory(e.target.value)}>
        {defaultCategories.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <button type="submit">Add</button>
      <div className="filters">
        <label>Filter:</label>
        <select onChange={e=>setFilter(e.target.value)}>
          <option value="all">All</option>
          {defaultCategories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
    </form>
  )
}
