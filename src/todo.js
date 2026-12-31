import { getTodaysDate } from "./date.js";

export function createTodo(title, description, dueDate, priority) {
    return {
        title, 
        description,
        dueDate,
        priority,
        completed: false,
        id: crypto.randomUUID(),

    };
}

export function setTodoCompleted(todo, completed) {
    todo.completed = completed;
}

export function changePriority(todo, priority) {
    todo.priority = priority;
}

export function updateTodo(todo, title, description, dueDate, priority) {
    todo.title = title;
    todo.description = description;
    todo.dueDate = dueDate;
    todo.priority = priority;
}

export function isOverDue(todo) {
    const today = getTodaysDate();

    return todo.dueDate < today && !todo.completed;
}