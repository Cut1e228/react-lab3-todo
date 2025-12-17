import { useState } from "react";

function TodoItem({ task, onDelete }) {
  const [completed, setCompleted] = useState(false);

  return (
    <div className={`todo-item ${completed ? "done" : ""}`}>
      <input
        type="checkbox"
        checked={completed}
        onChange={() => setCompleted(!completed)}
      />

      <span>{task.text}</span>

      <button onClick={() => onDelete(task.id)}>✕</button>
    </div>
  );
}

export default TodoItem;
