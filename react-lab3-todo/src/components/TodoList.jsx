import { useState } from "react";
import AddTodoForm from "./AddTodoForm";
import TodoItem from "./TodoItem";
import "./todo.css";

function TodoList() {
  const [todos, setTodos] = useState([]);

  function addTodo(text) {
    setTodos([
      ...todos,
      { id: Date.now(), text }
    ]);
  }

  function deleteTodo(id) {
    setTodos(todos.filter(todo => todo.id !== id));
  }

  return (
    <div className="todo-list">
      <AddTodoForm onAddTodo={addTodo} />

      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          task={todo}
          onDelete={deleteTodo}
        />
      ))}
    </div>
  );
}

export default TodoList;
