const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const filterButtons = document.querySelectorAll(".filter-btn");
const themeToggle = document.getElementById("themeToggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

function saveTasks() {
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function updateCounter() {
    taskCount.textContent =
        `${tasks.length} Task${tasks.length !== 1 ? "s" : ""}`;
}

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if (currentFilter === "active")
            return !task.completed;

        if (currentFilter === "completed")
            return task.completed;

        return true;
    });

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.innerHTML = `
            <span class="task-text ${task.completed ? 'completed' : ''}">
                ${task.text}
            </span>

            <div class="actions">

                <button
                    class="toggle"
                    data-id="${task.id}">
                    ${task.completed ? 'Undo' : 'Done'}
                </button>

                <button
                    class="edit"
                    data-id="${task.id}">
                    Edit
                </button>

                <button
                    class="delete"
                    data-id="${task.id}">
                    Delete
                </button>

            </div>
        `;

        taskList.appendChild(li);
    });

    updateCounter();
}

function addTask() {

    const text = taskInput.value.trim();

    if (!text) {
        alert("Please enter a task");
        return;
    }

    tasks.push({
        id: Date.now(),
        text,
        completed: false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", e => {

    if (e.key === "Enter") {
        addTask();
    }
});

taskList.addEventListener("click", e => {

    const id = Number(
        e.target.dataset.id
    );

    if (e.target.classList.contains("delete")) {

        tasks = tasks.filter(
            task => task.id !== id
        );

    }

    else if (e.target.classList.contains("edit")) {

        const task = tasks.find(
            task => task.id === id
        );

        const updatedText = prompt(
            "Edit Task:",
            task.text
        );

        if (
            updatedText !== null &&
            updatedText.trim() !== ""
        ) {
            task.text = updatedText.trim();
        }
    }

    else if (
        e.target.classList.contains("toggle")
    ) {

        const task = tasks.find(
            task => task.id === id
        );

        task.completed =
            !task.completed;
    }

    saveTasks();
    renderTasks();
});

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentFilter =
            button.dataset.filter;

        renderTasks();
    });
});

let darkMode =
    localStorage.getItem("theme") === "dark";

if (darkMode) {

    document.body.classList.add("dark");

    themeToggle.textContent =
        "☀️ Light Mode";
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    darkMode =
        document.body.classList.contains("dark");

    localStorage.setItem(
        "theme",
        darkMode ? "dark" : "light"
    );

    themeToggle.textContent =
        darkMode
            ? "☀️ Light Mode"
            : "🌙 Dark Mode";
});

renderTasks();