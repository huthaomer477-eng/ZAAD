// 1. PIN for confirming demo transfers
const correctPIN = "1234";

// 2. Initialize Balance
let balance = localStorage.getItem("balance") !== null
    ? Number(localStorage.getItem("balance"))
    : 500;

// 3. Initialize Transactions
let transactions = JSON.parse(
    localStorage.getItem("transactions") || "[]"
);

// 4. Update Balance
function updateBalance() {
    document.getElementById("balance").innerText =
        "$" + balance.toFixed(2);
}

// 5. Check Balance
function checkBalance() {
    hideSections();

    document.getElementById("message").innerText =
        "Your current balance is $" + balance.toFixed(2);
}

// 6. Show Send Money
function showSendMoney() {
    hideSections();

    document.getElementById("sendForm")
        .classList.remove("hidden");
}

// 7. Send Money with PIN confirmation
function sendMoney() {
    let phone = document.getElementById("phone").value.trim();

    let amount = Number(
        document.getElementById("amount").value
    );

    if (!phone || !/^[0-9+]{7,15}$/.test(phone)) {
        alert("Please enter a valid phone number.");
        return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid amount.");
        return;
    }

    if (amount > balance) {
        alert("Insufficient balance!");
        return;
    }

    // Ask for PIN only when confirming transfer
    let enteredPIN = prompt("Enter PIN to confirm transfer:");

    if (enteredPIN === null) {
        return;
    }

    if (enteredPIN !== correctPIN) {
        alert("Incorrect PIN! Transfer cancelled.");
        return;
    }

    // Complete demo transfer
    balance -= amount;

    transactions.push(
        "Sent $" + amount.toFixed(2) + " to " + phone
    );

    localStorage.setItem("balance", balance);

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    updateBalance();

    alert("Money sent successfully!");

    document.getElementById("phone").value = "";
    document.getElementById("amount").value = "";

    hideSections();
}

// 8. Show Transaction History
function showHistory() {
    hideSections();

    document.getElementById("history")
        .classList.remove("hidden");

    let list = document.getElementById("transactions");

    list.innerHTML = "";

    if (transactions.length === 0) {
        list.innerHTML = "<li>No transactions yet.</li>";
    } else {
        transactions.forEach(function(item) {
            let li = document.createElement("li");
            li.textContent = item;
            list.appendChild(li);
        });
    }
}

// 9. Hide Sections
function hideSections() {
    document.getElementById("sendForm")
        .classList.add("hidden");

    document.getElementById("history")
        .classList.add("hidden");

    document.getElementById("message").innerText = "";
}

// 10. Go Home
function goHome() {
    hideSections();
}

// 11. Show About
function showAbout() {
    hideSections();

    document.getElementById("message").innerText =
        "Welcome to ZAAD Service. Secure and simple mobile money.";
}

// 12. Initialize Page
updateBalance();