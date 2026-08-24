
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", addTask);

function addTask() {

    const taskText = taskInput.value.trim();

    if(taskText === ""){
        alert("Please enter a task.");
        return;
    }

    const taskItem = document.createElement("div");
    taskItem.classList.add("task-item");

  

taskItem.innerHTML = `
    <span class="checkbox"></span>
    <span class="task-text">${taskText}</span>
    <button class="edit-btn">Edit</button>
    <button class="delete-btn">Delete</button>
`;





    taskList.appendChild(taskItem);
    
const deleteBtn = taskItem.querySelector(".delete-btn");

deleteBtn.addEventListener("click", function () {
    taskItem.remove();
});

const checkbox = taskItem.querySelector(".checkbox");

checkbox.addEventListener("click", function () {

    taskItem.classList.toggle("completed");

    if(taskItem.classList.contains("completed")){
        checkbox.classList.add("completed-box");
        checkbox.textContent = "✓";
    } else {
        checkbox.classList.remove("completed-box");
        checkbox.textContent = "";
    }

});

const editBtn = taskItem.querySelector(".edit-btn");

editBtn.addEventListener("click", function () {

    const taskTextElement = taskItem.querySelector(".task-text");

    const newText = prompt(
        "Edit task:",
        taskTextElement.textContent
    );

    if(newText !== null && newText.trim() !== ""){
        taskTextElement.textContent = newText.trim();
    }

});






    taskInput.value = "";
}

