const todoInput = document.getElementById("newText");
const addTaskButton = document.getElementById("addText");
const todoList = document.getElementById("todo-list");
const count = document.getElementById("count");
const clearAllBtn = document.getElementById("clearAll");

window.onload = displayTasks;

// Add task
addTaskButton.addEventListener("click", addTask);

// Enter key
todoInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});

async function addTask() {
    const taskText = todoInput.value.trim();

    if (taskText === "") {
        alert("Enter a task!");
        return;
    }

    await fetch("/tasks", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ text: taskText, completed: false })
    });

    todoInput.value = "";
    displayTasks();
}

async function displayTasks() {
    todoList.innerHTML = "";

    const res = await fetch("/tasks");
    const tasks = await res.json();

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        // ✅ Checkbox (Complete)
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", async () => {
            await fetch(`/tasks/${index}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    text: task.text,
                    completed: checkbox.checked
                })
            });
            displayTasks();
        });

        // ✅ Text
        const span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            span.style.textDecoration = "line-through";
        }

        // 🔥 EDIT BUTTON
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        editBtn.addEventListener("click", async () => {
            const newText = prompt("Edit task:", task.text);

            if (newText && newText.trim() !== "") {
                await fetch(`/tasks/${index}`, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        text: newText,
                        completed: task.completed
                    })
                });
                displayTasks();
            }
        });

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";

        delBtn.addEventListener("click", async () => {
            await fetch(`/tasks/${index}`, {
                method: "DELETE"
            });
            displayTasks();
        });

        // Append all
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(delBtn);

        todoList.appendChild(li);
    });

    count.textContent = "Total Tasks: " + tasks.length;
}


clearAllBtn.addEventListener("click", async () => {
    const res = await fetch("/tasks");
    const tasks = await res.json();

    for (let i = tasks.length - 1; i >= 0; i--) {
        await fetch(`/tasks/${i}`, {
            method: "DELETE"
        });
    }

    displayTasks();
});