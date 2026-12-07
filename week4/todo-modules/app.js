import { loadTodos, saveTodos } from "./storage.js";

import { addTodo, toggleTodo, deleteTodo } from "./TempTodos.js";

import { render } from "./ui.js";


const form = document.querySelector("#todo-form");
const input = document.querySelector("#task-input");
const errorMessage = document.querySelector("#error-message");
const todoList = document.querySelector("#todo-list");


let todos = loadTodos();

render(todos);


form.addEventListener("submit", function (event) {

    event.preventDefault();

    const text = input.value.trim();

    if (text === "") {
        errorMessage.textContent = "Please enter a task.";
        return;
    }

    errorMessage.textContent = "";

    const id = crypto.randomUUID();

    todos = addTodo(todos, text, id);

    saveTodos(todos);

    render(todos);

    input.value = "";
});


todoList.addEventListener("click", function (event) {

    const actionElement = event.target.closest("[data-action]");

    if (!actionElement) {
        return;
    }

    const listItem = actionElement.closest("[data-id]");

    if (!listItem) {
        return;
    }

    const id = listItem.dataset.id;

    if (actionElement.dataset.action === "toggle") {
        todos = toggleTodo(todos, id);
    }

    else if (actionElement.dataset.action === "delete") {
        todos = deleteTodo(todos, id);
    }

    saveTodos(todos);

    render(todos);
});