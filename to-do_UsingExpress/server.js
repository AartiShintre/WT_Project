const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

let tasks = [];

app.get("/tasks", (req, res) => {
    res.json(tasks);
});

app.post("/tasks", (req, res) => {
    tasks.push(req.body);
    res.json({ message: "Task added" });
});

app.put("/tasks/:index", (req, res) => {
    const index = req.params.index;
    tasks[index] = req.body;
    res.json({ message: "Task updated" });
});

app.delete("/tasks/:index", (req, res) => {
    const index = req.params.index;
    tasks.splice(index, 1);
    res.json({ message: "Task deleted" });
});

app.listen(PORT, () => {
    console.log("Server running at http://localhost:3000");
});