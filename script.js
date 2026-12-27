const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const themeBtn = document.getElementById("themeBtn");
const filterBtns = document.querySelectorAll(".filter-btn");

let currentFilter = "all";

// Dark Mode
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

// Add Task
addBtn.addEventListener("click", function () {
    const text = taskInput.value.trim();
    if (text === "") return;

    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = text;

    // Mark completed on click
    span.addEventListener("click", () => {
        li.classList.toggle("completed");
        applyFilter();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = "";
    applyFilter();
});

// Filter
function applyFilter() {
    const tasks = taskList.querySelectorAll("li");
    tasks.forEach((li) => {
        const isCompleted = li.classList.contains("completed");
        if (currentFilter === "all") {
            li.style.display = "flex";
        } else if (currentFilter === "completed") {
            li.style.display = isCompleted ? "flex" : "none";
        } else if (currentFilter === "pending") {
            li.style.display = !isCompleted ? "flex" : "none";
        }
    });
}

filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        applyFilter();
    });
});