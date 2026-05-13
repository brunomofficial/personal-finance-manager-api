const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static('.')); //To serve HTML file

let transactions = [
    {id:1, description:'Coffee', amount:-5},
    {id:2, description:'Salary', amount:500}
]

//READ
app.get('/api/transactions', (req, res) => {
    res.json(transactions);
})

//CREATE
app.post('/api/transactions', (req,res)=>{
    const newTransaction = {
        id:Date.now(),
        description: req.body.description,
        amount: parseFloat(req.body.amount)
    };

    transactions.push(newTransaction);
    res.status(201).json(newTransaction);
})

//UPDATE
app.put('/api/transactions/:id', (req,res) => {
    const id = parseInt(req.params.id);
    const index = transactions.findNext(t => t.id === id);
    if(index !== -1){
        transactions[index] = {id, ...req.body};

        res.json(transactions[index]);
    }
    else{
        res.status(404).send('Not found')
    }   
});

//DELETE
app.delete('/api/transactions/:id', (req,res) => {
    const id = parseInt(req.params.id);
    transactions = transactions.filter(t=>t.id !== id);
    res.status(204).send();
});

app.listen(port, ()=>
    console.log(`Server running at http://localhost:${port}`)
)