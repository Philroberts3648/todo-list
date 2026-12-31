import { isOverDue } from "./todo.js";

export function renderProjects(projects, container, onSelect, selectedProject, onDeleteProject) {
    container.replaceChildren();

    projects.forEach(project => {
        const button = document.createElement("button");
        const deleteProjectButton = document.createElement("button");
        const projectRow = document.createElement("div");
        projectRow.classList.add("project-row");

        button.textContent = project.name;
        button.classList.toggle("active", project.id === selectedProject.id);
        button.addEventListener("click", () => {
            onSelect(project);
        });

        deleteProjectButton.textContent = "Delete";
        deleteProjectButton.classList.add("delete-btn");
        deleteProjectButton.addEventListener("click", () => {
            onDeleteProject(project.id);
        });

        projectRow.append(button);

        if(project.id !== projects[0].id) {
            projectRow.append(deleteProjectButton);
        }

        container.append(projectRow);
    });
}

export function renderTodos(project, container, onChange, onDelete, onEdit) {
    container.replaceChildren();

    if(project.todos.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.classList.add("empty-message");
        emptyMessage.textContent = "You have no tasks yet. Add a todo to get started.";
        container.append(emptyMessage);
        return;
    }

    project.todos.forEach(todo => {
        const div = document.createElement("div");
        const deleteButton = document.createElement("button");
        const editButton = document.createElement("button");
        const checkbox = document.createElement("input");
        const todoText = document.createElement("span");
        const detailsButton = document.createElement("button");
        const detailsContainer = document.createElement("div");
        const description = document.createElement("p");
        const priority = document.createElement("p");

        function updateTodoStyles() {
            todoText.classList.toggle("completed", todo.completed);
            div.classList.toggle("overdue", isOverDue(todo));
        }

        div.classList.add("todo-item");

        editButton.textContent = "Edit";
        editButton.classList.add("edit-btn");
        editButton.addEventListener("click", () => {
            onEdit(todo);
        })
    
        detailsButton.textContent = "Details";
        detailsButton.classList.add("details-btn");
        detailsButton.addEventListener("click", () => {
            detailsContainer.hidden = !detailsContainer.hidden;

        });

        description.textContent = `Description: ${todo.description}`;
        priority.textContent = `Priority: ${todo.priority}`;

        detailsContainer.classList.add("todo-details");
        detailsContainer.append(description, priority, editButton);
        detailsContainer.hidden = true;

        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-btn")
        deleteButton.addEventListener("click", () => {
            onDelete(todo.id);
        });

        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;

        updateTodoStyles();

        todoText.classList.add(todo.priority.toLowerCase());
        todoText.classList.add("todo-text");
        todoText.textContent = `Title: ${todo.title} || Due date: ${todo.dueDate}.`;
        
        checkbox.addEventListener("change", () => {
            onChange(todo, checkbox.checked);

            updateTodoStyles();
        });

        div.append(
            checkbox, 
            todoText, 
            detailsButton, 
            deleteButton,
            detailsContainer
        );

        container.append(div);
    });
}

