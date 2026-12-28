// 1. Get HTML elements

const form = document.getElementById("transactionForm");

const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");
const date = document.getElementById("date");

const transactionList = document.getElementById("transactionList");
const errorMessage = document.getElementById("errorMessage");
const filter = document.getElementById("filter");


// 2. Store transactions

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];


// 3. Add transaction

form.addEventListener("submit", (e) => {

    e.preventDefault();

    if (
        description.value.trim() === "" ||
        amount.value === "" ||
        Number(amount.value) <= 0 ||
        type.value === "" ||
        category.value === "" ||
        date.value === ""
    ) {

        errorMessage.innerHTML = "Please fill all fields correctly!";
        return;

    }

    const transaction = {

        id: Date.now(),
        description: description.value,
        amount: Number(amount.value),
        type: type.value,
        category: category.value,
        date: date.value

    };

    transactions.push(transaction);

    saveTransactions();

    displayTransactions();

    updateSummary();

    form.reset();

    errorMessage.innerHTML = "";

});


// 4. Save transactions

function saveTransactions() {

    localStorage.setItem("transactions", JSON.stringify(transactions));

}


// 5. Display transactions

function displayTransactions() {

    transactionList.innerHTML = "";

    const selectedFilter = filter.value;

    const filteredTransactions = transactions.filter((t) => {

        return selectedFilter === "all" || t.type === selectedFilter;

    });

    if (filteredTransactions.length === 0) {

        transactionList.innerHTML = "<p>No transactions found!</p>";
        return;

    }

    filteredTransactions.forEach((t) => {

        const div = document.createElement("div");

        div.className = `transaction ${t.type}`;

        div.innerHTML = `

            <div>
                <strong>${t.description}</strong>
                <p>${t.category} | ${t.date}</p>
            </div>

            <div>
                <strong>₹${t.amount}</strong>

                <button class="delete-btn" onclick="deleteTransaction(${t.id})">
                    Delete
                </button>
            </div>

        `;

        transactionList.appendChild(div);

    });

}


// 6. Update summary

function updateSummary() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach((t) => {

        if (t.type === "income") {

            totalIncome = totalIncome + t.amount;

        } else {

            totalExpense = totalExpense + t.amount;

        }

    });

    const balance = totalIncome - totalExpense;

    document.getElementById("totalIncome").innerHTML = "₹" + totalIncome;

    document.getElementById("totalExpense").innerHTML = "₹" + totalExpense;

    document.getElementById("balance").innerHTML = "₹" + balance;

}


// 7. Delete transaction

function deleteTransaction(id) {

    transactions = transactions.filter((t) => t.id !== id);

    saveTransactions();

    displayTransactions();

    updateSummary();

}


// 8. Filter transactions

filter.addEventListener("change", displayTransactions);


// 9. Show saved transactions when page opens

displayTransactions();

updateSummary();
