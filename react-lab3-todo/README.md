# Lab 3: Component Tree. Hooks

## Description
This project is a simple To-Do List application built with React.
It demonstrates component composition, state colocation, and data flow
using props and callback functions.

The application allows users to:
- add new tasks
- mark tasks as completed
- delete tasks

All state is managed locally without any API or backend.

---

## Component Tree + Data Flow

App
└── TodoList (state: todos[])
&nbsp;&nbsp;&nbsp;&nbsp;├── AddTodoForm
&nbsp;&nbsp;&nbsp;&nbsp;│&nbsp;&nbsp;↑ onAddTodo(newTask)
&nbsp;&nbsp;&nbsp;&nbsp;└── TodoItem (state: completed)
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;props: task, onDelete
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;├── Checkbox → toggles local state
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└── Delete button → onDelete(id)

---

## State Colocation
- `TodoList` manages the list of todos.
- Each `TodoItem` manages its own completed state.
- `App` is a composition root and does not store application state.

---

## Data Flow
- Data is passed **downward** via props.
- User actions are communicated **upward** via callback functions.

---

## Technologies Used
- React
- Vite
- JavaScript (ES6)
- CSS

---

## Notes
- No API requests are used.
- No external storage is involved.
- The application uses only local React state.
