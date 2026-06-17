import React from 'react'

export default function Header() {
  return (
    <header className="header">
      <div className="logo" aria-hidden>
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 12h16" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.9"/>
          <path d="M12 4v16" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.9"/>
        </svg>
      </div>
      <div>
        <h1>Personal Expense Tracker</h1>
        <p>Track expenses quickly — simple, private, and local</p>
      </div>
    </header>
  )
}
