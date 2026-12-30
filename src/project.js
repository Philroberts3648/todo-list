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

