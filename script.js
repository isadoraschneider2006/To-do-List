const input = document.getElementById("taskInput");
const button = document.getElementById("addButton");
const list = document.getElementById("taskList");

function addTask() {

    if (input.value.trim() === "") return;

    list.style.display = "block";

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = input.value;

    span.addEventListener("click", () => {
        span.classList.toggle("completed");
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", () => {
        li.remove();

        if (list.children.length === 0) {
            list.style.display = "none";
        }
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    list.appendChild(li);

    input.value = "";
}

button.addEventListener("click", addTask);

input.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});