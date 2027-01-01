# Todo List

[Open the live app](https://philroberts3648.github.io/todo-list/) · [The Odin Project assignment](https://www.theodinproject.com/lessons/node-path-javascript-todo-list)

A browser-based task manager for organising work into projects. Start in the **Inbox** or create a project of your own. Each project shows how many tasks are complete, how many are pending and which ones are overdue.

## Using the app

- **Organise projects.** Choose a project in the sidebar to see its tasks. Project names are unique, so `Work` and `work` count as the same name. The Inbox is permanent.
- **Add a task.** Enter a title and due date, choose Low, Medium or High priority, then select **Add Todo**. The description is optional. Tasks can share a title.
- **Edit a task.** Open **Details** and select **Edit**. The form fills in the current values. Choose **Save Changes** or **Cancel**.
- **Track progress.** Tick a task to complete it or untick it to reopen it. The project counts update immediately.
- **Delete a project.** Confirming deletion removes the project and all its tasks.

An unfinished task becomes overdue once its due date has passed in your local time zone. **Overdue tasks are included in the pending count.** For example, if three tasks are pending and one is overdue, you have three tasks left to do.

## Where your data lives

The app saves projects and tasks as JSON in your browser’s `localStorage`. They survive a page refresh and stay in the same browser profile on that site. The live demo and a local development server each have their own data.

There is no account or cloud sync. Clearing site data removes your saved tasks.

## Run locally

The project uses Node.js and npm. The production build was tested with Node.js 24 and npm 11.

```bash
git clone https://github.com/Philroberts3648/todo-list.git
cd todo-list
npm ci
npm run dev
```

Webpack starts a development server and opens the app in your browser. Use the server URL when developing so Webpack can process the CSS imported by JavaScript.

## How it works

I built this project to practise separating task management from the code that updates the page. The app uses vanilla JavaScript with ES modules, HTML and a responsive layout built with CSS Grid and Flexbox.

| Module | Responsibility |
| --- | --- |
| [index.js](src/index.js) | Starts the app, tracks the selected project and connects form submissions to the task and project functions. |
| [project.js](src/project.js) | Creates and deletes projects, manages their task lists and calculates project statistics. |
| [todo.js](src/todo.js) | Creates and updates tasks, records completion and checks for overdue dates. |
| [date.js](src/date.js) | Formats the local date as `YYYY-MM-DD` for due date comparisons. |
| [dom.js](src/dom.js) | Renders projects, tasks and statistics, and passes user actions to callbacks. |
| [storage.js](src/storage.js) | Saves projects and validates the structure of saved data before loading it. |

## Build and deploy

| Command | What it does |
| --- | --- |
| `npm run build` | Creates an optimised build in `dist/` containing `index.html`, `index.css` and `index.mjs`. |
| `npm run deploy` | Builds the app and publishes the contents of `dist/` to the `gh-pages` branch of the configured remote. |

To deploy your own copy, use a repository you can push to and configure GitHub Pages to serve the root of the `gh-pages` branch.

## Quick manual check

1. Create a project and add a task due yesterday. The project should show one pending task and one overdue task.
2. Mark the task as complete. Both counts should drop to zero and the completed count should rise to one.
3. Refresh the page and select the project again. The task should still be ticked.
