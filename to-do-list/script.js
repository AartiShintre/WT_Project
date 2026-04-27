const todoInput = document.getElementById("newText");
const addTaskButton = document.getElementById("addText");
const todoList = document.getElementById("todo-list");
const count = document.getElementById("count");
const clearAllBtn = document.getElementById("clearAll");

// Load tasks on page load
window.onload = displayTasks;

// Add task
addTaskButton.addEventListener("click", addTask);

// Enter key support
todoInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});

function addTask() {
    const taskText = todoInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push({
        text: taskText,
        completed: false
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
    todoInput.value = "";

    displayTasks();
}

function displayTasks() {
    todoList.innerHTML = "";

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            localStorage.setItem("tasks", JSON.stringify(tasks));
            displayTasks();
        });

        // Task text
        const span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            span.classList.add("completed");
        }

        // Edit button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.classList.add("edit-btn");

        editBtn.addEventListener("click", () => {
            const newText = prompt("Edit task:", task.text);
            if (newText) {
                task.text = newText;
                localStorage.setItem("tasks", JSON.stringify(tasks));
                displayTasks();
            }
        });

        // Delete button
        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.classList.add("delete-btn");

        delBtn.addEventListener("click", () => {
            tasks.splice(index, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            displayTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(delBtn);

        todoList.appendChild(li);
    });

    // Update task count
    count.textContent = "Total Tasks: " + tasks.length;
}

// Clear all tasks
clearAllBtn.addEventListener("click", () => {
    localStorage.removeItem("tasks");
    displayTasks();
});