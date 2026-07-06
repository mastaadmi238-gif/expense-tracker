// ===============================
// Expense Tracker
// ===============================

const form = document.getElementById("expenseForm");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");
const date = document.getElementById("date");

const transactionList = document.getElementById("transactionList");
const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

const emptyState = document.getElementById("emptyState");
const clearAll = document.getElementById("clearAll");

// Set today's date
date.valueAsDate = new Date();

// Load from Local Storage
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// ===============================
// Save to Local Storage
// ===============================
function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

// ===============================
// Update Balance
// ===============================
function updateSummary() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(transaction => {

        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpense += transaction.amount;
        }

    });

    balance.textContent =
        `₹${(totalIncome - totalExpense).toFixed(2)}`;

    income.textContent =
        `₹${totalIncome.toFixed(2)}`;

    expense.textContent =
        `₹${totalExpense.toFixed(2)}`;
}

// ===============================
// Render Transactions
// ===============================
function renderTransactions() {

    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        emptyState.style.display = "flex";
    } else {
        emptyState.style.display = "none";
    }

    transactions.forEach(transaction => {

        const li = document.createElement("li");

        li.className =
            `transaction ${transaction.type}-item`;

        li.innerHTML = `
        
            <div class="left">
            
                <h3>${transaction.description}</h3>
                
                <small>
                    ${transaction.category} • ${transaction.date}
                </small>
            
            </div>

            <div class="right">

                <span class="amount ${transaction.type}-text">

                    ${transaction.type === "income" ? "+" : "-"}
                    ₹${transaction.amount.toFixed(2)}

                </span>

                <button
                    class="delete-btn"
                    onclick="deleteTransaction(${transaction.id})"
                >
                    <i class="fa-solid fa-trash"></i>
                </button>

            </div>

        `;

        transactionList.appendChild(li);

    });

    updateSummary();

}

// ===============================
// Add Transaction
// ===============================
form.addEventListener("submit", function (e) {

    e.preventDefault();

    const desc = description.value.trim();
    const amt = Number(amount.value);

    if (desc === "" || amt <= 0) {
        alert("Please enter valid details.");
        return;
    }

    const transaction = {

        id: Date.now(),

        description: desc,

        amount: amt,

        type: type.value,

        category: category.value,

        date: date.value

    };

    transactions.unshift(transaction);

    saveTransactions();

    renderTransactions();

    form.reset();

    date.valueAsDate = new Date();

});

// ===============================
// Delete Transaction
// ===============================
function deleteTransaction(id) {

    transactions =
        transactions.filter(
            transaction => transaction.id !== id
        );

    saveTransactions();

    renderTransactions();

}

// ===============================
// Clear All
// ===============================
clearAll.addEventListener("click", () => {

    if (transactions.length === 0) return;

    const confirmDelete =
        confirm("Delete all transactions?");

    if (!confirmDelete) return;

    transactions = [];

    saveTransactions();

    renderTransactions();

});

// ===============================
// Initial Render
// ===============================
renderTransactions();