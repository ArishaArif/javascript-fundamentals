const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const tasks = [];

function renderTasks() {
  taskList.innerHTML = "";
  
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.completed) {
      li.classList.add("completed");
    }

    const taskSpan = document.createElement("span");
    taskSpan.textContent = task.text;
    taskSpan.addEventListener("click", function() {
      task.completed = !task.completed;
      renderTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", function() {
      tasks.splice(index, 1);
      renderTasks();
    });

    li.appendChild(taskSpan);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

addBtn.addEventListener("click", function() {
  const text = taskInput.value.trim();
  if (text !== "") {
    tasks.push({ text: text, completed: false });
    taskInput.value = "";
    renderTasks();
  }
});
