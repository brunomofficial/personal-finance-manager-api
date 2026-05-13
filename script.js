const listDiv = document.getElementById("list");
async function fetchTransactions(){
    const res = await fetch('/api/transactions');
    const data = await res.json();

    listDiv.innerHTML = data.map(t=>`
        <div class = "item">
            <span>${t.description} : $${t.amount}</span>
            <button onclick="deleteTransaction(${t.id})">Delete</button>
        </div>
        `
    ).join('');
}

async function addTransaction(){
    const description = document.getElementById("desc").value;
    const amount = document.getElementById("amt").value;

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