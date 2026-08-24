
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const allBtn = document.getElementById("allBtn");
const activeBtn = document.getElementById("activeBtn");
const completedBtn = document.getElementById("completedBtn");

function setActiveButton(button) {

    allBtn.classList.remove("active");
    activeBtn.classList.remove("active");
    completedBtn.classList.remove("active");

    button.classList.add("active");
}

allBtn.classList.add("active");

addTaskBtn.addEventListener("click", addTask);

loadTasks();

function createTask(taskText, completed = false) {

    const taskItem = document.createElement("div");
    taskItem.classList.add("task-item");

    if (completed) {
        taskItem.classList.add("completed");
    }

    taskItem.innerHTML = `
        <span class="checkbox ${completed ? 'completed-box' : ''}">
            ${completed ? '✓' : ''}
        </span>
        <span class="task-text">${taskText}</span>
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
    `;

    taskList.appendChild(taskItem);

    const deleteBtn = taskItem.querySelector(".delete-btn");
    const checkbox = taskItem.querySelector(".checkbox");
    const editBtn = taskItem.querySelector(".edit-btn");

    deleteBtn.addEventListener("click", function () {
        taskItem.remove();
        saveTasks();
    });

    checkbox.addEventListener("click", function () {

        taskItem.classList.toggle("completed");

        if (taskItem.classList.contains("completed")) {
            checkbox.classList.add("completed-box");
            checkbox.textContent = "✓";
        } else {
            checkbox.classList.remove("completed-box");
            checkbox.textContent = "";
        }

        saveTasks();
    });

    editBtn.addEventListener("click", function () {

        const taskTextElement =
            taskItem.querySelector(".task-text");

        const newText = prompt(
            "Edit task:",
            taskTextElement.textContent
        );

        if (newText !== null && newText.trim() !== "") {
            taskTextElement.textContent = newText.trim();
            saveTasks();
        }

    });
}

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task.");
        return;
    }

    createTask(taskText);

    saveTasks();

    taskInput.value = "";
}

function saveTasks() {

    const tasks = [];

    document.querySelectorAll(".task-item").forEach(task => {

        tasks.push({
            text: task.querySelector(".task-text").textContent,
            completed: task.classList.contains("completed")
        });

    });

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function loadTasks() {

    const savedTasks =
        JSON.parse(localStorage.getItem("tasks")) || [];

    savedTasks.forEach(task => {
        createTask(task.text, task.completed);
    });
}

allBtn.addEventListener("click", function () {

    setActiveButton(allBtn);

    const tasks = document.querySelectorAll(".task-item");

    tasks.forEach(task => {
        task.style.display = "flex";
    });

});

activeBtn.addEventListener("click", function () {

    setActiveButton(activeBtn);

    const tasks = document.querySelectorAll(".task-item");

    tasks.forEach(task => {

        if (task.classList.contains("completed")) {
            task.style.display = "none";
        } else {
            task.style.display = "flex";
        }

    });

});

completedBtn.addEventListener("click", function () {

    setActiveButton(completedBtn);

    const tasks = document.querySelectorAll(".task-item");

    tasks.forEach(task => {

        if (task.classList.contains("completed")) {
            task.style.display = "flex";
        } else {
            task.style.display = "none";
        }

    });

});

