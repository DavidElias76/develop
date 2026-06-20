// Finance Tracker App - Main JavaScript File

// ============================================
// STATE MANAGEMENT
// ============================================

let transactions = []
let reminders = []
let savingsGoal = { target: 0, current: 0 }
let settings = {
  currency: "USD",
  notifications: true,
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  loadFromLocalStorage()
  initializeEventListeners()
  updateUI()
  initializeChart()
  checkReminders()
})

// ============================================
// LOCAL STORAGE
// ============================================

function loadFromLocalStorage() {
  const savedTransactions = localStorage.getItem("transactions")
  const savedReminders = localStorage.getItem("reminders")
  const savedGoal = localStorage.getItem("savingsGoal")
  const savedSettings = localStorage.getItem("settings")
  const savedTheme = localStorage.getItem("theme")

  if (savedTransactions) transactions = JSON.parse(savedTransactions)
  if (savedReminders) reminders = JSON.parse(savedReminders)
  if (savedGoal) savingsGoal = JSON.parse(savedGoal)
  if (savedSettings) settings = JSON.parse(savedSettings)

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode")
    const toggle = document.getElementById("darkModeToggle")
    if (toggle) toggle.checked = true
  }
}

function saveToLocalStorage() {
  localStorage.setItem("transactions", JSON.stringify(transactions))
  localStorage.setItem("reminders", JSON.stringify(reminders))
  localStorage.setItem("savingsGoal", JSON.stringify(savingsGoal))
  localStorage.setItem("settings", JSON.stringify(settings))
}

// ============================================
// EVENT LISTENERS
// ============================================

function initializeEventListeners() {
  // Dark mode toggle
  const darkModeToggle = document.getElementById("darkModeToggle")
  if (darkModeToggle) {
    darkModeToggle.addEventListener("change", toggleDarkMode)
  }

  // Menu toggle for mobile
  const menuToggle = document.getElementById("menuToggle")
  if (menuToggle) {
    menuToggle.addEventListener("click", toggleSidebar)
  }

  // Navigation links
  const navLinks = document.querySelectorAll(".nav-link")
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault()
      const targetSection = link.getAttribute("data-section")
      navigateToSection(targetSection)
    })
  })

  // Transaction form
  const transactionForm = document.getElementById("transactionForm")
  if (transactionForm) {
    transactionForm.addEventListener("submit", handleTransactionSubmit)
  }

  // Filter controls
  const categoryFilter = document.getElementById("categoryFilter")
  const dateFromFilter = document.getElementById("dateFrom")
  const dateToFilter = document.getElementById("dateTo")
  const searchInput = document.getElementById("searchTransaction")

  if (categoryFilter) categoryFilter.addEventListener("change", filterTransactions)
  if (dateFromFilter) dateFromFilter.addEventListener("change", filterTransactions)
  if (dateToFilter) dateToFilter.addEventListener("change", filterTransactions)
  if (searchInput) searchInput.addEventListener("input", filterTransactions)

  // Reminder form
  const reminderForm = document.getElementById("reminderForm")
  if (reminderForm) {
    reminderForm.addEventListener("submit", handleReminderSubmit)
  }

  // Savings goal form
  const savingsForm = document.getElementById("savingsGoalForm")
  if (savingsForm) {
    savingsForm.addEventListener("submit", handleSavingsGoalSubmit)
  }

  // Data export/import
  const exportBtn = document.getElementById("exportData")
  const importBtn = document.getElementById("importData")
  const importFile = document.getElementById("importFile")

  if (exportBtn) exportBtn.addEventListener("click", exportData)
  if (importBtn) importBtn.addEventListener("click", () => importFile.click())
  if (importFile) importFile.addEventListener("change", importData)

  // Settings form
  const settingsForm = document.getElementById("settingsForm")
  if (settingsForm) {
    settingsForm.addEventListener("submit", handleSettingsSubmit)
  }
}

// ============================================
// DARK MODE
// ============================================

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode")
  const isDark = document.body.classList.contains("dark-mode")
  localStorage.setItem("theme", isDark ? "dark" : "light")
}

// ============================================
// SIDEBAR NAVIGATION
// ============================================

function toggleSidebar() {
  const sidebar = document.querySelector(".sidebar")
  if (sidebar) {
    sidebar.classList.toggle("active")
  }
}

function navigateToSection(sectionId) {
  // Hide all sections
  const sections = document.querySelectorAll(".content-section")
  sections.forEach((section) => section.classList.remove("active"))

  // Show target section
  const targetSection = document.getElementById(sectionId)
  if (targetSection) {
    targetSection.classList.add("active")
  }

  // Update active nav link
  const navLinks = document.querySelectorAll(".nav-link")
  navLinks.forEach((link) => link.classList.remove("active"))
  const activeLink = document.querySelector(`[data-section="${sectionId}"]`)
  if (activeLink) {
    activeLink.classList.add("active")
  }

  // Close sidebar on mobile
  if (window.innerWidth <= 768) {
    const sidebar = document.querySelector(".sidebar")
    if (sidebar) sidebar.classList.remove("active")
  }
}

// ============================================
// TRANSACTION MANAGEMENT
// ============================================

function handleTransactionSubmit(e) {
  e.preventDefault()

  const description = document.getElementById("description").value
  const amount = Number.parseFloat(document.getElementById("amount").value)
  const type = document.getElementById("type").value
  const category = document.getElementById("category").value
  const date = document.getElementById("date").value

  const transaction = {
    id: Date.now(),
    description,
    amount,
    type,
    category,
    date,
    timestamp: new Date().toISOString(),
  }

  transactions.push(transaction)
  saveToLocalStorage()
  updateUI()

  e.target.reset()

  showNotification("Transaction added successfully!")
}

function deleteTransaction(id) {
  transactions = transactions.filter((t) => t.id !== id)
  saveToLocalStorage()
  updateUI()
  showNotification("Transaction deleted")
}

function filterTransactions() {
  const categoryFilter = document.getElementById("categoryFilter").value
  const dateFrom = document.getElementById("dateFrom").value
  const dateTo = document.getElementById("dateTo").value
  const searchTerm = document.getElementById("searchTransaction").value.toLowerCase()

  let filtered = [...transactions]

  if (categoryFilter !== "all") {
    filtered = filtered.filter((t) => t.category === categoryFilter)
  }

  if (dateFrom) {
    filtered = filtered.filter((t) => t.date >= dateFrom)
  }

  if (dateTo) {
    filtered = filtered.filter((t) => t.date <= dateTo)
  }

  if (searchTerm) {
    filtered = filtered.filter((t) => t.description.toLowerCase().includes(searchTerm))
  }

  displayTransactions(filtered)
}

function displayTransactions(transactionsToDisplay = transactions) {
  const container = document.getElementById("transactionsList")
  if (!container) return

  if (transactionsToDisplay.length === 0) {
    container.innerHTML = '<p class="empty-state">No transactions found. Add your first transaction to get started!</p>'
    return
  }

  const sortedTransactions = [...transactionsToDisplay].sort((a, b) => new Date(b.date) - new Date(a.date))

  container.innerHTML = sortedTransactions
    .map(
      (transaction) => `
    <div class="transaction-item ${transaction.type}">
      <div class="transaction-info">
        <div class="transaction-header">
          <span class="transaction-description">${transaction.description}</span>
          <span class="transaction-amount ${transaction.type}">
            ${transaction.type === "income" ? "+" : "-"}${formatCurrency(transaction.amount)}
          </span>
        </div>
        <div class="transaction-meta">
          <span class="transaction-category">${transaction.category}</span>
          <span class="transaction-date">${formatDate(transaction.date)}</span>
        </div>
      </div>
      <button class="btn-delete" onclick="deleteTransaction(${transaction.id})" aria-label="Delete transaction">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M2 4h12M5.333 4V2.667a1.333 1.333 0 0 1 1.334-1.334h2.666a1.333 1.333 0 0 1 1.334 1.334V4m2 0v9.333a1.333 1.333 0 0 1-1.334 1.333H4.667a1.333 1.333 0 0 1-1.334-1.333V4h9.334Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
    </div>
  `,
    )
    .join("")
}

// ============================================
// ACCOUNT SUMMARY
// ============================================

function updateAccountSummary() {
  const totalIncome = transactions.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0)

  const totalExpenses = transactions.filter((t) => t.type === "expense").reduce((sum, t) => sum + t.amount, 0)

  const totalBalance = totalIncome - totalExpenses

  document.getElementById("totalBalance").textContent = formatCurrency(totalBalance)
  document.getElementById("totalIncome").textContent = formatCurrency(totalIncome)
  document.getElementById("totalExpenses").textContent = formatCurrency(totalExpenses)
}

// ============================================
// BUDGET INSIGHTS & CHARTS
// ============================================

let budgetChart = null

function initializeChart() {
  const canvas = document.getElementById("budgetChart")
  if (!canvas) return

  const ctx = canvas.getContext("2d")

  budgetChart = new window.Chart(ctx, {
    type: "doughnut",
    data: {
      labels: [],
      datasets: [
        {
          data: [],
          backgroundColor: ["#14B8A6", "#F59E0B", "#EF4444", "#8B5CF6", "#EC4899", "#10B981", "#3B82F6", "#F97316"],
          borderWidth: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            padding: 15,
            font: {
              size: 12,
            },
          },
        },
        tooltip: {
          callbacks: {
            label: (context) => {
              const label = context.label || ""
              const value = formatCurrency(context.parsed)
              const total = context.dataset.data.reduce((a, b) => a + b, 0)
              const percentage = ((context.parsed / total) * 100).toFixed(1)
              return `${label}: ${value} (${percentage}%)`
            },
          },
        },
      },
    },
  })

  updateChart()
}

function updateChart() {
  if (!budgetChart) return

  const expenses = transactions.filter((t) => t.type === "expense")

  const categoryTotals = expenses.reduce((acc, transaction) => {
    acc[transaction.category] = (acc[transaction.category] || 0) + transaction.amount
    return acc
  }, {})

  const labels = Object.keys(categoryTotals)
  const data = Object.values(categoryTotals)

  budgetChart.data.labels = labels
  budgetChart.data.datasets[0].data = data
  budgetChart.update()

  updateSpendingSummary(categoryTotals)
}

function updateSpendingSummary(categoryTotals) {
  const container = document.getElementById("spendingSummary")
  if (!container) return

  const total = Object.values(categoryTotals).reduce((a, b) => a + b, 0)

  if (total === 0) {
    container.innerHTML = '<p class="empty-state">No expenses recorded yet.</p>'
    return
  }

  const sortedCategories = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])

  container.innerHTML = sortedCategories
    .map(([category, amount]) => {
      const percentage = ((amount / total) * 100).toFixed(1)
      return `
      <div class="spending-item">
        <div class="spending-info">
          <span class="spending-category">${category}</span>
          <span class="spending-amount">${formatCurrency(amount)}</span>
        </div>
        <div class="spending-bar">
          <div class="spending-progress" style="width: ${percentage}%"></div>
        </div>
        <span class="spending-percentage">${percentage}%</span>
      </div>
    `
    })
    .join("")
}

// ============================================
// SAVINGS GOAL
// ============================================

function handleSavingsGoalSubmit(e) {
  e.preventDefault()

  const target = Number.parseFloat(document.getElementById("goalTarget").value)
  const current = Number.parseFloat(document.getElementById("goalCurrent").value)

  savingsGoal = { target, current }
  saveToLocalStorage()
  updateSavingsGoal()

  showNotification("Savings goal updated!")
}

function updateSavingsGoal() {
  const progressBar = document.querySelector(".goal-progress")
  const progressText = document.getElementById("goalProgress")
  const targetAmount = document.getElementById("goalTargetAmount")
  const currentAmount = document.getElementById("goalCurrentAmount")

  if (!progressBar || !progressText) return

  const percentage = savingsGoal.target > 0 ? Math.min((savingsGoal.current / savingsGoal.target) * 100, 100) : 0

  progressBar.style.width = `${percentage}%`
  progressText.textContent = `${percentage.toFixed(1)}%`

  if (targetAmount) targetAmount.textContent = formatCurrency(savingsGoal.target)
  if (currentAmount) currentAmount.textContent = formatCurrency(savingsGoal.current)
}

// ============================================
// REMINDERS
// ============================================

function handleReminderSubmit(e) {
  e.preventDefault()

  const title = document.getElementById("reminderTitle").value
  const date = document.getElementById("reminderDate").value

  const reminder = {
    id: Date.now(),
    title,
    date,
    completed: false,
  }

  reminders.push(reminder)
  saveToLocalStorage()
  displayReminders()

  e.target.reset()
  showNotification("Reminder added!")
}

function deleteReminder(id) {
  reminders = reminders.filter((r) => r.id !== id)
  saveToLocalStorage()
  displayReminders()
  showNotification("Reminder deleted")
}

function toggleReminder(id) {
  const reminder = reminders.find((r) => r.id === id)
  if (reminder) {
    reminder.completed = !reminder.completed
    saveToLocalStorage()
    displayReminders()
  }
}

function displayReminders() {
  const container = document.getElementById("remindersList")
  if (!container) return

  if (reminders.length === 0) {
    container.innerHTML = '<p class="empty-state">No reminders set. Add a reminder to stay on track!</p>'
    return
  }

  const sortedReminders = [...reminders].sort((a, b) => new Date(a.date) - new Date(b.date))

  container.innerHTML = sortedReminders
    .map(
      (reminder) => `
    <div class="reminder-item ${reminder.completed ? "completed" : ""}">
      <input 
        type="checkbox" 
        ${reminder.completed ? "checked" : ""} 
        onchange="toggleReminder(${reminder.id})"
        aria-label="Mark reminder as complete"
      >
      <div class="reminder-info">
        <span class="reminder-title">${reminder.title}</span>
        <span class="reminder-date">${formatDate(reminder.date)}</span>
      </div>
      <button class="btn-delete" onclick="deleteReminder(${reminder.id})" aria-label="Delete reminder">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M2 4h12M5.333 4V2.667a1.333 1.333 0 0 1 1.334-1.334h2.666a1.333 1.333 0 0 1 1.334 1.334V4m2 0v9.333a1.333 1.333 0 0 1-1.334 1.333H4.667a1.333 1.333 0 0 1-1.334-1.333V4h9.334Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
    </div>
  `,
    )
    .join("")
}

function checkReminders() {
  const today = new Date().toISOString().split("T")[0]
  const upcomingReminders = reminders.filter((r) => !r.completed && r.date <= today)

  if (upcomingReminders.length > 0 && settings.notifications) {
    showNotification(`You have ${upcomingReminders.length} reminder(s) due!`)
  }
}

// ============================================
// DATA EXPORT/IMPORT
// ============================================

function exportData() {
  const data = {
    transactions,
    reminders,
    savingsGoal,
    settings,
    exportDate: new Date().toISOString(),
  }

  const dataStr = JSON.stringify(data, null, 2)
  const dataBlob = new Blob([dataStr], { type: "application/json" })
  const url = URL.createObjectURL(dataBlob)

  const link = document.createElement("a")
  link.href = url
  link.download = `finance-tracker-backup-${Date.now()}.json`
  link.click()

  URL.revokeObjectURL(url)
  showNotification("Data exported successfully!")
}

function importData(e) {
  const file = e.target.files[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = (event) => {
    try {
      const data = JSON.parse(event.target.result)

      if (data.transactions) transactions = data.transactions
      if (data.reminders) reminders = data.reminders
      if (data.savingsGoal) savingsGoal = data.savingsGoal
      if (data.settings) settings = data.settings

      saveToLocalStorage()
      updateUI()

      showNotification("Data imported successfully!")
    } catch (error) {
      showNotification("Error importing data. Please check the file format.")
    }
  }

  reader.readAsText(file)
  e.target.value = ""
}

// ============================================
// SETTINGS
// ============================================

function handleSettingsSubmit(e) {
  e.preventDefault()

  settings.currency = document.getElementById("currency").value
  settings.notifications = document.getElementById("notifications").checked

  saveToLocalStorage()
  updateUI()

  showNotification("Settings saved!")
}

// ============================================
// UI UPDATE
// ============================================

function updateUI() {
  updateAccountSummary()
  displayTransactions()
  displayReminders()
  updateSavingsGoal()
  updateChart()
  updateSettingsForm()
}

function updateSettingsForm() {
  const currencySelect = document.getElementById("currency")
  const notificationsCheckbox = document.getElementById("notifications")

  if (currencySelect) currencySelect.value = settings.currency
  if (notificationsCheckbox) notificationsCheckbox.checked = settings.notifications
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function formatCurrency(amount) {
  const symbols = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    JPY: "¥",
    INR: "₹",
  }

  const symbol = symbols[settings.currency] || "$"
  return `${symbol}${Math.abs(amount).toFixed(2)}`
}

function formatDate(dateString) {
  const date = new Date(dateString)
  const options = { year: "numeric", month: "short", day: "numeric" }
  return date.toLocaleDateString("en-US", options)
}

function showNotification(message) {
  if (!settings.notifications) return

  const notification = document.createElement("div")
  notification.className = "notification"
  notification.textContent = message
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: var(--primary);
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 10000;
    animation: slideIn 0.3s ease;
  `

  document.body.appendChild(notification)

  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease"
    setTimeout(() => notification.remove(), 300)
  }, 3000)
}
