import { isOverDue } from "./todo.js";

export function createProject(name) {
    return {
        name,
        todos: [],
        id: crypto.randomUUID(),
    };
}

export function addTodo(project, todo) {
    project.todos.push(todo);
}

export function deleteTodo(project, todoId) {
    project.todos = project.todos.filter(todo => todo.id !== todoId);
}

export function deleteProject(projects, projectId) {
    const projectIndex = projects.findIndex(project => project.id === projectId);
    
    if(projectIndex !== -1) {
        projects.splice(projectIndex, 1);
    }
}

export function getProjectStats(project) {
    const totalTodos = project.todos.length;

    const completedTodos = project.todos.filter(todo => todo.completed).length;

    const overdueTodos = project.todos.filter(isOverDue).length;

    const pendingTodos = totalTodos - completedTodos;

    return {
        totalTodos,
        completedTodos,
        pendingTodos,
        overdueTodos,
    }
}

export function projectExists(projects, projectName) {
    return projects.some(project => project.name.toLowerCase() === projectName.toLowerCase());
}