const STORAGE_KEY = "todos";

export function loadTodos() {
    const savedText = localStorage.getItem(STORAGE_KEY);

    if (savedText === null) {
        return [];
    }

    try {
        const todos = JSON.parse(savedText);

        if (!Array.isArray(todos)) {
            return [];
        }

        return todos;
    }
    catch (error) {
        console.log("Could not load saved tasks:", error.message);
        return [];
    }
}

export function saveTodos(todos) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}