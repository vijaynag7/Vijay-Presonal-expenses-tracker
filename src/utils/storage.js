const KEY = 'expense_tracker_v1'

export function loadExpenses() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveExpenses(items) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items))
  } catch {}
}
