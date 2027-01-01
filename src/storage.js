function isValidTodo(todo) {
    return (
        typeof todo?.title === "string" &&
        typeof todo.description === "string" &&
        typeof todo.dueDate === "string" &&
        typeof todo.priority === "string" && 
        typeof todo.completed === "boolean" &&
        typeof todo.id === "string"
    );
}

export function saveProjects(projects) {
    try {
        localStorage.setItem("projects", JSON.stringify(projects));
        return true;
    } catch(error) {
        console.error("Failed to save project:", error);
        return false;
    }
}

export function loadProjects() {
    try {
        const data = localStorage.getItem("projects");
        if(data === null) return [];

        const projects = JSON.parse(data);
        if(!Array.isArray(projects)) {
            throw new Error("Invalid projects data");
        }

        const validProjects = projects.every(project => {
            return (
                Array.isArray(project?.todos) && 
                typeof project.name === "string" && 
                typeof project.id === "string" &&
                project.todos.every(isValidTodo)
            );
        });

        if(!validProjects) {
            throw new Error("Invalid project structure");
        }

        return projects;


    } catch(error) {
        console.error("Failed to load projects:", error);

        return null;

    }
}
