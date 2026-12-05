
const form = document.querySelector("#todo-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#todo-list");
const counter = document.querySelector("#counter");
const errorMessage = document.querySelector("#error-message");
const filters = document.querySelector(".filters");



let todos = loadTodos();

let currentFilter = "all";



function loadTodos() {
    try {
        const saved = localStorage.getItem("todos");

        return saved ? JSON.parse(saved) : [];
    } catch {
        return [];
    }
}



function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}



function addTodo(text) {

    const todo = {
        id: crypto.randomUUID(),
        text: text,
        done: false
    };

    todos.push(todo);

    saveTodos();

    render();
}



function deleteTodo(id) {

    todos = todos.filter(todo => todo.id !== id);

    saveTodos();

    render();
}



function toggleTodo(id) {

    todos = todos.map(todo => {

        if (todo.id === id) {
            return {
                ...todo,
                done: !todo.done
            };
        }

        return todo;

    });

    saveTodos();

    render();
}



function getFilteredTodos() {

    if (currentFilter === "active") {
        return todos.filter(todo => !todo.done);
    }

    if (currentFilter === "completed") {
        return todos.filter(todo => todo.done);
    }

    return todos;
}



function render() {

    list.replaceChildren();

    const visibleTodos = getFilteredTodos();

    visibleTodos.forEach(todo => {

        const li = document.createElement("li");

        if (todo.done) {
            li.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.done;
        checkbox.setAttribute("aria-label", `Complete: ${todo.text}`);
        checkbox.dataset.action = "toggle";
        checkbox.dataset.id = todo.id;

        const taskButton = document.createElement("button");
        taskButton.type = "button";
        taskButton.className = "task-text";
        taskButton.textContent = todo.text;
        taskButton.dataset.action = "toggle";
        taskButton.dataset.id = todo.id;

        const status = document.createElement("span");
        status.className = "completed-status";
        status.textContent = todo.done ? "Completed" : "Active";

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-button";
        deleteButton.textContent = "Delete";
        deleteButton.setAttribute("aria-label", `Delete: ${todo.text}`);
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = todo.id;

        li.append(
            checkbox,
            taskButton,
            status,
            deleteButton
        );

        list.appendChild(li);

    });

    const remaining = todos.filter(todo => !todo.done).length;

    counter.textContent = `${remaining} items left`;

}



form.addEventListener("submit", function(event) {

    event.preventDefault();

    const text = input.value.trim();

    if (text === "") {
        errorMessage.textContent = "Please enter a task.";
        input.focus();
        return;
    }

    errorMessage.textContent = "";

    addTodo(text);

    input.value = "";

    input.focus();

});



list.addEventListener("click", function(event) {

    const button = event.target.closest("[data-action]");

    if (!button || !list.contains(button)) {
        return;
    }

    const id = button.dataset.id;
    const action = button.dataset.action;

    if (action === "delete") {
        deleteTodo(id);
    }

    if (action === "toggle") {
        toggleTodo(id);
    }

});



filters.addEventListener("click", function(event) {

    const button = event.target.closest("[data-filter]");

    if (!button) {
        return;
    }

    currentFilter = button.dataset.filter;

    render();

});



render();