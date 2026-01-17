// Import Express
const express = require('express');
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Sample data
let interns = [
    { id: 1, name: "Jyoshna", course: "Full Stack" },
    { id: 2, name: "Ravi", course: "Data Science" }
];

// GET – Retrieve all interns
app.get('/interns', (req, res) => {
    res.json(interns);
});

// POST – Add a new intern
app.post('/interns', (req, res) => {
    const newIntern = req.body;
    interns.push(newIntern);
    res.json(newIntern);
});

// PUT – Update an intern
app.put('/interns/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const intern = interns.find(i => i.id === id);
    if(intern) {
        Object.assign(intern, req.body);
        res.json(intern);
    } else {
        res.status(404).send("Intern not found");
    }
});

// DELETE – Remove an intern
app.delete('/interns/:id', (req, res) => {
    const id = parseInt(req.params.id);
    interns = interns.filter(i => i.id !== id);
    res.send("Intern deleted");
});

// Start server
app.listen(3000, () => console.log("Server running on port 3000"));
