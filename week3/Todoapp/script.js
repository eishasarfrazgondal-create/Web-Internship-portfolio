// 1. Selecting HTML elements

const form = document.querySelector("#todo-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#todo-list");
const counter = document.querySelector("#counter");
const errorMessage = document.querySelector("#error-message");
const filters = document.querySelector(".filters");


// 2. Application state

let todos = loadTodos();

let currentFilter = "all";


// 3. Load tasks from localStorage

function loadTodos() {
    try {
        const saved = localStorage.getItem("todos");

        return saved ? JSON.parse(saved) : [];
    } catch {
        return [];
    }
}


// 4. Save tasks in localStorage

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}


// 5. Add a new task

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


// 6. Delete a task

function deleteTodo(id) {

    todos = todos.filter(todo => todo.id !== id);

    saveTodos();

    render();
}


// 7. Toggle task completion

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


// 8. Get tasks according to selected filter

function getFilteredTodos() {

    if (currentFilter === "active") {
        return todos.filter(todo => !todo.done);
    }

    if (currentFilter === "completed") {
        return todos.filter(todo => todo.done);
    }

    return todos;
}


// 9. Render tasks on the webpage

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


// 10. Handle form submission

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


// 11. Event delegation for task actions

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


// 12. Filter button events

filters.addEventListener("click", function(event) {

    const button = event.target.closest("[data-filter]");

    if (!button) {
        return;
    }

    currentFilter = button.dataset.filter;

    render();

});


// 13. Initial rendering

render();