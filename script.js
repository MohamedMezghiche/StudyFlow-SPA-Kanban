
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const allBtn = document.getElementById("allBtn");
const activeBtn = document.getElementById("activeBtn");
const completedBtn = document.getElementById("completedBtn");
function setActiveButton(button){

    allBtn.classList.remove("active");
    activeBtn.classList.remove("active");
    completedBtn.classList.remove("active");

    button.classList.add("active");

}
allBtn.classList.add("active");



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

        if(task.classList.contains("completed")){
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

        if(task.classList.contains("completed")){
            task.style.display = "flex";
        } else {
            task.style.display = "none";
        }

    });

});








    taskInput.value = "";
}

