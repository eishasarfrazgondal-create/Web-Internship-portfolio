const todoList = document.querySelector("#todo-list");
const counter = document.querySelector("#counter");

export function render(list) {

    todoList.replaceChildren();

    list.forEach(todo => {

        const li = document.createElement("li");
        li.dataset.id = todo.id;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.done;
        checkbox.dataset.action = "toggle";

        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = todo.text;

        if (todo.done) {
            span.classList.add("completed");
        }

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";
        deleteButton.dataset.action = "delete";

        li.append(checkbox, span, deleteButton);

        todoList.append(li);
    });

    const remaining = list.filter(todo => !todo.done).length;

    counter.textContent = `${remaining} tasks remaining`;
}