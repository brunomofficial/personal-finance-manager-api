const listDiv = document.getElementById("list");

async function fetchTransactions(){
    const res = await fetch('/api/transactions');
    const data = await res.json();

    listDiv.innerHTML = data.map(t=>`
        <div class = "item">
            <span class="itemDescription">${t.description}</span>
            <span class="itemAmount">$${t.amount}</span>
            <button class="delBtn" onclick="deleteTransaction(${t.id})">delete</button>
        </div>
        `
    ).join('');
}

async function addTransaction(){
    const description = document.getElementById("description").value;
    const amount = document.getElementById("amount").value;

    await fetch('/api/transactions', {
        method: 'POST',
        headers: {'Content-Type' : 'application/json'},
        body: JSON.stringify({ description, amount })  
    });

    fetchTransactions();
}

async function deleteTransaction(id){
    await fetch(`/api/transactions/${id}`, {method: 'DELETE'});
    fetchTransactions();
}

fetchTransactions();
