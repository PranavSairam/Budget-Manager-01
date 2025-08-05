let balance = 0;
let totalBudget = 0;
let budgetLimit = 0; // New variable for budget limit
const transactions = [];

// Event listeners for "Enter" key for budget and transaction entries
document.getElementById('total-budget').addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        setTotalBudget();
    }
});

document.getElementById('amount').addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        addTransaction();
    }
});

function setTotalBudget() {
    const budgetInput = document.getElementById('total-budget');
    totalBudget = parseFloat(budgetInput.value);
    if (!isNaN(totalBudget) && totalBudget >= 0) {
        balance = totalBudget;
        document.getElementById('total').innerText = totalBudget.toFixed(2);
        updateBalance();
        budgetInput.value = '';
    } else {
        alert('Please enter a valid total budget amount');
    }
}

function setBudgetLimit() {
    const limitInput = document.getElementById('budget-limit');
    budgetLimit = parseFloat(limitInput.value);
    if (!isNaN(budgetLimit) && budgetLimit >= 0) {
        limitInput.value = '';
    } else {
        alert('Please enter a valid minimum budget limit');
    }
}

function updateBalance() {
    const balanceElement = document.getElementById('balance');
    balanceElement.innerText = balance.toFixed(2);

    // Add a pop effect to the balance element
    balanceElement.classList.add('pop-animation');
    setTimeout(() => balanceElement.classList.remove('pop-animation'), 300);

    checkBudgetWarning();
}

function checkBudgetWarning() {
    const warningMessage = document.getElementById('warning-message');
    if (balance < budgetLimit && budgetLimit > 0) {
        warningMessage.style.display = 'block';
    } else {
        warningMessage.style.display = 'none';
    }
}

function addTransaction() {
    const description = document.getElementById('description').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const type = document.getElementById('transaction-type').value;

    if (description && !isNaN(amount) && amount > 0) {
        let transaction = {
            description: description,
            amount: amount,
            type: type
        };

        // Update balance based on transaction type
        if (type === 'credit') {
            balance += amount;
            triggerMoneyFall(); // Trigger falling money when credited
        } else if (type === 'debit') {
            balance -= amount;
        }

        transactions.push(transaction);
        updateBalance();
        renderTransactions();

        // Clear input fields
        document.getElementById('description').value = '';
        document.getElementById('amount').value = '';
        document.getElementById('transaction-type').value = 'credit';
    } else {
        alert('Please enter a valid description and amount.');
    }
}

function renderTransactions() {
    const transactionList = document.getElementById('transactions');
    transactionList.innerHTML = '';

    transactions.forEach(transaction => {
        const transactionItem = document.createElement('li');
        transactionItem.classList.add('transaction', transaction.type);
        transactionItem.innerHTML = `${transaction.description} <span>${transaction.type === 'credit' ? '+' : '-'}₹${transaction.amount.toFixed(2)}</span>`;
        transactionList.appendChild(transactionItem);
    });
}

function triggerMoneyFall() {
    const container = document.getElementById('money-fall-container');
    for (let i = 0; i < 10; i++) {
        createFallingMoney(container);
    }
}

function createFallingMoney(container) {
    const money = document.createElement('div');
    money.classList.add('money');
    money.innerText = '₹';
    money.style.left = `${Math.random() * 100}vw`;
    money.style.animationDuration = `${Math.random() * 1 + 2}s`;

    container.appendChild(money);

    // Remove money after animation ends
    setTimeout(() => {
        money.remove();
    }, 3000);
}
