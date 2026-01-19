let myArr = JSON.parse(localStorage.getItem("todos")) || [];
let mode = localStorage.getItem("mode") || "light";

if (mode === "dark") document.body.classList.add("dark");

showTodos();

function create_todo(event) {
    event.preventDefault();
    const input = document.querySelector(".userinput");
    const text = input.value.trim();

    if (text === "") return alert("Enter a todo");

    myArr.unshift(text);
    input.value = "";

    saveTodos();
    showTodos();
}

function showTodos() {
    const result = document.querySelector(".result");
    const count = document.getElementById("count");

    result.innerHTML = "";
    count.innerText = myArr.length;

    for (let i = 0; i < myArr.length; i++) {
        result.innerHTML += `
        <div class="todo-item">
            <span>${myArr[i]}</span>
            <div class="actions">
                <button class="edit" onclick="editTodo(${i})">Edit</button>
                <button class="delete" onclick="deleteTodo(${i})">Delete</button>
            </div>
        </div>`;
    }
}

function deleteTodo(index) {
    myArr.splice(index, 1);
    saveTodos();
    showTodos();
}

function editTodo(index) {
    let updated = prompt("Edit todo:", myArr[index]);
    if (updated && updated.trim() !== "") {
        myArr[index] = updated.trim();
        saveTodos();
        showTodos();
    }
}

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(myArr));
}

function toggleMode() {
    document.body.classList.toggle("dark");
    localStorage.setItem(
        "mode",
        document.body.classList.contains("dark") ? "dark" : "light"
    );
}
