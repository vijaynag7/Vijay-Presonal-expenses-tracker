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
    setDate('')
  }

  return (
    <form className="form" onSubmit={submit}>
      <div className="form-grid">
        <input value={date} onChange={e=>setDate(e.target.value)} type="date" />
        <input value={description} onChange={e=>setDescription(e.target.value)} placeholder="Description" />
        <input value={amount} onChange={e=>setAmount(e.target.value)} placeholder="Amount (₹)" type="number" step="0.01" />
        <select value={category} onChange={e=>setCategory(e.target.value)}>
          {defaultCategories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div style={{display:'flex',justifyContent:'space-between',marginTop:10,alignItems:'center'}}>
        <div className="filters">
          <label style={{color:'var(--muted)',marginRight:8}}>Filter:</label>
          <select onChange={e=>setFilter(e.target.value)}>
            <option value="all">All</option>
            {defaultCategories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="actions">
          <button type="button" className="btn ghost" onClick={()=>{setDescription('');setAmount('');setDate('')}}>Clear</button>
          <button type="submit" className="btn success">Add Expense</button>
        </div>
      </div>
    </form>
  )
}
