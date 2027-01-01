import { createTodo, updateTodo, setTodoCompleted } from "./todo.js";
import { createProject, addTodo, deleteTodo, deleteProject, getProjectStats, projectExists } from "./project.js";
import { loadProjects, saveProjects } from "./storage.js";
import { renderProjects, renderTodos, renderProjectStats } from "./dom.js";

const projectsContainer = document.querySelector("#projects");
const todosContainer = document.querySelector("#todos");
const todoForm = document.querySelector("#todo-form");
const projectForm = document.querySelector("#project-form");
const submitButton = todoForm.querySelector("button[type='submit']");
const cancelButton = document.querySelector("#cancel-edit");
const projectStats = document.querySelector("#project-stats");

const projectTitle = document.querySelector("#project-title");

function handleTodoChange(todo, completed) {
    setTodoCompleted(todo, completed);
    saveProjects(projects);
    refreshStats();
}

const projects = loadProjects();

if (projects.length === 0) {
    const inbox = createProject("Inbox");
    projects.push(inbox);
    saveProjects(projects);
} 

let selectedProject = projects[0];
let editingTodo = null;

function handleEditTodo(todo) {
    editingTodo = todo;

    todoForm.elements.title.value = todo.title;
    todoForm.elements.description.value = todo.description;
    todoForm.elements.dueDate.value = todo.dueDate;
    todoForm.elements.priority.value = todo.priority;
    submitButton.textContent = "Save Changes";
    cancelButton.hidden = false;
    
}

function refreshTodos() {
    projectTitle.textContent = `${selectedProject.name}`;

    refreshStats();
    
    renderTodos(
        selectedProject, 
        todosContainer, 
        handleTodoChange, 
        handleDeleteTodo, 
        handleEditTodo
    );
}

function refreshStats() {
    const stats = getProjectStats(selectedProject);
    renderProjectStats(stats, projectStats);

}

function refreshProjects() {
    renderProjects(
        projects, 
        projectsContainer, 
        (project) => {
            selectedProject = project;
            resetTodoForm();
            refreshTodos();
            refreshProjects()
        }, 
        selectedProject,
        handleDeleteProject
    );
    
}

refreshProjects();
refreshTodos();

todoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(todoForm);
    const title = formData.get("title").trim();
    const description = formData.get("description").trim();
    const dueDate = formData.get("dueDate");
    const priority = formData.get("priority");

    if(!title) {
        alert('Kindly provide a valid "Title".');
        return;
    }

    if (editingTodo) {
        updateTodo(editingTodo, title, description, dueDate, priority);
    } else {

        const todo = createTodo(
            title,
            description,
            dueDate,
            priority
        );

        addTodo(selectedProject, todo);

    }

    saveProjects(projects);
    resetTodoForm();
    refreshTodos();
});

projectForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const projectFormData = new FormData(projectForm);
    const projectName = projectFormData.get("projectName").trim();

    if(!projectName) {
        alert("Please enter a valid project name.");
        return;
    }

    if(projectExists(projects, projectName)) {
        alert(`A project named "${projectName}" already exists.`);
        return;
    }

    const newProject = createProject(projectName);
    projects.push(newProject);
    selectedProject = newProject;
    saveProjects(projects);
    resetTodoForm();

    refreshProjects();
    refreshTodos();

    projectForm.reset();
});

function handleDeleteTodo(todoId) {
    deleteTodo(selectedProject, todoId)

    if(editingTodo && editingTodo.id === todoId) {
        resetTodoForm();
    }
    saveProjects(projects);
    refreshTodos();
}

function resetTodoForm() {
    editingTodo = null;
    submitButton.textContent = "Add Todo";
    todoForm.reset();
    cancelButton.hidden = true
}

function handleDeleteProject(projectId) {
    const projectToDelete = projects.find(project => project.id === projectId);

    if(!projectToDelete || projectToDelete.id === projects[0].id) return;

    const confirmDeleteProject = confirm(`Are you sure you want to delete ${projectToDelete.name}?`);

    if(!confirmDeleteProject) return;

    deleteProject(projects, projectId);

    if(selectedProject && selectedProject.id === projectId) {
        selectedProject = projects[0];
        resetTodoForm();

    }

    saveProjects(projects);
    refreshProjects();
    refreshTodos();

}

cancelButton.addEventListener("click", resetTodoForm);