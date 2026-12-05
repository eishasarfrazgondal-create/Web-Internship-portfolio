export function addTodo(list, text, id) {
    const newTodo = {
        id: id,
        text: text,
        done: false
    };

    return [...list, newTodo];
}


export function toggleTodo(list, id) {
    return list.map(todo => {
        if (todo.id === id) {
            return { ...todo, done: !todo.done };
        }

        return todo;
    });
}


export function deleteTodo(list, id) {
    return list.filter(todo => todo.id !== id);
}