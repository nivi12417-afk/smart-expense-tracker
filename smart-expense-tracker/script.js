// ================================
// Smart Expense Tracker
// ================================

// Get HTML Elements
const transactionForm = document.getElementById("transactionForm");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

const transactionList = document.getElementById("transactionList");
const searchInput = document.getElementById("search");
const filterInput = document.getElementById("filter");
const emptyMessage = document.getElementById("emptyMessage");

const themeBtn = document.getElementById("themeBtn");

// Load Transactions
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// ================================
// Save to Local Storage
// ================================

function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

// ================================
// Update Summary
// ================================

function updateSummary() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(transaction => {

        if (transaction.type === "Income") {
            totalIncome += transaction.amount;
        } else {
            totalExpense += transaction.amount;
        }

    });

    income.textContent = "₹" + totalIncome;
    expense.textContent = "₹" + totalExpense;
    balance.textContent = "₹" + (totalIncome - totalExpense);

}

// ================================
// Display Transactions
// ================================

function displayTransactions() {

    transactionList.innerHTML = "";

    let keyword = searchInput.value.toLowerCase();
    let filter = filterInput.value;

    let filtered = transactions.filter(transaction => {

        let matchSearch = transaction.title
            .toLowerCase()
            .includes(keyword);

        let matchFilter =
            filter === "All" ||
            transaction.type === filter;

        return matchSearch && matchFilter;

    });

    if (filtered.length === 0) {

        emptyMessage.style.display = "block";

    } else {

        emptyMessage.style.display = "none";

    }

    filtered.forEach(transaction => {

        const li = document.createElement("li");

        if (transaction.type === "Expense") {

            li.classList.add("expense");

        }

        li.innerHTML = `

        <div>

            <strong>${transaction.title}</strong>

            <br>

            ${transaction.type}

            <br>

            ₹${transaction.amount}

        </div>

        <button
        class="delete-btn"
        onclick="deleteTransaction(${transaction.id})">

        Delete

        </button>

        `;

        transactionList.appendChild(li);

    });

    updateSummary();

}

// ================================
// Add Transaction
// ================================

transactionForm.addEventListener("submit", function (e) {

    e.preventDefault();

    let title = titleInput.value.trim();

    let amount = Number(amountInput.value);

    let type = typeInput.value;

    if (title === "" || amount <= 0) {

        alert("Please enter valid details.");

        return;

    }

    const transaction = {

        id: Date.now(),

        title,

        amount,

        type

    };

    transactions.push(transaction);

    saveTransactions();

    displayTransactions();

    transactionForm.reset();

});

// ================================
// Delete Transaction
// ================================

function deleteTransaction(id) {

    transactions = transactions.filter(transaction => transaction.id !== id);

    saveTransactions();

    displayTransactions();

}

// ================================
// Search
// ================================

searchInput.addEventListener("keyup", displayTransactions);

// ================================
// Filter
// ================================

filterInput.addEventListener("change", displayTransactions);

// ================================
// Dark Mode
// ================================

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeBtn.innerHTML = "☀️ Light Mode";

    } else {

        themeBtn.innerHTML = "🌙 Dark Mode";

    }

});

// ================================
// Initial Load
// ================================

displayTransactions();